"use client";
import {useEffect,useState} from "react";
export function Checkout({id,paid}:{id:string;paid:boolean}){
 const [link,setLink]=useState("");
 const [label,setLabel]=useState("Copy");
 useEffect(()=>{function init(){setLink(location.origin+"/s/"+id)}init()},[id]);
 if(!paid)return <button disabled className="pill">Unlock your private link</button>;
 return <div className="grid gap-3"><input aria-label="Private link" className="rounded-xl bg-white p-4" readOnly value={link} onFocus={e=>e.target.select()}/>
 <button className="pill" onClick={async()=>{try{await navigator.clipboard.writeText(link);setLabel("Copied!")}catch{setLabel("Select the link to copy it")}}}>{label}</button>
 <a className="p-4 underline" href={"https://wa.me/?text="+encodeURIComponent("A little birthday surprise for you 💛 "+link)}>Share on WhatsApp</a></div>
}
