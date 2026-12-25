import {limit} from "@/lib/rate-limit";
import {handle,json,fail,type Context} from "@/lib/api";
import {db,idSchema,owner,validPath} from "@/lib/supabase-server";
import {surpriseSchema} from "@/lib/types";

export async function PATCH(req:Request,ctx:Context){
 return handle(async()=>{
   await limit(req,"edit");
   const id=idSchema.parse((await ctx.params).id);
   const row=await owner(id);
   if(!row)fail("This preview isn’t available.",403);
   const body=await json(req);
   const data=row.paid?{...row.data,...surpriseSchema.pick({photos:true}).strict().parse(body)}:surpriseSchema.strict().parse(body);
   const uploads=data.photos.map(p=>p.path);
   if(new Set(uploads).size!==uploads.length||uploads.some(path=>!validPath(id,path)||!row.uploads.includes(path)))fail();
   const client=db();
   const result=await client.from("surprises").update({data,uploads,revision:row.revision+1})
     .eq("id",id).eq("revision",row.revision).eq("paid",row.paid).select("id").maybeSingle();
   if(!result.data)fail("Your surprise changed. Please reload.",409);
   const unused=row.uploads.filter(path=>!uploads.includes(path));
   if(unused.length)await client.storage.from("photos").remove(unused);
   return Response.json({id});
 });
}

