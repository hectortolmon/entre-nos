(()=>{'use strict';
const config=window.SINGUION_COMMERCE||{};
const $=id=>document.getElementById(id);
const status=$('shopStatus'),account=$('shopAccountStatus');
const buttons=[...document.querySelectorAll('[data-sku]')];
const approved=new Set(config.approvedSkus||[]);
let auth=null,client=null;
function note(message){account.textContent=message}
function showButtons(allowed){for(const b of buttons){const valid=approved.has(b.dataset.sku);b.disabled=!allowed||!valid;b.textContent=valid?(allowed?'Comprar con Mercado Pago':'Inicia sesión para comprar'):'Disponible próximamente';}}
function validConfiguration(){if(!config.enabled||!config.supabaseUrl||!config.supabaseAnonKey)return false;try{const u=new URL(config.supabaseUrl);return u.protocol==='https:'&&u.hostname.endsWith('.supabase.co')}catch{return false}}
if(!validConfiguration()){showButtons(false);return;}
const lib=document.createElement('script');lib.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';lib.onload=initialize;lib.onerror=()=>note('No se pudo cargar el acceso seguro. Intenta de nuevo más tarde.');document.head.appendChild(lib);
async function initialize(){
  if(!window.supabase){note('No se pudo inicializar el acceso.');return}
  client=window.supabase.createClient(config.supabaseUrl,config.supabaseAnonKey);
  $('shopEmail').disabled=false;$('shopLoginButton').disabled=false;
  client.auth.onAuthStateChange((_event,session)=>{auth=session;renderSession();});
  const {data,error}=await client.auth.getSession();
  if(error){note('No pudimos recuperar la sesión.');return}
  auth=data.session;renderSession();
}
async function renderSession(){
 const active=!!auth;
 $('shopLogin').hidden=active;$('shopLogout').hidden=!active;
 showButtons(active);
 if(!active){note('Accede con un enlace enviado a tu correo.');return;}
 note('Sesión activa. Consultando tus compras…');
 try{
  const response=await fetch(endpoint('/api/me'),{headers:{Authorization:'Bearer '+auth.access_token},cache:'no-store'});
  if(!response.ok)throw new Error();
  const data=await response.json();
  const grants=Array.isArray(data.grants)?data.grants:[];
  note(grants.length?'Tus ediciones habilitadas: '+grants.join(', '):'Sesión activa. Todavía no hay compras aprobadas.');
  for(const b of buttons){if(grants.includes(b.dataset.sku)){b.disabled=true;b.textContent='Ya lo tienes ✓';}}
 }catch{note('Sesión activa. El servicio de compras todavía no está disponible.');showButtons(false)}
}
function endpoint(path){const base=(config.apiBase||'').replace(/\/$/,'');return base+path}
$('shopLogin').addEventListener('submit',async e=>{
 e.preventDefault();if(!client)return;
 const email=$('shopEmail').value.trim();if(!email)return;
 $('shopLoginButton').disabled=true;note('Solicitando enlace de acceso…');
 try{
   const {error}=await client.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+location.pathname}});
   if(error)throw error;
   note('Revisa tu correo. Sigue el enlace para iniciar sesión.');
 }catch{note('No pudimos enviar el enlace. Verifica el correo y la configuración.')}
 finally{$('shopLoginButton').disabled=false}
});
$('shopLogout').addEventListener('click',()=>{if(client)client.auth.signOut()});
buttons.forEach(button=>button.addEventListener('click',async()=>{
 const sku=button.dataset.sku;if(!auth||!approved.has(sku)||button.disabled)return;
 button.disabled=true;button.textContent='Preparando pago…';
 try{
 const response=await fetch(endpoint('/api/checkout'),{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+auth.access_token},body:JSON.stringify({sku}),cache:'no-store'});
 const data=await response.json();
 if(!response.ok)throw new Error(data.error||'No se pudo crear el pago');
 const url=new URL(data.checkout_url);
 if(url.protocol!=='https:'||!(url.hostname==='mercadopago.com.mx'||url.hostname.endsWith('.mercadopago.com.mx')||url.hostname==='mercadopago.com'||url.hostname.endsWith('.mercadopago.com')))throw new Error('Destino de pago inesperado');
 location.assign(url.href);
 }catch(err){note(err.message||'No fue posible iniciar el pago.');button.disabled=false;button.textContent='Comprar con Mercado Pago'}
}));
})();