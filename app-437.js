(()=>{'use strict';
let onboardingAge=null;const engine=window.ENTRE_NOS_ENGINE;const original=window.ENTRE_NOS_DATA,family=window.ENTRE_NOS_FAMILY;const special=window.ENTRE_NOS_SPECIAL;const decks=[...original.decks,...family.decks,...special.decks],cards=[...original.cards,...family.cards,...special.cards],closing=original.closing;const $=id=>document.getElementById(id);const deckBy=Object.fromEntries(decks.map(d=>[d.id,d]));const byId=Object.fromEntries(cards.map(c=>[c.id,c]));const modes=[['pareja','Parejas','♡','Conexión y complicidad'],['amigos','Amigos','✳','Conocernos mejor'],['fiesta','Fiesta','✹','Risas y sorpresas'],['mixto','Libre','✧','Combina a tu gusto'],['familia','RAÍCES · Familia','◇','Historias que nos unen'],['midnight','Sin etiquetas · 18+','◇','Midnight Edition · Picardía y caos']];const occasions=[['all','Cualquier momento'],['reconectar','Reconectar'],['navidad','Navidad'],['nuevo','Año Nuevo']];const hints=['Ligero y divertido.','Curiosidad y complicidad.','Conversaciones con más profundidad.','Confianza, límites y honestidad.','Las más personales; siempre opcionales.'];
const ART={"pareja":"<ellipse cx=\"23\" cy=\"28\" rx=\"16\" ry=\"11\" transform=\"rotate(-36 23 28)\"/><ellipse cx=\"39\" cy=\"36\" rx=\"16\" ry=\"11\" transform=\"rotate(-36 39 36)\"/><path d=\"M45 9v10m-5-5h10\"/>","amigos":"<circle cx=\"22\" cy=\"25\" r=\"11\"/><circle cx=\"42\" cy=\"25\" r=\"11\"/><circle cx=\"32\" cy=\"43\" r=\"11\"/><path d=\"M32 9v5m-3-2.5h6\"/>","fiesta":"<path d=\"M12 50 29 17l20 20-37 13ZM19 36l12 12M24 27l18 14M39 17l5-9m7 18 9-3M51 8l3 6 6 3-6 3-3 6-3-6-6-3 6-3z\"/>","mixto":"<rect x=\"15\" y=\"11\" width=\"30\" height=\"42\" rx=\"3\" transform=\"rotate(-17 30 32)\"/><rect x=\"21\" y=\"11\" width=\"30\" height=\"42\" rx=\"3\" transform=\"rotate(15 36 32)\"/><path d=\"m32 22 9 10-9 10-9-10z\"/>","hielo":"<path d=\"M32 8v48M11 20l42 24M11 44l42-24M24 12l8 8 8-8M24 52l8-8 8 8M11 29l11-3-3-11M45 49l-3-11 11-3M11 35l11 3-3 11M45 15l-3 11 11 3\"/><circle cx=\"32\" cy=\"32\" r=\"5\"/>","amistad":"<path d=\"M8 25c8-11 17-12 24 0 7-12 16-11 24 0-8 16-17 23-24 30C25 48 16 41 8 25Z\"/><path d=\"M17 25c5-5 10-4 15 3 5-7 10-8 15-3M32 5v10m-5-5h10\"/>","conexion":"<circle cx=\"25\" cy=\"32\" r=\"17\"/><circle cx=\"39\" cy=\"32\" r=\"17\"/><path d=\"M32 22q-10 10 0 20 10-10 0-20Z\"/><circle cx=\"32\" cy=\"32\" r=\"2\" fill=\"currentColor\"/>","vulnerabilidad":"<path d=\"M32 7 53 16v15c0 13-13 22-21 26-8-4-21-13-21-26V16Z\"/><path d=\"m36 13-11 18 13 4-10 17\"/><path d=\"M9 7v9M5 11h8\"/>","recuerdos":"<path d=\"M46 9A24 24 0 1 0 55 43 22 22 0 0 1 46 9Z\"/><path d=\"M45 19v12m-6-6h12M53 6v8m-4-4h8\"/><circle cx=\"17\" cy=\"39\" r=\"2\"/>","amor":"<path d=\"M32 52C24 44 7 32 7 20 7 7 25 6 32 20 39 6 57 7 57 20c0 12-17 24-25 32Z\"/><path d=\"M17 23c2-5 8-6 12 2m6 11 8-9\"/>","futuro":"<path d=\"M6 48h52M12 42a20 20 0 0 1 40 0M32 6v12M9 16l8 8M55 16l-8 8M23 53h18\"/><path d=\"M32 27v15\"/>","dilemas":"<path d=\"M32 55V30M32 30 13 12m19 18 19-18M13 26V12h14M37 12h14v14\"/><circle cx=\"32\" cy=\"39\" r=\"5\"/>","humor":"<path d=\"M8 25q12-5 24 2 12-7 24-2v10c0 12-12 20-24 23C20 55 8 47 8 35Z\"/><path d=\"M15 34q5-5 10 0m14 0q5-5 10 0M23 44q9 8 18 0M32 5v12m-6-6h12\"/>","retos":"<path d=\"m36 5-22 29h16l-3 25 23-31H34Z\"/><path d=\"M12 12v10m-5-5h10M52 44v10m-5-5h10\"/>","afterdark":"<path d=\"M32 5c5 12 12 17 12 29 5-5 6-8 7-11 8 17 0 34-19 34S5 41 13 25c1 9 5 12 8 14-2-15 5-24 11-34Z\"/><path d=\"M32 33c-8 10-9 16 0 20 9-4 8-10 0-20Z\"/>","sinverguenza":"<path d=\"M7 17c14-8 21-4 25 4 4-8 11-12 25-4l-5 17c-4 12-16 15-20 2-4 13-16 10-20-2Z\"/><path d=\"M15 26q7-4 12 2-7 5-12-2Zm34 0q-7-4-12 2 7 5 12-2ZM32 45v10\"/>","verdad":"<path d=\"m32 5 25 27-25 27L7 32Z\"/><path d=\"m32 15 15 17-15 17-15-17Z\"/><path d=\"M32 24v16m-8-8h16\"/>","momentos":"<circle cx=\"32\" cy=\"32\" r=\"13\"/><circle cx=\"32\" cy=\"32\" r=\"21\" stroke-dasharray=\"1 5\"/><path d=\"M32 3v9m0 40v9M3 32h9m40 0h9M11 11l6 6m30 30 6 6m0-42-6 6M17 47l-6 6\"/>","all":"<circle cx=\"32\" cy=\"32\" r=\"22\"/><path d=\"M32 14v18l12 7\"/><circle cx=\"32\" cy=\"32\" r=\"2\"/>","reconectar":"<ellipse cx=\"25\" cy=\"30\" rx=\"17\" ry=\"12\" transform=\"rotate(-35 25 30)\"/><ellipse cx=\"39\" cy=\"38\" rx=\"17\" ry=\"12\" transform=\"rotate(-35 39 38)\"/><path d=\"M47 5v14m-7-7h14\"/>","navidad":"<path d=\"M32 5 15 26h9L10 43h44L40 26h9ZM32 43v13m-8 0h16\"/><path d=\"M32 18v9m-4-4h8\"/>","nuevo":"<path d=\"M32 4v56M4 32h56M12 12l40 40M52 12 12 52\"/><circle cx=\"32\" cy=\"32\" r=\"11\"/><circle cx=\"32\" cy=\"32\" r=\"3\" fill=\"currentColor\"/>"};Object.assign(ART,{"special-frequency":"<path d=\"M4 33h8l5-12 8 25 8-34 8 29 7-15 5 7h7\"/><circle cx=\"32\" cy=\"32\" r=\"29\" stroke-opacity=\".35\"/>","special-scene":"<rect x=\"9\" y=\"16\" width=\"46\" height=\"37\" rx=\"4\"/><path d=\"M9 23l-2-9 46-9 2 10M20 12l8 6m7-9 8 6M24 32l16 7-16 7z\"/>","special-guess":"<circle cx=\"23\" cy=\"29\" r=\"13\"/><circle cx=\"41\" cy=\"35\" r=\"13\"/><path d=\"M32 4v10m-5-5h10M14 53l8-5m24 5-8-5\"/>","special-flash":"<circle cx=\"32\" cy=\"35\" r=\"23\"/><path d=\"M32 12V5m-7 0h14M49 15l5-5M32 22v14l10 5M32 48v3\"/>"});function artIcon(id){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(ART[id]||ART.mixto)+'</svg>';}
const familyArt={familia:'<path d="M32 56V17m0 14L16 18m16 7 15-14M32 40 50 30M32 44 14 32M32 51 20 60m12-9 12 9"/><ellipse cx="15" cy="16" rx="7" ry="10" transform="rotate(-45 15 16)"/><ellipse cx="47" cy="11" rx="6" ry="9" transform="rotate(40 47 11)"/><ellipse cx="51" cy="29" rx="7" ry="10" transform="rotate(55 51 29)"/>','fam-raices':'<path d="M32 6v42m0-22L15 14m17 18 17-17M32 44 12 57m20-13v15m0-15 20 13"/><circle cx="32" cy="12" r="6"/>','fam-infancia':'<path d="M9 36 32 9l23 27-23 18Z M32 9v45M9 36h46"/><path d="M32 54q-8 7-14 4"/>','fam-album':'<rect x="9" y="10" width="46" height="44" rx="4"/><circle cx="24" cy="24" r="5"/><path d="m11 47 13-14 9 9 9-15 12 20"/>','fam-generaciones':'<circle cx="20" cy="21" r="10"/><circle cx="43" cy="36" r="14"/><path d="M6 55q17-14 29 0m3-41 9 6-7 9"/>','fam-sostiene':'<path d="M7 36q13-10 25 7 12-17 25-7M10 38v12l22 9 22-9V38M32 6l13 13-13 13-13-13Z"/>','fam-sentimos':'<path d="M32 55C18 44 7 30 9 19 12 8 26 9 32 20 38 9 52 8 55 19 57 30 46 44 32 55Z"/><path d="M13 32h12l5-9 5 18 5-9h11"/>','fam-risas':'<circle cx="32" cy="32" r="24"/><path d="M16 35q16 25 32 0M18 23q5-5 10 0m8 0q5-5 10 0"/>','fam-querernos':'<path d="M7 29 32 8l25 21M13 26v29h38V26M32 47c-8-6-13-11-9-16 4-4 8-1 9 2 1-3 5-6 9-2 4 5-1 10-9 16Z"/>','fam-diferente':'<path d="M32 57V31m0 9Q9 39 10 15q22 1 22 25m0-9Q54 27 54 6 32 8 32 31"/>','fam-legado':'<path d="M32 58V13M19 23l13-13 13 13M15 40q17 15 34 0M10 34q-8 17 7 24m37-24q8 17-7 24"/><circle cx="32" cy="8" r="4"/>'};Object.assign(ART,familyArt,{"midnight":"<path d=\"M17 25Q5 19 9 6q5 8 15 10m23 9Q59 19 55 6q-5 8-15 10\"/><ellipse cx=\"25\" cy=\"31\" rx=\"16\" ry=\"11\" transform=\"rotate(-35 25 31)\"/><ellipse cx=\"39\" cy=\"39\" rx=\"16\" ry=\"11\" transform=\"rotate(-35 39 39)\"/><path d=\"M39 52q15 10 19-4m-6 2 6-2-1 6M32 7v10m-5-5h10\"/>","mid-chispa":"<path d=\"m32 5-20 32h18l-3 22 25-34H34Z\"/>","mid-confesiones":"<path d=\"M8 14h48v30H32l-13 11V44H8Z M22 25h20m-20 8h13\"/>","mid-caos":"<path d=\"M10 35q22-30 44 0-22 30-44 0Z M18 33q5-6 10 0m8 0q5-6 10 0M24 42q8 7 16 0\"/>","mid-dilemas":"<path d=\"M32 57V32L12 12m20 20 20-20M12 26V12h14m12 0h14v14\"/>","mid-singuion":"<path d=\"M9 32c0-14 13-19 23-6 10-13 23-8 23 6s-13 19-23 6C22 51 9 46 9 32Z\"/>","mid-bajollave":"<rect x=\"13\" y=\"27\" width=\"38\" height=\"29\" rx=\"4\"/><path d=\"M21 27V18a11 11 0 0 1 22 0v9M32 39v9\"/>","mid-retos":"<path d=\"M12 17l32-9 9 32-32 9ZM8 33l7 23 26-7\"/><circle cx=\"26\" cy=\"23\" r=\"2\"/><circle cx=\"41\" cy=\"28\" r=\"2\"/>"},{puertacerrada:'<path d="M17 57V10h30v47M12 57h40M23 15l18 4v35l-18 3Z"/><circle cx="36" cy="36" r="2"/><path d="M50 5v12m-6-6h12"/>'});Object.assign(ART,{"special-wild":"<path d=\"M12 15h40v34H12Z M32 20l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z\"/><path d=\"M8 11h48v42H8Z\"/>","special-all":"<circle cx=\"32\" cy=\"16\" r=\"7\"/><circle cx=\"15\" cy=\"35\" r=\"7\"/><circle cx=\"49\" cy=\"35\" r=\"7\"/><path d=\"M20 47q12 12 24 0M20 23l-3 5m27-5 3 5\"/>","special-duo":"<ellipse cx=\"23\" cy=\"30\" rx=\"17\" ry=\"11\" transform=\"rotate(-35 23 30)\"/><ellipse cx=\"41\" cy=\"35\" rx=\"17\" ry=\"11\" transform=\"rotate(35 41 35)\"/><path d=\"M32 5v10m-5-5h10\"/>","special-choice":"<path d=\"M32 55V31L12 12m20 19 20-19M12 25V12h13m14 0h13v13\"/><circle cx=\"32\" cy=\"43\" r=\"5\"/>","special-roulette":"<circle cx=\"32\" cy=\"32\" r=\"24\"/><circle cx=\"32\" cy=\"32\" r=\"6\"/><path d=\"M32 8v18m0 12v18M8 32h18m12 0h18M15 15l13 13m8 8 13 13M15 49l13-13m8-8 13-13M29 3h6\"/>"});function isFamily(){return config.mode==='familia'}function isMidnight(){return config.mode==='midnight'}Object.assign(ART,{"mid-attraction":"<ellipse cx=\"23\" cy=\"32\" rx=\"15\" ry=\"21\" transform=\"rotate(-28 23 32)\"/><ellipse cx=\"41\" cy=\"32\" rx=\"15\" ry=\"21\" transform=\"rotate(28 41 32)\"/><path d=\"M32 17v10m-5-5h10\"/>","mid-voices":"<path d=\"M8 32h7l6-14 9 29 8-34 8 25 5-6h5\"/><path d=\"M12 12q20-13 40 0M12 52q20 13 40 0\"/>","mid-proximity":"<path d=\"M26 11A23 23 0 1 0 26 53M38 11A23 23 0 1 1 38 53\"/><circle cx=\"32\" cy=\"32\" r=\"5\"/><path d=\"M32 3v8m0 42v8\"/>","mid-fantasy":"<path d=\"M32 5 40 23 59 32 40 41 32 59 24 41 5 32 24 23Z\"/><circle cx=\"32\" cy=\"32\" r=\"7\"/><path d=\"M9 10v8m-4-4h8M51 50v8m-4-4h8\"/>","mid-desire":"<path d=\"M32 7q-19 15-13 28 3 5 8 8-3-12 6-17 3 13 11 18 12-18-12-37Z\"/><path d=\"M32 45q-7 5 0 13 8-6 0-13Z\"/><path d=\"M10 48h10m24 0h10\"/>","mid-confess":"<rect x=\"7\" y=\"13\" width=\"50\" height=\"36\" rx=\"7\"/><path d=\"m15 49 2 9 12-9M8 16l24 19 24-19\"/><path d=\"M32 8v9m-4-4h8\"/>","mid-boundaries":"<path d=\"M32 6 55 17v16c0 12-12 21-23 25C21 54 9 45 9 33V17Z\"/><path d=\"M20 32h24M32 20v24\"/><circle cx=\"32\" cy=\"32\" r=\"15\"/>","mid-whisper":"<path d=\"M9 31q12-17 25-7t21 2M9 41q12-17 25-7t21 2M11 16l8-5m25 41 8-5\"/><circle cx=\"32\" cy=\"10\" r=\"3\"/>","mid-zone":"<path d=\"M11 57V28a21 21 0 0 1 42 0v29ZM18 57V29a14 14 0 0 1 28 0v28\"/><circle cx=\"32\" cy=\"34\" r=\"5\"/><path d=\"M32 39v10M6 57h52\"/>","pareja-zone":"<path d=\"M8 57V28a24 24 0 0 1 48 0v29M8 57h48M18 57V28a14 14 0 0 1 28 0v29\"/><ellipse cx=\"28\" cy=\"35\" rx=\"8\" ry=\"10\" transform=\"rotate(-32 28 35)\"/><ellipse cx=\"36\" cy=\"39\" rx=\"8\" ry=\"10\" transform=\"rotate(-32 36 39)\"/><path d=\"M32 8v8m-4-4h8\"/>","special-general":"<path d=\"M32 5 38 24 57 32 38 40 32 59 26 40 7 32 26 24Z\"/><circle cx=\"32\" cy=\"32\" r=\"18\" stroke-dasharray=\"2 5\"/>","special-family":"<path d=\"M32 58V16m0 20L15 25m17 5 17-13\"/><path d=\"M8 23q20-5 16 13-18-1-16-13ZM40 19q1-16 18-14-1 16-18 14Z\"/><path d=\"M23 9 32 3l9 6-9 6Z\"/>","special-midnight":"<path d=\"M43 6A26 26 0 1 0 57 43 24 24 0 0 1 43 6Z\"/><path d=\"M46 16v14m-7-7h14M24 35v12m-6-6h12\"/>","live-light":"<path d=\"M8 44q12-23 24-12t24-12M8 53q12-23 24-12t24-12\"/><circle cx=\"14\" cy=\"13\" r=\"5\"/>","live-deep":"<circle cx=\"32\" cy=\"32\" r=\"24\"/><circle cx=\"32\" cy=\"32\" r=\"14\"/><path d=\"M32 4v13m0 30v13M4 32h13m30 0h13\"/><circle cx=\"32\" cy=\"32\" r=\"4\"/>","live-deck":"<rect x=\"13\" y=\"8\" width=\"31\" height=\"44\" rx=\"5\" transform=\"rotate(-12 28 30)\"/><rect x=\"22\" y=\"13\" width=\"31\" height=\"44\" rx=\"5\" transform=\"rotate(12 37 35)\"/><path d=\"M37 25v12m-6-6h12\"/>","live-pause":"<circle cx=\"32\" cy=\"32\" r=\"25\"/><path d=\"M26 20v24m12-24v24\"/>","live-close":"<path d=\"M9 47h46M15 39a17 17 0 0 1 34 0M32 9v12M9 21l7 7m39-7-7 7\"/><path d=\"M23 53h18\"/>"});
window.SinGuionArt=id=>artIcon(Object.prototype.hasOwnProperty.call(ART,id)?id:'mixto');
Object.assign(ART,{"fam-imaginacion":"<path d=\"M8 45Q20 34 32 43Q44 34 56 45V56Q44 46 32 55Q20 46 8 56Z\"/><path d=\"M32 43v12M32 7l4 11 11 4-11 4-4 11-4-11-11-4 11-4Z\"/><path d=\"M11 12v8m-4-4h8M49 7v8m-4-4h8\"/><circle cx=\"52\" cy=\"34\" r=\"2\"/><circle cx=\"13\" cy=\"31\" r=\"2\"/>"});
function privateGroupMode(mode){return ['amigos','fiesta','mixto'].includes(mode)}
function visibleDecks(){return decks.filter(d=>!d.special&&(!(isFamily()&&config.familyAge==='little')||d.earlyYears===true)&&!(onboardingAge==='minor'&&d.adult)&&!!d.midnightOnly===isMidnight()&&!!d.family===isFamily()&&(!d.coupleOnly||((config.mode==='pareja'||(d.id==='puertacerrada'&&privateGroupMode(config.mode)))&&config.adult&&config.adultTier>=(d.adultTier||3))))}function adultAllowed(c,cfg){const deck=deckBy[c.deck],tier=cfg.adultTier||1;if(cfg.mode==='midnight')return !!deck.midnightOnly&&cfg.adult===true&&c.adultContext==='midnight'&&[1,2,3,4].includes(tier)&&c.adultTier<=tier;if(deck.midnightOnly)return false;if(!deck.adult)return true;if(deck.id==='puertacerrada'&&['amigos','fiesta','mixto'].includes(cfg.mode))return cfg.adult===true&&tier===3&&c.type==='Pregunta'&&/^puertacerrada-0(?:0[1-9]|[1-3][0-9]|40)$/.test(c.id);if(deck.coupleOnly)return cfg.mode==='pareja'&&cfg.adult===true&&tier>=(deck.adultTier||3)&&c.adultContext==='couple'&&c.adultTier<=tier;return cfg.adult===true&&cfg.mode!=='familia'&&['pareja','amigos','fiesta','mixto'].includes(cfg.mode)&&(c.adultContext==='group'||(c.adultContext==='couple'&&cfg.mode==='pareja'))&&c.adultTier<=tier&&(tier<3||cfg.mode==='pareja');}function familyBandAllowed(c,age){if(age==='little')return c.earlyYears===true;return c.band==='base'||(age==='teens'&&c.band==='teen')||(age==='adults'&&['teen','adult'].includes(c.band))}const defaults={midnight:decks.filter(d=>d.midnightOnly).map(d=>d.id),familia:family.decks.map(d=>d.id),pareja:['hielo','amistad','conexion','vulnerabilidad','recuerdos','amor','futuro','dilemas','retos','momentos'],amigos:['hielo','amistad','conexion','vulnerabilidad','recuerdos','futuro','dilemas','humor','retos','momentos'],fiesta:['hielo','amistad','dilemas','humor','retos','momentos'],mixto:original.decks.filter(d=>!d.adult).map(d=>d.id)};let familyAgeConfirmed=false;let config={mode:'pareja',occasion:'reconectar',level:3,adult:false,selected:new Set(defaults.pareja),names:''};let session=null,sound=false,audio=null;let ticker=null;config.durationMode='free';config.durationValue=0;config.answerMode='all';config.familyAge='mix';config.adultTier=1;config.midnightCount=3;config.mood='balance';config.specials=true;config.transversalTag='';config.playerCount=3;config.experience='';config.favoriteOnly=false;config.quickOnly=false;config.playStyle='mixed';config.gameEnergy=0;config.maxCardIntensity=5;const HISTORY='entre-nos-recent-v1',HISTORY_OPT='entre-nos-history-opt-v1';function historyOn(){try{return localStorage.getItem(HISTORY_OPT)==='yes'}catch{return false}}function recentCards(){try{const data=JSON.parse(localStorage.getItem(HISTORY)||'[]');return Array.isArray(data)?data.filter(id=>typeof id==='string'&&byId[id]).slice(-800):[]}catch{return []}}function rememberCard(c){if(!historyOn())return;try{localStorage.setItem(HISTORY,JSON.stringify([...recentCards().filter(id=>id!==c.id),c.id].slice(-800)))}catch{}}function clearHistory(){try{localStorage.removeItem(HISTORY)}catch{}}
const KEY='entre-nos-session-v1';function save(){try{localStorage.setItem(KEY,JSON.stringify(session));}catch{}}function hasSavedGame(){try{return localStorage.getItem(KEY)!==null}catch{return false}}function removeSavedGame(){try{localStorage.removeItem(KEY);return localStorage.getItem(KEY)===null}catch{return false}}function refreshSavedGameControls(){const valid=!!load(),exists=hasSavedGame();$('resume').hidden=!valid;$('welcomeResume').hidden=!valid;$('deleteSavedGame').hidden=!exists;$('welcomeDeleteSavedGame').hidden=!exists}function deleteSavedGame(){if(!hasSavedGame()){refreshSavedGameControls();return}if(!confirm('¿Borrar la partida guardada? Se perderán el progreso y los nombres de esa partida. Tus favoritos, preferencias e historial de cartas se conservarán.'))return;if(!removeSavedGame()){for(const id of ['deleteSavedStatus','welcomeDeleteSavedStatus'])$(id).textContent='No se pudo borrar la partida. Inténtalo de nuevo.';return}session=null;config.names='';$('players').value='';config.adult=false;config.adultTier=1;for(const d of decks.filter(d=>d.adult))config.selected.delete(d.id);render();for(const id of ['deleteSavedStatus','welcomeDeleteSavedStatus'])$(id).textContent='Partida guardada borrada.'}function erase(){try{localStorage.removeItem(KEY);}catch{}}function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(!s||!Array.isArray(s.ids)||!s.ids.length||!s.ids.every(id=>byId[id])||!Array.isArray(s.players)||!s.players.length||!Number.isInteger(s.pos)||s.pos<0||s.pos>=s.ids.length||!Array.isArray(s.turns)||s.turns.length!==s.ids.length||s.turns.some(t=>!Number.isInteger(t)||t<0||t>=s.players.length)||!s.config)return null;if(!modes.some(m=>m[0]===s.config.mode)||!Array.isArray(s.config.selected))return null;if(s.players.length<2||s.players.length>16||s.players.some(p=>typeof p!=='string'||!p.trim()||p.length>40)||new Set(s.ids).size!==s.ids.length)return null;if(s.config.mode==='pareja'&&s.players.length!==2)return null;if(!Array.isArray(s.seen)||!Array.isArray(s.skipped)||s.seen.some(id=>!s.ids.includes(id))||s.skipped.some(id=>!s.ids.includes(id)))return null;if(s.config.mode==='familia'&&!['little','kids','teens','adults','mix'].includes(s.config.familyAge||'mix'))return null;if(typeof s.config.adult!=='boolean'||(s.config.adultTier!==undefined&&![1,2,3,4].includes(s.config.adultTier))||(s.config.maxCardIntensity!==undefined&&(!Number.isInteger(s.config.maxCardIntensity)||s.config.maxCardIntensity<1||s.config.maxCardIntensity>5)))return null;if(s.ids.some(id=>{const c=byId[id],d=deckBy[c.deck];return (d.special&&!specialAllowed(c,s.config))||(s.config.playStyle==='games'&&!d.special)||(s.config.playStyle==='classic'&&d.special)||(s.config.maxCardIntensity&&engine.intensity(c)>s.config.maxCardIntensity)||!adultAllowed(c,s.config)||(!d.adult&&!d.family&&(c.audience==='couple'&&s.config.mode!=='pareja'))||(!d.adult&&c.level>(s.config.level||3))}))return null;if(s.config.mode==='midnight'&&(s.players.length<2||s.players.length>16))return null;if(s.ids.some(id=>!!deckBy[byId[id].deck].family!==(s.config.mode==='familia')))return null;if(s.config.mode==='familia'&&(s.config.adult||s.ids.some(id=>!familyBandAllowed(byId[id],s.config.familyAge||'mix'))))return null;return s;}catch{return null}}
function button(label,cls,active,handler){const b=document.createElement('button');b.type='button';b.className=cls+(active?' active':'');b.setAttribute('aria-pressed',String(active));b.textContent=label;b.onclick=handler;return b;}
function specialAllowed(c,cfg){if(!deckBy[c.deck].special||cfg.specials!==true)return false;if((cfg.playStyle==='games'&&c.effect==='wild')||(cfg.gameEnergy&&c.gameEnergy!==cfg.gameEnergy))return false;if(cfg.maxCardIntensity&&engine.intensity(c)>cfg.maxCardIntensity)return false;if(cfg.mode==='familia')return c.context==='family'&&!cfg.adult&&familyBandAllowed(c,cfg.familyAge||'mix')&&c.level<=(cfg.level||3);if(cfg.mode==='midnight')return c.context==='midnight'&&adultAllowed(c,cfg);return c.context==='general'&&['pareja','amigos','fiesta','mixto'].includes(cfg.mode)&&!(['pareja','amigos','fiesta','mixto'].includes(cfg.mode)&&cfg.adult&&cfg.adultTier>=3)&&c.level<=(cfg.level||3)}function eligible(c){if(deckBy[c.deck].special||engine.intensity(c)>(config.maxCardIntensity||5))return false;if(isMidnight())return adultAllowed(c,config);if(deckBy[c.deck].midnightOnly)return false;if(isFamily())return !!deckBy[c.deck].family&&!deckBy[c.deck].adult&&familyBandAllowed(c,config.familyAge)&&c.level<=config.level;if(deckBy[c.deck].family)return false;if(deckBy[c.deck].adult)return adultAllowed(c,config)&&(c.occasion==='all'||c.occasion===config.occasion);return c.level<=config.level&&(c.audience==='all'||(c.audience==='couple'&&config.mode==='pareja'))&&(!deckBy[c.deck].adult||config.adult)&&(c.occasion==='all'||c.occasion===config.occasion)}const FAV='singuion-favorites-v1',PRESET='singuion-preset-v1';function readLocal(key,fallback){try{return JSON.parse(localStorage.getItem(key)||'null')??fallback}catch{return fallback}}function writeLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}function favoriteEligible(c){return !!c&&!deckBy[c.deck].adult&&!deckBy[c.deck].family&&!deckBy[c.deck].special&&c.audience==='all'&&c.occasion==='all'}function favorites(){const a=readLocal(FAV,[]);return Array.isArray(a)?[...new Set(a.filter(id=>favoriteEligible(byId[id])))]:[]}function specialPool(cfg=config){return special.cards.filter(c=>specialAllowed(c,cfg)&&engine.intensity(c)<=(cfg.maxCardIntensity||5)&&(!cfg.gameEnergy||c.gameEnergy===cfg.gameEnergy)&&(!cfg.quickOnly||engine.light(c))&&(cfg.playStyle!=='games'||c.effect!=='wild'))}function gamePool(){return config.playStyle==='games'?specialPool():pool()}function pool(){const fav=config.favoriteOnly?new Set(favorites()):null;return cards.filter(c=>config.selected.has(c.deck)&&eligible(c)&&(!fav||fav.has(c.id))&&(!config.quickOnly||engine.light(c)))}function compactSnapshot(){const active=id=>{const el=$(id)?.querySelector('[aria-pressed="true"]');return el?.textContent.trim()||''};const selectedMode=modes.find(m=>m[0]===config.mode);window.SinGuionCompact?.refresh({mode:selectedMode?.[1]||'Partida',players:getPlayers().length,family:isFamily(),age:onboardingAge,ageLabel:active('familyAges'),needsAge:isFamily()&&onboardingAge==='minor'&&!familyAgeConfirmed,needsConsent:isMidnight()&&!config.adult,level:active('levels')||'Nivel '+config.level,adult:config.adult===true,decks:visibleDecks().filter(d=>config.selected.has(d.id)&&cards.some(c=>c.deck===d.id&&eligible(c))).length,available:gamePool().length,experience:active('experiences'),mood:engine.moodBy(config.mood).name,duration:config.durationMode==='cards'?config.durationValue+' cartas':config.durationMode==='time'?config.durationValue+' min':'Sin límite',theme:active('themeTags'),play:active('playStyles'),ceiling:config.maxCardIntensity||5,history:historyOn(),gamesOnly:config.playStyle==='games'})}window.SinGuionSetupSnapshot=compactSnapshot;function renderDuration(){const mode=config.durationMode||'free';$('lengthModes').replaceChildren(...[['free','Sin límite'],['cards','Por cartas'],['time','Por tiempo']].map(([id,n])=>button(n,'chip',mode===id,()=>{config.durationMode=id;config.durationValue=id==='free'?0:id==='cards'?10:20;render()})));const values=mode==='cards'?[5,10,15,20,30]:mode==='time'?[10,15,20,30,45,60]:[];$('lengthOptions').replaceChildren(...values.map(n=>button(n+(mode==='cards'?' cartas':' min'),'chip',config.durationValue===n,()=>{config.durationValue=n;renderDuration()})));const available=gamePool().length,sec=engine.estimate(config,getPlayers().length);$('lengthHint').textContent=mode==='cards'?`Hasta ${Math.min(available,config.durationValue)} cartas · aprox. ${Math.ceil(Math.min(available,config.durationValue)*sec/60)} min + cierre opcional. Se puede terminar antes.`:mode==='time'?`${config.durationValue} min · aprox. ${Math.min(available,Math.max(1,Math.floor(config.durationValue*60/sec)))} cartas; a su ritmo.`:'Jueguen hasta que quieran terminar.';compactSnapshot();}function renderAnswerMode(){const mode=config.answerMode||(config.mode==='pareja'?'all':'turn');$('answerModes').replaceChildren(...[['all',config.mode==='pareja'?'Ambos responden':'Todos responden'],['turn','Por turnos']].map(([id,n])=>button(n,'chip',mode===id,()=>{config.answerMode=id;renderAnswerMode();renderDuration()})));$('answerHint').textContent=mode==='all'?'Cada persona tiene su momento para hablar. Pueden pasar cualquier pregunta.':'Una persona responde y las demás escuchan; la conversación puede continuar libremente.';}function render(){if(onboardingAge==='minor'){if(config.familyAge==='adults'){config.familyAge='mix';familyAgeConfirmed=false}config.adult=false;config.adultTier=1;if(config.mode==='midnight')config.mode='familia';for(const d of decks.filter(d=>d.adult))config.selected.delete(d.id)}$('adult').disabled=onboardingAge==='minor';$('adultLabel').hidden=onboardingAge==='minor';renderAnswerMode();const littleMode=isFamily()&&config.familyAge==='little';if(littleMode){config.playStyle='classic';config.specials=false;config.gameEnergy=0}const privateMode=!isMidnight()&&config.adult&&config.adultTier>=3;if(privateMode&&config.playStyle==='games'){config.playStyle='classic';config.specials=false}const style=config.playStyle||(config.specials===false?'classic':'mixed');$('playStyles').replaceChildren(...[['classic','Solo cartas'],['mixed','Cartas + minijuegos'],['games','Solo minijuegos']].map(([id,label])=>{const b=button(label,'chip',style===id,()=>{config.playStyle=id;config.specials=id!=='classic';config.favoriteOnly=false;config.quickOnly=false;render()});b.disabled=(privateMode&&id==='games')||(littleMode&&id!=='classic');return b}));$('energySettings').hidden=style==='classic'||privateMode;$('gameEnergies').replaceChildren(...[[0,'Todas'],[1,'1 · Relax'],[2,'2 · Cómplices'],[3,'3 · Caos creativo']].map(([id,label])=>button(label,'chip',(config.gameEnergy||0)===id,()=>{config.gameEnergy=id;render()})));$('gameEnergyHint').textContent=privateMode?'La colección privada conserva su dinámica exclusiva.':`${specialPool().length} dinámicas compatibles. La energía no aumenta la exposición personal ni desbloquea contenido adulto.`;$('cardIntensities').replaceChildren(...[1,2,3,4,5].map(n=>button(String(n),'chip',(config.maxCardIntensity||5)===n,()=>{config.maxCardIntensity=n;render()})));$('cardIntensityHint').textContent=`Tope adicional ${config.maxCardIntensity||5}/5 según profundidad, exposición y sensibilidad preliminares; no modifica permisos 18+.`;$('playerCount').value=String(config.playerCount||3);$('playerCount').disabled=config.mode==='pareja'||isMidnight();$('favoriteStart').disabled=!favorites().length;$('experiences').replaceChildren(...[['','Clásica'],['complices','Cómplices'],['caos','Caos total'],['primeras','Primeras impresiones'],['capitulo','Siguiente capítulo']].map(([id,label])=>button(label,'chip',config.experience===id,()=>{config.experience=id;config.favoriteOnly=false;config.quickOnly=false;if(id==='complices'||id==='caos'){config.specials=true;if(config.playStyle==='classic')config.playStyle='mixed';}if(id==='primeras'){config.level=Math.min(config.level,2);config.transversalTag='pequenos_descubrimientos'}if(id==='capitulo')config.transversalTag='horizontes';render()})));$('experienceHint').textContent=({complices:'Prioriza coincidencias y preferencias, sin puntuaciones.',caos:'Prioriza ficción, improvisación y retos creativos.',primeras:'Prioriza curiosidad ligera, sin exigir intimidad.',capitulo:'Prioriza metas y nuevas posibilidades.'})[config.experience]||'Selecciona una experiencia opcional. Se conservan los límites de la modalidad.';const tags=[['','Sin tema preferido'],['horizontes','Horizontes'],['pequenos_descubrimientos','Pequeños descubrimientos'],['pequenas_victorias','Pequeñas victorias'],['constelaciones','Constelaciones'],['arte_de_acompanar','El arte de acompañar']];$('themeTags').replaceChildren(...tags.map(([id,label])=>button(label,'chip',(config.transversalTag||'')===id,()=>{config.transversalTag=id;render()})));$('themeHint').textContent=config.transversalTag?`${pool().filter(c=>c.transversalTags?.includes(config.transversalTag)).length} cartas compatibles con este tema. Se prioriza, no se excluyen otras.`:'Los temas son opcionales; no cambian tus barajas ni límites.';$('specialToggle').checked=config.specials!==false;$('specialToggle').disabled=style==='games'||littleMode;$('specialHint').textContent=privateMode?'La modalidad privada conserva sus barajas, dados y momentos opcionales.':config.specials===false?'Partida clásica, sin interrupciones especiales.':'Sorpresas intercaladas: comodines, duplas, elecciones, ruletas y respuestas simultáneas. No aumentan el número de cartas elegido.';$('moods').replaceChildren(...engine.moods.map(m=>{const b=button('', 'mood-card',config.mood===m.id,()=>{config.mood=m.id;render()});const t=document.createElement('b');t.textContent=m.name;const d=document.createElement('small');d.textContent=m.desc;b.append(t,d);return b}));$('moodHint').textContent='El ambiente orienta la selección; no cambia tus límites ni activa barajas.';$('historyToggle').checked=historyOn();$('historyHint').textContent=historyOn()?`${recentCards().length} cartas recordadas en este dispositivo. Si quedan pocas alternativas, podrán volver a aparecer.`:'Sin historial entre partidas. La partida actual sí puede guardarse para continuar.';$('midnightSettings').hidden=!isMidnight();$('midnightCount').replaceChildren(...Array.from({length:15},(_,i)=>i+2).map(n=>button(String(n),'chip',config.midnightCount===n,()=>{config.midnightCount=n;render()})));$('emotionSection').hidden=isMidnight();$('adultSettings').hidden=isFamily()||!config.adult;const options=isMidnight()?[['1','Chispa'],['2','Picardía'],['3','Medianoche · sin filtros'],['4','🔥 Zona Prohibida']]:[['1','Coqueteo'],['2',config.mode==='pareja'?'Íntimo':'Picante entre amigos'],['3','A puerta cerrada'],...(config.mode==='pareja'?[['4','🔥 Zona Prohibida']]:[])];$('adultTiers').replaceChildren(...options.map(([id,n])=>button(n,'chip',config.adultTier===Number(id),()=>{const tier=Number(id);if(isMidnight()&&tier>1&&!confirm(tier===4?'¿Todas las personas adultas quieren activar Zona Prohibida? Esta modalidad aborda deseos y límites íntimos. Ninguna carta autoriza contacto físico: cada acción requiere un acuerdo independiente y cualquiera puede detenerse.':tier===3?'¿Todas las personas adultas desean incluir conversaciones más íntimas sobre sexualidad y vínculos? Nadie tiene que revelar experiencias ni realizar actos físicos.':'¿Todas las personas adultas desean subir la picardía? Cualquiera puede pasar.'))return;if(!isMidnight()&&tier===3&&!confirm('¿Todas las personas adultas desean abrir conversaciones íntimas de A puerta cerrada? Pueden pasar cualquiera.'))return;if(config.mode==='pareja'&&tier===4&&!confirm('Zona Prohibida es solo para dos adultos que lo elijan juntos. Incluye deseos, preguntas atrevidas y propuestas de cercanía. Ninguna carta da permiso automático para besar o tocar; ambos pueden cambiar o pasar cualquier reto. ¿Los dos aceptan?'))return;if(!isMidnight()&&tier===2&&config.mode!=='pareja'&&!confirm('¿Todas las personas adultas aceptan preguntas más personales de coqueteo y humor, sin presión ni revelar intimidades de terceros?'))return;config.adultTier=tier;if(config.mode==='pareja'&&tier===4){config.selected=new Set(['puertacerrada','pareja-zone']);}else if(!isMidnight()&&tier===3){config.selected=new Set(['puertacerrada']);}else if(config.selected.has('puertacerrada')||config.selected.has('pareja-zone')){config.selected=new Set([...defaults[config.mode],...original.decks.filter(d=>d.adult&&!d.coupleOnly&&!d.midnightOnly).map(d=>d.id)]);}render()})));$('adultTierHint').textContent=isMidnight()?['','Chispa: humor, imaginación y coqueteo.','Picardía: confesiones y dilemas personales.','Medianoche: temas íntimos, sexualidad y diversidad de vínculos.','Zona Prohibida: preguntas sobre deseos, límites y propuestas íntimas. No autoriza contacto ni actos físicos.'][config.adultTier]:config.adultTier===4?'Zona Prohibida para parejas: deseos, tensión romántica y propuestas de cercanía. Solo con acuerdo mutuo, sin obligaciones ni contacto automático.':config.adultTier===3?'A puerta cerrada: versión para pareja o grupo de adultos, con preguntas adaptadas, dados y momentos opcionales. Solo se selecciona esta baraja inicialmente. Ajusta el tope de intensidad si necesitas más cartas.':config.adultTier===2?(config.mode==='pareja'?'Conversación íntima y preferencias, además del coqueteo.':'Anécdotas y picardía cuidadosamente seleccionadas; no se muestran preguntas reservadas a parejas.'):'Coqueteo y humor de baja exposición.';$('familySettings').hidden=!isFamily();$('adultLabel').hidden=isFamily()||onboardingAge!=='adult';$('adult').disabled=isFamily()||onboardingAge!=='adult';$('occasionSection').hidden=isFamily()||isMidnight();$('familyAges').replaceChildren(...[['little','Peques · 3–5'],['kids','Kids · 6–11'],['teens','Teens · 12–17'],['adults','Adultos · 18+'],['mix','Edades mixtas · desde 6']].filter(([id])=>onboardingAge!=='minor'||id!=='adults').map(([id,n])=>button(n,'chip',config.familyAge===id,()=>{const wasLittle=config.familyAge==='little';familyAgeConfirmed=true;config.familyAge=id;if(id==='little'){config.selected=new Set(['fam-imaginacion']);config.level=1;config.maxCardIntensity=2;config.durationMode='cards';config.durationValue=10;config.playStyle='classic';config.specials=false}else if(wasLittle){config.selected=new Set(defaults.familia);config.level=3;config.maxCardIntensity=5;config.playStyle='mixed';config.specials=true}render()})));$('familyAgeHint').textContent=config.familyAge==='little'?'32 cartas cortas para jugar con imaginación, dibujos, sonidos y palabras. Un adulto puede leerlas; no hace falta escribir ni usar materiales.':(family.cards.filter(c=>familyBandAllowed(c,config.familyAge)).length+' cartas potenciales según la edad elegida; ajusten la selección al participante más joven.'); $('total').textContent=isMidnight()?'SIN ETIQUETAS · 210 cartas · 7 barajas · 10 cierres':isFamily()?'RAÍCES · '+family.cards.length+' cartas familiares · '+family.decks.length+' barajas y cierre':`${original.cards.filter(c=>!deckBy[c.deck].midnightOnly).length+closing.length} cartas originales · ${original.decks.filter(d=>!d.midnightOnly).length} barajas y cierre`;$('modes').replaceChildren();for(const [id,name,sym,desc] of modes){if(onboardingAge==='minor'&&id==='midnight')continue;const b=button('', 'tile',config.mode===id,()=>{if(config.mode===id)return;if(config.mode!==id){config.adult=false;config.adultTier=1;config.answerMode=(id==='pareja'||id==='familia')?'all':'turn';if(id==='familia'||config.mode==='familia'){config.adult=false;config.level=3;config.occasion=id==='familia'?'all':'reconectar';}}config.mode=id;if(id==='familia')familyAgeConfirmed=false;config.favoriteOnly=false;config.quickOnly=false;config.playStyle='mixed';config.specials=true;config.gameEnergy=0;config.experience='';config.selected=new Set([...defaults[id],...original.decks.filter(d=>id!=='familia'&&id!=='midnight'&&!d.midnightOnly&&d.adult&&config.adult&&config.selected.has(d.id)).map(d=>d.id)]);render()});const i=document.createElement('span');i.className='tileicon';i.innerHTML=artIcon(id);const t=document.createElement('b');t.textContent=name;const sub=document.createElement('small');sub.textContent=desc;b.append(i,t,sub);if(id==='familia')b.classList.add('family-tile');if(id==='midnight')b.classList.add('midnight-tile');$('modes').append(b)}$('occasions').replaceChildren(...occasions.map(([id,n])=>{const b=button(n,'chip occasion-chip',config.occasion===id,()=>{config.occasion=id;if(id!=='all')config.selected.add('momentos');render()});const mark=document.createElement('span');mark.className='occasion-icon';mark.innerHTML=artIcon(id);const label=document.createElement('span');label.textContent=n;b.replaceChildren(mark,label);return b}));$('levels').replaceChildren(...['1 · Suave','2 · Curioso','3 · Conexión','4 · Profundo','5 · Sin filtros'].map((n,i)=>button(n,'chip',config.level===i+1,()=>{config.level=i+1;render()})));$('levelhint').textContent=hints[config.level-1];$('adult').checked=config.adult;$('decks').replaceChildren();for(const d of visibleDecks()){const count=cards.filter(c=>c.deck===d.id&&eligible(c)).length;const locked=d.adult&&(!config.adult||count===0);const b=button('', 'deck'+(locked?' locked':''),config.selected.has(d.id)&&!locked,()=>{if(config.selected.has(d.id))config.selected.delete(d.id);else config.selected.add(d.id);render()});b.disabled=locked;const symbol=document.createElement('span');symbol.className='deck-icon';symbol.innerHTML=artIcon(d.id);const label=document.createElement('span');label.textContent=d.name;const small=document.createElement('small');small.textContent=locked?(config.adult?'No disponible en esta modalidad':'Activa 18+'):`${count} disponibles`;label.append(small);b.append(symbol,label);$('decks').append(b)}renderDuration();const n=gamePool().length;$('available').textContent=config.playStyle==='games'?`${n} minijuegos compatibles (no depende de las barajas de preguntas).`:`${n} cartas disponibles con esta selección.`;$('start').disabled=n===0||(isFamily()&&onboardingAge==='minor'&&!familyAgeConfirmed)||(isMidnight()&&!config.adult);refreshSavedGameControls();$('allDecks').textContent=visibleDecks().filter(d=>!d.adult||cards.some(c=>c.deck===d.id&&eligible(c))).every(d=>config.selected.has(d.id))?'Quitar todas':'Seleccionar todas';window.SinGuionSignature?.refresh();compactSnapshot();}
function shuffled(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}function getPlayers(){const names=$('players').value.split(/[,;\n]+/).map(s=>s.trim().slice(0,40)).filter(Boolean).slice(0,16);const n=config.mode==='pareja'?2:isMidnight()?Math.max(2,Math.min(16,Math.max(config.midnightCount||3,names.length))):Math.max(2,Math.min(16,Math.max(config.playerCount||3,names.length)));return Array.from({length:n},(_,i)=>names[i]||'Participante '+(i+1))}function buildOrder(list){const recent=historyOn()?recentCards():[];if(config.playStyle==='games'){const remaining=shuffled(specialPool()),out=[];const cap=config.durationMode==='cards'?Math.min(remaining.length,config.durationValue):remaining.length;while(remaining.length&&out.length<cap){const prev=out.at(-1);let candidates=remaining.filter(c=>c.effect!==prev?.effect&&c.conceptCluster!==prev?.conceptCluster);if(!candidates.length)candidates=remaining.filter(c=>c.effect!==prev?.effect);if(!candidates.length)candidates=remaining;const fresh=candidates.filter(c=>!recent.includes(c.id));const chosen=(fresh.length?fresh:candidates)[0];out.push(chosen);remaining.splice(remaining.indexOf(chosen),1)}return out.map(c=>c.id)}let ids=engine.order(list,{...config,playerCount:getPlayers().length,recentClusters:recent.slice(-24).map(id=>byId[id]?.conceptCluster).filter(Boolean)},recent);if(config.specials===false||config.playStyle==='classic'||!ids.length)return ids;const available=specialPool();if(!available.length)return ids;const fresh=shuffled(available.filter(c=>!recent.includes(c.id))),old=shuffled(available.filter(c=>recent.includes(c.id)));let options=[...fresh,...old];const preferred=config.experience==='complices'?['frequency','guess','duo']:config.experience==='caos'?['scene','flash','roulette']:[];if(preferred.length)options.sort((a,b)=>Number(preferred.includes(b.effect))-Number(preferred.includes(a.effect)));let lastEffect='';for(let i=2+Math.floor(Math.random()*2);i<ids.length-2&&options.length;i+=3+Math.floor(Math.random()*3)){const prev=byId[ids[i-1]],next=byId[ids[i+1]];let j=options.findIndex(c=>c.effect!==lastEffect&&c.conceptCluster!==prev?.conceptCluster&&c.conceptCluster!==next?.conceptCluster&&!ids.slice(Math.max(0,i-5),i+6).some(id=>engine.related(c,id)));if(j<0)continue;const c=options.splice(j,1)[0];ids[i]=c.id;lastEffect=c.effect;}return ids}function show(screen){surpriseReset();surpriseSession=null;surpriseUsed=new Set();extraClear();fgReset();mdiceReset();stopMiniTimer();motionGeneration++;motionBusy=false;clearInterval(ticker);ticker=null;if(screen==='game'){updateClock();ticker=setInterval(updateClock,1000)}for(const id of ['welcome','setup','game','closing','end'])$(id).hidden=id!==screen;window.scrollTo({top:0,behavior:'instant'});$(screen).focus?.({preventScroll:true});window.SinGuionSignature?.screen(screen);window.SinGuionCompact?.screen(screen);window.SinGuionMotion?.screen(screen)}function start(){if(onboardingAge===null){show('welcome');$('wizardBack').click();$('wizardMinor').focus();return}if(isFamily()&&onboardingAge==='minor'&&!familyAgeConfirmed){$('familySettings').scrollIntoView({behavior:'auto',block:'center'});$('familyAges').querySelector('button')?.focus();return}if(onboardingAge==='minor'){config.adult=false;config.adultTier=1;if(config.mode==='midnight')return;for(const d of decks.filter(d=>d.adult))config.selected.delete(d.id)}if(config.playStyle==='games'&&!specialPool().length)return;if(isMidnight()&&(!config.adult||!confirm('¿Todas las personas tienen 18 años o más y aceptan el nivel elegido? No se exige contacto, confesiones ni compartir información de terceros.')))return;if(config.mode==='pareja'&&config.adult&&config.adultTier===4&&!confirm('Antes de empezar Zona Prohibida: ¿ambas personas son adultas y desean jugar con este nivel? Cualquier propuesta se puede rechazar, modificar o detener sin explicación.'))return;let ids=buildOrder(pool());if(config.durationMode==='cards'&&config.durationValue>0)ids=ids.slice(0,config.durationValue);if(!ids.length)return;const players=getPlayers();session={ids,players,turns:ids.map((_,i)=>i%players.length),pos:0,skipped:[],seen:[],participation:{},startedAt:Date.now(),deadline:config.durationMode==='time'&&config.durationValue>0?Date.now()+config.durationValue*60000:null,config:{...config,names:$('players').value,selected:[...config.selected]}};show('game');display();}function calmEnabled(){return window.SinGuionSignature?.calm?.()===true}function syncCalmClock(state,quiet,now){if(!state)return false;if(quiet&&Number.isFinite(state.deadline)&&state.deadline>0){state.calmClockRemaining=Math.max(0,state.deadline-now);state.deadline=null;return true}if(!quiet&&Number.isFinite(state.calmClockRemaining)&&state.calmClockRemaining>=0){state.deadline=now+state.calmClockRemaining;delete state.calmClockRemaining;return true}return false}
function updateClock(){const quiet=calmEnabled()||fgState?.active===true;if(syncCalmClock(session,quiet,Date.now()))save();const deadline=session&&session.deadline;const visible=!quiet&&Number.isFinite(deadline)&&deadline>0;$('clock').hidden=!visible;if(!visible){$('timeNotice').hidden=true;return}const remain=Math.max(0,Math.ceil((deadline-Date.now())/1000));$('clock').textContent=`◷ ${Math.floor(remain/60)}:${String(remain%60).padStart(2,'0')}`;$('timeNotice').hidden=remain>0;}function sharedFor(c){if(session?.config?.familyAge==='little'&&session.config.mode==='familia')return false;return ['all','frequency'].includes(c?.effect)||(!c?.effect&&(session.config.answerMode||(session.config.mode==='pareja'?'all':'turn'))==='all')}function renderParticipation(){if(!session)return;const c=byId[session.ids[session.pos]];const shared=sharedFor(c);$('sharedAnswers').hidden=!shared;const sharedPanel=$('sharedAnswers');if(sharedPanel.dataset.card!==c.id){sharedPanel.dataset.card=c.id;sharedPanel.open=shared&&!!c.effect}else if(!shared)sharedPanel.open=false;$('roulette').hidden=!!c.earlyYears||shared||!!c.effect;if(!shared){$('next').disabled=false;return}const id=session.ids[session.pos];session.participation??={};const states=session.participation[id]??={};const count=session.players.filter((_,i)=>states[i]==='ready'||states[i]==='pass').length;$('answerProgress').textContent=`${count} de ${session.players.length} terminaron su turno`;const rows=session.players.map((name,i)=>{const wrap=document.createElement('div');wrap.className='answer-player'+(states[i]?' complete':'');const title=document.createElement('b');title.textContent=name;const choices=document.createElement('div');choices.className='chips';for(const [state,label] of [['ready','Listo'],['pass','Paso']])choices.append(button(label,'chip',states[i]===state,()=>{if(states[i]===state)delete states[i];else states[i]=state;save();renderParticipation()}));wrap.append(title,choices);return wrap});$('answerPlayers').replaceChildren(...rows);$('next').disabled=pauseRequired(c)||(!!c.effect&&count!==session.players.length);}function exposureJump(c,prev){return engine.exposure(c)>(prev?engine.exposure(prev)+1:2)}function pauseRequired(c){const prev=session.pos>0?byId[session.ids[session.pos-1]]:null;return (session.rhythm==='light'&&engine.intensity(c)>2||exposureJump(c,prev)||engine.intensity(c)>=4&&(session.pos<2||session.rhythm==='light'||(prev&&engine.intensity(prev)>=4)||(session.config.durationMode==='cards'&&session.pos>=session.ids.length-2)))&&!session.seen.includes(c.id)&&!session.pauseAccepted?.includes(c.id)}function adultChallenge(c,d){return d.adult===true&&!c.effect&&c.type==='Reto'}function researchCue(c,d,pos){if(c.earlyYears)return 'Pueden hablar, señalar, hacer un gesto, dibujar en el aire o pasar.';if(!d.adult&&!c.effect&&c.type==='Pregunta'&&engine.depth(c)>=3&&pos%3===2)return 'Antes de seguir, si les nace: agradezcan lo compartido, escuchen sin aconsejar o pregunten si desean contar algo más.';return ''}function syncSound(){const quiet=calmEnabled();$('sound').disabled=quiet;$('sound').textContent=quiet?'♪ Sin sonido · tranquilo':`♪ Sonido: ${sound?'sí':'no'}`;$('sound').setAttribute('aria-pressed',String(sound&&!quiet))}function display(){surpriseReset();fgReset();mdiceReset();stopMiniTimer();updateClock();syncSound();if(!session)return;const c=byId[session.ids[session.pos]],d=deckBy[c.deck];const p=session.players[session.turns[session.pos]];const little=!!c.earlyYears;$('game').dataset.little=little?'yes':'no';$('quietTools').open=false;$('lighten').hidden=little;$('skip').textContent=little?'Pasar':'Paso con estilo';if(!pauseRequired(c)&&!session.seen.includes(c.id)){session.seen.push(c.id);rememberCard(c)}$('favorite').hidden=!favoriteEligible(c)||pauseRequired(c);const liked=favorites().includes(c.id);$('favorite').textContent=liked?'★ Favorita':'☆ Favorita';$('favorite').setAttribute('aria-pressed',String(liked));const shared=sharedFor(c);$('turn').textContent=c.earlyYears?'Todos pueden jugar':shared?(session.players.length===2?'Ambos responden':'Todos responden'):`Turno: ${p}`;$('progress').textContent=`${session.pos+1} / ${session.ids.length}`;$('journeyMood').textContent=engine.moodBy(session.config.mood).name;$('bar').style.width=`${(session.pos+1)/session.ids.length*100}%`;$('deckLabel').textContent=d.name;$('type').textContent=c.type;$('symbol').innerHTML=artIcon(c.effect?'special-'+c.effect:d.id);$('playing').dataset.deck=d.id;window.SinGuionSignature?.decorate({id:d.id,adult:d.adult===true,special:!!c.effect});$('adultNotice').hidden=true;const cue=pauseRequired(c)?'':researchCue(c,d,session.pos);$('researchCue').textContent=cue;$('researchCue').hidden=!cue;$('withdrawAdult').hidden=!(session.config.adult===true||session.config.mode==='midnight');const interaction=$('interactionChoice');interaction.hidden=!adultChallenge(c,d)||pauseRequired(c);$('interactionStatus').textContent='';$('interactionAgree').disabled=false;$('interactionTalk').disabled=false;const reminder=$('consentReminder');if(reminder){const adultSession=session&&session.config&&(session.config.adult||session.config.mode==='midnight');const n=session?session.pos+1:0;reminder.hidden=!(adultSession&&(n===1||n%10===0));if(!reminder.hidden)reminder.textContent='18+ · Participar es opcional. Acuerden cada contacto; pueden detenerse cuando quieran.';}$('target').textContent=c.earlyYears?'Imaginen juntos · pueden pasar':c.effect?c.title:c.type==='Dilema'?'El grupo puede opinar':c.type==='Reto'?'Solo si quieres participar':shared?(session.players.length===2?'Respondan los dos':'Cada persona responde'):`Responde ${p}`;$('question').textContent=pauseRequired(c)?'La siguiente carta es más personal. ¿Quieren continuar?':c.effect?c.display:privateCardText(c,session.config);if(!pauseRequired(c))renderSpecial(c);$('followUp').hidden=!!c.earlyYears||!!c.effect||engine.intensity(c)>2;$('followUpText').textContent=session.followUp?.[c.id]||'';$('rhythmStatus').textContent=session.rhythm==='light'?'Ritmo suave solicitado.':'';$('strength').textContent=c.earlyYears?'RAÍCES · PEQUEÑAS GRANDES IDEAS':c.effect?'SPECIAL · ATELIER':d.midnightOnly?['','Chispa','Picardía','Medianoche','Zona Prohibida'][c.adultTier]:d.adult?['','Coqueteo','Picante / íntimo','Extremo · privado','Zona Prohibida'][c.adultTier]:`Intensidad ${c.level}/5`;$('playing').style.setProperty('--card',d.color);$('prev').disabled=session.pos===0;$('next').textContent=session.pos===session.ids.length-1?'Finalizar ↗':little?'¡Otra carta! ↗':'Siguiente ↗';renderParticipation();if(pauseRequired(c)){$('question').textContent=session.rhythm==='light'&&engine.intensity(c)>2?'Esta carta supera el ritmo ligero. Pueden pasar o continuar solo si todos quieren.':'La siguiente carta es más personal. ¿Quieren continuar?';$('target').textContent='A SU RITMO';$('specialPanel').hidden=true;$('specialControls').replaceChildren();$('specialResult').textContent='';$('sharedAnswers').hidden=true;$('roulette').hidden=true;$('followUp').hidden=true;$('followUpText').textContent='';$('next').disabled=true;$('pauseReveal').hidden=false;}else $('pauseReveal').hidden=true;extraRender();save();if(window.SinGuionMotion)window.SinGuionMotion.card();else{$('playing').classList.remove('reveal');void $('playing').offsetWidth;$('playing').classList.add('reveal')}}
let miniTicker=null;function stopMiniTimer(){if(miniTicker!==null){clearInterval(miniTicker);miniTicker=null}$('specialTimer').hidden=true}function renderSpecial(c){const panel=$('specialPanel'),controls=$('specialControls'),result=$('specialResult');panel.hidden=!c.effect;panel.dataset.effect=c.effect||'';controls.replaceChildren();result.textContent='';if(!c.effect)return;session.specialState??={};const st=session.specialState[c.id]??={};$('specialInstruction').textContent=c.instruction;const add=(label,fn)=>controls.append(button(label,'chip',false,fn));const refresh=()=>{save();renderSpecial(c)};if(c.effect==='frequency'||c.effect==='guess'){if(c.effect==='guess'&&(!Number.isInteger(st.volunteer)||st.volunteer<0||st.volunteer>=session.players.length)){result.textContent='¿Quién quiere elegir en secreto?';session.players.forEach((name,i)=>add(name+' · me ofrezco',()=>{st.volunteer=i;refresh()}));return}if(c.effect==='guess')add('Cambiar voluntario',()=>{delete st.volunteer;delete st.revealed;refresh()});for(const option of c.options){const label=document.createElement('span');label.className='chip';label.textContent=option;controls.append(label)}if(st.revealed)result.textContent='Compartan sus elecciones si quieren. Las diferencias también cuentan.';else{if(c.effect==='guess')result.textContent=(session.players[st.volunteer]||'La persona voluntaria')+' elige mentalmente. Los demás intentan adivinar.';add(c.effect==='guess'?'Revelar la elección verbalmente':'Revelar al mismo tiempo',()=>{st.revealed=true;refresh()})}}else if(c.effect==='scene'){if(st.stage===2)result.textContent='Ahora inventen juntos un desenlace.';else if(st.stage===1){result.textContent=c.options[0];add('Inventar el final',()=>{st.stage=2;refresh()})}else add('Revelar giro narrativo',()=>{st.stage=1;refresh()})}else if(c.effect==='flash'){if(st.done)result.textContent=st.untimed?'Jueguen a su ritmo, sin reloj.':'¡Tiempo! Pueden seguir sin reloj.';add('Jugar sin reloj',()=>{stopMiniTimer();st.done=true;st.untimed=true;refresh()});if(!calmEnabled())add('20 segundos',()=>{if(calmEnabled())return;stopMiniTimer();st.done=false;st.untimed=false;const deadline=Date.now()+20000;const timer=$('specialTimer');timer.hidden=false;timer.textContent='20 s';miniTicker=setInterval(()=>{const sec=Math.max(0,Math.ceil((deadline-Date.now())/1000));timer.textContent=sec+' s';if(!sec){stopMiniTimer();st.done=true;refresh()}},200)})}else if(c.effect==='all'){if(st.revealed)result.textContent='¡Ahora! Compartan lo que quieran.';else add('Revelar al mismo tiempo',()=>{st.revealed=true;refresh()})}else if(c.effect==='duo'){if(Array.isArray(st.duo)&&st.duo.length===2&&st.duo.every(i=>Number.isInteger(i)&&i>=0&&i<session.players.length)&&st.duo[0]!==st.duo[1]){result.textContent=session.players[st.duo[0]]+' · '+session.players[st.duo[1]]+' — solo si ambos siguen queriendo.';add('Retirar / volver a elegir',()=>{delete st.duo;st.volunteers=[];refresh()})}else if(session.players.length>=2){st.volunteers=Array.isArray(st.volunteers)?[...new Set(st.volunteers.filter(i=>Number.isInteger(i)&&i>=0&&i<session.players.length))]:[];result.textContent='Cada persona que quiera participar puede marcar su nombre.';session.players.forEach((name,i)=>controls.append(button(name,'chip',st.volunteers.includes(i),()=>{st.volunteers=st.volunteers.includes(i)?st.volunteers.filter(v=>v!==i):[...st.volunteers,i];refresh()})));if(new Set(st.volunteers).size>=2)add('Sortear entre voluntarios',()=>{st.duo=shuffled([...new Set(st.volunteers)]).slice(0,2);refresh()})}}else if(c.effect==='choice'){if(Number.isInteger(st.option)&&c.options[st.option])result.textContent=c.options[st.option];else c.options.forEach((o,i)=>add(o,()=>{st.option=i;refresh()}))}else if(c.effect==='roulette'){if(Number.isInteger(st.option)&&c.options[st.option])result.textContent=c.options[st.option];else add('Girar la ruleta',()=>{st.option=Math.floor(Math.random()*c.options.length);refresh();result.classList.remove('special-result-reveal');void result.offsetWidth;result.classList.add('special-result-reveal')})}else if(c.effect==='wild'){if(st.deck&&deckBy[st.deck]&&!deckBy[st.deck].special){result.textContent='Próxima baraja: '+deckBy[st.deck].name;return}if(session.ids.slice(session.pos+1).some(id=>session.seen.includes(id))){result.textContent='Esta carta ya quedó atrás en la conversación. El orden se conserva.';return}const limit=session.config.durationMode==='cards'?Math.max(session.pos+1,session.ids.length-2):session.ids.length;const candidates=session.ids.slice(session.pos+1,limit).map(id=>byId[id]).filter(x=>!deckBy[x.deck].special&&engine.intensity(x)<=Math.max(2,engine.intensity(byId[session.ids[session.pos+1]])));const upcoming=[...new Set(candidates.map(x=>x.deck))];if(!upcoming.length){result.textContent='No quedan barajas para elegir. Continúen a su ritmo.';return}for(const id of upcoming)add(deckBy[id].name,()=>{const j=session.ids.findIndex((card,i)=>i>session.pos&&i<limit&&candidates.some(x=>x.id===card)&&byId[card].deck===id);if(j<0)return;const next=session.pos+1;const proposed=[...session.ids];const picked=proposed.splice(j,1)[0];proposed.splice(next,0,picked);const repeat=arr=>arr.reduce((n,id,i)=>n+(i>session.pos&&byId[id].conceptCluster===byId[arr[i-1]]?.conceptCluster?1:0),0);if(repeat(proposed)>repeat(session.ids)){result.textContent='Ese cambio repetiría un tema seguido. Elige otra baraja o continúa.';return}session.ids=proposed;st.deck=id;refresh()})} }let motionBusy=false,motionGeneration=0;// Only reorder cards already admitted to this session; never expand its permissions.
function livePlan(ids,pos,seen,lookup,intensity,kind,deckId='',rhythm='normal'){if(!Array.isArray(ids)||!Number.isInteger(pos)||pos<0||pos>=ids.length-1)return null;const viewed=new Set(seen||[]);let end=pos+1;while(end<ids.length&&!viewed.has(ids[end]))end++;const options=ids.slice(pos+1,end).map((id,i)=>({id,index:pos+1+i,c:lookup[id]})).filter(x=>x.c);let eligible=[];if(kind==='light')eligible=options.filter(x=>!x.c.effect&&intensity(x.c)<=2).sort((a,b)=>intensity(a.c)-intensity(b.c));else if(kind==='deep'){const current=lookup[ids[pos]],exposure=c=>c?.dimensions?.personalExposure??intensity(c);eligible=options.filter(x=>!x.c.effect&&intensity(x.c)>intensity(current)&&intensity(x.c)<=intensity(current)+1&&exposure(x.c)<=exposure(current)+1).sort((a,b)=>intensity(a.c)-intensity(b.c))}else if(kind==='deck')eligible=options.filter(x=>!x.c.effect&&x.c.deck===deckId);else if(kind==='surprise')eligible=options.filter(x=>!!x.c.effect);else return null;if(rhythm==='light'&&kind!=='deep')eligible=eligible.filter(x=>intensity(x.c)<=2);if(!eligible.length)return null;const next=eligible[0],out=ids.slice();out.splice(next.index,1);out.splice(pos+1,0,next.id);return out}
function liveOptions(){if(!session)return [];const seen=new Set(session.seen||[]),ids=[];for(let i=session.pos+1;i<session.ids.length&&!seen.has(session.ids[i]);i++){const c=byId[session.ids[i]];if(c&&!c.effect&&!ids.includes(c.deck))ids.push(c.deck)}return ids.map(id=>({id,label:deckBy[id].name}))}
function liveMove(kind,deckId=''){if(!session||motionBusy)return false;if(kind==='light'){session.rhythm='light';surpriseReset();mdiceReset();fgReset();updateClock();save()}const order=livePlan(session.ids,session.pos,session.seen,byId,c=>engine.intensity(c),kind,deckId,session.rhythm||'normal');if(!order){const msg=kind==='light'?'Ritmo ligero activo. No quedan alternativas inmediatas; pueden pasar cualquier carta o cerrar.':'No queda una alternativa compatible con su ritmo y límites.';$('liveStatus').textContent=msg;$('rhythmStatus').textContent=msg;return false}session.ids=order;if(kind==='deep')session.rhythm='normal';save();const msg=kind==='light'?'Ritmo ligero activo. Las cartas de mayor intensidad pedirán permiso.':'Próxima carta ajustada, sin cambiar sus límites.';$('liveStatus').textContent=msg;$('rhythmStatus').textContent=msg;return true}

function moveCard(action,direction=1){if(motionBusy||!session)return;const token=++motionGeneration,active=session;motionBusy=true;const done=()=>{if(token!==motionGeneration)return;motionBusy=false;if(session===active&&!$('game').hidden)action()};if(window.SinGuionMotion){window.SinGuionMotion.exit(direction,done)}else done()}function beep(kind='card'){if(calmEnabled()||!sound||document.hidden)return;try{audio??=new(window.AudioContext||window.webkitAudioContext)();const ctx=audio;ctx.resume().catch(()=>{});const t=ctx.currentTime;const notes=kind==='special'?[659.25,880,1046.5]:kind==='closing'?[440,329.63,261.63]:[392,523.25];notes.forEach((freq,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),at=t+i*.055;o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.018,at+.012);g.gain.exponentialRampToValueAtTime(.0001,at+.17);o.connect(g);g.connect(ctx.destination);o.onended=()=>{o.disconnect();g.disconnect()};o.start(at);o.stop(at+.18)})}catch{}}function advance(skip=false,bypass=false){stopMiniTimer();if(!session||(!skip&&$('next').disabled))return;if(!skip&&!bypass&&surpriseOffer())return;const id=session.ids[session.pos];if(skip&&!session.skipped.includes(id))session.skipped.push(id);if(session.pos>=session.ids.length-1){closeConversation();return}session.pos++;const specialCue=!!byId[session.ids[session.pos]]?.effect;beep(specialCue?'special':'card');window.SinGuionSignature?.tactile(specialCue);display()}function closeConversation(){if(!session)return;const mode=session.config.mode,little=mode==='familia'&&session.config.familyAge==='little';const closePool=mode==='midnight'?original.midnightClosing:mode==='familia'?(little?family.littleClosing:family.closing):closing;const closeMeta=mode==='midnight'?original.midnightClosingMetadata:mode==='familia'?(little?family.littleClosingMetadata:family.closingMetadata):original.closingMetadata;const limit=Math.min(session.config.maxCardIntensity||5,session.rhythm==='light'?2:5);session.closingIndex=engine.closingIndex(closePool,closeMeta||[],limit,session.closingIndex);$('closingQuestion').textContent=session.closingIndex<0?'Si quieres, elige una palabra para despedir este momento. También puedes pasar.':closePool[session.closingIndex];save();beep('closing');show('closing')}function finish(){stopMiniTimer();if(!session)return;$('summary').textContent=`Exploraron ${session.seen.length} cartas y pasaron ${session.skipped.length}. Cada conversación cuenta.${session.startedAt?' Tiempo compartido: '+Math.max(1,Math.round((Date.now()-session.startedAt)/60000))+' min.':''}`;erase();session=null;show('end')}function resumePermission(saved,age,confirmChoice){if(!saved)return 'missing';if(age!=='adult'&&age!=='minor')return 'age';const adultContent=saved.ids.some(id=>deckBy[byId[id].deck].adult);if(adultContent&&age!=='adult')return 'incompatible';if(saved.config.mode==='familia'){const band=saved.config.familyAge||'mix';if(age==='minor'&&band==='adults')return 'incompatible';if(age==='adult'&&band!=='adults'&&band!=='mix')return 'incompatible';const labels={little:'3 a 5 años',kids:'6 a 11 años',teens:'12 a 17 años',adults:'18 años o más',mix:'edades mixtas, desde 6 años'};if(!confirmChoice('¿La edad de la persona más joven sigue correspondiendo a esta partida de RAÍCES: '+labels[band]+'? Si cambió, inicia una nueva partida con la edad correcta.'))return 'cancel'}if(adultContent&&!confirmChoice('¿Todas las personas son adultas y aceptan reanudar esta partida con contenido 18+? Cualquiera puede pasar o detenerse.'))return 'cancel';return 'ok'}
function resume(){const saved=load();const result=resumePermission(saved,onboardingAge,confirm);if(result==='missing'){session=null;render();return}if(result==='age'){session=null;show('welcome');$('wizardBack').click();$('resumeAgeNotice').hidden=false;$('wizardMinor').focus();return}if(result==='incompatible'){session=null;alert('La edad de los participantes no coincide con esta partida. Inicia una nueva con los límites adecuados.');return}if(result!=='ok'){session=null;return}session=saved;familyAgeConfirmed=session.config.mode==='familia';config={...session.config,occasion:session.config.occasion==='vallarta'?'reconectar':session.config.occasion,answerMode:session.config.answerMode||(session.config.mode==='pareja'?'all':'turn'),familyAge:session.config.familyAge||'mix',adultTier:session.config.adultTier||1,midnightCount:session.config.midnightCount||3,mood:engine.moodBy(session.config.mood).id,transversalTag:session.config.transversalTag||'',specials:session.config.specials===true,playStyle:session.config.playStyle||(session.config.specials===true?'mixed':'classic'),gameEnergy:session.config.gameEnergy||0,maxCardIntensity:session.config.maxCardIntensity||5,durationMode:session.config.durationMode||'free',durationValue:session.config.durationValue||0,selected:new Set(session.config.selected)};$('players').value=config.names||'';if(Number.isInteger(session.closingIndex)){closeConversation();return}if(session.specialState){for(const state of Object.values(session.specialState)){if(state&&typeof state==='object'&&('duo'in state||'volunteers'in state)){delete state.duo;delete state.volunteers;}}}if(session.specialState){for(const state of Object.values(session.specialState)){if(state&&typeof state==='object'&&'volunteer'in state){delete state.volunteer;delete state.revealed;}}}session.pauseAccepted=[];show('game');display()}
$('extend').onclick=()=>{if(!session||calmEnabled()||fgState?.active)return;session.deadline=Math.max(Date.now(),session.deadline||0)+300000;save();updateClock()};function wizardChooseAge(age){familyAgeConfirmed=false;onboardingAge=age;$('resumeAgeNotice').hidden=true;$('wizardAge').hidden=true;$('wizardGroup').hidden=false;if(age==='minor'){config.adult=false;config.adultTier=1;for(const d of decks.filter(d=>d.adult))config.selected.delete(d.id)}}function wizardChooseGroup(mode){if(onboardingAge!=='adult'&&mode==='midnight')return;quickConfig(mode);familyAgeConfirmed=false;config.familyAge=onboardingAge==='adult'?'adults':'mix';config.maxCardIntensity=3;config.answerMode=(mode==='pareja'||mode==='familia')?'all':'turn';$('playerCount').value=String(config.playerCount);show('setup');render()}$('wizardMinor').onclick=()=>wizardChooseAge('minor');$('wizardAdults').onclick=()=>wizardChooseAge('adult');$('wizardBack').onclick=()=>{$('wizardGroup').hidden=true;$('wizardAge').hidden=false;onboardingAge=null};$('wizardCouple').onclick=()=>wizardChooseGroup('pareja');$('wizardFriends').onclick=()=>wizardChooseGroup('amigos');$('wizardFamily').onclick=()=>wizardChooseGroup('familia');$('enter').onclick=()=>{if(onboardingAge===null){$('wizardAge').scrollIntoView({behavior:'smooth',block:'center'});return}show('setup');render()};function quickConfig(mode='amigos'){const pair=mode==='pareja';config={...config,mode,adult:false,adultTier:1,level:2,occasion:'all',selected:new Set(defaults[mode]),names:'',playerCount:pair?2:3,answerMode:pair?'all':'turn',durationMode:'cards',durationValue:10,mood:'balance',specials:true,transversalTag:'',experience:'',favoriteOnly:false,quickOnly:false,playStyle:'mixed',gameEnergy:0,maxCardIntensity:5};$('players').value=''}function startQuick(mode){if(load()&&!confirm('¿Reemplazar la partida guardada?'))return;quickConfig(mode);config.quickOnly=true;config.maxCardIntensity=2;start()}$('playerCount').onchange=()=>{config.playerCount=Math.max(2,Math.min(16,Math.floor(Number($('playerCount').value)||3)));$('playerCount').value=String(config.playerCount);renderDuration()};$('favorite').onclick=()=>{if(!session)return;const c=byId[session.ids[session.pos]];if(!favoriteEligible(c)||pauseRequired(c))return;const a=favorites();const liked=a.includes(c.id);if(writeLocal(FAV,liked?a.filter(id=>id!==c.id):[...a,c.id])){$('favorite').textContent=liked?'☆ Favorita':'★ Favorita';$('favorite').setAttribute('aria-pressed',String(!liked))}};$('savePreset').onclick=()=>{const p={mode:config.mode==='midnight'?'amigos':config.mode,selected:[...config.selected].filter(id=>deckBy[id]&&!deckBy[id].adult&&!deckBy[id].special),level:config.level,occasion:config.occasion,mood:config.mood,answerMode:config.answerMode,durationMode:config.durationMode,durationValue:config.durationValue,playerCount:config.playerCount,familyAge:config.familyAge,transversalTag:config.transversalTag,experience:config.experience,specials:config.specials,playStyle:config.playStyle,gameEnergy:config.gameEnergy,maxCardIntensity:config.maxCardIntensity};$('personalStatus').textContent=writeLocal(PRESET,p)?'Configuración guardada sin nombres ni acceso adulto.':'No se pudo guardar.'};$('loadPreset').onclick=()=>{const p=readLocal(PRESET,null);if(!p||!['pareja','amigos','fiesta','mixto','familia'].includes(p.mode)){$('personalStatus').textContent='No hay configuración disponible.';return}quickConfig();config={...config,mode:p.mode,level:[1,2,3,4,5].includes(p.level)?p.level:2,occasion:occasions.some(x=>x[0]===p.occasion)?p.occasion:'all',mood:engine.moodBy(p.mood).id,answerMode:p.answerMode==='all'?'all':'turn',durationMode:['free','cards','time'].includes(p.durationMode)?p.durationMode:'cards',durationValue:[0,5,10,15,20,30,45,60].includes(p.durationValue)?p.durationValue:10,playerCount:Math.max(2,Math.min(16,Math.floor(Number(p.playerCount)||3))),familyAge:['little','kids','teens','adults','mix'].includes(p.familyAge)?p.familyAge:'mix',transversalTag:['','horizontes','pequenos_descubrimientos','pequenas_victorias','constelaciones','arte_de_acompanar'].includes(p.transversalTag)?p.transversalTag:'',experience:['','complices','caos','primeras','capitulo'].includes(p.experience)?p.experience:'',specials:p.playStyle==='games'||p.specials!==false,playStyle:['classic','mixed','games'].includes(p.playStyle)?p.playStyle:(p.specials===false?'classic':'mixed'),gameEnergy:[0,1,2,3].includes(p.gameEnergy)?p.gameEnergy:0,maxCardIntensity:[1,2,3,4,5].includes(p.maxCardIntensity)?p.maxCardIntensity:5,adult:false,adultTier:1,names:'',favoriteOnly:false,quickOnly:false,selected:new Set((Array.isArray(p.selected)?p.selected:[]).filter(id=>defaults[p.mode].includes(id)))};if(!config.selected.size)config.selected=new Set(defaults[p.mode]);familyAgeConfirmed=false;render();$('personalStatus').textContent='Configuración cargada. Revisa los límites antes de empezar.'};$('clearPersonal').onclick=()=>{try{localStorage.removeItem(PRESET);localStorage.removeItem(FAV)}catch{}config.favoriteOnly=false;render();$('personalStatus').textContent='Preferencias y favoritos eliminados.'};$('favoriteStart').onclick=()=>{if(onboardingAge===null){show('welcome');$('wizardBack').click();return}if(!favorites().length||load()&&!confirm('¿Reemplazar la partida guardada?'))return;quickConfig();config.favoriteOnly=true;config.selected=new Set(favorites().map(id=>byId[id].deck));config.level=5;config.specials=false;config.playStyle='classic';config.quickOnly=false;config.maxCardIntensity=5;config.durationValue=Math.min(10,favorites().length);start()};$('shareGame').onclick=async()=>{const url=new URL('./',location.href).href;const msg='¿Jugamos SinGuion Atelier? Lo mejor no estaba escrito. '+url;try{if(navigator.share){await navigator.share({title:'SinGuion Atelier',text:msg});$('shareStatus').textContent='Invitación compartida.'}else if(navigator.clipboard){await navigator.clipboard.writeText(msg);$('shareStatus').textContent='Invitación copiada.'}else $('shareStatus').textContent=msg}catch{$('shareStatus').textContent='Puedes copiar este enlace: '+url}};$('home').onclick=()=>{show('welcome');render()};$('changeAge').onclick=()=>{familyAgeConfirmed=false;config.adult=false;config.adultTier=1;for(const d of decks.filter(d=>d.adult))config.selected.delete(d.id);$('wizardBack').click();show('welcome');render();$('wizardMinor').focus()};$('welcomeResume').onclick=resume;$('deleteSavedGame').onclick=deleteSavedGame;$('welcomeDeleteSavedGame').onclick=deleteSavedGame;$('players').oninput=()=>{config.names=$('players').value;renderDuration()};$('start').onclick=()=>{if(load()&&!confirm('¿Iniciar una nueva partida? Se reemplazará la anterior.'))return;start()};$('resume').onclick=resume;$('interactionAgree').onclick=()=>{if(!session)return;const c=byId[session.ids[session.pos]];if(!adultChallenge(c,deckBy[c.deck])||pauseRequired(c))return;$('interactionStatus').textContent='Solo con el acuerdo libre y actual de cada persona. Pueden cambiar de opinión.';$('interactionAgree').disabled=true;$('interactionTalk').disabled=false};$('interactionTalk').onclick=()=>{if(!session)return;const c=byId[session.ids[session.pos]];if(!adultChallenge(c,deckBy[c.deck])||pauseRequired(c))return;$('question').textContent='¿Cómo adaptarían esta propuesta para que todas las personas se sientan cómodas?';$('target').textContent='SOLO CONVERSACIÓN';$('interactionStatus').textContent='Pueden seguir o pasar sin realizar el reto.';$('interactionAgree').disabled=true;$('interactionTalk').disabled=true};$('withdrawAdult').onclick=()=>{if(!session||!(session.config.adult===true||session.config.mode==='midnight'))return;config.adult=false;config.adultTier=1;for(const d of decks.filter(d=>d.adult))config.selected.delete(d.id);if(config.mode==='midnight'){config.mode='amigos';config.selected=new Set(defaults.amigos)}finish();if(hasSavedGame())$('summary').textContent='La partida ha terminado. No se pudo borrar la partida anterior del dispositivo; puedes borrarla desde el inicio. No se reanuda sin nueva confirmación.';else $('summary').textContent='La partida ha terminado. Gracias por respetar los límites de todos. Pueden empezar otra sin contenido 18+.'};$('next').onclick=()=>{if(!$('next').disabled)moveCard(()=>advance())};$('skip').onclick=()=>moveCard(()=>advance(true));$('prev').onclick=()=>{if(session&&session.pos>0)moveCard(()=>{session.pos--;display()},-1)};$('roulette').onclick=()=>{if(!session)return;const old=session.turns[session.pos];let k=Math.floor(Math.random()*(session.players.length-1));if(k>=old)k++;session.turns[session.pos]=k;beep();display()};$('finish').onclick=()=>closeConversation();$('finishNow').onclick=finish;$('pauseReveal').onclick=()=>{if(!session)return;const id=session.ids[session.pos];session.pauseAccepted??=[];if(!session.pauseAccepted.includes(id))session.pauseAccepted.push(id);display()};$('followUp').onclick=()=>{if(!session)return;const c=byId[session.ids[session.pos]];if(c.effect||engine.intensity(c)>2)return;const q=['¿Qué detalle te gustaría añadir, si quieres?','¿Hay otra manera de verlo?','¿Qué fue lo más curioso de eso?'];session.followUp??={};session.followUp[c.id]=session.followUp[c.id]||q[Math.floor(Math.random()*q.length)];$('followUpText').textContent=session.followUp[c.id];save()};$('lighten').onclick=()=>liveMove('light');$('liveOpen').onclick=()=>{if(!session||motionBusy)return;const select=$('liveDeckSelect');select.replaceChildren(...liveOptions().map(d=>{const o=document.createElement('option');o.value=d.id;o.textContent=d.label;return o}));$('liveDeckApply').disabled=!select.options.length;$('liveStatus').textContent='';$('liveClockHint').textContent=calmEnabled()?'Modo tranquilo: reloj en pausa.':'El reloj de la partida sigue corriendo mientras este menú está abierto.';$('liveDialog').showModal()};for(const [id,kind,icon] of [['liveLight','light','live-light'],['liveDeep','deep','live-deep'],['liveSurprise','surprise','special-wild']]){const b=$(id);b.querySelector('.live-icon').innerHTML=artIcon(icon);b.onclick=()=>liveMove(kind)}$('liveDeckApply').onclick=()=>liveMove('deck',$('liveDeckSelect').value);$('liveClose').onclick=()=> $('liveDialog').close();$('liveFinish').onclick=()=>{$('liveDialog').close();closeConversation()};$('completeClosing').onclick=finish;$('skipClosing').onclick=finish;$('back').onclick=()=>{config.quickOnly=false;show('setup');render()};$('again').onclick=()=>{familyAgeConfirmed=false;config.adult=false;config.adultTier=1;for(const d of decks.filter(d=>d.adult))config.selected.delete(d.id);$('wizardBack').click();$('resumeAgeNotice').hidden=true;show('welcome');render();$('wizardMinor').focus()};$('sound').onclick=()=>{if(calmEnabled())return;sound=!sound;syncSound();beep()};window.addEventListener('singuion:calm-change',()=>{syncSound();if(!session||$('game').hidden)return;updateClock();const c=byId[session.ids[session.pos]];if(c?.effect==='flash'&&!pauseRequired(c)){stopMiniTimer();if(calmEnabled()){session.specialState??={};const st=session.specialState[c.id]??={};st.done=true;st.untimed=true;save()}renderSpecial(c)}$('liveClockHint').textContent=calmEnabled()?'Modo tranquilo: reloj en pausa.':'El reloj de la partida sigue corriendo mientras este menú está abierto.'});$('specialToggle').onchange=()=>{config.specials=$('specialToggle').checked;config.playStyle=config.specials?'mixed':'classic';render()};$('historyToggle').onchange=()=>{try{if($('historyToggle').checked)localStorage.setItem(HISTORY_OPT,'yes');else{localStorage.removeItem(HISTORY_OPT);clearHistory()}}catch{}render()};$('clearHistory').onclick=()=>{clearHistory();render()};$('allDecks').onclick=()=>{const available=visibleDecks().filter(d=>!d.adult||cards.some(c=>c.deck===d.id&&eligible(c))).map(d=>d.id);config.selected=new Set(available.every(id=>config.selected.has(id))?[]:available);render()};$('adult').onchange=()=>{if(isFamily()||onboardingAge!=='adult'){config.adult=false;render();return}if($('adult').checked){$('adult').checked=false;if(onboardingAge==='minor')return;$('consent').showModal()}else{config.adult=false;config.adultTier=1;for(const d of decks.filter(d=>d.adult))config.selected.delete(d.id);render()}};$('cancelAdult').onclick=()=>{delete $('adult').dataset.privateRoute;$('consent').close();render()};$('yesAdult').onclick=()=>{if(isFamily()||onboardingAge!=='adult'){$('consent').close();render();return}config.adult=true;config.adultTier=1;const privateRoute=$('adult').dataset.privateRoute==='yes';delete $('adult').dataset.privateRoute;for(const d of original.decks.filter(d=>d.adult&&!d.coupleOnly&&!!d.midnightOnly===isMidnight()))config.selected.add(d.id);if(privateRoute&&!isMidnight()&&!isFamily()){config.adultTier=3;config.selected=new Set(['puertacerrada']);config.maxCardIntensity=5;config.playStyle='mixed';config.specials=true}$('consent').close();render()};$('consent').addEventListener('cancel',()=>{delete $('adult').dataset.privateRoute;render()});
// RC8.5 — Fuera de Guion: optional, transient interludes. No participant choices are persisted.
const FG_PROPOSALS=[
  [
    1,
    "A centímetros",
    "Si ambas personas quieren, bailen durante un fragmento de una canción. Elijan una distancia cómoda o disfruten la música sin bailar.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 4
    }
  ],
  [
    1,
    "Piel",
    "Propón un abrazo a una persona que también quiera compartirlo.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    1,
    "Susurros",
    "Pregunta si alguien quiere recibir un cumplido. Dilo desde una distancia que ambas personas elijan.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    1,
    "Instinto",
    "Compartan una fragancia que les guste y el recuerdo que les despierta. Si ambos quieren, terminen con un abrazo.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    1,
    "Entre telas",
    "Elijan una textura de su propia ropa o de un objeto cercano. Describan por qué les gusta; no hace falta tocar a nadie.",
    {
      "emotionalDepth": 1,
      "personalExposure": 1,
      "sensitivity": 1,
      "playfulness": 3
    }
  ],
  [
    1,
    "Otra identidad",
    "Improvisen un encuentro elegante entre dos personajes que se conocen por primera vez; elijan si quieren saludarse con un abrazo.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    2,
    "A centímetros",
    "Si ambas personas quieren, intercambien una mirada breve. Pueden elegir si les apetece tomarse de las manos, quedarse sin contacto o pasar.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    2,
    "Piel",
    "Pregunta si a alguien le apetece un breve masaje de manos. Solo háganlo si ambas personas quieren; también pueden describir un gesto de cuidado.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    2,
    "Susurros",
    "Si alguien quiere recibirlo, comparte un cumplido sobre su personalidad. Pueden quedarse en sus lugares.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    2,
    "Instinto",
    "Imaginen un aroma para ambientar la reunión y expliquen su elección. No hace falta usar perfume ni tener contacto.",
    {
      "emotionalDepth": 1,
      "personalExposure": 1,
      "sensitivity": 1,
      "playfulness": 3
    }
  ],
  [
    2,
    "Entre telas",
    "Describan la textura de una prenda propia o una tela de la habitación. Si ambas personas quieren, pueden elegir una canción para acompañar el momento.",
    {
      "emotionalDepth": 1,
      "personalExposure": 1,
      "sensitivity": 1,
      "playfulness": 3
    }
  ],
  [
    2,
    "Otra identidad",
    "Inventen un encuentro de película e improvisen una frase de coqueteo; elijan un saludo imaginario para sus personajes.",
    {
      "emotionalDepth": 1,
      "personalExposure": 1,
      "sensitivity": 1,
      "playfulness": 3
    }
  ],
  [
    3,
    "A centímetros",
    "Invita a una persona a un baile lento; ambos eligen si quieren acercarse o bailar separados.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    3,
    "Piel",
    "Propón compartir un beso o un abrazo, únicamente si ambos quieren esa opción concreta.",
    {
      "emotionalDepth": 2,
      "personalExposure": 3,
      "sensitivity": 3,
      "playfulness": 2
    }
  ],
  [
    3,
    "Susurros",
    "Comparte un cumplido atrevido, sin comparaciones ni expectativas; si ambos quieren, acérquense para decirlo.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    3,
    "Instinto",
    "Compartan un momento de música y una fragancia elegida entre ambos; decidan si quieren sentarse cerca.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    3,
    "Entre telas",
    "Elijan un detalle de su estilo que les parezca atractivo y propongan posar juntos, con o sin contacto.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    3,
    "Otra identidad",
    "Improvisen una escena de coqueteo entre personajes ficticios; acuerden un gesto de despedida.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 4
    }
  ],
  [
    4,
    "A centímetros",
    "Elijan juntos una canción y compartan un baile cercano o una mirada; terminen cuando cualquiera quiera.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    4,
    "Piel",
    "Invita a alguien a elegir entre un beso, un abrazo o seguir bailando; ninguna opción es obligatoria.",
    {
      "emotionalDepth": 2,
      "personalExposure": 3,
      "sensitivity": 3,
      "playfulness": 2
    }
  ],
  [
    4,
    "Susurros",
    "Si ambas personas quieren, intercambien un cumplido directo. Pueden mirarse o decirlo desde una distancia cómoda, sin contacto.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    4,
    "Instinto",
    "Cada persona propone un detalle sensorial para ambientar el momento; elijan uno y, si quieren, compartan la cercanía.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    4,
    "Entre telas",
    "Improvisen una pasarela y elijan un gesto compartido de complicidad, como tomarse de la mano o un abrazo.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    4,
    "Otra identidad",
    "Inventen una escena de seducción de película sin representar actos sexuales; si ambos quieren, cierren con un baile o un beso.",
    {
      "emotionalDepth": 2,
      "personalExposure": 3,
      "sensitivity": 3,
      "playfulness": 2
    }
  ],
  [
    1,
    "A centímetros",
    "Invita a alguien a sentarse a tu lado y compartan una canción que les guste.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    1,
    "Piel",
    "Ofrece un saludo de manos inventado entre los dos.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    1,
    "Susurros",
    "Comparte una palabra amable en voz baja, a la distancia que elijan.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    1,
    "Instinto",
    "Elijan una fragancia ambiental y comenten qué lugar les recuerda.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    1,
    "Entre telas",
    "Busquen una textura que les guste; cada persona muestra la suya sin tocar a nadie.",
    {
      "emotionalDepth": 1,
      "personalExposure": 1,
      "sensitivity": 1,
      "playfulness": 3
    }
  ],
  [
    1,
    "Otra identidad",
    "Inventen dos personajes que coinciden en un café. Digan cómo se saludarían o representen el saludo si quieren.",
    {
      "emotionalDepth": 1,
      "personalExposure": 1,
      "sensitivity": 1,
      "playfulness": 3
    }
  ],
  [
    1,
    "Piel",
    "Invita a una persona a compartir un abrazo de bienvenida.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    1,
    "A centímetros",
    "Inventen juntos una pose para una fotografía imaginaria, con o sin contacto.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 4
    }
  ],
  [
    1,
    "Susurros",
    "Dediquen una frase divertida a alguien que quiera escucharla.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    2,
    "A centímetros",
    "Propón compartir un silencio breve mirando un punto de la habitación juntos.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    2,
    "Piel",
    "Pregunta si a alguien le gustaría inventar un saludo. Puede elegir hacerlo con palabras, gestos sin contacto o pasar.",
    {
      "emotionalDepth": 1,
      "personalExposure": 1,
      "sensitivity": 1,
      "playfulness": 3
    }
  ],
  [
    2,
    "Susurros",
    "Invita a alguien a intercambiar un cumplido sobre su estilo.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    2,
    "Instinto",
    "Imaginen dos aromas para ambientar el momento y comenten cuál elegirían.",
    {
      "emotionalDepth": 1,
      "personalExposure": 1,
      "sensitivity": 1,
      "playfulness": 3
    }
  ],
  [
    2,
    "Entre telas",
    "Comenten qué color les gusta llevar y ofrezcan un gesto de saludo compartido.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 4
    }
  ],
  [
    2,
    "Otra identidad",
    "Inventen un personaje misterioso y su frase de presentación.",
    {
      "emotionalDepth": 1,
      "personalExposure": 1,
      "sensitivity": 1,
      "playfulness": 3
    }
  ],
  [
    2,
    "Piel",
    "Invita a alguien a unir las palmas unos instantes, si ambos quieren.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    2,
    "A centímetros",
    "Compartan un momento de escucha de música, sentados cerca si lo desean.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    2,
    "Susurros",
    "Ofrece un cumplido sobre la manera de reír de otra persona.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    3,
    "A centímetros",
    "Si ambas personas quieren, intercambien una mirada breve o describan el momento con una palabra desde sus lugares.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    3,
    "Piel",
    "Propón un abrazo de despedida de película, si ambos quieren.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    3,
    "Susurros",
    "Improvisen una frase de conquista que haga sonreír a ambos.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 4
    }
  ],
  [
    3,
    "Instinto",
    "Compartan qué fragancia les parece elegante y por qué.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    3,
    "Entre telas",
    "Elijan una prenda exterior que les parezca estilosa y comenten su diseño.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    3,
    "Otra identidad",
    "Imaginen que coinciden en una fiesta de máscaras; inventen una presentación.",
    {
      "emotionalDepth": 1,
      "personalExposure": 1,
      "sensitivity": 1,
      "playfulness": 3
    }
  ],
  [
    3,
    "Piel",
    "Invita a alguien a intercambiar un cumplido. Si ambas personas quieren tomarse de las manos, pregúntenlo por separado.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    3,
    "A centímetros",
    "Elijan si prefieren sentarse juntos o conversar frente a frente.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    3,
    "Susurros",
    "Intercambien una frase de coqueteo divertida, sin expectativas.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 4
    }
  ],
  [
    4,
    "A centímetros",
    "Invita a una persona a compartir una mirada tranquila y un saludo afectuoso.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    4,
    "Piel",
    "Pregunta si a alguien le apetece un beso en la mejilla, un abrazo o ningún contacto. Solo háganlo si ambas personas eligen la misma opción libremente.",
    {
      "emotionalDepth": 2,
      "personalExposure": 3,
      "sensitivity": 3,
      "playfulness": 2
    }
  ],
  [
    4,
    "Susurros",
    "Inventen un cumplido elegante que podrían decirse en un encuentro de película.",
    {
      "emotionalDepth": 1,
      "personalExposure": 1,
      "sensitivity": 1,
      "playfulness": 3
    }
  ],
  [
    4,
    "Instinto",
    "Conversen sobre cómo el entorno, la música y las fragancias influyen en la conexión.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    4,
    "Entre telas",
    "Compartan, si quieren, qué prendas les ayudan a sentir confianza en su estilo.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    4,
    "Otra identidad",
    "Improvisen una despedida entre personajes ficticios con un gesto acordado.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 4
    }
  ],
  [
    4,
    "Piel",
    "Propón un saludo que combine las manos y una sonrisa, si ambos quieren.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    4,
    "A centímetros",
    "Si ambas personas quieren una conversación más tranquila, elijan un lugar cómodo y seguro. Pueden seguir con el grupo o pasar.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    4,
    "Susurros",
    "Si ambas personas quieren, intercambien una frase de admiración. Pueden seguir conversando o acordar un abrazo sin compromiso.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ]
];
function fgEligible(cfg,card,deck,age,rhythm){return age==='adult'&&cfg?.adult===true&&deck?.adult===true&&!deck.special&&!card?.effect&&((cfg.mode==='midnight'&&deck.midnightOnly===true&&cfg.adultTier>=2)||((cfg.mode==='pareja'&&cfg.adultTier>=3&&['puertacerrada','pareja-zone'].includes(deck.id))||(['amigos','fiesta','mixto'].includes(cfg.mode)&&cfg.adultTier===3&&deck.id==='puertacerrada')))&&rhythm!=='light'}
function fgOptions(cfg){const cap=Math.min(Number(cfg?.adultTier)||1,Number(cfg?.maxCardIntensity)||5);return FG_PROPOSALS.filter(p=>p[0]<=cap&&engine.intensity({dimensions:p[3]})<=(Number(cfg?.maxCardIntensity)||5))}
let fgState=null;
function fgReset(){fgState=null;const panel=$('fgPanel');if(panel)panel.hidden=true}
function fgRender(c,d,force=false){const panel=$('fgPanel');if(!panel)return;fgReset();if(!session||pauseRequired(c)||!fgEligible(session.config,c,d,onboardingAge,session.rhythm)||(!force&&session.pos%4!==3))return;const options=fgOptions(session.config).sort((a,b)=>b[0]-a[0]);if(!options.length)return;fgState={id:c.id,options,index:Math.floor(session.pos/4)%options.length,active:false};panel.hidden=false;fgPaint()}
function fgPaint(){if(!fgState)return;const p=fgState.options[fgState.index];$('fgFamily').textContent=p[1];$('fgProposal').textContent=fgState.active?'Disfruten el momento a su ritmo. Pueden detenerse cuando quieran.':p[2];$('fgStart').hidden=fgState.active;$('fgOther').hidden=fgState.active;$('fgReturn').textContent=fgState.active?'Volver a las cartas':'Continuar sin pausa';}
function fgCurrent(){return !!(session&&fgState&&session.ids[session.pos]===fgState.id&&!pauseRequired(byId[fgState.id])&&fgEligible(session.config,byId[fgState.id],deckBy[byId[fgState.id].deck],onboardingAge,session.rhythm))}
$('fgStart').onclick=()=>{if(!fgCurrent()||fgState.active)return;fgState.active=true;mdiceReset();stopMiniTimer();fgPaint();updateClock()};
$('fgOther').onclick=()=>{if(!fgCurrent()||fgState.active)return;fgState.index=(fgState.index+1)%fgState.options.length;fgPaint()};
$('fgReturn').onclick=()=>{fgReset();updateClock();surpriseDone()};



/* RC8.6 — Dados de Medianoche: curated combinations; no private choices stored. */
const MDICE_CONTACT=[
  [
    1,
    "Beso",
    "Mejilla",
    "Invita a alguien a compartir un beso en la mejilla.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    1,
    "Mirada",
    "Ojos",
    "Si ambas personas quieren, compartan una mirada breve y un cumplido, a la distancia que elijan. También pueden pasar.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    1,
    "Caricia",
    "Manos",
    "Pregunta si a alguien le apetece tomarse de las manos. Solo háganlo con acuerdo de ambas personas.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    1,
    "Aroma",
    "Vestuario",
    "Conversen sobre una fragancia que les guste.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    1,
    "Susurro",
    "Oído",
    "Si alguien quiere recibirlo, comparte un cumplido en voz baja desde una distancia cómoda.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    1,
    "Cercanía",
    "Hombros",
    "Pregunta si alguien quiere sentarse cerca, compartir un abrazo o permanecer en su lugar.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    2,
    "Beso",
    "Frente",
    "Propón un beso en la frente, si ambos lo desean.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    2,
    "Caricia",
    "Manos",
    "Pregunta si a alguien le apetece un masaje breve de manos. Ambas personas pueden parar o elegir no hacerlo.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    2,
    "Mirada",
    "Labios",
    "Conversen sobre qué hace atractivo un gesto o una sonrisa.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    2,
    "Susurro",
    "Oído",
    "Si alguien quiere recibir un cumplido, dile qué rasgo de su personalidad admiras.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    2,
    "Aroma",
    "Perfume",
    "Compartan sus preferencias de fragancias.",
    {
      "emotionalDepth": 1,
      "personalExposure": 1,
      "sensitivity": 1,
      "playfulness": 3
    }
  ],
  [
    2,
    "Cercanía",
    "Hombros",
    "Invita a alguien a compartir un abrazo breve.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    3,
    "Beso",
    "Labios",
    "Si ambos quieren, compartan un beso o elijan un abrazo.",
    {
      "emotionalDepth": 2,
      "personalExposure": 3,
      "sensitivity": 3,
      "playfulness": 2
    }
  ],
  [
    3,
    "Caricia",
    "Mejilla",
    "Ofrece una caricia en la mejilla, con permiso.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    3,
    "Mirada",
    "Ojos",
    "Si ambas personas quieren, intercambien un cumplido. Mantener la mirada es opcional.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    3,
    "Aroma",
    "Piel o tela",
    "Conversen sobre aromas y texturas que les resultan agradables.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    3,
    "Susurro",
    "Oído",
    "Comparte una frase de coqueteo, si la otra persona quiere escucharla.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    3,
    "Cercanía",
    "Espalda",
    "Propón un abrazo, acordando juntos la distancia.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    4,
    "Beso",
    "Mejilla",
    "Si ambas personas lo desean, acuerden un beso en la mejilla o un abrazo. También vale no tener contacto.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    4,
    "Caricia",
    "Manos",
    "Compartan un gesto de afecto que ambos elijan.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ],
  [
    4,
    "Mirada",
    "Ojos",
    "Si ambas personas quieren, intercambien un cumplido o una mirada breve, sin expectativas.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    4,
    "Aroma",
    "Vestuario",
    "Hablen de cómo influyen las fragancias y la ropa en la atracción.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    4,
    "Susurro",
    "Oído",
    "Invita a una persona a intercambiar un cumplido privado.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 2,
      "playfulness": 2
    }
  ],
  [
    4,
    "Cercanía",
    "Elección compartida",
    "Si ambas personas quieren, acuerden un abrazo o tomarse de las manos. También pueden seguir conversando o pasar.",
    {
      "emotionalDepth": 1,
      "personalExposure": 2,
      "sensitivity": 3,
      "playfulness": 3
    }
  ]
];
const MDICE_TOPICS=[
  [
    4,
    "Conversación",
    "Ingle",
    "¿Cómo te gustaría que respetaran tus límites sobre el contacto corporal íntimo, sin tener que describirlos aquí?",
    {
      "emotionalDepth": 2,
      "personalExposure": 3,
      "sensitivity": 4,
      "playfulness": 1
    }
  ],
  [
    4,
    "Conversación",
    "Lengua",
    "¿Cómo prefieres comunicar tus gustos y límites relacionados con los besos?",
    {
      "emotionalDepth": 2,
      "personalExposure": 3,
      "sensitivity": 3,
      "playfulness": 1
    }
  ],
  [
    4,
    "Conversación",
    "Ropa interior",
    "¿Qué importancia tiene el estilo de ropa interior para tu propia expresión y comodidad?",
    {
      "emotionalDepth": 2,
      "personalExposure": 3,
      "sensitivity": 3,
      "playfulness": 1
    }
  ],
  [
    4,
    "Conversación",
    "Pecho",
    "¿Qué límites de contacto corporal te gusta comunicar respecto al pecho?",
    {
      "emotionalDepth": 2,
      "personalExposure": 3,
      "sensitivity": 4,
      "playfulness": 1
    }
  ],
  [
    4,
    "Conversación",
    "Atracción corporal",
    "¿Cómo te gusta recibir cumplidos sobre tu cuerpo sin sentir presión?",
    {
      "emotionalDepth": 2,
      "personalExposure": 3,
      "sensitivity": 3,
      "playfulness": 1
    }
  ],
  [
    4,
    "Conversación",
    "Zonas íntimas",
    "¿Qué acuerdos de privacidad y contacto consideras importantes en una situación íntima?",
    {
      "emotionalDepth": 2,
      "personalExposure": 3,
      "sensitivity": 4,
      "playfulness": 1
    }
  ]
];
function mdiceAllowed(cfg,age,rhythm,card,deck){return age==='adult'&&cfg?.adult===true&&Number.isInteger(cfg.adultTier)&&cfg.adultTier>=2&&cfg.adultTier<=4&&rhythm!=='light'&&deck?.adult===true&&!deck.special&&!card?.effect&&((cfg.mode==='midnight'&&deck.midnightOnly===true)||((cfg.mode==='pareja'&&cfg.adultTier>=3&&['puertacerrada','pareja-zone'].includes(deck.id))||(['amigos','fiesta','mixto'].includes(cfg.mode)&&cfg.adultTier===3&&deck.id==='puertacerrada')))}
function mdicePool(cfg){if(cfg?.adult!==true||!['midnight','pareja','amigos','fiesta','mixto'].includes(cfg.mode))return [];const cap=Math.min(cfg.adultTier||1,cfg.maxCardIntensity||5);return [...MDICE_CONTACT,...(cap>=4?MDICE_TOPICS:[])].filter(p=>p[0]<=cap&&engine.intensity({dimensions:p[4]})<=(cfg.maxCardIntensity||5))}
function mdiceDraw(cfg,players,random=Math.random){const options=mdicePool(cfg);if(!options.length)return null;const item=options[Math.floor(random()*options.length)];const who=item[1]==='Conversación'?['Quien quiera responder','Todos voluntarios']:players===2?['Ambos, si quieren','Invitación voluntaria']:['Dúo voluntario','Invita a alguien','Quien se ofrezca'];return {who:who[Math.floor(random()*who.length)],action:item[1],zone:item[2],text:item[3],topic:item[1]==='Conversación'}}
let mdiceTimer=null,mdiceGeneration=0;
function mdiceReset(){mdiceGeneration++;if(mdiceTimer!==null){clearTimeout(mdiceTimer);mdiceTimer=null}const panel=$('mdicePanel');if(!panel)return;panel.hidden=true;$('mdiceStage').classList.remove('rolling');$('mdiceRoll').disabled=false;$('mdiceResult').textContent='';for(const k of ['Who','Action','Zone'])$('mdice'+k).textContent='✧'}
function mdiceCurrent(){if(!session||fgState?.active)return false;const c=byId[session.ids[session.pos]];return !!c&&!pauseRequired(c)&&mdiceAllowed(session.config,onboardingAge,session.rhythm,c,deckBy[c.deck])}
function mdiceRender(){mdiceReset();if(mdiceCurrent())$('mdicePanel').hidden=false}
$('mdiceRoll').onclick=()=>{if(!mdiceCurrent()||mdiceTimer!==null)return;const result=mdiceDraw(session.config,session.players.length);if(!result)return;const token=++mdiceGeneration,stage=$('mdiceStage');const reveal=()=>{mdiceTimer=null;if(token!==mdiceGeneration||!mdiceCurrent())return;stage.classList.remove('rolling');$('mdiceWho').textContent=extraDiceWho(result);$('mdiceAction').textContent=result.action;$('mdiceZone').textContent=result.zone;$('mdiceResult').textContent=result.text+(result.topic?' · Solo conversación, no implica contacto.':' · Solo con acuerdo libre y actual de cada persona.');$('mdiceRoll').disabled=false};$('mdiceResult').textContent='';for(const k of ['Who','Action','Zone'])$('mdice'+k).textContent='✧';if(calmEnabled()||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.signatureMotion==='off'){reveal();return}stage.classList.add('rolling');$('mdiceRoll').disabled=true;mdiceTimer=setTimeout(reveal,2100)};
$('mdiceClose').onclick=()=>surpriseDone();


/* RC8.7 — Complicidad and social extras: ephemeral, non-sensitive selections only. */
const EXTRA_LABELS=['Sin etiqueta','Explorar','Conversemos','Mi espacio'];
const EXTRA_SYNC=['Conversar','Reír juntos','Improvisar','Compartir recuerdos','Escuchar música'];
const EXTRA_MISSIONS=['Haz un cumplido genuino a alguien que quiera recibirlo.','Inventa un brindis sin bebida.','Encuentra una canción que describa el ambiente.','Cuenta un chiste breve sin ridiculizar a nadie.','Propón un saludo inventado entre voluntarios.','Sugiere un título para una película sobre esta reunión.'];
const EXTRA_BINGO=['Una risa compartida','Una historia inesperada','Un gusto en común','Un cumplido recibido','Una canción recordada','Una improvisación creativa'];
const EXTRA_CONFESS=['Un gusto que pocas personas conocen.','Una costumbre divertida que tienes.','Un talento inesperado.','Una vez que cambiaste de opinión.','Una experiencia que te hizo reír.','Un pequeño sueño que te gustaría cumplir.'];
let extraSession=null,extraLabels=[],extraSync=null,extraBingo=new Set();
function extraAllowed(cfg,age,card){return age==='adult'&&!!cfg&&cfg.mode!=='familia'&&!card?.earlyYears}
function extraCandidates(labels){return labels.map((v,i)=>v==='Explorar'?i:-1).filter(i=>i>=0)}
function extraMatch(counts,total){return EXTRA_SYNC.filter((_,i)=>counts[i]>=2&&total>=2)}
function extraClear(){extraSession=null;extraLabels=[];extraSync=null;extraBingo=new Set();const panel=$('extraTools');if(panel){panel.hidden=true;panel.open=false;$('extraBody').replaceChildren();$('compTurn').hidden=true}}
function extraContext(){return session&&extraAllowed(session.config,onboardingAge,byId[session.ids[session.pos]])}
function extraButton(text,fn){const b=button(text,'chip',false,fn);$('extraBody').append(b);return b}
function extraText(text){const p=document.createElement('p');p.className='hint';p.textContent=text;$('extraBody').append(p);return p}
function extraRender(){if(!extraContext()){extraClear();return}if(extraSession!==session){extraClear();extraSession=session;extraLabels=session.players.map(()=>EXTRA_LABELS[0])}const i=session.turns[session.pos],c=byId[session.ids[session.pos]];$('compTurn').hidden=!!c.effect||sharedFor(c)||pauseRequired(c);$('compTurn').textContent=extraLabels[i]||EXTRA_LABELS[0];$('compTurn').setAttribute('aria-label','Cambiar etiqueta de participación del turno actual');}
function extraOpen(kind){if(!extraContext())return;$('extraTools').open=true;const body=$('extraBody');body.replaceChildren();extraSync=null;
if(kind==='labels'){extraText('Cada persona puede cambiar su etiqueta. Es una preferencia visible, no un consentimiento ni un permiso de contacto.');session.players.forEach((name,i)=>{const row=document.createElement('div');row.className='answer-player';const label=document.createElement('b');label.textContent=name;const select=document.createElement('select');select.setAttribute('aria-label','Preferencia de '+name);for(const value of EXTRA_LABELS){const o=document.createElement('option');o.value=value;o.textContent=value;select.append(o)}select.value=extraLabels[i];select.onchange=()=>{if(!extraContext()||!EXTRA_LABELS.includes(select.value))return;extraLabels[i]=select.value;extraRender()};row.append(label,select);body.append(row)})}
else if(kind==='sync'){extraSync={counts:EXTRA_SYNC.map(()=>0),index:0};extraSyncPaint()}
else if(kind==='mission'){extraText('Misión secreta · una persona voluntaria lee la propuesta y decide si quiere realizarla.');const out=extraText('Pulsa para revelar una misión.');extraButton('Revelar otra misión',()=>{out.textContent=EXTRA_MISSIONS[Math.floor(Math.random()*EXTRA_MISSIONS.length)]})}
else if(kind==='bingo'){extraText('Marquen los momentos que hayan ocurrido. Sin puntos ni penalizaciones.');EXTRA_BINGO.forEach((v,i)=>body.append(button(v,'chip',extraBingo.has(i),()=>{if(extraBingo.has(i))extraBingo.delete(i);else extraBingo.add(i);extraOpen('bingo')})));extraText(extraBingo.size+' de '+EXTRA_BINGO.length+' coincidencias.')}
else if(kind==='confession'){extraText('Sobre anónimo · cada persona piensa una respuesta. Pueden contarla sin atribuirla a nadie o guardarla para sí. No se escribe ni almacena ninguna respuesta.');const p=extraText(EXTRA_CONFESS[Math.floor(Math.random()*EXTRA_CONFESS.length)]);extraButton('Otra pregunta',()=>{p.textContent=EXTRA_CONFESS[Math.floor(Math.random()*EXTRA_CONFESS.length)]})}
}
function extraSyncPaint(){const body=$('extraBody');body.replaceChildren();if(!extraSync||!extraContext())return;const total=session.players.length;if(extraSync.index>=total){const m=extraMatch(extraSync.counts,total);extraText(m.length?'Coincidencias: '+m.join(' · '):'No hubo coincidencias repetidas. Pueden escoger juntos.');extraText('Solo se muestran temas elegidos por dos o más personas. En pareja, una coincidencia permite inferir lo que ambos eligieron.');extraSync=null;extraButton('Empezar otra vez',()=>extraOpen('sync'));return}extraText('Elección '+(extraSync.index+1)+' de '+total+'. Pasen el teléfono sin mirar la pantalla ajena. No se guardan nombres ni elecciones individuales.');for(const [i,v] of EXTRA_SYNC.entries())extraButton(v,()=>{if(!extraSync)return;extraSync.counts[i]++;extraSync.index++;extraSyncPaint()});extraButton('Paso',()=>{if(!extraSync)return;extraSync.index++;extraSyncPaint()})}
function extraDiceWho(result){if(result.topic||!extraContext()||extraSession!==session)return result.who;const people=extraCandidates(extraLabels);if(people.length<2)return result.who;const picked=shuffled(people).slice(0,2).map(i=>session.players[i]);return picked.join(' · ')+' (invitación voluntaria)'}
$('compTurn').onclick=()=>surpriseLabels();
for(const [id,kind] of [['extraLabels','labels'],['extraSync','sync'],['extraMission','mission'],['extraBingo','bingo'],['extraConfession','confession']])$(id).onclick=()=>extraOpen(kind);
$('extraTools').addEventListener('toggle',()=>{if(!$('extraTools').open){extraSync=null;$('extraBody').replaceChildren()}});

/* RC8.8 — group wording preserves the original couple cards and IDs. */
const PRIVATE_GROUP_TEXT=["¿Cómo ha cambiado tu manera de entender el deseo con el paso del tiempo?","¿Qué te parece importante comprender sobre los días en que una persona tiene menos deseo?","¿Qué diferencia encuentras entre querer cercanía y querer sexo?","¿Cómo podemos respetar ritmos distintos sin interpretar una negativa como falta de cariño?","¿Qué aspecto de tu vida íntima te interesa redescubrir en esta etapa?","¿Qué expectativas sociales sobre el deseo te gustaría dejar atrás?","¿Qué condiciones favorecen la intimidad cuando las personas desean compartirla?","¿Qué significa para ti tener una vida sexual satisfactoria sin medirla por frecuencia?","¿Qué significa para ti el erotismo más allá de la apariencia física?","¿Qué parte de tu individualidad te gusta conservar en tus vínculos?","¿Qué has aprendido de tu propia sexualidad con el tiempo?","¿Cómo te gustaría que se hablara de los orgasmos sin convertirlos en una medida de éxito?","¿Qué experiencia novedosa no sexual te gustaría compartir con otras personas?","¿Qué aspecto de tu personalidad te gustaría que otras personas conocieran mejor?","¿Qué papel tiene la masturbación en tu manera de entender la autonomía sexual?","¿Cómo se puede conversar sobre juguetes sexuales sin asumir que todo el mundo comparte los mismos gustos?","¿Cómo distingues una fantasía privada de una que elegirías conversar con alguien?","¿Qué condiciones te permiten hablar de una fantasía sin sentir obligación de realizarla?","¿Qué reacción agradecerías si compartieras una idea íntima que otras personas no comparten?","¿Qué acuerdo ayuda a respetar que algunas ideas íntimas se queden en privado?","¿Qué prejuicio sobre las fantasías sexuales te gustaría cuestionar?","¿Cómo distingues la curiosidad sexual de la intención de llevar algo a la práctica?","¿Cómo podemos hablar de fetiches y fantasías sin confundir curiosidad con compromiso?","¿Qué acuerdo de privacidad te parece importante para una conversación íntima en grupo?","¿Qué tema sobre sexualidad te gustaría que se pudiera conversar con mayor naturalidad?","¿Qué tipo de respuesta te ayuda a sentir que escuchan tu preferencia sin juzgarla?","¿Qué permite formular una pregunta íntima sin exigir que otros respondan?","¿Cómo prefieres expresar que algo no te resulta agradable?","¿Cómo distingues una decisión libre de otra que tomas por presión social?","¿Qué ayuda a que un desacuerdo íntimo no afecte el respeto entre las personas?","¿Qué conversación sobre salud sexual te parece importante normalizar?","¿Qué ambiente te resulta más cómodo para conversar sobre sexualidad?","¿Qué te hace sentir que puedes decir que no sin justificarte?","¿Qué reacción te parece respetuosa si alguien cambia de opinión sobre una propuesta íntima?","¿Qué frase permitiría detener una conversación íntima sin dar explicaciones?","¿Cómo puede influir el estrés en la comunicación sobre la intimidad?","¿Qué señales verbales permiten pedir una pausa sin explicar todo de inmediato?","¿Cómo te gustaría hablar de límites que han cambiado con el tiempo?","¿Qué significa para ti que el bienestar de cada persona tenga el mismo valor?","¿Qué gesto de respeto agradecerías después de una conversación íntima difícil?"];
function privateCardText(c,cfg){if(c.deck==='puertacerrada'&&privateGroupMode(cfg.mode)){const i=Number(c.id.slice(-3))-1;return PRIVATE_GROUP_TEXT[i]||'¿Qué ayuda a respetar la privacidad durante una conversación íntima?'}return c.text}

/* RC8.9 — one surprise view, no stacked panels. */
let surpriseSession=null,surpriseUsed=new Set(),surpriseAuto=false;
function surprisePick(cfg,pos,total,prior,next,available,rhythm,used){if(cfg.specials===false||cfg.playStyle==='classic'||rhythm==='light'||pos<2||pos>=total-1||next?.effect||prior.length<3||prior.some(c=>!c||c.effect||c.earlyYears)||used.some(n=>Math.abs(n-pos)<4))return '';const eligible=['dice','fg','sync','mission','bingo','confession'].filter(k=>available.includes(k));return eligible.length?eligible[used.length%eligible.length]:''}
function surpriseReset(){const dialog=$('surpriseDialog');if(!dialog)return;fgReset();mdiceReset();extraSync=null;$('extraTools').hidden=true;$('extraTools').open=false;$('extraBody').replaceChildren();surpriseAuto=false;if(dialog.open)dialog.close()}
function surpriseEligible(){if(!session)return [];const c=byId[session.ids[session.pos]],d=deckBy[c.deck];if(pauseRequired(c)||c.effect||c.earlyYears||adultChallenge(c,d))return [];const a=[];if(mdiceAllowed(session.config,onboardingAge,session.rhythm,c,d))a.push('dice');if(fgEligible(session.config,c,d,onboardingAge,session.rhythm))a.push('fg');if(extraAllowed(session.config,onboardingAge,c))a.push('sync','mission','bingo','confession');return a}
function surpriseOffer(){if(!$('surpriseDialog'))return false;if(surpriseSession!==session){surpriseSession=session;surpriseUsed=new Set()}const pos=session.pos;if(surpriseUsed.has(pos))return false;const prior=session.ids.slice(Math.max(0,pos-2),pos+1).map(id=>byId[id]),after=byId[session.ids[pos+1]],kind=surprisePick(session.config,pos,session.ids.length,prior,after,surpriseEligible(),session.rhythm,[...surpriseUsed]);if(!kind)return false;surpriseUsed.add(pos);surpriseShow(kind,true);return true}
function surpriseShow(kind,automatic){surpriseReset();surpriseAuto=automatic;$('surpriseTitle').textContent=({dice:'Dados de Medianoche',fg:'Fuera de Guion',sync:'Sintonía',mission:'Misión secreta',bingo:'Bingo de complicidades',confession:'Sobre anónimo',labels:'Código de complicidad'})[kind];$('surpriseContinue').textContent=automatic?'Siguiente carta ↗':'Volver a la carta';if(kind==='dice')mdiceRender();else if(kind==='fg'){const c=byId[session.ids[session.pos]];fgRender(c,deckBy[c.deck],true)}else{$('extraTools').hidden=false;$('extraTools').open=true;extraOpen(kind)}$('surpriseDialog').showModal()}
function surpriseLabels(){if(extraContext()&&$('surpriseDialog'))surpriseShow('labels',false)}
function surpriseDone(){const automatic=surpriseAuto,active=!!fgState?.active;surpriseReset();if(active&&session)updateClock();if(automatic&&session)advance(false,true)}
if($('surpriseContinue')&&$('surpriseDialog')){$('surpriseContinue').onclick=surpriseDone;$('surpriseDialog').addEventListener('cancel',e=>{e.preventDefault();surpriseDone()})}

function offlineStatus(){if(!navigator.onLine){$('offline').textContent='Modo sin conexión';return}if(!('serviceWorker'in navigator)||!window.isSecureContext){$('offline').textContent='Modo local';return}$('offline').textContent=navigator.serviceWorker.controller?'Listo para jugar offline':'Preparando modo offline…'}window.addEventListener('online',offlineStatus);window.addEventListener('offline',offlineStatus);if(!location.pathname.endsWith('/jugar-seguro.html')&&'serviceWorker'in navigator&&window.isSecureContext){navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{reg.update().catch(()=>{});return navigator.serviceWorker.ready}).then(offlineStatus).catch(()=>{$('offline').textContent='Solo en línea por ahora'});navigator.serviceWorker.addEventListener('controllerchange',offlineStatus)}offlineStatus();render();window.SinGuionBootReady=true;
})();
