import "server-only";
import {z} from "zod";
export type Context={params:Promise<{id:string}>};
export function fail(message="Please check your details.",status=400):never{
 throw Response.json({message},{status});
}
export async function handle(fn:()=>Promise<Response>){
 try{return await fn()}
 catch(e){
   if(e instanceof Response)return e;
   if(e instanceof z.ZodError||e instanceof SyntaxError)return Response.json({message:"Please check your details."},{status:400});
   return Response.json({message:"We couldn’t complete that just now. Please try again."},{status:503});
 }
}
export async function bytes(req:Request,max:number){
 const tooBig=()=>fail("That file or message is too large.",413);
 if(Number(req.headers.get("content-length"))>max)tooBig();
 const reader=req.body?.getReader();
 if(!reader)fail();
 let length=0;
 const chunks:Uint8Array[]=[];
 while(true){
   const {value,done}=await reader.read();
   if(done)break;
   length+=value.length;
   if(length>max){await reader.cancel();tooBig()}
   chunks.push(value);
 }
 return Buffer.concat(chunks);
}
export async function json(req:Request):Promise<unknown>{
 if(req.headers.get("content-type")?.split(";")[0]!=="application/json")fail("Please send JSON.",415);
 return JSON.parse((await bytes(req,102400)).toString("utf8"));
}
