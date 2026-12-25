import Image from "next/image";
import {useState} from "react";
import type {Fields} from "./steps";

async function resize(file:File){
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>8*1024*1024)throw Error();
 const img=await createImageBitmap(file);
 try{
   const canvas=document.createElement("canvas");
   canvas.width=Math.min(img.width,1200);
   canvas.height=Math.max(1,Math.round(img.height*canvas.width/img.width));
   if(canvas.height>12000)throw Error();
   const ctx=canvas.getContext("2d")!;
   ctx.fillStyle="white";ctx.fillRect(0,0,canvas.width,canvas.height);
   ctx.drawImage(img,0,0,canvas.width,canvas.height);
   const path=canvas.toDataURL("image/jpeg",.8);
   if(!path.startsWith("data:image/jpeg;")||path.length>2796200)throw Error();
   return {path,caption:""};
 }finally{img.close()}
}
export function Photos({data:{photos},update,busy,setBusy}:Fields&{busy:boolean;setBusy:(v:boolean)=>void}){
 const [error,setError]=useState("");
 async function add(files:File[]){
   if(files.length+photos.length>5)return setError("Choose up to five photos in total.");
   setError("");setBusy(true);
   try{
     const next=[...photos];
     for(const file of files)next.push(await resize(file));
     update({photos:next});
   }catch{setError("Try a smaller JPG, PNG or WebP under 8 MB. Each resized photo must fit in 2 MB.")}
   finally{setBusy(false)}
 }
 return <>
 <label>Choose up to 5 photos (8 MB each)
 <input type="file" disabled={busy||photos.length>=5} accept="image/jpeg,image/png,image/webp" multiple onChange={e=>{void add(Array.from(e.target.files??[]));e.target.value=""}}/></label>
 {busy&&<p>Preparing photos…</p>}{error&&<p role="alert">{error}</p>}
 {photos.map(({path,caption},i)=><div key={i}>
 <Image unoptimized alt={"Photo "+(i+1)} src={path} width={120} height={120}/>
 <label>Caption {i+1}<input disabled={busy} maxLength={60} value={caption} onChange={e=>update({photos:photos.map((p,j)=>i===j?{path,caption:e.target.value}:p)})}/></label>
 <button disabled={busy} onClick={()=>update({photos:photos.filter((_,j)=>i!==j)})}>Remove photo</button>
 </div>)}
 </>
}
