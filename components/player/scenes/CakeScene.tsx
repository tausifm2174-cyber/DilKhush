import {useEffect,useState} from "react";
import confetti from "canvas-confetti";
import type {SceneProps} from "@/lib/templates/birthday-candles";
import {useReducedMotion} from "framer-motion";

export function CakeScene({data,onNext}:SceneProps){
 const [asset,setAsset]=useState(false);
 useEffect(()=>{
   const image=new Image();
   image.onload=()=>setAsset(true);
   image.src="/images/cake-"+data.cake+".png";
   return ()=>{image.onload=null};
 },[data.cake]);
 const [lit,setLit]=useState(0);
 const [out,setOut]=useState(false);
 const reduced=useReducedMotion();
 useEffect(()=>{
   if(out)return;
   const timers=[1,2,3].map(i=>setTimeout(()=>setLit(i),reduced?0:i*550));
   return ()=>timers.forEach(clearTimeout);
 },[reduced,out]);
 useEffect(()=>{
   if(!out)return;
   const timer=setTimeout(onNext,1500);
   return ()=>clearTimeout(timer);
 },[out,onNext]);
 function blow(){
   setOut(true);
   if(!reduced)void confetti({particleCount:80,spread:85,origin:{x:.5,y:.56},disableForReducedMotion:true});
 }
 return <>
 <p className="eyebrow">✦　Birthday wishes　✦</p>
 <h1>Make a wish,<br/>{data.recipientName}</h1>
 <div className={"dessert "+data.cake+(asset?" loaded":"")} role="img" aria-label={data.cake+" birthday cake"}>
 {!asset&&<div className="icing"/>}
 <div className="candles">{[1,2,3].map(i=><i key={i}>{!out&&i<=lit&&<b/>}</i>)}</div>
 </div>
 <div className="h-14" aria-live="polite">{out?"Wish sent ✦":lit===3?<button className="pill" onClick={blow}>Blow out the candles</button>:"Lighting the candles…"}</div>
 </>
}

