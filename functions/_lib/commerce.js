/* SinGuion: shared server-only commercial helpers. No secrets in client JavaScript. */
export const PRODUCTS=Object.freeze({
  core:{sku:'core',name:'SinGuion Completo · 11 mazos generales',price:99,grants:['core']},
  raices:{sku:'raices',name:'SinGuion · RAÍCES',price:39,grants:['raices']},
  after_dark:{sku:'after_dark',name:'SinGuion · After Dark 18+',price:39,grants:['after_dark']},
  media_noche:{sku:'media_noche',name:'SinGuion · Media Noche 18+',price:49,grants:['media_noche']},
  zona_prohibida:{sku:'zona_prohibida',name:'SinGuion · Zona Prohibida · parejas 18+',price:39,grants:['zona_prohibida']},
  launch_pass:{sku:'launch_pass',name:'SinGuion · Pase Total de lanzamiento',price:149,grants:['core','raices','after_dark','media_noche','zona_prohibida','launch_pass']}
});
export const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export const allowedSkus=env=>new Set(String(env.COMMERCE_ALLOWED_SKUS||'').split(',').map(x=>x.trim()).filter(x=>Object.hasOwn(PRODUCTS,x)));
export const ready=env=>env.PAYMENTS_ENABLED==='true'&&!!env.DB&&!!env.MP_ACCESS_TOKEN&&!!env.MP_WEBHOOK_SECRET&&!!env.MP_COLLECTOR_ID&&!!env.SUPABASE_URL&&!!env.SUPABASE_ANON_KEY&&!!env.PUBLIC_SITE_URL;
export async function getUser(request,env){
 const value=request.headers.get('Authorization')||'';
 if(!/^Bearer\s+\S+$/i.test(value))return null;
 const token=value.replace(/^Bearer\s+/i,'');
 const supabase=new URL(env.SUPABASE_URL);
 if(supabase.protocol!=='https:'||!supabase.hostname.endsWith('.supabase.co'))return null;
 const response=await fetch(new URL('/auth/v1/user',supabase),{headers:{Authorization:'Bearer '+token,apikey:env.SUPABASE_ANON_KEY},cache:'no-store'});
 if(!response.ok)return null;
 const user=await response.json();
 return typeof user.id==='string'&&user.email&&user.email_confirmed_at?user:null;
}
export function safeSite(env){
 const origin=new URL(env.PUBLIC_SITE_URL);
 if(origin.protocol!=='https:'||origin.username||origin.password||origin.search||origin.hash)throw Error('PUBLIC_SITE_URL invalido');
 return origin.origin;
}
export function mpHeaders(env){return {'Authorization':'Bearer '+env.MP_ACCESS_TOKEN,'Content-Type':'application/json'};}
export function allowedPaymentUrl(value){
 try{const u=new URL(value);return u.protocol==='https:'&&(['mercadopago.com','mercadopago.com.mx'].includes(u.hostname)||u.hostname.endsWith('.mercadopago.com')||u.hostname.endsWith('.mercadopago.com.mx'));}catch{return false;}
}
