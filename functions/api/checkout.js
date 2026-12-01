import {PRODUCTS,json,allowedSkus,ready,getUser,safeSite,mpHeaders,allowedPaymentUrl} from '../_lib/commerce.js';
export async function onRequestPost({request,env}){
 try{
  if(!ready(env))return json({error:'Los cobros todavía no están habilitados'},503);
  if(!request.headers.get('Content-Type')?.startsWith('application/json'))return json({error:'Solicitud incorrecta'},415);
  if(Number(request.headers.get('Content-Length')||0)>2048)return json({error:'Solicitud demasiado grande'},413);
  const user=await getUser(request,env);
  if(!user)return json({error:'Inicia sesión con un correo verificado'},401);
  const {sku}=await request.json();
  if(typeof sku!=='string'||!Object.hasOwn(PRODUCTS,sku)||!allowedSkus(env).has(sku))return json({error:'Edición no disponible'},422);
  const product=PRODUCTS[sku];
  const owned=await env.DB.prepare('SELECT 1 AS owns FROM grants WHERE user_id=? AND sku=? AND active=1 LIMIT 1').bind(user.id,sku).first();
  if(owned)return json({error:'Ya tienes esta edición'},409);
  const origin=safeSite(env),orderId=crypto.randomUUID();
  await env.DB.prepare('INSERT INTO orders(id,user_id,sku,amount,currency,status) VALUES(?,?,?,?,?,?)').bind(orderId,user.id,sku,product.price,'MXN','created').run();
  const preference={
   items:[{id:sku,title:product.name,quantity:1,currency_id:'MXN',unit_price:product.price}],
   external_reference:orderId,
   payer:{email:user.email},
   notification_url:origin+'/api/webhooks/mercadopago',
   back_urls:{success:origin+'/tienda.html?pay=return',pending:origin+'/tienda.html?pay=return',failure:origin+'/tienda.html?pay=return'},
   auto_return:'approved'
  };
  const response=await fetch('https://api.mercadopago.com/checkout/preferences',{
   method:'POST',headers:{...mpHeaders(env),'X-Idempotency-Key':orderId},body:JSON.stringify(preference)
  });
  const body=await response.json().catch(()=>({}));
  if(!response.ok||!body.id||!allowedPaymentUrl(body.init_point)){
   await env.DB.prepare('UPDATE orders SET status=? WHERE id=?').bind('gateway_error',orderId).run();
   return json({error:'No pudimos iniciar el pago. Intenta de nuevo.'},502);
  }
  await env.DB.prepare('UPDATE orders SET preference_id=? WHERE id=?').bind(String(body.id),orderId).run();
  return json({checkout_url:body.init_point,order_id:orderId});
 }catch{return json({error:'Servicio de pagos no disponible'},503)}
}
