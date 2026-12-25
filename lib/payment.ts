import "server-only";
import {createHmac,timingSafeEqual} from "node:crypto";
import {z} from "zod";
import Razorpay from "razorpay";

export const orderId=z.string().regex(/^order_[a-zA-Z0-9]{1,64}$/);
export const paymentId=z.string().regex(/^pay_[a-zA-Z0-9]{1,64}$/);
export function price(){
 const amount=Number(process.env.PRICE_PAISE);
 if(!Number.isSafeInteger(amount)||amount<100)throw Error("Invalid price");
 return amount;
}
export function gateway(){
 const key_id=process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
 const key_secret=process.env.RAZORPAY_KEY_SECRET;
 if(!key_id||!key_secret)throw Error("Checkout unavailable");
 return new Razorpay({key_id,key_secret});
}
export function verified(raw:string,signature:unknown,secret?:string){
 if(!secret)throw Error("Verification unavailable");
 const hex=z.string().regex(/^[a-f0-9]{64}$/i).safeParse(signature);
 if(!hex.success)return false;
 const expected=createHmac("sha256",secret).update(raw).digest();
 return timingSafeEqual(expected,Buffer.from(hex.data,"hex"));
}
