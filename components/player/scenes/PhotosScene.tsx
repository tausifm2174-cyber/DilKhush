import Image from "next/image";
import {useEffect,useRef,useState} from "react";
import type {SceneProps} from "@/lib/templates/birthday-candles";
import "./memories.css";

export function PhotosScene({data:{photos},onNext}:SceneProps){
 const album=useRef<HTMLDivElement>(null);
 const [current,setCurrent]=useState(0);
 const [ready,setReady]=useState(photos.length===1);
 useEffect(()=>{
   const timer=setTimeout(()=>setReady(true),3000);
   return ()=>clearTimeout(timer);
 },[]);
 return <>
 <h1>Remember these?</h1>
 <div className="album" ref={album} onScroll={e=>{
   const el=e.currentTarget;
   const index=Math.round(el.scrollLeft/el.clientWidth);
   setCurrent(index);
   if(index===photos.length-1)setReady(true);
 }}>
 {photos.map(({path,caption},i)=><figure key={i}>
 <div><Image unoptimized width={480} height={480} src={path} alt={"Memory "+(i+1)}/>
 <figcaption>{caption}</figcaption></div></figure>)}
 </div>
 <div className="flex">{photos.map((_,i)=><button key={i} aria-label={"Photo "+(i+1)} aria-current={current===i} className="size-12" onClick={()=>album.current?.scrollTo({left:i*album.current.clientWidth})}>{current===i?"●":"○"}</button>)}</div>
 <div className="h-14">{ready&&<button className="pill" onClick={onNext}>Keep going</button>}</div>
 </>
}
