import {createContext,useRef,useState,useEffect,type ReactNode} from "react";

export const AudioContext=createContext({muted:false,pop:()=>{}});
export function AudioProvider({children}:{children:ReactNode}){
 const track=useRef<HTMLAudioElement|null>(null);
 const [muted,setMuted]=useState(false);
 function start(){
   if(track.current || muted)return;
   const song=track.current=new Audio("/audio/bg.mp3");
   song.loop=true;
   song.play().catch(()=>{});
 }
 useEffect(()=>()=>{track.current?.pause();track.current=null},[]);
 function toggle(){
   if(track.current) track.current.muted=!muted;
   setMuted(!muted);
 }
 function pop(){if(!muted)new Audio("/audio/pop.mp3").play().catch(()=>{})}
 return <AudioContext.Provider value={{muted,pop}}>
 <div className="stage" onClickCapture={start}>
 <button className="sound" onClick={toggle} aria-label={muted?"Unmute music":"Mute music"}>
 <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
 <path d="M3 9h4l6-5v16l-6-5H3Z"/><path d={muted?"M16 9l6 6m0-6-6 6":"M16 8q4 4 0 8m3-11q6 7 0 14"}/></svg></button>
 {children}</div></AudioContext.Provider>
}
