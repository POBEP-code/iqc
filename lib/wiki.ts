import {Lang} from './i18n';
export interface Item{title:string;lang:Lang;extract?:string;img?:string;cat?:string}
export interface Photo{url:string;w:number;h:number;credit:string;license:string;page:string;file?:string}
export interface Article{title:string;lang:Lang;text:string;url:string;photos:Photo[];other?:{lang:Lang;title:string}}
async function q(l:Lang,p:Record<string,string|number>){
 const u=new URL(`https://${l}.wikipedia.org/w/api.php`);
 Object.entries({format:'json',origin:'*',...p}).forEach(([k,v])=>u.searchParams.set(k,String(v)));
 const r=await fetch(u.toString());if(!r.ok)throw new Error('http '+r.status);return r.json();
}
const PROPS={prop:'extracts|pageimages',exintro:1,explaintext:1,exchars:220,exlimit:'max',piprop:'thumbnail',pithumbsize:500,pilicense:'free'};
function items(l:Lang,d:any,cat?:string):Item[]{
 const pages=Object.values(d?.query?.pages??{}) as any[];
 return pages.sort((a,b)=>(a.index??0)-(b.index??0)).map(p=>({title:p.title,lang:l,extract:p.extract,img:p.thumbnail?.source,cat}));
}
export async function search(l:Lang,text:string,cat?:string,limit=12,offset=0){
 return items(l,await q(l,{action:'query',generator:'search',gsrsearch:text,gsrlimit:limit,gsroffset:offset,gsrnamespace:0,...PROPS}),cat);
}
export async function newest(l:Lang){
 const r=items(l,await q(l,{action:'query',generator:'recentchanges',grctype:'new',grcnamespace:0,grclimit:40,...PROPS}));
 return r.filter(x=>(x.extract?.length??0)>120).slice(0,8);
}
export async function feed(l:Lang){
 for(let b=0;b<3;b++){
  const d=new Date(Date.now()-b*864e5);
  const p=`${d.getUTCFullYear()}/${String(d.getUTCMonth()+1).padStart(2,'0')}/${String(d.getUTCDate()).padStart(2,'0')}`;
  try{
   const r=await fetch(`https://${l}.wikipedia.org/api/rest_v1/feed/featured/${p}`);if(!r.ok)continue;
   const j=await r.json();
   const map=(a:any):Item=>({title:a.titles?.normalized??String(a.title).replace(/_/g,' '),lang:l,extract:a.extract,img:a.thumbnail?.source});
   const popular=(j.mostread?.articles??[]).filter((a:any)=>a.extract&&!String(a.title).includes(':')&&!/^(Головна|Заглавная)/.test(a.title)).slice(0,10).map(map);
   const daily:Item|undefined=j.tfa?map(j.tfa):popular[0];
   if(daily||popular.length)return{daily,popular};
  }catch{}
 }
 return{daily:undefined,popular:[] as Item[]};
}
const BAD=/flag|logo|icon|map|coat[_ ]of|blank|symbol|commons-|stub|ambox|question[_ ]book|padlock|edit-|wikidata|portal|disambig|folder|text[_ ]document/i;
const strip=(x?:string)=>(x??'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
/** Only files hosted on Wikimedia Commons (free licences) — never local fair-use uploads. */
export async function photos(l:Lang,title:string):Promise<Photo[]>{
 const d=await q(l,{action:'query',generator:'images',titles:title,redirects:1,gimlimit:40,prop:'imageinfo',iiprop:'url|size|mime|extmetadata',iiurlwidth:900,iiextmetadatafilter:'LicenseShortName|Artist|Credit'});
 const pages=Object.values(d?.query?.pages??{}) as any[];
 const out:Photo[]=[];
 for(const p of pages.sort((a,b)=>(a.index??0)-(b.index??0))){
  const i=p.imageinfo?.[0];const m=i?.extmetadata??{};const lic=strip(m.LicenseShortName?.value);
  if(p.imagerepository!=='shared'||!i||!lic||/fair|non-?free/i.test(lic))continue;
  if(!/^image\/(jpeg|png)$/.test(i.mime)||i.width<500||i.height<300||BAD.test(p.title))continue;
  out.push({url:i.thumburl||i.url,w:i.thumbwidth||i.width,h:i.thumbheight||i.height,credit:strip(m.Artist?.value)||strip(m.Credit?.value)||'Wikimedia Commons',license:lic,page:i.descriptionurl,file:String(p.title).replace(/^[^:]+:/,'').replace(/ /g,'_')});
 }
 return out;
}
export async function article(l:Lang,title:string):Promise<Article>{
 const o:Lang=l==='uk'?'pcm':'uk';
 const [d,ph]=await Promise.all([
  q(l,{action:'query',titles:title,redirects:1,prop:'extracts|pageimages|langlinks',explaintext:1,exsectionformat:'wiki',piprop:'name',lllang:o}),
  photos(l,title).catch(()=>[] as Photo[])]);
 const p=Object.values(d.query.pages)[0] as any;
 if(!p||p.missing!==undefined)throw new Error('missing');
 const ll=p.langlinks?.[0];
 const lead=p.pageimage as string|undefined;
 ph.sort((a,b)=>Number(b.file===lead)-Number(a.file===lead));
 return{title:p.title,lang:l,text:p.extract??'',photos:ph,url:`https://${l}.wikipedia.org/wiki/${encodeURIComponent(String(p.title).replace(/ /g,'_'))}`,other:ll?{lang:o,title:ll['*']??ll.title}:undefined};
}
