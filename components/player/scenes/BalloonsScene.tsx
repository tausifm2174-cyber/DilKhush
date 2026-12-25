import {useContext,useState} from "react";
import {motion,useReducedMotion} from "framer-motion";
import {AudioContext} from "../AudioProvider";
import type {SceneProps} from "@/lib/templates/birthday-candles";
import "./balloons.css";

const colors=["#ff7791","#fbb659","#65c9c1","#b49bf7","#80bfff","#ed8dc9"];
export function BalloonsScene({data:{balloons},onNext}:SceneProps){
 const [popped,setPopped]=useState<number[]>([]);
 const reduced=useReducedMotion();
 const audio=useContext(AudioContext);
 const done=popped.length===balloons.length;
 return <>
 <h1>Pop the balloons</h1>
 <p aria-live="polite">{popped.length} of {balloons.length} popped</p>
 <div className="bouquet" style={done?{position:"absolute",pointerEvents:"none"}:undefined}>
 {balloons.map((_,i)=>{
   const gone=popped.includes(i);
   return <motion.button key={i} aria-label={"Pop balloon "+(i+1)} disabled={gone}
    style={{color:colors[i]}}
    animate={gone?{opacity:0,scale:1.24}:reduced?{}:{y:[0,-9,0]}}
    transition={gone?{duration:reduced?0:.2}:{duration:2.1,delay:i*.21,repeat:Infinity}}
    onClick={()=>{audio.pop();setPopped(old=>[i,...old])}}>
    {gone&&<span/>}
   </motion.button>
 })}
 </div>
 <ol className="notes" aria-live="polite">
 {popped.map(i=><li key={i} style={{borderColor:colors[i]}}>{balloons[i]}</li>)}
 </ol>
 {done&&<button className="pill" onClick={onNext}>Keep going</button>}
 </>
}

