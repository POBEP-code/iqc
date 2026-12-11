'use client';
import {useCallback,useEffect,useState} from 'react';
import {LANGS,Lang} from './i18n';
import {Item} from './wiki';
export interface S{lang:Lang;theme:'auto'|'light'|'dark';size:number;name:string;interests:string[];fav:Item[];marks:Item[];history:Item[];read:string[]}
export const key=(i:{lang:string;title:string})=>i.lang+':'+i.title;
const uniq=(a:Item[]|undefined)=>{const seen=new Set<string>();return(Array.isArray(a)?a:[]).filter(i=>i&&i.title&&!seen.has(key(i))&&seen.add(key(i)))};
const def:S={lang:'uk',theme:'auto',size:18,name:'',interests:[],fav:[],marks:[],history:[],read:[]};
const KEY='znannya-v1';
export function useStore(){
 const[s,set]=useState<S>(def);const[ready,setReady]=useState(false);
 useEffect(()=>{try{const r=localStorage.getItem(KEY);if(r){const o={...def,...JSON.parse(r)};if(!LANGS.includes(o.lang))o.lang='uk';const ok=(a:Item[])=>uniq(a).filter(i=>LANGS.includes(i.lang));o.fav=ok(o.fav);o.marks=ok(o.marks);o.history=ok(o.history);o.read=(Array.isArray(o.read)?o.read:[]).filter((x:string)=>LANGS.some(l=>x.startsWith(l+':')));set(o)}}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}},[s,ready]);
 const up=useCallback((p:Partial<S>)=>set(x=>({...x,...p})),[]);
 const toggle=useCallback((f:'fav'|'marks',it:Item,force?:boolean)=>set(x=>{
  const id=key(it);const has=x[f].some(y=>key(y)===id);const want=force??!has;if(want===has)return x;
  return{...x,[f]:want?[{title:it.title,lang:it.lang,cat:it.cat,img:it.img},...x[f]]:x[f].filter(y=>key(y)!==id)};
 }),[]);
 const reset=useCallback(()=>set(def),[]);
 return{s,up,reset,toggle,ready};
}
