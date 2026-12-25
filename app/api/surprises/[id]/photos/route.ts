import {limit} from "@/lib/rate-limit";
import {nanoid} from "nanoid";
import {z} from "zod";
import {handle,bytes,fail,type Context} from "@/lib/api";
import {db,idSchema,owner} from "@/lib/supabase-server";

function fileType(file:Buffer){
 if(file.length<12)return;
 if(file.subarray(0,3).toString("hex")==="ffd8ff")return "image/jpeg";
 if(file.subarray(0,8).toString("hex")==="89504e470d0a1a0a")return "image/png";
 if(file.toString("ascii",0,4)==="RIFF"&&file.toString("ascii",8,12)==="WEBP")return "image/webp";
}
export async function POST(req:Request,ctx:Context){
 return handle(async()=>{
   await limit(req,"upload");
   const id=idSchema.parse((await ctx.params).id);
   const row=await owner(id);
   if(!row)fail("This preview isn’t available.",403);
   if(row.uploads.length>=5)fail("Please remove a photo first.",409);
   const contentType=z.enum(["image/jpeg","image/png","image/webp"]).parse(req.headers.get("content-type"));
   const file=await bytes(req,2097152);
   if(fileType(file)!==contentType)fail("Choose a valid JPG, PNG or WebP.",415);
   const path=id+"/"+nanoid()+".jpg";
   const client=db();
   const bucket=client.storage.from("photos");
   const {error}=await bucket.upload(path,file,{contentType});
   if(error)throw error;
   const result=await client.from("surprises").update({uploads:[...row.uploads,path],revision:row.revision+1})
     .eq("id",id).eq("revision",row.revision).select("id").maybeSingle();
   if(!result.data){
     await bucket.remove([path]);
     fail("Please retry this photo.",409);
   }
   return Response.json({path});
 });
}

