import type {SurpriseData} from "@/lib/types";
async function send(url:string,body:unknown,method="POST"){
 const options=body instanceof Blob?{body}:{headers:{"Content-Type":"application/json"},body:JSON.stringify(body)};
 const response=await fetch(url,{method,...options});
 const result=await response.json();
 if(!response.ok)throw Error(result.message);
 return result;
}
export async function saveSurprise(data:SurpriseData,id?:string,paid=false){
 const base="/api/surprises";
 const clean={...data,photos:[]};
 const target:string=id??(await send(base,clean)).id;
 const url=base+"/"+target;
 const photos=[];
 const payload=(items:SurpriseData["photos"])=>paid?{photos:items}:{...data,photos:items};
 const existing=data.photos.filter(p=>!p.path.startsWith("data:"));
 if(id)await send(url,payload(existing),"PATCH");
 for(const photo of data.photos){
   let path=photo.path;
   if(path.startsWith("data:")){
     const file=await (await fetch(path)).blob();
     path=(await send(url+"/photos",file)).path;
   }
   photos.push({...photo,path});
 }
 if(photos.length)await send(url,payload(photos),"PATCH");
 return target;
}
