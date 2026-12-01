import {json,getUser,PRODUCTS} from '../../_lib/commerce.js';
/* Private pack delivery. The R2 bucket must NOT be public.
   This is NOT plugged into the game engine until premium cards are removed
   from the existing public JS card banks. */
export async function onRequestGet({request,env,params}){
 try{
  const sku=params.sku;
  if(typeof sku!=='string'||!Object.hasOwn(PRODUCTS,sku))return json({error:'Paquete desconocido'},404);
  if(!env.DB||!env.PREMIUM_PACKS||!env.SUPABASE_URL||!env.SUPABASE_ANON_KEY)return json({error:'Contenido no configurado'},503);
  const user=await getUser(request,env);
  if(!user)return json({error:'Inicia sesión'},401);
  const found=await env.DB.prepare('SELECT 1 AS granted FROM grants WHERE user_id=? AND sku=? AND active=1 LIMIT 1').bind(user.id,sku).first();
  if(!found)return json({error:'Esta edición requiere una compra aprobada'},403);
  const asset=await env.PREMIUM_PACKS.get('packs/'+sku+'.json');
  if(!asset)return json({error:'Edición aún no publicada'},404);
  const body=await asset.text();
  JSON.parse(body);
  return new Response(body,{status:200,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store, max-age=0','X-Content-Type-Options':'nosniff'}});
 }catch{return json({error:'No fue posible consultar esta edición'},503)}
}
