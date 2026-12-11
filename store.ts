'use client';
import {useCallback,useEffect,useState} from 'react';
import {Lang} from './i18n';
import {Item} from './wiki';
export interface S{lang:Lang;theme:'auto'|'light'|'dark';size:number;name:string;interests:string[];fav:Item[];marks:Item[];history:Item[];read:string[]}
export const key=(i:{lang:string;title:string})=>i.lang+':'+i.title;
const def:S={lang:'uk',theme:'auto',size:18,name:'',interests:[],fav:[],marks:[],history:[],read:[]};
const KEY='znannya-v1';
export function useStore(){
 const[s,set]=useState<S>(def);const[ready,setReady]=useState(false);
 useEffect(()=>{try{const r=localStorage.getItem(KEY);if(r)set({...def,...JSON.parse(r)})}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}},[s,ready]);
 const up=useCallback((p:Partial<S>)=>set(x=>({...x,...p})),[]);
 const reset=useCallback(()=>set(def),[]);
 return{s,up,reset,ready};
}
