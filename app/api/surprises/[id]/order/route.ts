import {limit} from "@/lib/rate-limit";
import {db,idSchema,owner} from "@/lib/supabase-server";
import {gateway,price} from "@/lib/payment";
import {handle,fail,json,type Context} from "@/lib/api";
import {z} from "zod";

export async function POST(req:Request,ctx:Context){
 return handle(async()=>{
   await limit(req,"order");
   const id=idSchema.parse((await ctx.params).id);
   z.object({}).strict().parse(await json(req));
   const row=await owner(id);
   if(!row)fail("Preview unavailable.",403);
   if(row.paid)fail("Already unlocked.",409);
   const amount=price();
   const display=process.env.NEXT_PUBLIC_PRICE_DISPLAY?.trim()??"";
   if(!/^₹\s*\d+(\.\d{1,2})?$/.test(display)||Math.round(Number(display.slice(1))*100)!==amount)fail("Checkout price unavailable.",503);
   const api=gateway();
   const order=row.razorpay_order_id?await api.orders.fetch(row.razorpay_order_id):
     await api.orders.create({amount,currency:"INR",receipt:id,notes:{surprise_id:id}});
   if(Number(order.amount)!==amount||order.currency!=="INR"||order.status==="paid")fail("Please refresh your preview.",409);
   if(!row.razorpay_order_id){
     const result=await db().from("surprises").update({razorpay_order_id:order.id})
       .eq("id",id).eq("paid",false).is("razorpay_order_id",null).select("id").maybeSingle();
     if(!result.data)fail("Please refresh and try again.",409);
   }
   return Response.json({order_id:order.id,amount,key:process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID});
 });
}


