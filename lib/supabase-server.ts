import "server-only";
import {createClient} from "@supabase/supabase-js";
import {cookies} from "next/headers";
import {z} from "zod";
import {surpriseSchema} from "./types";

export function db(){
 const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL;
 const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!url||!key)throw Error("Storage unavailable");
 return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
}
export const idSchema=z.string().regex(/^[\w-]{10}$/);
export async function owner(id:string){
 if(!idSchema.safeParse(id).success)return null;
 const token=(await cookies()).get("owner_"+id)?.value;
 if(!token||!/^[-\w]{32}$/.test(token))return null;
 const {data,error}=await db().from("surprises").select("data,paid,uploads,revision,razorpay_order_id")
   .eq("id",id).eq("owner_token",token).maybeSingle();
 if(error)throw error;
 if(!data)return null;
 return z.object({paid:z.boolean(),data:surpriseSchema,uploads:z.array(z.string()),revision:z.number(),razorpay_order_id:z.string().nullable()}).parse(data);
}
export async function getSurpriseWithSignedPhotos(id:string,preview=false){
 idSchema.parse(id);
 const result=preview?await owner(id):await paidRow(id);
 if(!result)return null;
 const data=surpriseSchema.parse(result.data);
 const photos=await Promise.all(data.photos.map(async photo=>{
   if(!validPath(id,photo.path))throw Error("Invalid path");
   const {data,error}=await db().storage.from("photos").createSignedUrl(photo.path,3600);
   if(error||!data)throw Error("Photo unavailable");
   return {...photo,path:data.signedUrl};
 }));
 return {...data,photos};
}
async function paidRow(id:string){
 const {data,error}=await db().from("surprises").select("data").eq("id",id).eq("paid",true).maybeSingle();
 if(error)throw error;
 return data;
}
export function validPath(id:string,path:string){
 return path.startsWith(id+"/")&&/^[\w-]{10}\/[\w-]{21}\.jpg$/.test(path);
}

