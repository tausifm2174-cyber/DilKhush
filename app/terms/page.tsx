import {Policy} from "@/components/Policy";
import Link from "next/link";
export const metadata={title:"Terms"};
export default function Terms(){return <Policy title="Terms of use">
 <p>Preview your card for free. Check names, spelling and photos before paying. A single payment through Razorpay unlocks one private link after confirmation. There is no subscription. You can update photos after payment.</p>
 <p>Use your own material or get permission. You keep your rights and allow us to store and display the material to provide your card. You must have authority to make the purchase.</p>
 <p>Never use a card to harass, threaten, impersonate or defraud anyone. Do not share unlawful, harmful or private material without consent. We may restrict abusive links and investigate reports.</p>
 <p>Keep the link safe and save a copy. Anyone who receives it can open it. Keep the original browser and its cookies to manage the card. Availability can be interrupted during repairs.</p>
 <Link href="/refund" className="underline">Read the refund policy</Link>
 </Policy>}
