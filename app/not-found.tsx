import Link from "next/link";
export default function Missing(){
 return <main className="p-8 text-center"><h1 className="font-serif text-3xl">We couldn’t find that page</h1>
 <p className="my-6">Please check that you have the whole link.</p><Link className="underline" href="/">Go home</Link></main>
}
