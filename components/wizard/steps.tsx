import type {SurpriseData} from "@/lib/types";

export type Fields={data:SurpriseData;update:(change:Partial<SurpriseData>)=>void};
const relations={
 partner:["Girlfriend","Boyfriend","Wife","Husband"],
 family:["Mother","Father","Sister","Brother","Daughter","Son"],
 friend:["Best friend","Childhood friend","Close friend","Classmate"],
};
export function Audience({data,update}:Fields){
 return <>
 <div>{(["partner","family","friend"] as const).map(a=>
 <button key={a} aria-pressed={data.audience===a} onClick={()=>update({audience:a,relation:""})}>{a[0].toUpperCase()+a.slice(1)}</button>)}</div>
 <p>They’re my…</p>
 <div>{relations[data.audience].map(r=><button key={r} aria-pressed={data.relation===r} onClick={()=>update({relation:r})}>{r}</button>)}</div>
 </>
}
export function Names({data,update}:Fields){
 return <>
 <label>Their name<input maxLength={30} value={data.recipientName} onChange={e=>update({recipientName:e.target.value})}/></label>
 <label>Your name<input maxLength={30} value={data.senderName} onChange={e=>update({senderName:e.target.value})}/></label>
 <label>Age on this birthday (optional)<input type="number" inputMode="numeric" min={1} max={120} value={data.age??""} onChange={e=>update({age:e.target.value?Number(e.target.value):undefined})}/></label>
 </>
}
export function Cake({data,update}:Fields){
 return <div className="grid">{(["chocolate","strawberry","vanilla"] as const).map((c,i)=>
 <button key={c} aria-pressed={data.cake===c} onClick={()=>update({cake:c})} className="h-20 text-left capitalize"><span className="mr-4 text-3xl">{["🍫","🍓","🍦"][i]}</span>{c}</button>)}</div>
}
const notes=["You make even a bus ride feel like a trip.","I love how you remember the tiny details.","You’re my favourite person to share snacks with.","Your voice makes a hard day easier.","You always know when I need a silly joke.","I’m proud of the quiet ways you’ve grown.","I hope today feels like a big hug.","Here’s to another year of our little traditions."];
export function Messages({data:{balloons},update}:Fields){
 function set(i:number,text:string){
   const copy=[...balloons];copy[i]=text;update({balloons:copy});
 }
 const empty=balloons.findIndex(b=>!b.trim());
 return <>
 {balloons.map((b,i)=><div key={i} className="flex items-center gap-1">
 <textarea aria-label={"Balloon "+(i+1)} placeholder={"Message "+(i+1)} maxLength={120} value={b} onChange={e=>set(i,e.target.value)}/>
 {balloons.length>1&&<button aria-label={"Remove balloon "+(i+1)} onClick={()=>update({balloons:balloons.filter((_,j)=>i!==j)})}>×</button>}</div>)}
 {balloons.length<6&&<button onClick={()=>set(balloons.length,"")}>+ Add balloon</button>}
 <p>Tap a thought to use it</p>
 {notes.map(n=><button key={n} disabled={empty<0&&balloons.length===6} onClick={()=>set(empty<0?balloons.length:empty,n)}>{n}</button>)}
 </>
}
export function Letter({data:{letter},update}:Fields){
 return <>
 <label>Your letter<textarea rows={8} maxLength={1200} value={letter} onChange={e=>update({letter:e.target.value})}/></label>
 <p>{letter.length} / 1200</p>
 <p>Need a first line?</p>
 {["If today could last a little longer,","I still smile when I think of","One thing I forget to tell you is","For your next trip around the sun, I wish you"].map(t=>
 <button key={t} disabled={letter.length+t.length+1>1200} onClick={()=>update({letter:letter+t+" "})}>{t}</button>)}
 </>
}
