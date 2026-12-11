'use client';
import {useCallback,useEffect,useMemo,useRef,useState} from 'react';
import {CATS,Lang,T} from '@/lib/i18n';
import {S,key,useStore} from '@/lib/store';
import {Article,Item,article,feed,newest,search} from '@/lib/wiki';

function useAsync<X>(fn:()=>Promise<X>,deps:any[]){
 const[st,set]=useState<{d?:X;e?:boolean;l:boolean}>({l:true});const[n,setN]=useState(0);
 useEffect(()=>{let ok=true;set({l:true});fn().then(d=>ok&&set({d,l:false}),()=>ok&&set({e:true,l:false}));return()=>{ok=false}},[...deps,n]); // eslint-disable-line
 return{...st,retry:()=>setN(x=>x+1)};
}
type TT=(typeof T)['uk'];
const catIcon=(c?:string)=>CATS.find(x=>x.id===c)?.i??'📖';
const Img=({i}:{i:Item})=>i.img?<img src={i.img} alt="" loading="lazy"/>:<div className="ph">{catIcon(i.cat)}</div>;

function Load<X>({st,t,children}:{st:ReturnType<typeof useAsync<X>>;t:TT;children:(d:X)=>React.ReactNode}){
 if(st.l)return <div className="sk"/>;
 if(st.e||!st.d)return <div className="muted">{t.err}<br/><button className="btn" onClick={st.retry}>{t.retry}</button></div>;
 return <>{children(st.d)}</>;
}
function HRow({items,open}:{items:Item[];open:(i:Item)=>void}){
 return <div className="hs">{items.map(i=><button key={key(i)} className="card" onClick={()=>open(i)}><Img i={i}/><div className="pad"><div className="t">{i.title}</div></div></button>)}</div>;
}
function List({items,open,t}:{items:Item[];open:(i:Item)=>void;t:TT}){
 if(!items.length)return <div className="muted">{t.none}</div>;
 return <>{items.map(i=><button key={key(i)} className="row" onClick={()=>open(i)}><Img i={i}/><div><div className="t">{i.title}</div><div className="ex">{i.extract}</div></div></button>)}</>;
}

function Home({s,t,open,goCat,goProfile}:{s:S;t:TT;open:(i:Item)=>void;goCat:(c:string)=>void;goProfile:()=>void}){
 const l=s.lang;
 const f=useAsync(()=>feed(l),[l]);
 const nw=useAsync(()=>newest(l),[l]);
 const day=Math.floor(Date.now()/864e5);
 const dig=useAsync(()=>Promise.all([0,1,2].map(k=>{const c=CATS[(day+k*4)%CATS.length];return search(l,c.q[l],c.id,1,day%40)})).then(r=>r.flat()),[l,day]);
 const top=useMemo(()=>{const m:Record<string,number>={};s.history.forEach(h=>h.cat&&(m[h.cat]=(m[h.cat]||0)+1));return Object.entries(m).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);},[s.history]);
 const rc=useMemo(()=>[...new Set([...s.interests,...top])].slice(0,2),[s.interests,top]);
 const rec=useAsync(()=>rc.length?Promise.all(rc.map(c=>search(l,CATS.find(x=>x.id===c)!.q[l],c,8))).then(r=>r.flat().filter(i=>!s.read.includes(key(i)))):Promise.resolve([] as Item[]),[l,rc.join()]);
 return <div className="fade">
  <h1>{s.name?`${t.hello}, ${s.name}`:t.app}</h1>
  <Load st={f} t={t}>{d=><>
   {d.daily&&<><h2 style={{marginTop:0}}>{t.daily}</h2><button className="hero" onClick={()=>open(d.daily!)}><Img i={d.daily}/><div className="pad"><div className="t" style={{fontSize:20}}>{d.daily.title}</div><div className="ex">{d.daily.extract}</div></div></button></>}
   <h2>{t.forYou}</h2>
   {rc.length?<Load st={rec} t={t}>{r=><HRow items={r} open={open}/>}</Load>:<div className="box">{t.pickInt}<div className="f"><button className="btn" onClick={goProfile}>{t.pick}</button></div></div>}
   <h2>{t.digest}</h2><Load st={dig} t={t}>{r=><List items={r} open={open} t={t}/>}</Load>
   <h2>{t.popular}</h2><HRow items={d.popular} open={open}/>
  </>}</Load>
  <h2>{t.fresh}</h2><Load st={nw} t={t}>{r=><HRow items={r} open={open}/>}</Load>
  <h2>{t.cats}</h2><div className="grid">{CATS.map(c=><button key={c.id} className="cat" onClick={()=>goCat(c.id)}><span>{c.i}</span>{t.cat[c.id]}</button>)}</div>
 </div>;
}

function Search({s,t,open,cat,setCat}:{s:S;t:TT;open:(i:Item)=>void;cat:string;setCat:(c:string)=>void}){
 const l=s.lang;const[q,setQ]=useState('');const[dq,setDq]=useState('');
 useEffect(()=>{const h=setTimeout(()=>setDq(q.trim()),400);return()=>clearTimeout(h)},[q]);
 const c=CATS.find(x=>x.id===cat);
 const r=useAsync(()=>dq?search(l,dq,undefined,20):c?search(l,c.q[l],c.id,20):Promise.resolve([] as Item[]),[l,dq,cat]);
 return <div className="fade"><h1>{t.search}</h1>
  <input className="in" value={q} onChange={e=>setQ(e.target.value)} placeholder={t.ph} enterKeyHint="search"/>
  <div className="chips">{CATS.map(x=><button key={x.id} className={'chip'+(cat===x.id&&!dq?' on':'')} onClick={()=>{setQ('');setCat(cat===x.id?'':x.id)}}>{x.i} {t.cat[x.id]}</button>)}</div>
  {(dq||c)?<Load st={r} t={t}>{d=>d.length?<List items={d} open={open} t={t}/>:<div className="muted">{t.empty}</div>}</Load>:<div className="muted">🔎</div>}
 </div>;
}

function Saved({s,t,open}:{s:S;t:TT;open:(i:Item)=>void}){
 const[tab,setTab]=useState<'fav'|'marks'|'history'>('fav');
 return <div className="fade"><h1>{t.saved}</h1>
  <div className="f">{(['fav','marks','history'] as const).map(k=><button key={k} className={'chip'+(tab===k?' on':'')} onClick={()=>setTab(k)}>{k==='fav'?t.fav:k==='marks'?t.marks:t.hist}</button>)}</div>
  <List items={s[tab]} open={open} t={t}/></div>;
}

function Profile({s,up,reset,t}:{s:S;up:(p:Partial<S>)=>void;reset:()=>void;t:TT}){
 const Seg=<V extends string>({v,o,set}:{v:V;o:[V,string][];set:(x:V)=>void})=><div className="f">{o.map(([k,n])=><button key={k} className={'chip'+(v===k?' on':'')} onClick={()=>set(k)}>{n}</button>)}</div>;
 return <div className="fade"><h1>{t.me}</h1>
  <div className="lbl">{t.name}</div><input className="in" value={s.name} onChange={e=>up({name:e.target.value})}/>
  <div className="lbl">{t.lang}</div><Seg v={s.lang} o={[['uk','Українська'],['ru','Русский']]} set={(x:Lang)=>up({lang:x})}/>
  <div className="lbl">{t.theme}</div><Seg v={s.theme} o={[['auto',t.auto],['light',t.light],['dark',t.dark]]} set={x=>up({theme:x})}/>
  <div className="lbl">{t.size}: {s.size}px</div><input type="range" min={15} max={26} value={s.size} onChange={e=>up({size:+e.target.value})} style={{width:'100%'}}/>
  <div className="lbl">{t.interests}</div><div className="f">{CATS.map(c=><button key={c.id} className={'chip'+(s.interests.includes(c.id)?' on':'')} onClick={()=>up({interests:s.interests.includes(c.id)?s.interests.filter(x=>x!==c.id):[...s.interests,c.id]})}>{c.i} {t.cat[c.id]}</button>)}</div>
  <div className="lbl">{t.stats}: {s.read.length}</div>
  <div className="f" style={{marginTop:24}}><button className="btn g" onClick={()=>confirm(t.sure)&&reset()}>{t.clear}</button></div>
  <p className="muted" style={{fontSize:12}}>{t.src}</p></div>;
}

function Reader({it,s,up,t,close,openOther}:{it:Item;s:S;up:(p:Partial<S>)=>void;t:TT;close:()=>void;openOther:(i:Item)=>void}){
 const a=useAsync(()=>article(it.lang,it.title),[key(it)]);
 const[rd,setRd]=useState(false);const[sum,setSum]=useState(false);const[qs,setQs]=useState('');const[ans,setAns]=useState<string[]|null>(null);
 const ref=useRef<HTMLDivElement>(null);const k=key(it);
 const has=(L:Item[])=>L.some(x=>key(x)===k);
 const tog=(f:'fav'|'marks')=>up({[f]:has(s[f])?s[f].filter(x=>key(x)!==k):[{...it,extract:undefined},...s[f]]} as Partial<S>);
 useEffect(()=>{up({history:[{...it,extract:undefined},...s.history.filter(x=>key(x)!==k)].slice(0,100)})},[k]); // eslint-disable-line
 const markRead=()=>!s.read.includes(k)&&up({read:[...s.read,k]});
 const onScroll=()=>{const e=ref.current!;if(e.scrollTop+e.clientHeight>=e.scrollHeight-80&&a.d)markRead()};
 const blocks=useMemo(()=>(a.d?.text??'').split('\n').map(x=>x.trim()).filter(Boolean).map(x=>{const m=x.match(/^(={2,})\s*(.+?)\s*=+$/);return m?{h:m[2],n:m[1].length}:{p:x}}),[a.d]);
 const paras=blocks.filter(b=>'p' in b).map(b=>(b as any).p as string);
 const summary=paras.slice(0,2).join(' ').split(/(?<=[.!?])\s+/).slice(0,4).join(' ');
 const ask=()=>{const w=qs.toLowerCase().split(/[^\p{L}\d]+/u).filter(x=>x.length>3).map(x=>x.slice(0,Math.max(4,x.length-2)));
  const sc=paras.map(p=>({p,n:w.filter(x=>p.toLowerCase().includes(x)).length})).filter(x=>x.n>0).sort((x,y)=>y.n-x.n).slice(0,2);setAns(sc.map(x=>x.p.length>420?x.p.slice(0,420)+'…':x.p))};
 const share=async()=>{const u=a.d?.url??location.href;try{if(navigator.share)await navigator.share({title:it.title,url:u});else{await navigator.clipboard.writeText(u);alert(t.copied)}}catch{}};
 const mins=a.d?Math.max(1,Math.round(a.d.text.split(/\s+/).length/200)):0;
 return <div className={'art'+(rd?' reader':'')} ref={ref} onScroll={onScroll}>
  <div className="bar"><button className="ib" onClick={close} aria-label={t.back}>‹</button><div className="sp"/>
   <button className={'ib'+(rd?' on':'')} onClick={()=>setRd(!rd)} title={t.reader}>👓</button>
   <button className={'ib'+(has(s.fav)?' on':'')} onClick={()=>tog('fav')}>{has(s.fav)?'♥':'♡'}</button>
   <button className={'ib'+(has(s.marks)?' on':'')} onClick={()=>tog('marks')}>🔖</button>
   <button className="ib" onClick={share} title={t.share}>⎋</button></div>
  <div className="body" style={{fontSize:s.size}}>
   <Load st={a} t={t}>{d=><>
    {d.img&&<img src={d.img} alt=""/>}<h1>{d.title}</h1>
    {!rd&&<div className="box">{mins} {t.min} · <a href={d.url} style={{color:'var(--ac)'}}>{t.src}</a>
     <div className="f">
      <button className="btn g" onClick={()=>setSum(!sum)}>{t.summary}</button>
      {d.other?<button className="btn g" onClick={()=>openOther({title:d.other!.title,lang:d.other!.lang,cat:it.cat})}>{d.other.lang==='uk'?t.other:t.otherRu}</button>
       :<a className="btn g" href={`https://translate.google.com/translate?sl=${d.lang}&tl=${d.lang==='uk'?'ru':'uk'}&u=${encodeURIComponent(d.url)}`} target="_blank" rel="noreferrer">{t.translate}</a>}
     </div>
     {sum&&<p>{summary}</p>}
     <div className="f"><input className="in" style={{fontSize:14,padding:'9px 12px'}} value={qs} placeholder={t.ask} onChange={e=>setQs(e.target.value)} onKeyDown={e=>e.key==='Enter'&&ask()}/><button className="btn" onClick={ask}>{t.askBtn}</button></div>
     {ans&&(ans.length?<><b>{t.ans}:</b>{ans.map((x,i)=><p key={i}>{x}</p>)}</>:<p>{t.noAns}</p>)}
    </div>}
    {blocks.map((b,i)=>'h' in b?(b.n===2?<h3 key={i} style={{fontSize:'1.2em'}}>{b.h}</h3>:<h4 key={i}>{b.h}</h4>):<p key={i}>{b.p}</p>)}
    <div className="f"><button className={'btn'+(s.read.includes(k)?' g':'')} onClick={markRead}>{s.read.includes(k)?'✓ ':''}{s.read.includes(k)?t.read:t.markRead}</button></div>
   </>}</Load>
  </div></div>;
}

export default function Page(){
 const{s,up,reset,ready}=useStore();const t=T[s.lang];
 const[tab,setTab]=useState<'home'|'search'|'saved'|'me'>('home');const[cat,setCat]=useState('');
 const[stack,setStack]=useState<Item[]>([]);const cur=stack[stack.length-1];
 useEffect(()=>{const d=document.documentElement;d.dataset.theme=s.theme;d.lang=s.lang;document.title=t.app},[s.theme,s.lang,t.app]);
 useEffect(()=>{if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})},[]);
 const open=useCallback((i:Item)=>setStack(x=>[...x,i]),[]);
 const withCat=(i:Item)=>i.cat||!cat?i:{...i,cat};
 if(!ready)return null;
 const tabs:[typeof tab,string,string][]=[['home','🏠',t.home],['search','🔍',t.search],['saved','♥',t.saved],['me','👤',t.me]];
 return <>
  <main className="app">
   {tab==='home'&&<Home s={s} t={t} open={open} goCat={c=>{setCat(c);setTab('search')}} goProfile={()=>setTab('me')}/>}
   {tab==='search'&&<Search s={s} t={t} open={i=>open(withCat(i))} cat={cat} setCat={setCat}/>}
   {tab==='saved'&&<Saved s={s} t={t} open={open}/>}
   {tab==='me'&&<Profile s={s} up={up} reset={reset} t={t}/>}
  </main>
  <nav className="tabs">{tabs.map(([k,i,n])=><button key={k} className={tab===k?'on':''} onClick={()=>setTab(k)}><i>{i}</i>{n}</button>)}</nav>
  {cur&&<Reader key={cur.lang+cur.title+stack.length} it={cur} s={s} up={up} t={t} close={()=>setStack(x=>x.slice(0,-1))} openOther={i=>setStack(x=>[...x.slice(0,-1),i])}/>}
 </>;
}
