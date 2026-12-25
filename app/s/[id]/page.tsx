import Loading from "@/app/loading";
import {Suspense} from "react";
import {notFound} from "next/navigation";
import {Player} from "@/components/player/Player";
import {db,idSchema,getSurpriseWithSignedPhotos} from "@/lib/supabase-server";
import {SUPPORT_EMAIL} from "@/lib/brand";

export const metadata={title:"Someone made you a surprise",robots:{index:false,follow:false},referrer:"no-referrer" as const};
export default function Share({params}:PageProps<"/s/[id]">){
 return <Suspense fallback={<Loading/>}><Content params={params}/></Suspense>
}
async function Content({params}:{params:Promise<{id:string}>}){
 const {id}=await params;
 if(!idSchema.safeParse(id).success)notFound();
 const {data:row,error}=await db().from("surprises").select("paid").eq("id",id).maybeSingle();
 if(error)throw Error("Unable to load this surprise.");
 if(!row)notFound();
 if(!row.paid)return <p className="p-8">This surprise isn’t unlocked yet. Please check back soon.</p>;
 const data=await getSurpriseWithSignedPhotos(id);
 if(!data)notFound();
 return <main><Player data={data}/>
 <a className="block p-5 text-center text-sm underline" href={"mailto:"+SUPPORT_EMAIL+"?subject=Report%20"+id}>Report this page</a></main>
}


