declare module "canvas-confetti" {
 export default function confetti(options:{particleCount:number;origin:{x:number;y:number};spread:number;disableForReducedMotion:boolean;startVelocity?:number;angle?:number;ticks?:number}):Promise<null>|null;
}
