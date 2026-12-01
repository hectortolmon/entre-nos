// Run: node tests/atelier-rc3.cjs
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const html=read('atelier.html'),js=read('atelier.js');
let count=0;function check(name,condition){assert.ok(condition,name);count++;console.log('PASS '+name)}
for(const p of ['app.js','sw.js','atelier.js','journey.js','cards.js','family.js','special.js']){new vm.Script(read(p),{filename:p});check('syntax '+p,true)}
const banks=['cards.js','family.js','special.js'].map(p=>{let s=read(p);return JSON.parse(s.slice(s.indexOf('{'),s.lastIndexOf('}')+1))});
const cards=banks.flatMap(b=>b.cards),closings=banks.flatMap(b=>[...(b.closingMetadata||[]),...(b.midnightClosingMetadata||[])]),all=[...cards,...closings],decks=banks.flatMap(b=>b.decks),ids=new Set(decks.map(d=>d.id));
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
check('unique original IDs',new Set(all.map(c=>c.id)).size===all.length);
check('unique normalized card text',new Set(all.map(c=>norm(c.text||c.display))).size===all.length);
check('complete dimensions and clusters',all.every(c=>c.conceptCluster&&['emotionalDepth','personalExposure','sensitivity','playfulness'].every(k=>Number.isInteger(c.dimensions?.[k])&&c.dimensions[k]>=1&&c.dimensions[k]<=5)));
check('all deck references valid',cards.every(c=>ids.has(c.deck)));
check('family and Midnight flags',decks.every(d=>!(d.family&&d.adult)&&!(d.midnightOnly&&!d.adult)));
class El{constructor(id=''){this.id=id;this.value='';this.textContent='';this.hidden=false;this.checked=false;this.disabled=false;this.dataset={};this.children=[];this.attributes={}}focus(){}setAttribute(k,v){this.attributes[k]=v}append(...v){this.children.push(...v)}replaceChildren(...v){this.children=v}}
const els=Object.fromEntries([...html.matchAll(/\bid="([^"]+)"/g)].map(x=>[x[1],new El(x[1])]));els.ritual.value='present';els.miniKind.value='chain';
const panels=['solo','studio','mini','guide'].map(id=>els[id]),tabs=panels.map(x=>{const e=new El();e.dataset.tab=x.id;return e}),trans=[...html.matchAll(/data-t="([^"]+)"/g)].map(x=>{const e=new El();e.dataset.t=x[1];return e}),listeners={},winEvents={};let printed=0;
const document={getElementById:id=>els[id],querySelectorAll:s=>s==='[data-panel]'?panels:s==='[data-tab]'?tabs:s==='[data-t]'?trans:[],documentElement:{lang:'es-MX'},hidden:false,createElement:()=>new El(),createDocumentFragment:()=>new El(),addEventListener:(n,f)=>listeners[n]=f};
const storage=new Map(),localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},location={hash:''},history={replaceState:(a,b,c)=>location.hash=c},window={addEventListener:(n,f)=>winEvents[n]=f,print:()=>printed++,isSecureContext:false};
vm.runInNewContext(js,{document,window,navigator:{},location,history,localStorage});
check('initial solo',!els.solo.hidden&&els.studio.hidden);
els.soloStart.onclick();const prompts=new Set();for(let i=0;i<5;i++){prompts.add(els.soloQuestion.textContent);check('solo step '+(i+1),els.soloProgress.textContent===(i+1)+' / 5');els.soloSkip.onclick()}check('five distinct and completed',prompts.size===5&&els.soloCard.hidden);
els.language.onclick();check('English',document.documentElement.lang==='en'&&els.language.textContent==='ES');els.soloStart.onclick();check('English solo',!/[¿¡]/.test(els.soloQuestion.textContent));
tabs[1].onclick();check('studio navigation',!els.studio.hidden&&els.solo.hidden);
els.customInput.value='<img src=x onerror=alert(1)>\nQuestion two';els.customPlay.onclick();const seen=new Set([els.customQuestion.textContent]);els.customNext.onclick();seen.add(els.customQuestion.textContent);check('literal text and no storage by default',seen.has('<img src=x onerror=alert(1)>')&&storage.size===0);
els.customInput.value='X'.repeat(221);els.customPlay.onclick();check('length rejected',els.customStatus.textContent.includes('220'));els.customInput.value=Array.from({length:31},(_,i)=>'Q'+i).join('\n');els.customPlay.onclick();check('31 rejected',els.customStatus.textContent.includes('30'));
els.customInput.value='Question A\nQuestion B';els.storeCustom.checked=true;els.customPlay.onclick();check('opt-in persistence',storage.size===1);els.customPrint.onclick();check('print initiated with two cards',printed===1&&els.printGrid.children[0].children.length===2);winEvents.afterprint();check('print cleanup',els.printGrid.children.length===0);els.customClear.onclick();check('clear storage and session',storage.size===0&&els.customCard.hidden&&els.customInput.value==='');
tabs[2].onclick();for(const kind of ['chain','pitch','scene']){els.miniKind.value=kind;els.miniKind.onchange();els.miniStart.onclick();const first=els.miniQuestion.textContent;els.miniReveal.onclick();check('mini '+kind,first!==els.miniQuestion.textContent&&els.miniReveal.disabled);els.miniEnd.onclick()}
tabs[3].onclick();for(let i=0;i<4;i++){check('guide step '+(i+1),els.guideProgress.textContent===(i+1)+' / 4');els.guideNext.onclick()}check('guide end',els.guideNext.disabled);
console.log(count+' checks PASS (mock DOM, not real browser)');
