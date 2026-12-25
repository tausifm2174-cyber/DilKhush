import {useRef,useEffect,useState} from "react";
import {useRouter} from "next/navigation";
import {BRAND_NAME} from "@/lib/brand";

type CheckoutConstructor=new (options:Record<string,unknown>)=>{open:()=>void};
declare global {interface Window {Razorpay?:CheckoutConstructor}}
async function load(){
 if(!window.Razorpay)await new Promise<void>((resolve,reject)=>{
   const script=document.createElement("script");
   script.src="https://checkout.razorpay.com/v1/checkout.js";
   script.onload=()=>resolve();script.onerror=reject;document.head.append(script);
 });
 if(!window.Razorpay)throw Error();
 return window.Razorpay;
}
export function Pay({id}:{id:string}){
 const router=useRouter();
 const [message,setMessage]=useState("");
 const [busy,setBusy]=useState(false);
 const active=useRef(true);
 useEffect(()=>{active.current=true;return ()=>{active.current=false}},[]);
 const base="/api/surprises/"+id;
 function post(route:string,data:unknown){
   return fetch(base+route,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
 }
 async function confirmPayment(result:unknown){
   setMessage("Confirming your payment...");
   void post("/verify",result).catch(()=>{});
   const end=Date.now()+60000;
   while(active.current&&Date.now()<end){
     await new Promise(r=>setTimeout(r,2000));
     if(!active.current)return;
     try{
       const status=await fetch(base+"/status",{cache:"no-store",signal:AbortSignal.timeout(3500)});
       if(status.ok&&(await status.json()).paid){router.refresh();return}
     }catch{ /* Retry while the webhook arrives. */ }
   }
   setMessage("Still waiting for confirmation. Refresh this page later. Please don’t pay again.");
 }
 async function checkout(){
   setBusy(true);setMessage("");
   try{
     const response=await post("/order",{});
     if(!response.ok)throw Error();
     const order=await response.json();
     const Razorpay=await load();
     new Razorpay({...order,currency:"INR",name:BRAND_NAME,handler:confirmPayment,
       modal:{ondismiss:()=>setBusy(false)}}).open();
   }catch{setBusy(false);setMessage("Checkout couldn’t open. Refresh the page and try again.")}
 }
 return <><button className="pill" disabled={busy} onClick={checkout}>Unlock your private link</button>
 <p role="status">{message}</p></>
}
