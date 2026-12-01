(()=>{'use strict';
const $=id=>document.getElementById(id),KEY='singuion-first-moment-v1';
const steps=[
{mark:'✧',title:'Lo mejor no estaba escrito.',text:'SinGuion es un juego de conversación, no un examen. Escuchen, rían y descubran algo nuevo. No hay respuestas correctas.'},
{mark:'◇',title:'Elijan su momento.',text:'Primero indiquen si hay menores, luego con quién juegan y el ambiente que desean. Después podrán ajustar barajas, intensidad, duración y turnos. RAÍCES es la opción familiar.'},
{mark:'♡',title:'Una carta, muchas historias.',text:'Lean esta carta de práctica. Respondan en voz alta si quieren, o pasen. Nadie tiene que escribir ni revelar algo personal.',demo:true},
{mark:'↗',title:'Ustedes marcan el ritmo.',text:'Pueden pedir algo más ligero, saltar preguntas, probar minijuegos o terminar cuando quieran. Las opciones 18+ solo se habilitan con confirmación de edad y consentimiento; cada persona puede cambiar de opinión.'},
{mark:'✧',title:'Ahora sí, sin guion.',text:'No necesitan prepararse más. Elijan edades y participantes para empezar. La última carta será un cierre opcional. Lo importante es disfrutar el momento.'}
];
function init(){const dialog=$('firstMoment'),entry=$('openFirstMoment');if(!dialog||!entry)return;let step=0,returnFocus=null;const remember=()=>{try{localStorage.setItem(KEY,'seen')}catch{}};
function render(){const s=steps[step];$('fmMark').textContent=s.mark;$('fmTitle').textContent=s.title;$('fmDescription').textContent=s.text;$('fmCount').textContent=(step+1)+' de '+steps.length;Array.from($('fmSteps').children).forEach((el,i)=>el.classList.toggle('filled',i<=step));$('fmDemo').hidden=!s.demo;$('fmFeedback').textContent='';$('fmBack').disabled=step===0;$('fmNext').textContent=step===steps.length-1?'Empezar a jugar ↗':'Siguiente ↗';$('fmTitle').focus({preventScroll:true});dialog.scrollTop=0}
function open(){if(dialog.open)return;returnFocus=document.activeElement;step=0;if(typeof dialog.showModal!=='function'){entry.textContent='Ver guía completa ↗';location.href='atelier.html#guide';return}dialog.showModal();render()}
function close(toGame=false){remember();if(dialog.open)dialog.close();const target=toGame?($('wizardAge')?.hidden?$('wizardGroup')?.querySelector('button:not([hidden])'):$('wizardMinor')):returnFocus;const focus=target&&typeof target.focus==='function'?target:entry;focus.focus({preventScroll:true});if(toGame)focus.scrollIntoView({block:'center',behavior:'auto'})}
entry.addEventListener('click',open);$('fmSkip').addEventListener('click',()=>close());$('fmBack').addEventListener('click',()=>{if(step>0){step--;render()}});$('fmNext').addEventListener('click',()=>{if(step===steps.length-1)close(true);else{step++;render()}});$('fmPass').addEventListener('click',()=>{$('fmFeedback').textContent='¡Perfecto! Pasar es una opción válida y no tiene castigo.'});$('fmTry').addEventListener('click',()=>{$('fmFeedback').textContent='¡Listo! En una partida pueden escuchar a las demás personas y seguir cuando quieran.'});dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
let first=false;try{first=!localStorage.getItem(KEY)&&!localStorage.getItem('entre-nos-session-v1')}catch{}if(first&&typeof dialog.showModal==='function'&&!$('welcome').hidden)open();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();