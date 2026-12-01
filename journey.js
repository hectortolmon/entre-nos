(()=>{'use strict';
const moods=[
{id:'balance',name:'Sorpréndenos',desc:'Una mezcla de risas, historias y conexión.',weights:[.30,.30,.20,.20]},
{id:'laugh',name:'Hoy queremos reírnos',desc:'Más humor, creatividad y dilemas ligeros.',weights:[.55,.15,.05,.25]},
{id:'reconnect',name:'Queremos reconectar',desc:'Más historias compartidas y muestras de cariño.',weights:[.20,.45,.25,.10]},
{id:'memory',name:'Una noche de recuerdos',desc:'Anécdotas, recuerdos y distintas perspectivas.',weights:[.15,.60,.15,.10]},
{id:'deep',name:'Conocernos de verdad',desc:'Más escucha y reflexión, a su propio ritmo.',weights:[.15,.25,.50,.10]}];
const moodBy=id=>moods.find(m=>m.id===id)||moods[0];
const stories=new Set(['recuerdos','momentos','fam-raices','fam-infancia','fam-album','fam-generaciones','fam-legado','mid-confesiones']);
const playful=new Set(['hielo','humor','fam-risas','mid-caos','mid-chispa','sinverguenza']);
const reflective=new Set(['vulnerabilidad','conexion','amor','futuro','fam-sostiene','fam-sentimos','fam-diferente','fam-querernos','mid-singuion','mid-bajollave','puertacerrada']);
function depth(c){return c.dimensions?.emotionalDepth??(c.adultContext?(c.adultTier===1?1:c.adultTier===2?3:4):c.level||1)}function intensity(c){return Math.max(depth(c),c.dimensions?.sensitivity||1,c.dimensions?.personalExposure||1)}function cluster(c){return c?.conceptCluster||null}function light(c){return intensity(c)<=2}function estimate(cfg,players){return 10+(cfg.answerMode==='all'?Math.max(2,players):1)*30}
function kind(c){if(c.type==='Reto'||c.type==='Dilema')return 3;if(stories.has(c.deck))return 1;if(playful.has(c.deck))return 0;if(depth(c)>=4||reflective.has(c.deck))return 2;return 1}
function order(list,cfg={},recent=[],rng=Math.random){const remaining=[...list],out=[],counts=[0,0,0,0],ages=new Map(recent.map((id,i)=>[id,i]));const seenDeck={},recentClusters=new Set((cfg.recentClusters||[]).slice(-24));const mood=moodBy(cfg.mood);const cap=cfg.durationMode==='cards'?Math.min(list.length,Math.max(1,cfg.durationValue||10)):list.length;const arc=Math.min(cap,cfg.durationMode==='time'?Math.max(5,Math.ceil((cfg.durationValue||20)/2)):20);
while(remaining.length&&out.length<cap){const i=out.length,prev=out.at(-1),p2=out.at(-2);const stage=i%Math.max(5,arc);let ceiling=stage<2?2:stage<Math.max(3,Math.floor(arc*.3))?3:5;if(cfg.durationMode==='cards'&&i>=cap-2&&cap>4)ceiling=2;
let cand=remaining.filter(c=>intensity(c)<=ceiling);if(!cand.length){if(i>0&&((prev&&intensity(prev)>=4)||(cfg.durationMode==='cards'&&i>=cap-2&&cap>4)))break;cand=remaining;}if(prev&&intensity(prev)>=4){const lighter=cand.filter(c=>intensity(c)<=3);if(lighter.length)cand=lighter;else break;}if(prev&&cluster(prev)){const different=cand.filter(c=>cluster(c)!==cluster(prev));if(different.length)cand=different;else {const alternate=remaining.filter(c=>cluster(c)!==cluster(prev)&&intensity(c)<=ceiling);if(alternate.length)cand=alternate;}}
if(prev){const variety=cand.filter(c=>c.deck!==prev.deck);if(variety.length)cand=variety}
if(prev&&p2&&prev.type===p2.type){const other=cand.filter(c=>c.type!==prev.type);if(other.length)cand=other}
const fresh=cand.filter(c=>!ages.has(c.id));if(fresh.length)cand=fresh;
const score=c=>{const k=kind(c),deficit=mood.weights[k]*(i+1)-counts[k];let s=Math.max(-2,Math.min(2,deficit))*2+rng()*2.5;const d=intensity(c);if(cfg.transversalTag&&c.transversalTags?.includes(cfg.transversalTag))s+=4;if(cluster(c)&&recentClusters.has(cluster(c)))s-=.8;if(p2&&cluster(p2)===cluster(c))s-=2;if(stage<2&&d<=2)s+=2;if(mood.id==='memory'&&stories.has(c.deck))s+=1.2;if(i%4===2&&(c.type==='Reto'||c.type==='Dilema'))s+=1.4;if(cfg.occasion&&cfg.occasion!=='all'&&c.occasion===cfg.occasion&&i%4===0)s+=2.5;if(c.adultContext&&cfg.adult&&i>1&&i%4===3)s+=1.2;if(ages.has(c.id))s-=1+ages.get(c.id)/Math.max(1,recent.length);s-=Math.min(2,(seenDeck[c.deck]||0)*.12);return s};
let chosen=cand[0],best=-Infinity;for(const c of cand){const s=score(c);if(s>best){chosen=c;best=s}}remaining.splice(remaining.indexOf(chosen),1);out.push(chosen);counts[kind(chosen)]++;seenDeck[chosen.deck]=(seenDeck[chosen.deck]||0)+1;
}return out.map(c=>c.id)}
window.ENTRE_NOS_ENGINE={moods,moodBy,depth,intensity,cluster,light,estimate,kind,order};
})();