import {limit} from "@/lib/rate-limit";
import {z} from "zod";
import {idSchema,owner} from "@/lib/supabase-server";
import {handle,fail,json,type Context} from "@/lib/api";
import {orderId,paymentId,verified} from "@/lib/payment";
export async function POST(req:Request,ctx:Context){
 return handle(async()=>{
   await limit(req,"verify");
   const id=idSchema.parse((await ctx.params).id);
   const row=await owner(id);
   if(!row?.razorpay_order_id)fail("Preview unavailable.",403);
   const result=z.object({razorpay_order_id:orderId,razorpay_payment_id:paymentId,razorpay_signature:z.string()}).parse(await json(req));
   if(row.razorpay_order_id!==result.razorpay_order_id||
      !verified(row.razorpay_order_id+"|"+result.razorpay_payment_id,result.razorpay_signature,process.env.RAZORPAY_KEY_SECRET))fail();
   return Response.json({verified:true});
 });
}

