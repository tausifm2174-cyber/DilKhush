"use client";
import {useEffect,useState} from "react";
import {saveSurprise} from "./save";
import {useRouter} from "next/navigation";
import Link from "next/link";
import {z} from "zod";
import {BRAND_NAME} from "@/lib/brand";
import {surpriseSchema as schema,type SurpriseData} from "@/lib/types";
import {Audience,Names,Cake,Messages,Letter} from "./steps";
import {Photos} from "./Photos";
import "./wizard.css";

const initial:SurpriseData={template:"birthday-candles",audience:"partner",relation:"",recipientName:"",senderName:"",cake:"chocolate",balloons:[""],photos:[],letter:""};
const draft=schema.extend({relation:z.string(),recipientName:z.string(),senderName:z.string(),age:z.number().optional(),balloons:z.array(z.string()).min(1).max(6),photos:z.array(schema.shape.photos.element.extend({path:z.string().startsWith("data:image/jpeg;base64,")})).max(5)});
const steps=[
 ["Who’s celebrating?",Audience,schema.pick({audience:true,relation:true}),"Choose how you know them."],
 ["A little about you both",Names,schema.pick({recipientName:true,senderName:true,age:true}),"Enter both names and leave age blank or choose a whole number from 1 to 120."],
 ["Pick their cake",Cake,schema.pick({cake:true}),"Choose a flavour."],
 ["Fill their balloons",Messages,schema.pick({balloons:true}),"Write something in every balloon or remove the empty ones."],
 ["Favourite memories",Photos,schema.pick({photos:true}),"Please check your photos and captions."],
 ["Write from the heart",Letter,schema.pick({letter:true}),"Keep your letter under 1,201 characters."],
] as const;
const key="birthday-draft-v1";
export function Wizard(){
 const router=useRouter();
 const [data,setData]=useState(initial);
 const [index,setIndex]=useState(0);
 const [ready,setReady]=useState(false);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 const [warning,setWarning]=useState("");
 useEffect(()=>{
   function restore(){
     try{
       const saved=localStorage.getItem(key);
       if(saved){
         const value=z.object({data:draft,index:z.number().int().min(0).max(5)}).parse(JSON.parse(saved));
         setData(value.data);setIndex(value.index);
       }
     }catch{setWarning("This browser couldn’t restore your draft.")}
     setReady(true);
   }
   restore();
 },[]);
 function save(next:SurpriseData,i:number){
   setError("");setData(next);setIndex(i);
   try{localStorage.setItem(key,JSON.stringify({data:next,index:i}));setWarning("")}
   catch{setWarning("Your draft won’t survive a reload. Keep this tab open.")}
   if(i!==index)window.scrollTo(0,0);
 }
 const [title,Step,check,message]=steps[index];
 async function advance(){
   if(!check.safeParse(data).success)return setError(message);
   if(index<5)return save(data,index+1);
   const valid=schema.safeParse(data);
   if(!valid.success)return setError("Please check the earlier steps.");
   setBusy(true);
   try{
     const id=await saveSurprise(valid.data);
     router.push("/preview/"+id);
   }catch(e){setError(e instanceof Error?e.message:"Please try again.");setBusy(false)}
 }
 if(!ready)return <p className="p-8">Opening your draft…</p>;
 return <main className="wizard">
 <Link href="/" className="font-serif text-xl">{BRAND_NAME}</Link>
 <p>Birthday · Step {index+1} of 6</p>
 <progress aria-label="Birthday surprise" value={index+1} max={6}/>
 <h1 className="font-serif text-3xl">{title}</h1>
 {warning&&<p role="status">{warning}</p>}
 <Step data={data} update={change=>save({...data,...change},index)} busy={busy} setBusy={setBusy}/>
 {error&&<p role="alert">{error}</p>}
 <nav>{index>0&&<button disabled={busy} onClick={()=>save(data,index-1)}>Back</button>}
 <button className="next" disabled={busy} onClick={advance}>{index===5?"Preview my surprise":index===4&&!data.photos.length?"Do this later":"Next"}</button></nav>
 </main>
}


