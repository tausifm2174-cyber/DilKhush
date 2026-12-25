import {useState,useEffect} from "react";
import {useReducedMotion} from "framer-motion";
import confetti from "canvas-confetti";
import Link from "next/link";
import {BRAND_NAME} from "@/lib/brand";
import type {SceneProps} from "@/lib/templates/birthday-candles";
import "./finale.css";

function ordinal(age:number){
 const last=age%100;
 return age+(last>=11&&last<=13?"th":(["th","st","nd","rd"][age%10]??"th"));
}
export function FinaleScene({data,onNext}:SceneProps){
 const [bear,setBear]=useState("/images/bear.png");
 useEffect(()=>{
   const image=new Image();
   image.onerror=()=>setBear("/images/samples/hug.svg");
   image.src="/images/bear.png";
   return ()=>{image.onerror=null};
 },[]);
 const reduced=useReducedMotion();
 useEffect(()=>{
   if(reduced)return;
   const interval=setInterval(()=>{
     void confetti({particleCount:4,angle:270,spread:100,startVelocity:9,ticks:110,
       origin:{x:.5+(Math.random()-.5)*Math.min(1,380/window.innerWidth),y:0},disableForReducedMotion:true});
   },180);
   const stop=setTimeout(()=>clearInterval(interval),6000);
   return ()=>{clearTimeout(stop);clearInterval(interval)};
 },[reduced]);
 return <>
 <p className="eyebrow">✦ {data.age?ordinal(data.age)+" birthday":"A day for you"} ✦</p>
 <h1>Happy Birthday, {data.recipientName}!</h1>
 <div className="bear" style={{backgroundImage:"url("+bear+")"}} role="img" aria-label="A bear holding a heart"/>
 <p>With love from {data.senderName}</p>
 <button className="pill" onClick={onNext}>Watch again</button>
 <Link className="p-3 underline" href="/">Create your own</Link>
 <Link className="p-4 text-xs" href="/">Made with {BRAND_NAME}</Link>
 </>
}

