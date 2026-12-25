import Loading from "@/app/loading";
import {Suspense} from "react";
import {Wizard} from "@/components/wizard/Wizard";
import {owner,getSurpriseWithSignedPhotos} from "@/lib/supabase-server";

export const metadata={robots:{index:false}};
export default function Create({searchParams}:PageProps<"/create/birthday">){
 return <Suspense fallback={<Loading/>}><Editor search={searchParams}/></Suspense>
}
async function Editor({search}:{search:PageProps<"/create/birthday">["searchParams"]}){
 const {edit}=await search;
 if(!edit)return <Wizard/>;
 const id=typeof edit==="string"?edit:"";
 const row=await owner(id);
 const signed=row&&await getSurpriseWithSignedPhotos(id,true);
 if(!signed)return <p className="p-8">This preview isn’t available.</p>;
 return <Wizard key={id} edit={{id,paid:row.paid,data:signed,paths:row.data.photos.map(p=>p.path)}}/>;
}

