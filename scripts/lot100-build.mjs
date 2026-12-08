// MonAvenir LOT100 — adaptation des sources Cloudflare existantes.
// Hors ligne uniquement. Aucune connexion, écriture distante ni publication.
// Utilisation : node scripts/lot100-build.mjs main-worker.js assets05-worker.js repertoire-sortie
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
function patchArticle(src) {
  const rep=(a,b)=>{const n=src.split(a).length-1;if(n!==1)throw Error("EGE: motif attendu exactement une fois: "+a.slice(0,100)+" ("+n+")");src=src.replace(a,()=>b);};
  rep("const sections=p=>[[['topic','Thème'],...Array.from({length:count(p)},(_,i)=>['a'+(i+1),'Annexe '+(i+1)])],terrain,prelim.concat(p.mode==='binome'?[['tasks','Répartition']]:[])];","const sections=p=>[prelim.concat(p.mode==='binome'?[['tasks','Répartition des tâches']]:[]),Array.from({length:count(p)},(_,i)=>['a'+(i+1),'Annexe '+(i+1)]),terrain];");
  rep("const current=p=>config(p).current==='interview'?'professional':docs(p).some(([key])=>key===config(p).current)?config(p).current:docs(p).some(([key])=>key===keyForScreen())?keyForScreen():'topic';","const validLot100Key=(p,k)=>k==='topic'||k==='finish'||docs(p).some(([x])=>x===k);\nconst current=p=>{const k=config(p).current==='interview'?'professional':config(p).current;return validLot100Key(p,k)?k:validLot100Key(p,keyForScreen())?keyForScreen():'cover'};");
  rep("if(!own()||!docs(st.draft).some(([x])=>x===k))return;","if(!own()||!validLot100Key(st.draft,k))return;");
  rep("if(!docs(st.draft).some(([k])=>k===c.current))c.current='topic';","if(!validLot100Key(st.draft,c.current))c.current='cover';");
  rep("g=groups.findIndex(items=>items.some(([x])=>x===k)),label=all[index]?.[1]||'Mon dossier'","g=Math.max(0,groups.findIndex(items=>items.some(([x])=>x===k))),label=k==='topic'?'Thème et problématique':k==='finish'?'Contrôle final':all[index]?.[1]||'Mon dossier',prevKey=k==='finish'?all.at(-1)?.[0]:k==='topic'?'cover':all[index-1]?.[0],nextKey=k==='topic'?all[0][0]:k==='finish'?null:all[index+1]?.[0]||'finish'");
  rep("['Théorie','Terrain','Documents de présentation']","['Documents préliminaires','Étude documentaire','Étude de terrain']");
  rep("<span>Document ${index+1} sur ${all.length}</span>","<span>${k==='topic'?'Paramètres du dossier':k==='finish'?'Contrôle final':'Document '+(index+1)+' sur '+all.length}</span>");
  rep('value="${index+1}" aria-label="Position dans le dossier"','value="${k===\'finish\'?all.length:Math.max(0,index+1)}" aria-label="Position dans le dossier"');
  rep('${maEge384Proposals(k)}${form(p,k)}',"${k==='finish'?lot100Final(p):maEge384Proposals(k)+form(p,k)}");
  rep('<section class="card ege-forms"><h2>${esc(label)}</h2>','<section class="card ege-forms"><h2>${esc(label)}</h2>${k!==\'topic\'?B(\'Thème et problématique\',\'open\',\'data-key="topic"\',\'btn smol\'):\'\'}');
  rep("${B('Précédent','open',`data-key=\"${all[index-1]?.[0]||k}\" ${!index?'disabled':''}`)}${B('Enregistrer','save')}${B(index===all.length-1?'Exporter':'Suivant',index===all.length-1?'export':'open',`data-key=\"${all[index+1]?.[0]||k}\"`,'btn primary')}","${B('Précédent','open',`data-key=\"${prevKey||k}\" ${!prevKey?'disabled':''}`)}${k==='finish'?'':B('Enregistrer','save')}${k==='finish'?B('PDF','pdf','','btn primary')+B('Word','word'):B(nextKey==='finish'?'Contrôle final':'Suivant','open',`data-key=\"${nextKey}\"`,'btn primary')}");
  rep("function workspace(){const p=st.draft,k=current(p)","function lot100Final(p){let checks={};try{checks=window.MAEgeGPS?.checks?.(p)||{}}catch(_){}const items=docs(p).map(([k,l])=>{const done=k==='professional'?checks.professional&&checks.interview:checks[k];return '<li>'+B(l,'open','data-key=\"'+esc(k)+'\"','btn smol')+' <span>'+ (done===true?'Renseigné':'À vérifier')+'</span></li>'});return '<p>Contrôle de préparation du dossier. Il ne remplace ni la relecture ni la validation de l’encadreur.</p><ul>'+items.join('')+'</ul>'}\nfunction workspace(){const p=st.draft,k=current(p)");
  rep("function maEge364Audit(){","function lot100WordCount(t){return String(t||'').trim().match(/\\S+/g)?.length||0}\nfunction lot100SynthesisParts(s){const raw=String(s.development||'');const split=/(?:^|\\n)\\s*(?:II[.)]|Deuxième partie\\s*[:\\-])/i.exec(raw);const a=split?raw.slice(0,split.index):raw;const b=split?raw.slice(split.index).replace(/^\\s*(?:II[.)]|Deuxième partie\\s*[:\\-])\\s*/i,''):'';return [String(s.intro||''),a.replace(/^\\s*I[.)]\\s*/i,'').replace(/^L[’']approche théorique\\s*[:\\n-]+\\s*/i,''),b.replace(/^(?:La )?contextualisation(?: dans l[’']entreprise)?\\s*[:\\n-]+\\s*/i,''),String(s.conclusion||'')]}\nfunction maEge364Audit(){");
  rep(" if(!String(s.conclusion||'').trim())result.push('Conclusion absente.');\n return result;"," if(!String(s.conclusion||'').trim())result.push('Conclusion absente.');\n const limits=[90,210,170,40],names=['Introduction','Théorie','Pratique','Conclusion'];lot100SynthesisParts(s).forEach((part,i)=>{const n=lot100WordCount(part);if(n>limits[i])result.push(names[i]+' : '+n+' mots, maximum '+limits[i]+'.')});\n return result;");
  return src;
}

function patchGps(src){
  const rep=(a,b)=>{const n=src.split(a).length-1;if(n!==1)throw Error("GPS: motif incompatible "+a.slice(0,100));src=src.replace(a,()=>b);};
  rep("synthesis:['Synthèse','Synthesis','الخلاصة']","synthesis:['Synthèse','Synthesis','الخلاصة'],finish:['Contrôle final','Final check','المراجعة النهائية']");
  rep("const all=window.EGE92.docs(p),done=checks(p),key=all.some(([k])=>k===active)?active:all.some(([k])=>k===p.study?.workspace?.current)?p.study.workspace.current:all.find(([k])=>!done[k])?.[0]||all[0]?.[0]","const all=window.EGE92.docs(p),done=checks(p);done.professional=!!(done.professional&&done.interview);const saved=p.study?.workspace?.current,key=active==='finish'||saved==='finish'?'finish':all.some(([k])=>k===active)?active:all.some(([k])=>k===saved)?saved:all.find(([k])=>!done[k])?.[0]||all[0]?.[0]");
  rep("function renderBar(bar,items){const active=items.find(x=>x.current),count=items.filter(x=>x.done).length,pct=Math.round(count/items.length*100),sig=JSON.stringify(items)+'|'+lang();","function renderBar(bar,items){const total=items.length,final=st.draft?.study?.workspace?.current==='finish';items=[...items,{key:'finish',label:label('finish'),done:false,current:final,control:true}];const active=items.find(x=>x.current),count=items.filter(x=>x.done).length,pct=Math.round(count/Math.max(1,total)*100),sig=JSON.stringify(items)+'|'+lang();");
  rep("count+' sur '+items.length+' étapes terminées',count+' of '+items.length+' steps complete',count+' من '+items.length+' مراحل مكتملة'","count+' sur '+total+' documents renseignés',count+' of '+total+' documents completed',count+' من '+total+' مستندات مكتملة'");
  return src;
}

function replaceEmbedded(raw, name, transform) {
  const pattern=new RegExp("(\\b"+name+'\\s*=\\s*)("(?:\\\\.|[^"\\\\])*")');
  const m=pattern.exec(raw);if(!m)throw Error("Asset absent: "+name);
  const data=JSON.parse(m[2]),updated=transform(data);
  return raw.slice(0,m.index)+m[1]+JSON.stringify(updated)+raw.slice(m.index+m[0].length);
}

function replaceGpsAsset(raw){
  const pattern=/("\/monavenir-ege-gps-20261121-r1\.js":\[[^,]+,(?:true|false|\d+),)("(?:\\.|[^"\\])*")/;
  const m=pattern.exec(raw);if(!m)throw Error("Asset GPS absent");
  return raw.slice(0,m.index)+m[1]+JSON.stringify(patchGps(JSON.parse(m[2])))+raw.slice(m.index+m[0].length);
}

function nativeShell(){
  'use strict';
  const routes=[['student-home','Accueil','#2563ab','M3 10l9-7 9 7v10h-6v-7H9v7H3z'],['student-subjects','Apprentissage','#14836b','M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3z'],['student-group','Mes classes','#7c3aed','M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6m8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6M2 20v-3c0-4 12-4 12 0v3m2-6c3 0 6 1 6 4v2'],['student-tools-hub','Outils','#0e7490','M14 6l4-4 4 4-4 4-3-1-9 11-4-4 11-9z'],['student-ege','EGE','#b45309','M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7']];
  const hubs=new Set([...routes.map(r=>r[0]),'student-personal-hub']);
  const el=(t,txt)=>{const e=document.createElement(t);if(txt)e.textContent=txt;return e};
  const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches=(v,q)=>norm(q).every(x=>norm(v).join(' ').includes(x));
  let queued=false;
  function renderShell(){
    if(typeof st==='undefined'||typeof go!=='function')return;
    const root=document.getElementById('app');if(!root)return;
    const p=st.profile||{},safe=st.role==='eleve'&&st.user?.id&&st.loaded&&!st.pendingPasswordReset&&!!p.avatar_path&&!window.EGEAccount?.blocked?.(p)&&!window.EGEAccount?.incomplete?.(p,st.role)&&hubs.has(st.screen);
    if(!safe){delete root.dataset.lot100;root.querySelector(':scope > .lot100-menu')?.remove();return}
    root.dataset.lot100=st.screen;
    const canEge=(p.study_level||p.academic_level)==='Terminale'&&['GFM','OGRH','IAG'].includes(p.series||p.study_track);
    let d=root.querySelector(':scope > .lot100-menu');const signature=st.screen+':'+canEge;
    if(!d||d.dataset.signature!==signature){
      d?.remove();d=el('details');d.className='lot100-menu';d.dataset.signature=signature;
      const summary=el('summary');summary.setAttribute('aria-label','Navigation principale');const lines=el('span');lines.className='lot100-lines';lines.setAttribute('aria-hidden','true');summary.append(lines,el('span','MonAvenir'));d.append(summary);
      const n=el('nav');n.setAttribute('aria-label','Espaces élève');
      for(const [route,label,color,path] of routes){if(route==='student-ege'&&!canEge)continue;const b=el('button');b.type='button';b.style.color=color;const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');const x=document.createElementNS(s.namespaceURI,'path');x.setAttribute('d',path);x.setAttribute('fill','none');x.setAttribute('stroke','currentColor');x.setAttribute('stroke-width','1.6');x.setAttribute('stroke-linejoin','round');x.setAttribute('stroke-linecap','round');s.append(x);b.append(s,el('span',label));if(st.screen===route)b.setAttribute('aria-current','page');b.addEventListener('click',()=>{d.open=false;go(route)});n.append(b)}
      const more=el('button','Mon espace et services existants');more.type='button';more.addEventListener('click',()=>{d.open=false;go('student-personal-hub')});n.append(more);d.append(n);root.prepend(d);
    }
    const grid=st.screen==='student-subjects'?root.querySelector('.ma-simple-subject-grid'):null;
    if(grid&&!root.querySelector('input[type=search]')&&!grid.previousElementSibling?.matches('.lot100-filter')){
      const filter=el('details');filter.className='lot100-filter';filter.append(el('summary','Rechercher une matière'));const field=el('input');field.type='search';field.placeholder='Matière…';field.setAttribute('aria-label','Rechercher une matière');filter.append(field);grid.before(filter);field.addEventListener('input',()=>{for(const item of grid.children)item.classList.toggle('lot100-filter-hidden',!matches(item.textContent,field.value))});
    }
  }
  function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;try{renderShell()}catch(e){console.warn('Lot100 navigation',e.message)}})}
  const css=`#app[data-lot100]{background:#fff!important;--canvas:#fff;--shadow:none}
#app[data-lot100] .lot100-menu{margin:0 0 8px;padding:6px 12px;background:#fff;position:relative;z-index:5}
#app[data-lot100] .lot100-menu summary{display:flex;align-items:center;gap:12px;cursor:pointer;list-style:none;font-weight:650;color:#17334f;min-height:36px}
#app[data-lot100] .lot100-menu summary::-webkit-details-marker{display:none}
#app[data-lot100] .lot100-lines{width:24px;height:20px;position:relative;display:block}
#app[data-lot100] .lot100-lines:before,#app[data-lot100] .lot100-lines:after{content:"";position:absolute;left:1px;height:2px;background:currentColor;border-radius:2px;top:5px;width:22px}
#app[data-lot100] .lot100-lines:after{top:13px;width:15px}
#app[data-lot100] .lot100-menu nav{display:flex;flex-wrap:wrap;gap:4px;padding:5px 0}
#app[data-lot100] .lot100-menu nav button{display:inline-flex;align-items:center;gap:6px;padding:8px;min-height:44px;border:0;border-radius:0;background:none;box-shadow:none;font:inherit;font-size:13px}
#app[data-lot100] .lot100-menu nav button[aria-current=page]{text-decoration:underline;text-underline-offset:6px;font-weight:650}
#app[data-lot100] .lot100-menu svg{width:21px;height:21px;flex:none}
#app[data-lot100=student-home] .ma-bento-student-home-grid>button[data-to]{background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;min-height:70px!important;max-height:none!important}
#app[data-lot100=student-home] .ma-bento-student-home-grid>button[data-to]:focus-visible,#app[data-lot100] .lot100-menu button:focus-visible{outline:2px solid #2563ab;outline-offset:2px}
#app[data-lot100] .lot100-filter{padding:6px 12px}#app[data-lot100] .lot100-filter input{width:100%;font-size:16px;margin-top:8px}
#app[data-lot100] .lot100-filter-hidden{display:none!important}
@media(max-width:640px){#app[data-lot100] .lot100-menu nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#app[data-lot100] .lot100-menu nav button{text-align:start}}
@media(prefers-reduced-motion:reduce){#app[data-lot100] .lot100-menu *{scroll-behavior:auto!important}}`;
  if(!document.getElementById('lot100-css')){const style=el('style');style.id='lot100-css';style.textContent=css;document.head.append(style)}
  const root=document.getElementById('app');if(root)new MutationObserver(schedule).observe(root,{childList:true,subtree:true});
  document.addEventListener('click',schedule);window.addEventListener('pageshow',schedule);schedule();
}
function stripMultipart(s){if(!s.startsWith('--'))return s;const separator=s.indexOf('\r\n\r\n');if(separator<0)throw Error('Multipart invalide');const boundary=s.slice(0,s.indexOf('\r\n'));const end=s.lastIndexOf('\r\n'+boundary+'--');if(end<0)throw Error('Fin multipart absente');const body=s.slice(separator+4,end);if(body.includes('\r\n'+boundary+'\r\n'))throw Error('Plusieurs modules : extraction manuelle nécessaire');return body}
const [mainPath,assetPath,outPath]=process.argv.slice(2);
if(!mainPath||!assetPath||!outPath)throw Error('Usage : node scripts/lot100-build.mjs main-worker.js assets05-worker.js dossier-sortie');
const [main,asset]=await Promise.all([mainPath,assetPath].map(async p=>stripMultipart(await readFile(p,'utf8'))));
const updated=replaceEmbedded(replaceEmbedded(main,'MA_EGE_ARTICLE_A4_SOURCE',patchArticle),'MA306_NAV',s=>s+'\n('+nativeShell.toString()+')();');
const updatedAsset=replaceGpsAsset(asset);
const article=JSON.parse(updated.match(/MA_EGE_ARTICLE_A4_SOURCE=("(?:\\.|[^"\\])*")/)[1]);
const gps=JSON.parse(updatedAsset.match(/"\/monavenir-ege-gps-20261121-r1\.js":\[[^,]+,(?:true|false|\d+),("(?:\\.|[^"\\])*")/)[1]);
const nav=JSON.parse(updated.match(/MA306_NAV=("(?:\\.|[^"\\])*")/)[1]);
for(const [name,src] of [['article',article],['gps',gps],['navigation',nav]])new vm.Script(src,{filename:name+'.js'});
const first=article.indexOf('const screens='),last=article.indexOf('const keyForScreen=',first);
const sample=article.slice(first,last);
const documents=mode=>vm.runInNewContext(sample+'\ndocs({mode:'+JSON.stringify(mode)+'}).map(x=>x[0]);',{});
const expected=['cover','contents','thanks','study','a1','a2','a3','enterprise','professional','comparison','synthesis'];
assert.deepEqual(Array.from(documents('individuel')),expected);
assert.deepEqual(Array.from(documents('binome')),['cover','contents','thanks','study','tasks','a1','a2','a3','a4','enterprise','professional','comparison','synthesis']);
assert.ok(article.includes("function lot100Final"));
assert.ok(article.includes("[90,210,170,40]"));
assert.ok(gps.includes("key:'finish'"));
assert.ok(!expected.includes('topic'));
const dest=resolve(outPath);
if([mainPath,assetPath].some(p=>resolve(p)===join(dest,'worker.js')||resolve(p)===join(dest,'assets05.js')))throw Error('Ne jamais écraser les sources');
await mkdir(dest,{recursive:true});
await writeFile(join(dest,'worker.js'),updated,{flag:'wx'});
await writeFile(join(dest,'assets05.js'),updatedAsset,{flag:'wx'});
console.log('Compilation syntaxique et tests d’ordre réussis. Deux fichiers de recette créés. Aucun déploiement.');
