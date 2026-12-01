import {json,PRODUCTS,mpHeaders,ready} from '../../_lib/commerce.js';
function hex(bytes){return [...bytes].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function authentic(request,secret,id){
 const header=request.headers.get('x-signature')||'';
 const requestId=request.headers.get('x-request-id')||'';
 if(!requestId||!id)return false;
 const parts=Object.fromEntries(header.split(',').map(s=>s.trim().split('=').map(v=>v.trim())).filter(p=>p.length===2));
 if(!/^\d{10,14}$/.test(parts.ts||'')||!/^[0-9a-f]{64}$/i.test(parts.v1||''))return false;
 const manifest='id:'+id.toLowerCase()+';request-id:'+requestId+';ts:'+parts.ts+';';
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 const digest=hex(new Uint8Array(await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(manifest))));
 const expected=parts.v1.toLowerCase();
 let diff=0;for(let i=0;i<digest.length;i++)diff|=digest.charCodeAt(i)^expected.charCodeAt(i);
 return diff===0;
}
export async function onRequestPost({request,env}){
 try{
  if(!ready(env))return json({error:'Notificaciones inactivas'},503);
  const url=new URL(request.url);
  const dataId=url.searchParams.get('data.id');
  const topic=url.searchParams.get('type')||url.searchParams.get('topic');
  if(topic&&topic!=='payment')return json({ok:true,ignored:true});
  if(!dataId||!/^[0-9]+$/.test(dataId))return json({error:'Identificador invalido'},400);
  if(!await authentic(request,env.MP_WEBHOOK_SECRET,dataId))return json({error:'Firma incorrecta'},401);
  const response=await fetch('https://api.mercadopago.com/v1/payments/'+encodeURIComponent(dataId),{headers:mpHeaders(env),cache:'no-store'});
  if(!response.ok)return json({error:'No se pudo verificar el pago'},503);
  const payment=await response.json();
  if(String(payment.id)!==dataId)return json({error:'Identificador inconsistente'},400);
  const orderId=String(payment.external_reference||'');
  const order=await env.DB.prepare('SELECT * FROM orders WHERE id=?').bind(orderId).first();
  if(!order)return json({ok:true,ignored:true});
  if(String(payment.collector_id)!==String(env.MP_COLLECTOR_ID)||
     payment.currency_id!=='MXN'||
     Number(payment.transaction_amount)!==Number(order.amount)||
     !Object.hasOwn(PRODUCTS,order.sku)||
     PRODUCTS[order.sku].price!==order.amount)return json({error:'Transaccion no coincide'},409);
  const state=payment.status;
  if(state==='approved'){
   const statements=[env.DB.prepare('UPDATE orders SET status=?,payment_id=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind('approved',dataId,orderId)];
   for(const sku of PRODUCTS[order.sku].grants){
    statements.push(env.DB.prepare('INSERT INTO grants(order_id,user_id,sku,active) VALUES(?,?,?,1) ON CONFLICT(order_id,sku) DO UPDATE SET active=1').bind(orderId,order.user_id,sku));
   }
   await env.DB.batch(statements);
  }else if(['refunded','charged_back','cancelled'].includes(state)){
   await env.DB.batch([
    env.DB.prepare('UPDATE orders SET status=?,payment_id=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(state,dataId,orderId),
    env.DB.prepare('UPDATE grants SET active=0 WHERE order_id=?').bind(orderId)
   ]);
  }else{
   await env.DB.prepare('UPDATE orders SET status=?,payment_id=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(String(state).slice(0,32),dataId,orderId).run();
  }
  return json({ok:true});
 }catch{return json({error:'No fue posible procesar la notificacion'},503)}
}
