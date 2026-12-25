import {FinaleScene} from "@/components/player/scenes/FinaleScene";
import {PhotosScene} from "@/components/player/scenes/PhotosScene";
import {LetterScene} from "@/components/player/scenes/LetterScene";
import {BalloonsScene} from "@/components/player/scenes/BalloonsScene";
import type {ComponentType} from "react";
import type {SurpriseData} from "../types";
import {CakeScene} from "@/components/player/scenes/CakeScene";
export type SceneProps={data:SurpriseData;onNext:()=>void};
type Scene={id:string;Component:ComponentType<SceneProps>;shouldShow?:(data:SurpriseData)=>boolean};
export const birthday:Scene[]=[
 {id:"cake",Component:CakeScene},
 {id:"balloons",Component:BalloonsScene},
 {id:"photos",Component:PhotosScene,shouldShow:data=>data.photos.length>0}, {id:"letter",Component:LetterScene},
 {id:"finale",Component:FinaleScene},
];



