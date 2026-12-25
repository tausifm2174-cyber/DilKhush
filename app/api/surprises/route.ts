import {limit} from "@/lib/rate-limit";
import {nanoid} from "nanoid";
import {NextResponse} from "next/server";
import {handle,json,fail} from "@/lib/api";
import {db} from "@/lib/supabase-server";
import {surpriseSchema} from "@/lib/types";

export async function POST(req:Request){
 return handle(async()=>{
   await limit(req,"create");
   const data=surpriseSchema.strict().parse(await json(req));
   if(data.photos.length)fail("Add photos after saving.");
   const id=nanoid(10),owner_token=nanoid(32);
   const {error}=await db().from("surprises").insert({id,owner_token,template:data.template,data,paid:false});
   if(error)throw error;
   const response=NextResponse.json({id},{status:201});
   response.cookies.set("owner_"+id,owner_token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:31536000});
   return response;
 });
}

