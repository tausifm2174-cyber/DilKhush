import {useEffect,useState} from "react";
import {useReducedMotion} from "framer-motion";
import type {SceneProps} from "@/lib/templates/birthday-candles";

export function LetterScene({data,onNext}:SceneProps){
 const [open,setOpen]=useState(false);
 const [done,setDone]=useState(false);
 const reduced=useReducedMotion();
 useEffect(()=>{
   if(!open||done)return;
   const timer=setTimeout(()=>setDone(true),3600);
   return ()=>clearTimeout(timer);
 },[open,done]);
 return <>
 <h1>A letter for you</h1>
 <div className={"envelope "+(open?"open":"")}>
 {!open&&<button className="seal" aria-label="Open your letter" onClick={()=>{setOpen(true);setDone(!!reduced)}}>♥</button>}
 {open&&<article tabIndex={0} aria-label="Birthday letter" className={done?"paper shown":"paper"}>
 {data.letter.split(/(\s+)/).map((word,i,all)=><span key={i} style={{animationDelay:(.9+i/all.length*2.3)+"s"}}>{word}</span>)}
 <p>– {data.senderName}</p></article>}
 </div>
 {!open?<p>Tap the seal to open</p>:done?<button className="pill" onClick={onNext}>Keep going</button>:<button className="pill" onClick={()=>setDone(true)}>Skip animation</button>}
 </>
}
