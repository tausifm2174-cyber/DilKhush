import "server-only";
import {createHmac} from "node:crypto";
import {isIP} from "node:net";
import {db} from "./supabase-server";

const limits={
 create:[12,3600],upload:[30,600],order:[8,600],status:[90,60],edit:[30,600],verify:[15,600]
} as const;

export async function limit(req:Request,route:keyof typeof limits){
 // Netlify supplies this header. Never use a client-supplied forwarding chain.
 const header=req.headers.get("x-nf-client-connection-ip")??"";
 const ip=process.env.TRUST_NETLIFY_IP==="true"&&isIP(header)?header:"shared";
 const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!key)throw Error("Storage unavailable");
 const hash=createHmac("sha256",key).update("request-window:"+ip).digest("hex");
 const [max,seconds]=limits[route];
 const {data,error}=await db().rpc("take_request",{
   p_hash:hash,p_route:route,p_seconds:seconds,p_max:max
 });
 if(error)throw error;
 if(data!==true){
   const wait=seconds-Math.floor(Date.now()/1000)%seconds;
   throw Response.json({message:"That’s a lot of requests. Please take a break and try again soon."},
     {status:429,headers:{"Retry-After":String(wait),"Cache-Control":"no-store"}});
 }
}

