import Link from "next/link";
import type {ReactNode} from "react";
import {BRAND_NAME,SUPPORT_EMAIL} from "@/lib/brand";
export function Policy({title,children}:{title:string;children:ReactNode}){
 return <main className="mx-auto w-full max-w-2xl space-y-6 px-6 py-10 leading-7 wrap-anywhere">
 <Link href="/" className="font-serif text-xl">{BRAND_NAME}</Link>
 <h1 className="font-serif text-4xl">{title}</h1>
 <strong className="block text-rose-dark">DRAFT - to be reviewed by a qualified professional before launch</strong>
 <p>{BRAND_NAME} is operated by [YOUR NAME OR BUSINESS NAME - leave this placeholder for me to fill], India.</p>
 {children}
 <p>Questions, requests or concerns? Contact {SUPPORT_EMAIL?<a className="underline" href={"mailto:"+SUPPORT_EMAIL}>{SUPPORT_EMAIL}</a>:"[support email pending]"}.</p>
 </main>
}
