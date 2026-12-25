import {idSchema,owner} from "@/lib/supabase-server";
import {handle,fail,type Context} from "@/lib/api";
export async function GET(req:Request,ctx:Context){
 return handle(async()=>{
   const id=idSchema.parse((await ctx.params).id);
   const row=await owner(id);
   if(!row)fail("Preview unavailable.",403);
   return Response.json({paid:row.paid},{headers:{"Cache-Control":"private, no-store"}});
 });
}
