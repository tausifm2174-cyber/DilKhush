import type {SurpriseData} from "@/lib/types";
async function send(url:string,body:unknown,method="POST"){
 const options=body instanceof Blob?{body}:{headers:{"Content-Type":"application/json"},body:JSON.stringify(body)};
 const response=await fetch(url,{method,...options});
 const result=await response.json();
 if(!response.ok)throw Error(result.message);
 return result;
}
export async function saveSurprise(data:SurpriseData,id?:string,paid=false,stored=0){
 const base="/api/surprises";
 const clean={...data,photos:[]};
 const target:string=id??(await send(base,clean)).id;
 const url=base+"/"+target;
 const photos=[];
 const payload=(items:SurpriseData["photos"])=>paid?{photos:items}:{...data,photos:items};
 const additions=data.photos.filter(p=>p.path.startsWith("data:")).length;
 if(stored+additions>5)throw Error("Save the removal first, then reopen Edit photos to add your new photo.");
 for(const photo of data.photos){
   let path=photo.path;
   if(path.startsWith("data:")){
     const file=await (await fetch(path)).blob();
     path=(await send(url+"/photos",file)).path;
   }
   photos.push({...photo,path});
 }
 if(id||photos.length)await send(url,payload(photos),"PATCH");
 return target;
}

