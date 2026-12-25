import {z} from "zod";
import {db,idSchema} from "@/lib/supabase-server";
import {handle,fail} from "@/lib/api";
import {verified,price,gateway,orderId,paymentId} from "@/lib/payment";

const notes=z.object({surprise_id:idSchema});
const eventSchema=z.object({
 payload:z.object({
   payment:z.object({entity:z.object({
     id:paymentId,order_id:orderId,status:z.literal("captured"),amount:z.number().int(),
     currency:z.literal("INR"),notes:z.unknown()
   })}),
   order:z.object({entity:z.object({
     id:orderId,status:z.literal("paid"),amount:z.number().int(),currency:z.literal("INR"),notes
   })}).optional()
 })
});
export async function POST(request:Request){
 return handle(async()=>{
   if(Number(request.headers.get("content-length"))>262144)fail("Too large",413);
   if(!request.body)fail();
   let size=0;
   const limited=request.body.pipeThrough(new TransformStream<Uint8Array,Uint8Array>({
     transform(chunk,controller){
       size+=chunk.byteLength;
       if(size>262144)fail("Too large",413);
       controller.enqueue(chunk);
     }
   }));
   const raw=await new Request(request.url,{method:"POST",body:limited,duplex:"half"} as RequestInit).text();
   if(!verified(raw,request.headers.get("x-razorpay-signature"),process.env.RAZORPAY_WEBHOOK_SECRET))fail();
   const body=JSON.parse(raw);
   const {event}=z.object({event:z.string()}).parse(body);
   const ok=()=>Response.json({ok:true});
   if(!["payment.captured","order.paid"].includes(event))return ok();
   const {payload}=eventSchema.parse(body);
   const p=payload.payment.entity,o=payload.order?.entity;
   if(p.amount!==price()||(event==="order.paid"&&!o)||(o&&(o.id!==p.order_id||o.amount!==p.amount)))fail();
   const metadata=notes.safeParse(p.notes);
   const id=o?.notes.surprise_id??metadata.data?.surprise_id??
     notes.parse((await gateway().orders.fetch(p.order_id)).notes).surprise_id;
   if(metadata.success&&metadata.data.surprise_id!==id)fail();
   const {error}=await db().from("surprises").update({
     paid:true,paid_at:new Date().toISOString(),razorpay_payment_id:p.id
   }).eq("id",id).eq("razorpay_order_id",p.order_id).eq("paid",false);
   if(error)throw error;
   return ok();
 });
}

