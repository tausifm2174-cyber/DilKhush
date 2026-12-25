import Loading from "@/app/loading";
import {Suspense} from "react";
import Link from "next/link";
import {Player} from "@/components/player/Player";
import {getSurpriseWithSignedPhotos,owner} from "@/lib/supabase-server";
import {Checkout} from "@/components/Checkout";

export const metadata={robots:{index:false,follow:false},title:"Your private preview"};
export default function Preview({params}:PageProps<"/preview/[id]">){
 return <Suspense fallback={<Loading/>}><Content params={params}/></Suspense>
}
async function Content({params}:{params:Promise<{id:string}>}){
 const {id}=await params;
 const row=await owner(id);
 const data=row&&await getSurpriseWithSignedPhotos(id,true);
 if(!data)return <p className="p-8">This preview isn’t available. Try the browser where you made it.</p>;
 return <main>
 <Player data={data}/>
 <section className="mx-auto max-w-lg space-y-4 p-6 text-center">
 {!row.paid&&<><h2 className="font-serif text-2xl">One payment · {process.env.NEXT_PUBLIC_PRICE_DISPLAY||"Price unavailable"}</h2>
 <p>You can edit photos after payment</p></>}
 <Checkout id={id} paid={row.paid}/>
 <Link href={"/create/birthday?edit="+id} className="inline-block p-4 underline">{row.paid?"Edit photos":"Edit"}</Link>
 </section></main>
}


