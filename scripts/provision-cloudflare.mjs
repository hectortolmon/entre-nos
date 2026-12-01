/**
 * SinGuion Atelier — Cloudflare D1 + private R2 provisioning (staging only).
 * Requires account-scoped token with: Cloudflare Pages Edit, D1 Write,
 * Workers R2 Storage Write. This never enables a payment gateway,
 * never subscribes the account to R2, never creates public R2 domains.
 *
 * Safe to rerun: create if absent, CREATE ... IF NOT EXISTS for schema,
 * and only update the DB/R2 binding slots on the named Pages project.
 */
import { readFileSync } from 'node:fs';
import { appendFileSync } from 'node:fs';
const account = process.env.CLOUDFLARE_ACCOUNT_ID || '';
const token = process.env.CLOUDFLARE_SETUP_TOKEN || '';
const projectName = 'singuion-atelier-stage';
const dbName = 'singuion-commerce-stage';
const bucketName = 'singuion-packs-stage';
const base = 'https://api.cloudflare.com/client/v4';
const idOk = /^[0-9a-f]{32}$/i.test(account);
if (!token || !idOk) {
  console.error('Configuración pendiente: agrega CLOUDFLARE_SETUP_TOKEN y CLOUDFLARE_ACCOUNT_ID en GitHub Actions secrets.');
  process.exit(2);
}
function report(s) {
  console.log(s);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, s + '\n');
}
async function api(method, path, body, {optional404=false}={}) {
  const response = await fetch(base + path, {
    method,
    headers: {Authorization: 'Bearer ' + token, 'Content-Type':'application/json'},
    body: body===undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(45000)
  });
  const data = await response.json().catch(()=>({}));
  if (optional404 && response.status===404) return null;
  if (!response.ok || data.success===false) {
    // The Cloudflare response may contain diagnostics but no API token; do not
    // dump raw response bodies or request headers into GitHub Actions logs.
    const codes=(data.errors||[]).map(e=>String(e.code||'unknown')).slice(0,3).join(',');
    if (response.status===401||response.status===403) {
      throw Error('Cloudflare API HTTP '+response.status+' ('+codes+'). Token sin permiso necesario. Requiere Pages Edit + D1 Write + Workers R2 Storage Write, limitado a tu cuenta.');
    }
    throw Error('Cloudflare API '+method+' '+path.split('/').slice(-2).join('/')+' HTTP '+response.status+' ('+codes+'). Confirma estado del servicio y suscripción R2 si corresponde.');
  }
  return data.result;
}
const root='/accounts/'+account;
report('## SinGuion · aprovisionamiento Cloudflare');
report('Entorno: '+projectName+' · No se activarán pagos ni suscripciones.');
const pages = await api('GET',root+'/pages/projects/'+projectName);
if (!pages?.name || pages.name!==projectName) throw Error('No existe el proyecto Pages esperado; no se modificará otro proyecto.');
report('✅ Proyecto Pages encontrado.');
// D1: create the database with a restricted, dedicated name (no real users yet).
const dbList = await api('GET',root+'/d1/database?'+new URLSearchParams({name:dbName,per_page:'100'}));
if (!Array.isArray(dbList)) throw Error('Cloudflare devolvió una respuesta D1 inesperada.');
let db=dbList.find(x=>x.name===dbName);
if (!db) {
  report('Creando D1 de pruebas…');
  db=await api('POST',root+'/d1/database',{name:dbName,primary_location_hint:'wnam'});
}
if (!/^[0-9a-f-]{36}$/i.test(db?.uuid||'')) throw Error('D1 no devolvió UUID válido.');
report('✅ D1 encontrado o creado ('+dbName+').');
const sql=readFileSync('commerce-schema.sql','utf8');
const statements=sql.split(';').map(s=>s.trim()).filter(s=>s && !/^--[^\n]*$/.test(s));
if (statements.length<4) throw Error('SQL incompleto: abortando antes de crear tablas.');
for (const statement of statements) {
  const result=await api('POST',root+'/d1/database/'+db.uuid+'/query',{sql:statement});
  if (!Array.isArray(result)||result.some(r=>r.success!==true)) throw Error('Fallo al inicializar esquema D1.');
}
const tables=await api('POST',root+'/d1/database/'+db.uuid+'/query',{sql:"SELECT name FROM sqlite_master WHERE type='table' AND name IN ('orders','grants') ORDER BY name"});
const names=tables?.[0]?.results?.map(x=>x.name)||[];
if (!(names.includes('orders')&&names.includes('grants'))) throw Error('Tablas D1 no verificadas.');
report('✅ D1 inicializada con orders/grants e índices; sin datos personales.');
// R2 requires pre-existing subscription. Never opt into charges automatically.
let bucket=await api('GET',root+'/r2/buckets/'+bucketName,undefined,{optional404:true});
if (!bucket) {
  report('Creando bucket R2 privado (sin habilitar dominios públicos)…');
  bucket=await api('POST',root+'/r2/buckets',{name:bucketName});
}
if (!bucket || bucket.name!==bucketName) throw Error('Bucket R2 inesperado.');
report('✅ R2 encontrado o creado ('+bucketName+').');
// Fail closed if an already-existing bucket is public. Do not revoke any
// previously configured domain without the account owner's explicit request.
const managed=await api('GET',root+'/r2/buckets/'+bucketName+'/domains/managed');
const custom=await api('GET',root+'/r2/buckets/'+bucketName+'/domains/custom');
if(managed?.enabled===true || (custom?.domains||[]).some(d=>d.enabled===true))
  throw Error('R2 YA ES PUBLICO: dominio r2.dev o dominio personalizado habilitado. No se vinculara contenido premium.');
report('🔒 Confirmado por Cloudflare: R2 sin acceso público por dominios.');
// Preserve other existing binding entries, never touch any secret or payment flags.
const current=pages.deployment_configs?.production||{};
const d1map={...(current.d1_databases||{}), DB:{id:db.uuid}};
const r2map={...(current.r2_buckets||{}), PREMIUM_PACKS:{name:bucketName}};
await api('PATCH',root+'/pages/projects/'+projectName,{
  deployment_configs: {production:{d1_databases:d1map,r2_buckets:r2map}}
});
const verified=await api('GET',root+'/pages/projects/'+projectName);
const pc=verified?.deployment_configs?.production||{};
if(pc.d1_databases?.DB?.id!==db.uuid||pc.r2_buckets?.PREMIUM_PACKS?.name!==bucketName)
  throw Error('Cloudflare no confirmó ambos bindings; revisa Settings > Bindings.');
report('✅ Bindings de producción confirmados: DB → D1, PREMIUM_PACKS → R2.');
report('🔒 Ningún dominio R2 público creado; no se publicó contenido de pago.');
report('⛔ Cobros desactivados; para aplicar cambios de bindings, redesplegar Pages.');
