"use client";
import {useState} from "react";
import {AnimatePresence,motion,useReducedMotion} from "framer-motion";
import {PhoneFrame} from "../PhoneFrame";
import {AudioProvider} from "./AudioProvider";
import {birthday} from "@/lib/templates/birthday-candles";
import type {SurpriseData} from "@/lib/types";
import "./player.css";

const templates:Record<string,typeof birthday>={"birthday-candles":birthday};
export function Player({data,startAt=0}:{data:SurpriseData;startAt?:number}){
 const scenes=templates[data.template].filter(s=>!s.shouldShow||s.shouldShow(data));
 const [index,setIndex]=useState(scenes[startAt]?startAt:0);
 const [round,setRound]=useState(0);
 const reduced=useReducedMotion();
 const {Component,id}=scenes[index];
 function next(){
   if(index===scenes.length-1){setRound(r=>r+1);setIndex(0)}
   else setIndex(index+1);
 }
 return <PhoneFrame><AudioProvider>
 <div className="steps" role="img" aria-label={`Scene ${index+1} of ${scenes.length}`}>
 {scenes.map((s,i)=><i key={s.id} aria-current={i===index?"step":undefined}/>)}</div>
 <AnimatePresence mode="wait">
 <motion.section tabIndex={-1} aria-label={id} onAnimationComplete={()=>{if(document.activeElement===document.body)document.querySelector<HTMLElement>(".scene")?.focus({preventScroll:true})}} className={"scene "+id} key={round+id} initial={reduced?false:{opacity:0,y:12}}
 animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:-12}} transition={{duration:reduced?0:.32}}>
 <Component data={data} onNext={next}/>
 </motion.section></AnimatePresence>
 </AudioProvider></PhoneFrame>
}

