"use client";
import {startTransition} from "react";
export default function ErrorPage({retry}:{retry:()=>void}){
 return <main className="p-8 text-center"><h1 className="mb-6 font-serif text-2xl">We couldn’t open this page. Please try again.</h1>
 <button className="pill" onClick={()=>startTransition(retry)}>Try again</button></main>
}
