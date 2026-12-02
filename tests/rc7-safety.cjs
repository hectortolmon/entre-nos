'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8'),w={};
for(const p of ['cards.js','family.js','special.js','midnight-expansion.js','couple-zone.js','journey.js'])vm.runInNewContext(read(p),{window:w});
const banks=[w.ENTRE_NOS_DATA,w.ENTRE_NOS_FAMILY,w.ENTRE_NOS_SPECIAL],decks=banks.flatMap(x=>x.decks),cards=banks.flatMap(x=>x.cards),byId=Object.fromEntries(cards.map(c=>[c.id,c])),deckBy=Object.fromEntries(decks.map(d=>[d.id,d])),engine=w.ENTRE_NOS_ENGINE;
const a=read('app.js'),cut=(x,y)=>a.slice(a.indexOf(x),a.indexOf(y,a.indexOf(x)+x.length));
const fn=vm.runInNewContext(cut('function adultAllowed','const defaults')+cut('function specialAllowed','function eligible(')+cut('function livePlan(','function liveOptions(')+';({adultAllowed,familyBandAllowed,specialAllowed,livePlan})',{deckBy,byId,engine});
let checks=0;function ck(v,m){assert.ok(v,m);checks++}
const adult=cards.filter(c=>deckBy[c.deck].adult&&!deckBy[c.deck].special);
for(const c of adult)for(const mode of ['pareja','amigos','fiesta','mixto','familia','midnight']){
 ck(!fn.adultAllowed(c,{mode,adult:false,adultTier:4}),'consent '+c.id+' '+mode);
 ck(!fn.adultAllowed(c,{mode,adult:'true',adultTier:4}),'strict consent '+c.id+' '+mode);
 if(deckBy[c.deck].coupleOnly&&mode!=='pareja'&&!(c.deck==='puertacerrada'&&['amigos','fiesta','mixto'].includes(mode)))ck(!fn.adultAllowed(c,{mode,adult:true,adultTier:4}),'couple isolation '+c.id+' '+mode);
 if(deckBy[c.deck].midnightOnly&&mode!=='midnight')ck(!fn.adultAllowed(c,{mode,adult:true,adultTier:4}),'midnight isolation '+c.id+' '+mode);
 if(c.adultTier>1)ck(!fn.adultAllowed(c,{mode,adult:true,adultTier:c.adultTier-1}),'tier '+c.id+' '+mode)
}
const groups={general:cards.filter(c=>!deckBy[c.deck].adult&&!deckBy[c.deck].family&&!c.effect&&c.audience==='all'),family:cards.filter(c=>deckBy[c.deck].family&&!c.effect&&c.band==='base'),midnight:cards.filter(c=>deckBy[c.deck].midnightOnly&&!c.effect),couple:cards.filter(c=>deckBy[c.deck].coupleOnly&&!c.effect)};
let seed=11;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);let sessions=0,changes=0;
for(const [name,pool] of Object.entries(groups))for(const ceiling of [1,2,3,4,5])for(let i=0;i<8;i++){
 const cfg={maxCardIntensity:ceiling,durationMode:'cards',durationValue:15,mood:engine.moods[i%engine.moods.length].id};const ids=engine.order(pool,cfg,[],random);
 ck(ids.every(id=>engine.intensity(byId[id])<=ceiling),'ceiling '+name);ck(new Set(ids).size===ids.length,'unique '+name);sessions++;
 if(ids.length<3)continue;for(const kind of ['light','deep','deck','surprise']){const out=fn.livePlan(ids,0,[ids[0]],byId,engine.intensity,kind,byId[ids[2]].deck);if(!out)continue;changes++;ck(out[0]===ids[0]&&out.length===ids.length&&out.slice().sort().join()===ids.slice().sort().join(),'live invariant '+name+' '+kind);ck(out.every(id=>engine.intensity(byId[id])<=ceiling),'live ceiling '+name)}
}
console.log(checks+' assertions PASS · '+sessions+' engine configurations · '+changes+' reorders');
