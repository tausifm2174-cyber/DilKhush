import {BalloonsScene} from "@/components/player/scenes/BalloonsScene";
import type {ComponentType} from "react";
import type {SurpriseData} from "../types";
import {CakeScene} from "@/components/player/scenes/CakeScene";
export type SceneProps={data:SurpriseData;onNext:()=>void};
type Scene={id:string;Component:ComponentType<SceneProps>;shouldShow?:(data:SurpriseData)=>boolean};
export const birthday:Scene[]=[
 {id:"cake",Component:CakeScene},
 {id:"balloons",Component:BalloonsScene},
];

