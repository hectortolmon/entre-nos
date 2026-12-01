/* Public, deliberately limited preview cards from the existing SinGuion banks.
   Do not store premium full decks in this file. Paid cards remain unprotected in
   the current public game until an authenticated migration is completed. */
(()=>{'use strict';
const catalog=Object.freeze({
 raices:{name:'RAÍCES',adult:false,cards:[
  {id:'fam-raices-002',deck:'Nuestras raíces',text:'¿Qué juego conocían las personas mayores de la familia cuando eran niñas?'},
  {id:'fam-generaciones-001',deck:'Entre generaciones',text:'¿Qué juego de hoy enseñarías a alguien mayor?'},
  {id:'fam-legado-003',deck:'El legado',text:'¿Qué tradición nueva inventarías para esta familia?'}
 ]},
 after_dark:{name:'After Dark · 18+',adult:true,cards:[
  {id:'afterdark-003',deck:'After Dark',text:'¿Qué gesto de confianza te parece irresistible?'},
  {id:'sinverguenza-003',deck:'Sin vergüenza',text:'¿Qué emoji jamás usarías para ligar?'},
  {id:'verdad-004',deck:'Verdad o atrevimiento',text:'Mira a alguien que quiera participar y dile un cumplido original.'}
 ]},
 media_noche:{name:'Media Noche · 18+',adult:true,cards:[
  {id:'mid-chispa-001',deck:'Chispa peligrosa',text:'¿Qué detalle inesperado despierta tu curiosidad por una persona?'},
  {id:'mid-fantasy-003',deck:'Fantasías · Medianoche',text:'¿Qué diferencia hay entre algo que te da curiosidad y algo que harías?'},
  {id:'mid-whisper-001',deck:'Retos de complicidad · Medianoche',text:'Si ambos quieren, dile a alguien al oído un cumplido concreto.'}
 ]},
 zona_prohibida:{name:'Zona Prohibida · Parejas 18+',adult:true,cards:[
  {id:'puertacerrada-001',deck:'A puerta cerrada',text:'¿Cómo ha cambiado tu manera de experimentar el deseo desde que nos conocemos?'},
  {id:'puertacerrada-004',deck:'A puerta cerrada',text:'¿Cómo podemos hablar de nuestros ritmos distintos sin que nadie lo viva como rechazo?'},
  {id:'pareja-zone-002',deck:'Zona Prohibida',text:'¿Qué gesto mío te provoca más ganas de acercarte?'}
 ]}
});
const $=id=>document.getElementById(id);
const dialog=$('shopPreview'),age=$('previewAge'),content=$('previewContent');
if(!dialog||!age||!content)return;
let active=null,index=0,lastTrigger=null,hasAccepted=false;
function render(){
 if(!active)return;
 const entry=catalog[active],card=entry.cards[index];
 $('previewTitle').textContent=entry.name;
 age.hidden=!entry.adult||hasAccepted;
 content.hidden=entry.adult&&!hasAccepted;
 if(content.hidden)return;
 $('previewCount').textContent=(index+1)+' de '+entry.cards.length+' cartas de prueba';
 $('previewDeck').textContent=card.deck;
 $('previewText').textContent=card.text;
 $('previewPrev').disabled=index===0;
 $('previewNext').textContent=index===entry.cards.length-1?'Repetir muestra ↺':'Siguiente →';
 $('previewEnd').hidden=index!==entry.cards.length-1;
}
function close(){dialog.close()}
function open(name,trigger){
 if(!Object.prototype.hasOwnProperty.call(catalog,name))return;
 active=name;index=0;lastTrigger=trigger;hasAccepted=false;
 render();
 if(typeof dialog.showModal==='function')dialog.showModal();
 else dialog.setAttribute('open','');
}
document.querySelectorAll('[data-preview]').forEach(btn=>btn.addEventListener('click',()=>open(btn.dataset.preview,btn)));
$('previewClose').addEventListener('click',close);
$('previewDecline').addEventListener('click',close);
$('previewConfirmAge').addEventListener('click',()=>{hasAccepted=true;render()});
$('previewPrev').addEventListener('click',()=>{if(index>0){index--;render()}});
$('previewNext').addEventListener('click',()=>{index=index>=catalog[active].cards.length-1?0:index+1;render()});
dialog.addEventListener('close',()=>{hasAccepted=false;active=null;if(lastTrigger)lastTrigger.focus();});
dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
})();