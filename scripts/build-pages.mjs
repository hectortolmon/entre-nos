/* Minimal build for Cloudflare Pages.
 * Copies ONLY the public runtime assets. The Pages Functions directory stays
 * in the repository root and is processed by Cloudflare, never copied as an asset.
 * No access tokens, data exports, schema SQL, documentation or private packs
 * belong in dist/. This is a staging build, NOT a paid-content protection layer.
 */
import {mkdirSync, rmSync, copyFileSync, existsSync, statSync} from 'node:fs';
import {join} from 'node:path';
const files=[
  'index.html','atelier.html','tienda.html','actualizar.html','privacidad.html','terminos.html',
  'style.css','first-moment.css','tienda.css',
  'cards.js','family.js','special.js','journey.js','midnight-expansion.js','couple-zone.js',
  'app.js','atelier.js','vibe-wizard.js','first-moment.js','tienda.js','tienda-preview.js','commerce-config.js',
  'manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','icon-maskable.png','sw.js'
];
const output='dist';
if(!existsSync('index.html')||!existsSync('functions/api/checkout.js')){
  throw new Error('Run this build at the repository root; expected SinGuion RC6 commercial branch.');
}
rmSync(output,{recursive:true,force:true});
mkdirSync(output,{recursive:true});
let total=0;
for(const name of files){
  if(!existsSync(name)||!statSync(name).isFile())throw new Error('Required public asset missing: '+name);
  copyFileSync(name,join(output,name));total++;
}
const routes={
  version:1,
  include:['/api/*'],
  exclude:[]
};
import {writeFileSync} from 'node:fs';
writeFileSync(join(output,'_routes.json'),JSON.stringify(routes,null,2)+'\n');
console.log('SinGuion Pages staging build: '+total+' public assets, API-only function routes. No private packs included.');
