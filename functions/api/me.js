import {json,getUser} from '../_lib/commerce.js';
export async function onRequestGet({request,env}){
 try{
  if(!env.DB||!env.SUPABASE_URL||!env.SUPABASE_ANON_KEY)return json({error:'Servicio no configurado'},503);
  const user=await getUser(request,env);
  if(!user)return json({error:'Inicia sesión'},401);
  const {results}=await env.DB.prepare('SELECT DISTINCT sku FROM grants WHERE user_id=? AND active=1 ORDER BY sku').bind(user.id).all();
  return json({grants:results.map(r=>r.sku)});
 }catch{return json({error:'Servicio temporalmente no disponible'},503)}
}
