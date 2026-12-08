// MonAvenir LOT100 — adaptation des sources Cloudflare existantes.
// Hors ligne uniquement. Aucune connexion, écriture distante ni publication.
// Utilisation : node scripts/lot100-build.mjs main-worker.js assets05-worker.js repertoire-sortie
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import vm from 'node:vm';
import {gunzipSync} from 'node:zlib';
import {patchWorkshop} from './lot100-workshop-patch.mjs';
import {patchPcg} from './lot100-pcg.mjs';
import {patchEgeConsent} from './lot100-ege-consent.mjs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
function lot100SynthesisParts(s){
 const raw=String(s.development||'');
 const split=/(?:^|\n)[ \t]*(?:II[.)]|Deuxième partie[ \t]*[:\-])[ \t]*/i.exec(raw);
 const a=split?raw.slice(0,split.index):raw;
 const b=split?raw.slice(split.index+split[0].length):'';
 const stripTheory=t=>t.replace(/^\s*I[.)][ \t]*/i,'').replace(/^(?:L[’']approche théorique|Approche théorique|Théorie)[ \t]*(?::[ \t]*|[-–][ \t]*|\r?\n|$)/i,'').trim();
 const stripPractice=t=>t.replace(/^(?:(?:La )?contextualisation(?: dans l[’']entreprise)?|L[’']approche pratique|Approche pratique|Pratique|Terrain)[ \t]*(?::[ \t]*|[-–][ \t]*|\r?\n|$)/i,'').trim();
 return [String(s.intro||''),stripTheory(a),stripPractice(b),String(s.conclusion||'')];
}
function lot100SynthesisIssues(s){
 const max=[90,210,170,40],names=['Introduction','Approche théorique','Contextualisation dans l’entreprise','Conclusion'];
 return lot100SynthesisParts(s).flatMap((t,i)=>{const n=String(t).trim().match(/\S+/g)?.length||0;return n===0?[names[i]+' : à compléter.']:n>max[i]?[names[i]+' : '+n+' mots, maximum '+max[i]+'.']:[]});
}
function lot100SplitEditor(s){
 const parts=lot100SynthesisParts(s);
 const fields=[['I. L’approche théorique','theory',parts[1],210],['II. La contextualisation dans l’entreprise','practice',parts[2],170]];
 return fields.map(([label,key,value,max])=>'<label class="field"><span>'+esc(label)+'</span><textarea class="textarea" rows="8" data-lot100-synthesis-part="'+key+'">'+esc(value)+'</textarea><small data-lot100-counter="'+key+'" aria-live="polite">'+lot100WordCount(value)+' / '+max+' mots</small></label>').join('');
}
function lot100Counter(s,key,max){return '<small data-lot100-counter="'+key+'" aria-live="polite">'+lot100WordCount(s)+' / '+max+' mots</small>'}
function lot100SynthesisInput(e){
 if(!own())return;
 const target=e.target,part=target?.dataset?.lot100SynthesisPart,field=target?.dataset?.ege92Field;
 if(!part&&!['synthesis.intro','synthesis.conclusion'].includes(field))return;
 const wrap=target.closest('.ma-ege364-synth');if(!wrap)return;
 if(part==='theory'||part==='practice'){
  const w=state(),s=w.synthesis||{},old=lot100SynthesisParts(s);
  const theory=wrap.querySelector('[data-lot100-synthesis-part="theory"]')?.value??old[1];
  const practice=wrap.querySelector('[data-lot100-synthesis-part="practice"]')?.value??old[2];
  if(!w.synthesis)w.synthesis={intro:'',conclusion:''};
  w.synthesis.development='I. L’approche théorique\n'+theory+'\n\nII. La contextualisation dans l’entreprise\n'+practice;
  const updated=synth(st.draft),terrain=st.draft.terrain||={};
  terrain.synthesis=[updated.intro,updated.development,updated.conclusion].join('\n\n');
  terrain.synthesisReviewed=false;terrain.synthesisSignature=EGETerrain.synthesisSignature(st.draft);touchTerrain();
 }
 const names=['intro','theory','practice','conclusion'],max=[90,210,170,40],parts=lot100SynthesisParts(synth(st.draft));
 names.forEach((k,i)=>{const n=lot100WordCount(parts[i]),out=wrap.querySelector('[data-lot100-counter="'+k+'"]');if(out){out.textContent=n+' / '+max[i]+' mots'+(n>max[i]?' — limite dépassée':'');out.style.color=n>max[i]?'#be123c':''}});
}
function extraArticle(src){
 const replace=(old,next)=>{if(src.split(old).length!==2)throw Error('LOT100 synthèse : motif incompatible '+old.slice(0,100));src=src.replace(old,()=>next)};
 const a=src.indexOf('function lot100SynthesisParts('),b=src.indexOf('function maEge364Audit(',a);
 if(a<0||b<0)throw Error('Fonction de contrôle introuvable');
 src=src.slice(0,a)+[lot100SynthesisParts,lot100SynthesisIssues,lot100SplitEditor,lot100Counter,lot100SynthesisInput].map(fn=>fn.toString()).join('\n')+'\ndocument.addEventListener("input",lot100SynthesisInput);\n'+src.slice(b);
 replace("fld('Développement — I. Théorie / II. Terrain','synthesis.development',s.development,10)","lot100SplitEditor(s)");
 replace("fld('Introduction','synthesis.intro',s.intro,5)","fld('Introduction','synthesis.intro',s.intro,5)+lot100Counter(s.intro,'intro',90)");
 replace("fld('Conclusion','synthesis.conclusion',s.conclusion,5)","fld('Conclusion','synthesis.conclusion',s.conclusion,5)+lot100Counter(s.conclusion,'conclusion',40)");
 replace("if(!teacher||Object.values(s).some(x=>!x.trim()))throw Error('Complétez les trois parties et choisissez un enseignant.');","if(!teacher)throw Error('Choisissez un enseignant.');const issues=lot100SynthesisIssues(s);if(issues.length)throw Error(issues.join(' '));");
 replace("<strong>${esc(all[idx]?.[1]||'Page de garde')}</strong><strong>Document ${idx+1} sur ${all.length}</strong>","<strong>${esc(all[idx]?.[1]||(current(st.draft)==='finish'?'Contrôle final':'Thème et problématique'))}</strong><strong>${idx<0?(current(st.draft)==='finish'?'Contrôle final':'Configuration hors GPS'):'Document '+(idx+1)+' sur '+all.length}</strong>");
 replace("${(idx+1)/all.length*100}%","${(current(st.draft)==='finish'?100:Math.max(0,idx+1)/all.length*100)}%");
 return src;
}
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
  return extraArticle(src);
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

function lot100Model(){
 const labels={fr:{home:'Accueil',learn:'Apprentissage',classes:'Mes classes',tools:'Outils',ege:'EGE',courses:'Cours',exercises:'Exercices',revisions:'Révisions',exams:'Examens',groups:'Classes',resources:'Ressources',works:'Travaux',results:'Résultats',services:'Mon espace et services',profile:'Profil et paramètres',notices:'Notifications',resume:'Reprendre mon dernier espace',search:'Rechercher',errors:'Mon cahier d’erreurs',none:'Aucune difficulté enregistrée sur cet appareil.',review:'Révisé',local:'Enregistré sur cet appareil uniquement.',failure:'Enregistrement local impossible.',lab:'Laboratoire numérique',calc:'Calculatrice scientifique',bac:'Calculateur BAC',table:'Travaux pratiques de tableur',all:'Tous les outils et services existants'},
 en:{home:'Home',learn:'Learning',classes:'My classes',tools:'Tools',ege:'EGE',courses:'Courses',exercises:'Exercises',revisions:'Revision',exams:'Exams',groups:'Classes',resources:'Resources',works:'Assignments',results:'Results',services:'My space and services',profile:'Profile and settings',notices:'Notifications',resume:'Resume last space',search:'Search',errors:'My revision notebook',none:'No difficulties saved on this device.',review:'Reviewed',local:'Saved on this device only.',failure:'Local save failed.',lab:'Digital laboratory',calc:'Scientific calculator',bac:'BAC calculator',table:'Spreadsheet practical work',all:'Existing tools and services'},
 ar:{home:'الرئيسية',learn:'التعلم',classes:'صفوفي',tools:'الأدوات',ege:'EGE',courses:'الدروس',exercises:'التمارين',revisions:'المراجعة',exams:'الاختبارات',groups:'الصفوف',resources:'الموارد',works:'الواجبات',results:'النتائج',services:'مساحتي والخدمات',profile:'الملف والإعدادات',notices:'الإشعارات',resume:'متابعة المساحة السابقة',search:'بحث',errors:'دفتر الأخطاء',none:'لا توجد صعوبات محفوظة على هذا الجهاز.',review:'تمت المراجعة',local:'محفوظ على هذا الجهاز فقط.',failure:'تعذر الحفظ المحلي.',lab:'المختبر الرقمي',calc:'الآلة الحاسبة العلمية',bac:'حاسبة البكالوريا',table:'تطبيقات الجداول',all:'الأدوات والخدمات الموجودة'}};
 const groups={E02:[['courses','student-subjects'],['exercises','student-guided'],['revisions','student-progress-hub'],['exams','student-exams']],E03:[['groups','student-group'],['resources','student-learning'],['works','student-shares'],['results','student-classroom']]};
 const main=[['E01','home','student-home'],['E02','learn','student-subjects'],['E03','classes','student-group'],['E04','tools','student-personal-hub'],['E05','ege','student-ege']];
 const normalize=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase().trim().replace(/\s+/g,' ');
 const search=(s,q)=>normalize(q).split(' ').filter(Boolean).every(w=>normalize(s).includes(w));
 const canEge=p=>(p.study_level||p.academic_level)==='Terminale'&&['GFM','OGRH','IAG'].includes(p.series||p.study_track);
 const allowed=(s,p,hasRoute)=>typeof s==='string'&&hasRoute(s)&&(s!=='student-ege'||canEge(p));
 const findGroup=route=>Object.entries(groups).find(([,tabs])=>tabs.some(t=>t[1]===route))?.[0]||main.find(m=>m[2]===route)?.[0]||null;
 const reviewNext=(item,now)=>{const old=Number.isFinite(Number(item.step))?Math.max(0,Math.min(3,Math.trunc(Number(item.step)))):0;const step=Math.min(3,old+1);return {...item,step,next:new Date(now+[2,7,21,30][step]*86400000).toISOString()}};
 return {labels,groups,main,search,canEge,allowed,findGroup,reviewNext};
}
function nativeShell(){
 'use strict';
 const m=lot100Model(),el=(tag,txt)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;return n},colors={E01:'#2563ab',E02:'#14836b',E03:'#7c3aed',E04:'#0e7490',E05:'#b45309'};
 const paths={E01:'M3 10l9-7 9 7v10h-6v-7H9v7H3z',E02:'M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3z',E03:'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6m8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6M2 20v-3c0-4 12-4 12 0v3m2-6c3 0 6 1 6 4v2',E04:'M14 6l4-4 4 4-4 4-3-1-9 11-4-4 11-9z',E05:'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7'};
 const lang=()=>String(window.MBLang?.get?.()||document.documentElement.lang||'fr').slice(0,2),tr=k=>(m.labels[lang()]||m.labels.fr)[k]||k;
 const hasRoute=r=>typeof screenList!=='undefined'&&Array.isArray(screenList)&&screenList.some(x=>x[0]===r);
 const profile=()=>st.profile||{},uid=()=>String(st.user?.id||'');
 let owner='',ctx=null,pending=false,workshopSession=null,workshopHost=null;
 function destroyWorkshop(){try{workshopSession?.destroy()}finally{workshopSession=null;workshopHost=null}}
 const eligible=()=>typeof st!=='undefined'&&typeof go==='function'&&st.role==='eleve'&&!!uid()&&st.loaded&&!st.busy&&!st.pendingPasswordReset&&!!profile().avatar_path&&!!window.EGEAccount&&!window.EGEAccount.blocked(profile())&&!window.EGEAccount.incomplete(profile(),st.role);
 const key=()=>`lot100:${uid()}:last-space`;
 function goSafe(r,group){if(!eligible()||!m.allowed(r,profile(),hasRoute))return;ctx=group||m.findGroup(r);go(r)}
 function button(text,action,klass){const b=el('button',text);b.type='button';if(klass)b.className=klass;b.addEventListener('click',action);return b}
 function glyph(id){const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(s.namespaceURI,'path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');p.setAttribute('d',paths[id]);p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.6');p.setAttribute('stroke-linejoin','round');s.append(p);return s}
 function remember(r){if(r==='student-home'||!m.findGroup(r)||!m.allowed(r,profile(),hasRoute))return;try{sessionStorage.setItem(key(),r)}catch(_){}}
 function prior(){try{const r=sessionStorage.getItem(key());return m.findGroup(r)&&m.allowed(r,profile(),hasRoute)?r:null}catch(_){return null}}
 function reviewPanel(){
  const panel=el('section');panel.className='lot100-panel lot100-reviews';panel.append(el('h2',tr('errors')),el('p',tr('local')));
  const body=el('div'),status=el('p');status.setAttribute('role','status');panel.append(body,status);
  const user=uid(),storageKey='maw309:'+user+':revisions';
  const read=()=>{try{const v=JSON.parse(localStorage.getItem(storageKey)||'[]');return Array.isArray(v)?v.slice(0,100):[]}catch(_){return []}};
  function refresh(){body.replaceChildren();const items=read();if(!items.length){body.append(el('p',tr('none')));return}for(const item of items){if(!item||typeof item!=='object'||!item.id)continue;const row=el('section');row.className='lot100-review';row.append(el('strong',String(item.title||'').slice(0,140)),el('p',String(item.note||'').slice(0,300)));const d=new Date(item.next);if(!Number.isNaN(d.getTime()))row.append(el('small',d.toLocaleDateString(lang())));row.append(button(tr('review'),()=>{if(!eligible()||uid()!==user)return;try{const fresh=read();const next=fresh.map(x=>x&&x.id===item.id?m.reviewNext(x,Date.now()):x);localStorage.setItem(storageKey,JSON.stringify(next));status.textContent=tr('local');refresh()}catch(_){status.textContent=tr('failure')}}));body.append(row)}}
  refresh();return panel;
 }
 function toolPanel(){const panel=el('section');panel.className='lot100-panel lot100-tools';panel.append(el('h2',tr('tools')));
 const items=[['calc','student-calculator'],['lab','student-tools-hub'],['bac','student-simulator']];
 for(const [name,r] of items){if(name==='bac'&&!['Terminale','Première'].includes(profile().study_level||profile().academic_level))continue;if(hasRoute(r))panel.append(button(tr(name),()=>goSafe(r,'E04')))}
 const a=el('a',tr('table'));a.href='/tp-tableur.html';panel.append(a);
 if(window.MAWorkshop100){const host=el('div');host.className='lot100-workshop';const user=uid();const active=()=>eligible()&&uid()===user&&st.screen==='student-personal-hub';panel.append(el('p','Atelier de travail — brouillons locaux, sans synchronisation distante.'),host);workshopHost=host;workshopSession=window.MAWorkshop100.mount(host,{userId:user,allowed:()=>active(),native:id=>{if(!active())return;if(id===11)location.assign('/tp-tableur.html');else if([25,26,27].includes(id)){window.MAWorkshop100LabMode=({25:'web',26:'python',27:'algo'})[id];goSafe('student-tools-hub','E04')}}})}return panel}
 function clear(root){destroyWorkshop();delete root.dataset.lot100;for(const n of root.querySelectorAll(':scope > .lot100-frame,:scope > .lot100-panel'))n.remove()}
 function renderShell(){
  if(typeof st==='undefined')return;const root=document.getElementById('app');if(!root){destroyWorkshop();return}if(workshopHost&&!workshopHost.isConnected)destroyWorkshop();
  if(!eligible()){clear(root);owner='';ctx=null;return}
  if(owner!==uid()){clear(root);owner=uid();ctx=null}
  const route=st.screen,group=m.findGroup(route);
  if(!group){clear(root);return}
  ctx=group;root.dataset.lot100=group;remember(route);
  const sig=[owner,route,lang(),m.canEge(profile()),prior()].join('|');
  const old=root.querySelector(':scope > .lot100-frame');if(old?.dataset.signature===sig)return;
  destroyWorkshop();old?.remove();for(const n of root.querySelectorAll(':scope > .lot100-panel'))n.remove();
  const frame=el('div');frame.className='lot100-frame';frame.dataset.signature=sig;
  const head=el('header');head.className='lot100-head';const menu=el('details');menu.className='lot100-menu';
  const summary=el('summary');summary.setAttribute('aria-label',tr('services'));const lines=el('span');lines.className='lot100-lines';lines.setAttribute('aria-hidden','true');summary.append(lines);menu.append(summary);
  const nav=el('nav');nav.setAttribute('aria-label','MonAvenir');for(const [id,label,r] of m.main){if(!m.allowed(r,profile(),hasRoute))continue;const b=button('',()=>{menu.open=false;goSafe(r,id)});b.style.color=colors[id];b.append(glyph(id),el('span',tr(label)));if(id===group)b.setAttribute('aria-current','page');nav.append(b)}menu.append(nav);
  const title=el('strong',tr(m.main.find(x=>x[0]===group)?.[1]||'home'));const more=el('details');more.className='lot100-more';const dots=el('summary','⋮');dots.setAttribute('aria-label',tr('services'));more.append(dots);
  for(const [label,r] of [['profile','profile'],['notices','student-notices'],['services','student-personal-hub']])if(hasRoute(r))more.append(button(tr(label),()=>{more.open=false;goSafe(r)}));
  head.append(menu,title,more);frame.append(head);
  if(m.groups[group]){const tabs=el('nav');tabs.className='lot100-tabs';tabs.setAttribute('aria-label',tr(m.main.find(x=>x[0]===group)[1]));const palette=['#2563ab','#14836b','#7c3aed','#b45309'];m.groups[group].forEach(([label,r],i)=>{if(!hasRoute(r))return;const b=button(tr(label),()=>goSafe(r,group));b.style.color=palette[i];if(route===r)b.setAttribute('aria-current','page');tabs.append(b)});frame.append(tabs)}
  if(route==='student-home'){const last=prior();if(last)frame.append(button(tr('resume'),()=>goSafe(last),'lot100-resume'))}
  root.prepend(frame);
  if(route==='student-progress-hub')frame.after(reviewPanel());
  if(route==='student-personal-hub')frame.after(toolPanel());
  const grid=route==='student-subjects'||route==='student-guided'?root.querySelector('.ma-simple-subject-grid'):null;
  if(grid&&!grid.previousElementSibling?.matches('.lot100-filter')&&!root.querySelector('input[type=search]')){const filter=el('details');filter.className='lot100-filter';filter.append(el('summary',tr('search')));const field=el('input');field.type='search';field.setAttribute('aria-label',tr('search'));filter.append(field);grid.before(filter);field.addEventListener('input',()=>{for(const item of grid.children)item.classList.toggle('lot100-filter-hidden',!m.search(item.textContent,field.value))})}
 }
 function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;try{renderShell()}catch(e){console.warn('Lot100 navigation',e?.message)}})}
 const css=`.lot100-workshop{flex-basis:100%;min-width:0;width:100%;padding:8px 0}.lot100-workshop input[type=search]{width:100%;font-size:16px}.lot100-workshop textarea{box-sizing:border-box;width:100%;min-height:110px;font-size:16px}.lot100-workshop h3{font-size:15px;color:#435b72}.lot100-workshop button[data-tool]{display:inline-block;text-align:start!important;color:#2563ab;min-width:180px}.lot100-workshop .ma-tool-result{overflow:auto}.lot100-workshop pre{white-space:pre-wrap;overflow-wrap:anywhere}.lot100-workshop svg{width:100%;max-height:300px}.lot100-workshop table{border-collapse:collapse;font-size:13px}.lot100-workshop th,.lot100-workshop td{padding:6px;border-bottom:1px solid #e5e7eb;text-align:start}.lot100-workshop [hidden]{display:none!important}@media(max-width:480px){.lot100-workshop button[data-tool]{display:block;width:100%;min-width:0}}
#app[data-lot100]{background:#fff!important;--canvas:#fff;--shadow:none}
#app[data-lot100] .lot100-frame{background:#fff;padding:6px 12px;position:relative;z-index:4}
.lot100-head{display:flex;align-items:center;justify-content:space-between;min-height:40px;gap:12px;color:#17334f}
.lot100-head details{position:relative}.lot100-head summary{list-style:none;cursor:pointer;min-height:44px;display:flex;align-items:center;padding:4px 8px}.lot100-head summary::-webkit-details-marker{display:none}
.lot100-lines{width:24px;height:20px;position:relative;display:block}.lot100-lines:before,.lot100-lines:after{content:"";position:absolute;left:1px;height:2px;background:currentColor;border-radius:2px;top:5px;width:22px}.lot100-lines:after{top:13px;width:15px}
.lot100-menu nav,.lot100-more[open]{background:#fff}.lot100-menu nav{position:absolute;top:44px;inset-inline-start:0;min-width:205px;z-index:20;box-shadow:0 3px 16px #0001}.lot100-more button{display:block;white-space:nowrap}.lot100-menu nav button{display:flex;width:100%;align-items:center;gap:10px}.lot100-menu svg{width:23px;height:23px;flex:none}
#app[data-lot100] .lot100-frame button,#app[data-lot100] .lot100-panel button{background:none;border:0;border-radius:0;box-shadow:none;min-height:44px;padding:8px;font:inherit;cursor:pointer;text-align:start}
.lot100-menu [aria-current=page]{font-weight:700}.lot100-tabs{display:flex;overflow-x:auto;gap:4px}.lot100-tabs button{flex:1 0 auto;white-space:nowrap;text-align:center!important;font-size:13px!important}.lot100-tabs [aria-current=page]{border-bottom:2px solid currentColor!important;font-weight:650!important}
.lot100-panel{padding:10px 16px}.lot100-panel h2{font-size:16px}.lot100-panel p{font-size:14px}.lot100-review{padding:8px 0;border-bottom:1px solid #e5e7eb}.lot100-review small{display:block}.lot100-tools{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.lot100-tools h2{flex-basis:100%}.lot100-tools a{padding:12px}
#app[data-lot100=E01] .ma-bento-student-home-grid>button[data-to]{background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;min-height:70px!important;max-height:none!important}
#app[data-lot100] .lot100-filter input{width:100%;font-size:16px}.lot100-filter-hidden{display:none!important}.lot100-frame button:focus-visible,.lot100-panel button:focus-visible{outline:2px solid #2563ab;outline-offset:2px}
@media(max-width:480px){.lot100-tools{display:block}.lot100-tools button,.lot100-tools a{display:block;width:100%}.lot100-tabs button{padding:8px 6px!important}}`;
 if(!document.getElementById('lot100-css')){const style=el('style');style.id='lot100-css';style.textContent=css;document.head.append(style)}
 const root=document.getElementById('app');if(root)new MutationObserver(schedule).observe(root,{childList:true,subtree:true});
 document.addEventListener('click',schedule);window.addEventListener('pageshow',schedule);schedule();
}
function patchLabLaunch(src){
 const from="frame.src='/laboratoire.html?embed=space&navigation=own&v=labo-maquette-20261121-r1';";
 const to="const requestedMode=window.MAWorkshop100LabMode;delete window.MAWorkshop100LabMode;frame.src='/laboratoire.html?embed=space&navigation=own&v=labo-maquette-20261121-r1'+(['web','python','algo'].includes(requestedMode)?'&module='+requestedMode:'');";
 if(src.split(from).length!==2)throw Error('Lancement laboratoire incompatible');return src.replace(from,()=>to);
}
function patchLabAsset(raw){
 const pattern=/("\/laboratoire-ui-r1\.js":\[[^,]+,(?:true|false|\d+),)("(?:\\.|[^"\\])*")/;
 const m=pattern.exec(raw);if(!m)throw Error('Asset laboratoire absent');let code=JSON.parse(m[2]);
 const tail="editorValue(files.html);listProjects();run();mobile('editor');";
 if(code.split(tail).length!==2)throw Error('Initialisation laboratoire incompatible');
 code=code.replace(tail,()=> "editorValue(files.html);listProjects();const requestedMode=new URLSearchParams(location.search).get('module');if(['python','algo'].includes(requestedMode))setMode(requestedMode,false);else {setMode('web',false);run()}mobile('editor');");
 return raw.slice(0,m.index)+m[1]+JSON.stringify(code)+raw.slice(m.index+m[0].length);
}

function stripMultipart(s){if(!s.startsWith('--'))return s;const separator=s.indexOf('\r\n\r\n');if(separator<0)throw Error('Multipart invalide');const boundary=s.slice(0,s.indexOf('\r\n'));const end=s.lastIndexOf('\r\n'+boundary+'--');if(end<0)throw Error('Fin multipart absente');const body=s.slice(separator+4,end);if(body.includes('\r\n'+boundary+'\r\n'))throw Error('Plusieurs modules : extraction manuelle nécessaire');return body}
const [mainPath,assetPath,outPath]=process.argv.slice(2);
if(!mainPath||!assetPath||!outPath)throw Error('Usage : node scripts/lot100-build.mjs main-worker.js assets05-worker.js dossier-sortie');
const [main,asset]=await Promise.all([mainPath,assetPath].map(async p=>stripMultipart(await readFile(p,'utf8'))));
const originalWorkshopSource=gunzipSync(await readFile(new URL('./lot100-workshop.js.gz',import.meta.url))).toString('utf8');
assert.equal(createHash('sha256').update(originalWorkshopSource).digest('hex'),'2d18e4e401dddc579903abac56b01cb031415b1b2d96e5c042df769fdc581072');
const pcg=JSON.parse(await readFile(new URL('./pcg-djibouti-2012.json',import.meta.url),'utf8'));
assert.equal(pcg.accounts.length,955);
let pcgHash=2166136261;const pcgText=pcg.accounts.map(x=>[x.code,x.label,x.page].join('\t')).join('\n');for(let i=0;i<pcgText.length;i++)pcgHash=Math.imul(pcgHash^pcgText.charCodeAt(i),16777619)>>>0;
assert.equal(pcgHash.toString(16),'4d979a92');
const workshopSource=patchPcg(patchWorkshop(originalWorkshopSource),pcg);
const wctx=vm.createContext({});new vm.Script(workshopSource,{filename:'lot100-workshop.js'}).runInContext(wctx);
assert.equal(wctx.MAWorkshop100.tools.length,40);
const basic=wctx.MAWorkshop100.tools.filter(t=>t.kind==='text');assert.equal(basic.length,32);for(const t of basic)t.run(t.sample);
const updated=replaceEmbedded(replaceEmbedded(patchLabLaunch(main),'MA_EGE_ARTICLE_A4_SOURCE',s=>patchEgeConsent(patchArticle(s))),'MA306_NAV',s=>s+'\n'+workshopSource+'\n'+lot100Model.toString()+'\n('+nativeShell.toString()+')();');
const updatedAsset=patchLabAsset(replaceGpsAsset(asset));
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
const model=lot100Model();
assert.equal(model.groups.E02.length,4);assert.equal(model.groups.E03.length,4);assert.equal(model.main.length,5);assert.ok(model.search('Gestion financière','financiere gestion'));assert.ok(!model.allowed('student-ege',{study_level:'Première',series:'GFM'},()=>true));assert.equal(model.reviewNext({step:0},Date.UTC(2026,11,8)).next,'2026-12-15T00:00:00.000Z');
const dest=resolve(outPath);
if([mainPath,assetPath].some(p=>resolve(p)===join(dest,'worker.js')||resolve(p)===join(dest,'assets05.js')))throw Error('Ne jamais écraser les sources');
await mkdir(dest,{recursive:true});
await writeFile(join(dest,'worker.js'),updated,{flag:'wx'});
await writeFile(join(dest,'assets05.js'),updatedAsset,{flag:'wx'});
console.log('Compilation syntaxique et tests d’ordre réussis. Deux fichiers de recette créés. Aucun déploiement.');
