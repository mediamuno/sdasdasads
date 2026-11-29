import {invoke} from '@tauri-apps/api/core';
import {open,save} from '@tauri-apps/plugin-dialog';
import './style.css';
const themes: Record<string,string[]> = {"Aurora Mint":["#0b1112","#152021","#79e2c2","#eaf7f4"],"Midnight Lavender":["#100d19","#201a30","#b99aff","#f2edff"],"Obsidian Blue":["#091018","#132030","#62b6ff","#e9f4ff"],"Crimson Cinema":["#160b0e","#2a161c","#f05a70","#ffeef0"],"Pure AMOLED":["#000000","#0b0b0b","#8b9dff","#f5f5f7"]};
document.querySelector('#app')!.innerHTML = `<header><strong>MUNO <small>VIDEOEDITOR</small></strong><span id="status">Connecting to FilmCraft…</span><select id="theme">${Object.keys(themes).map(t=>'<option>'+t+'</option>').join('')}</select></header><main><section id="media"><h3>Media pool</h3><button id="import">Import media</button><input id="files" type="file" accept="video/*,audio/*,image/*" multiple hidden><div id="assets"></div></section><div class="split" id="left"></div><section id="viewer"><h3>Source preview</h3><div class="screen"><video controls></video></div><p>Source preview • native timeline render pending</p></section><div class="split" id="right"></div><section id="inspector"><h3>Inspector</h3><p>Select media to preview.</p><p><button id="effects">List effects</button><input id="effectName" placeholder="Effect ID"><button id="applyEffect">Apply to selected clip</button><pre id="effectList"></pre></p></section></main><div class="split horizontal" id="bottom"></div><section id="timeline"><h3>Timeline <small>FilmCraft engine</small></h3><div class="ruler">00:00　　00:05　　00:10　　00:15　　00:20</div><div id="tracks"></div></section><footer>MEDIA　　EDIT　　COLOR　　AUDIO　　DELIVER <button id="undo">Undo</button><button id="redo">Redo</button><button id="cut">Cut</button><button id="save">Save</button><button id="export">Export</button><button id="reset">Reset layout</button></footer>`;
const root=document.documentElement; const theme=document.querySelector<HTMLSelectElement>('#theme')!;
function apply(t:string){const p=themes[t]||themes['Aurora Mint'];['bg','panel','accent','text'].forEach((k,i)=>root.style.setProperty('--'+k,p[i]));localStorage.setItem('theme',t);}
theme.value=localStorage.getItem('theme')||'Aurora Mint';apply(theme.value);theme.onchange=()=>apply(theme.value);
const input=document.querySelector<HTMLInputElement>('#files')!;const video=document.querySelector('video')!;let current:string|undefined;
document.querySelector<HTMLButtonElement>('#import')!.onclick=()=>run(async()=>{const paths=await open({multiple:true,directory:false});if(paths)await cmd('file.import',{paths:Array.isArray(paths)?paths:[paths]});});
input.onchange=()=>{for(const f of Array.from(input.files||[])){const b=document.createElement('button');b.textContent=f.name;b.onclick=()=>{if(current)URL.revokeObjectURL(current);current=URL.createObjectURL(f);video.src=current;};document.querySelector('#assets')!.append(b);}};
for(const [id,key,initial,min,max] of [['left','left',250,150,480],['right','right',280,160,480],['bottom','bottom',230,130,500]] as const){const el=document.getElementById(id)!;const set=(n:number)=>{root.style.setProperty('--'+key,n+'px');localStorage.setItem(key,String(n));};set(Number(localStorage.getItem(key))||initial);el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);const start=id==='bottom'?e.clientY:e.clientX;const old=Number(localStorage.getItem(key))||initial;el.onpointermove=m=>{const d=(id==='bottom'?m.clientY:m.clientX)-start;set(Math.max(min,Math.min(max,old+(id==='left'?d:-d))));};el.onpointerup=el.onpointercancel=()=>{el.onpointermove=null;};};}
document.querySelector<HTMLButtonElement>('#reset')!.onclick=()=>{['left','right','bottom'].forEach(k=>localStorage.removeItem(k));location.reload();};
type Clip={clip:number;name:string;startFrame:number;durationFrames:number};
type Track={name:string;items:Clip[]};
type Item={item?:number;name:string;children?:Item[]};
let selected:number|undefined;
let frame=0;
const status=document.querySelector<HTMLElement>('#status')!;
async function cmd<T=unknown>(id:string,params:Record<string,unknown>={}):Promise<T>{return invoke<T>('engine_command',{id,params});}
async function refresh(){
 const p=await cmd<{root:Item}>('project.inspect');
 const assets=document.querySelector('#assets')!;assets.replaceChildren();
 function visit(item:Item){if(item.item!==undefined){const b=document.createElement('button');b.textContent=item.name+' · Add to timeline';b.onclick=()=>run(async()=>{await cmd('timeline.place',{item:item.item,frame,track:'V1'});});assets.append(b);}item.children?.forEach(visit);}
 visit(p.root);
 const q=await cmd<{video:Track[];audio:Track[]}>('sequence.inspect');
 const tracks=document.querySelector('#tracks')!;tracks.replaceChildren();
 for(const t of [...q.video,...q.audio]){const row=document.createElement('div');row.className='track';row.style.position='relative';row.style.height='48px';row.textContent=t.name;for(const c of t.items){const b=document.createElement('button');b.textContent=c.name;b.style.cssText='position:absolute;top:5px;overflow:hidden;white-space:nowrap;left:'+ (65+c.startFrame*2)+'px;width:'+Math.max(8,c.durationFrames*2)+'px;border-color:var(--accent)';b.onclick=()=>{selected=c.clip;status.textContent='Selected clip '+c.clip;};row.append(b);}tracks.append(row);}
}
async function run(action:()=>Promise<unknown>){try{await action();await refresh();status.textContent='FilmCraft connected';}catch(e){status.textContent=String(e);}}
function bind(id:string,action:()=>Promise<unknown>){document.querySelector<HTMLButtonElement>('#'+id)!.onclick=()=>{void run(action);};}
bind('undo',()=>cmd('edit.undo'));bind('redo',()=>cmd('edit.redo'));
document.querySelector<HTMLElement>('.ruler')!.onclick=e=>{frame=Math.max(0,Math.round((e.offsetX-65)/2));void run(()=>cmd('playhead.set',{frame}));};
bind('cut',()=>cmd('sequence.addEdit'));
bind('effects',async()=>{document.querySelector('#effectList')!.textContent=JSON.stringify(await cmd('effects.list'),null,2);});
bind('applyEffect',async()=>{if(selected===undefined)throw Error('Select a clip');await cmd('effects.apply',{clips:[selected],effect:document.querySelector<HTMLInputElement>('#effectName')!.value});});
bind('save',async()=>{const path=await save({filters:[{name:'FilmCraft project',extensions:['fcproj']}]});if(path)await cmd('file.save',{path});});
bind('export',async()=>{const path=await save({filters:[{name:'MP4',extensions:['mp4']}]});if(path)await cmd('file.exportMedia',{path,format:'h264',wait:true});});
void run(async()=>{});
