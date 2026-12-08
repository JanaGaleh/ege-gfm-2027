(function lot100Home403(){
'use strict';
if(location.hostname!=='monavenir.janagaleh.com')return;
const rows=[['student-subjects','Apprentissage','Learning','التعلم','Cours, exercices, révisions','#2563ab','M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3z'],['student-group','Mes classes','My classes','صفوفي','Ressources, travaux, résultats','#14836b','M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6m8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6M2 20v-3c0-4 12-4 12 0v3m2-6c3 0 6 1 6 4v2'],['student-personal-hub','Outils','Tools','الأدوات','Calculs, fichiers et outils','#0e7490','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],['student-ege','Mon EGE','My EGE','ملف EGE','Dossier et progression','#b45309','M3 9l9-5 9 5-9 5zM6 11v6q6 5 12 0v-6M21 9v7']];
const extra=[['student-guided','Exercices guidés','Guided exercises','تمارين موجهة'],['student-challenge','Challenge','Challenge','تحدي'],['ads-directory','Soutien scolaire','Tutoring','الدعم الدراسي'],['student-tools-hub','Laboratoire numérique','Digital laboratory','المختبر الرقمي'],['student-progress-hub','Ma progression','My progress','تقدمي'],['student-notices','Notifications','Notifications','الإشعارات'],['profile','Profil et paramètres','Profile and settings','الملف والإعدادات'],['student-help','Aide','Help','المساعدة'],['student-learning','Ressources','Resources','الموارد'],['student-favorites','Favoris','Favourites','المفضلة']];
const p=()=>st.profile||{},lang=()=>String(window.MBLang?.get?.()||document.documentElement.lang||'fr').slice(0,2),tr=(a,b,c)=>lang()==='ar'?c:lang()==='en'?b:a,txt=r=>tr(r[1],r[2],r[3]);
const valid=r=>Array.isArray(screenList)&&screenList.some(x=>x[0]===r)&&(r!=='student-ege'||((p().study_level||p().academic_level)==='Terminale'&&['GFM','OGRH','IAG'].includes(p().series||p().study_track)));
const safe=()=>typeof st!=='undefined'&&typeof go==='function'&&typeof screenList!=='undefined'&&st.role==='eleve'&&!!st.user?.id&&st.loaded&&!st.busy&&!st.pendingPasswordReset&&!!p().avatar_path&&!!window.EGEAccount&&!window.EGEAccount.blocked(p())&&!window.EGEAccount.incomplete(p(),st.role);
const el=(tag,cls='',text='')=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n};
function glyph(path){const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),q=document.createElementNS(s.namespaceURI,'path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');q.setAttribute('d',path);q.setAttribute('stroke','currentColor');q.setAttribute('fill','none');q.setAttribute('stroke-width','1.7');q.setAttribute('stroke-linejoin','round');q.setAttribute('stroke-linecap','round');s.append(q);return s}
function button(label,action,cls=''){const b=el('button',cls,label);b.type='button';b.onclick=()=>{if(safe()&&st.screen==='student-home')action()};return b}
const key=()=>`ma:lot100:E01:last:${st.user.id}`;
function remember(){if([...rows,...extra.slice(0,5),extra[8]].some(r=>r[0]===st.screen)&&valid(st.screen)){try{sessionStorage.setItem(key(),st.screen)}catch(_){}}}
function last(){try{const r=sessionStorage.getItem(key());return [...rows,...extra].find(x=>x[0]===r&&valid(r))}catch(_){}}
let oldGrid=null,oldHeader=null,queued=false;
const hidden=new Map();
const grids='.ma-bento-student-home-grid,.ma-simple-home-grid,.mb-tiles,.mbed-grid';
function restore(n){const prior=hidden.get(n);if(!prior)return;if(prior.value)n.style.setProperty('display',prior.value,prior.priority);else n.style.removeProperty('display');hidden.delete(n)}
function suppress(root,screen,shell){
 const targets=new Set([...screen.querySelectorAll(grids+',.ma-bento-student-greeting,.ma-bento-learning-banner'),...root.querySelectorAll('.bottomnav')]);
 if(root.dataset.ma402Account!=='open')root.querySelectorAll('.app-header').forEach(n=>targets.add(n));
 for(const n of targets){if(n===shell||n.contains(shell)||shell.contains(n)||n.matches('[data-ege-ad-slot],.mb72-ad'))targets.delete(n)}
 for(const n of hidden.keys())if(!targets.has(n))restore(n);
 for(const n of targets){if(!hidden.has(n))hidden.set(n,{value:n.style.getPropertyValue('display'),priority:n.style.getPropertyPriority('display')});if(n.style.getPropertyValue('display')!=='none'||n.style.getPropertyPriority('display')!=='important')n.style.setProperty('display','none','important')}
}
function clean(root){for(const n of hidden.keys())restore(n);if(!root)return;delete root.dataset.ma402Home;delete root.dataset.ma402Account;root.querySelectorAll('.ma402-shell').forEach(n=>n.remove());oldGrid=oldHeader=null}
function build(root,screen,grid,header){
 const shell=el('section','ma402-shell');const top=el('div','ma402-top');const menu=el('details','ma402-disclosure'),more=el('details','ma402-disclosure ma402-more');
 const summary=el('summary');summary.setAttribute('aria-label',tr('Menu principal','Main menu','القائمة الرئيسية'));summary.append(el('span','ma402-lines'));menu.append(summary);
 const dot=el('summary','','⋮');dot.setAttribute('aria-label',tr('Autres actions','Other actions','خيارات أخرى'));more.append(dot);
 const nav=el('nav','ma402-menu'),options=el('nav','ma402-menu');
 const close=()=>{menu.open=false;more.open=false};
 for(const r of rows.filter(r=>valid(r[0])))nav.append(button(txt(r),()=>{close();go(r[0])}));
 for(const r of extra.filter(r=>valid(r[0])))options.append(button(txt(r),()=>{close();go(r[0])}));
 // Retain the native handlers for every other existing home action, including purchases.
 const seen=new Set([...rows,...extra].map(r=>r[0]));const labels=new Set();
 for(const n of new Set([...screen.querySelectorAll(grids)].flatMap(g=>[...g.querySelectorAll('button,a[href]')]))){const route=n.dataset.to;if(route&&seen.has(route))continue;const label=(n.getAttribute('aria-label')||n.querySelector('.ma-bento-student-copy>span,strong,:scope > span')?.textContent||n.textContent||'').trim().replace(/\s+/g,' ');if(!label||labels.has(label))continue;labels.add(label);options.append(button(label,()=>{close();if(n.isConnected)n.click()}))}
 const logout=header?.querySelector('[data-ege-header="logout"],.mb97-logout');if(logout)options.append(button(tr('Se déconnecter','Sign out','تسجيل الخروج'),()=>{close();logout.click()}));
 if(header)options.append(button(tr('Commandes du compte / langue','Account controls / language','إعدادات الحساب واللغة'),()=>{close();if(root.dataset.ma402Account==='open')delete root.dataset.ma402Account;else root.dataset.ma402Account='open';suppress(root,screen,shell)}));
 menu.append(nav);more.append(options);menu.ontoggle=()=>{if(menu.open)more.open=false};more.ontoggle=()=>{if(more.open)menu.open=false};top.append(menu,el('strong','ma402-brand','MonAvenir'),more);shell.append(top);
 const name=String(p().full_name||st.user?.user_metadata?.full_name||'').trim().split(/\s+/)[0];const greet=el('h1','ma402-greet',tr('Bonjour','Hello','مرحبًا')+(name?', '+name:''));shell.append(greet,el('p','ma402-meta',[p().study_level||p().academic_level,p().series||p().study_track,p().school||p().establishment].filter(Boolean).join(' · ')));
 const resume=last();if(resume){const b=button(tr('Reprendre','Resume','متابعة')+' — '+txt(resume),()=>go(resume[0]),'ma402-resume');shell.append(b)}
 const main=el('div','ma402-grid');for(const r of rows.filter(r=>valid(r[0]))){const b=button('',()=>go(r[0]),'ma402-link');b.style.color=r[5];b.append(glyph(r[6]),el('strong','',txt(r)));if(lang()==='fr')b.append(el('small','',r[4]));if(r[0]==='student-ege'){try{if(st.draft&&typeof currentDoc==='function'&&currentDoc()?.owner_id===st.user.id&&window.MAEgeGPS?.model){const list=window.MAEgeGPS.model(st.draft);if(list.length){const progress=el('progress');progress.max=list.length;progress.value=list.filter(x=>x.done).length;progress.setAttribute('aria-label',tr('Progression EGE','EGE progress','تقدم الملف'));b.append(progress)}}}catch(_){}}main.append(b)}shell.append(main);
 const shortcuts=el('div','ma402-shortcuts');for(const r of extra.slice(0,3).filter(r=>valid(r[0])))shortcuts.append(button(txt(r),()=>go(r[0])));shell.append(shortcuts);
 const greeting=screen.querySelector('.ma-bento-student-greeting');(greeting||grid).before(shell);return shell;
}
const css=`html:has(#app[data-ma402-home="1"]),body:has(#app[data-ma402-home="1"]){background:#fff!important;background-image:none!important}
html body #app[data-ma402-home="1"],html body #app[data-ma402-home="1"] .screen{background:#fff!important;background-image:none!important}
html body #app[data-ma402-home="1"]{padding-bottom:0!important;min-height:100dvh!important}
html body #app[data-ma402-home="1"] .screen{box-sizing:border-box!important;padding:8px 16px 20px!important;margin:0 auto!important;width:100%!important;max-width:960px!important;min-height:0!important;height:auto!important;overflow:visible!important;display:block!important}
html body #app[data-ma402-home="1"] :is(.ma-bento-student-home-grid,.ma-bento-student-greeting,.ma-bento-learning-banner,.bottomnav){display:none!important}
html body #app[data-ma402-home="1"]:not([data-ma402-account="open"]) .app-header{display:none!important}
html body #app[data-ma402-home="1"][data-ma402-account="open"] .app-header{position:static!important;top:auto!important;background:#fff!important;color:#17334f!important;box-shadow:none!important;border:0!important}
html body #app[data-ma402-home="1"][data-ma402-account="open"] .app-header button{color:#17334f!important;background:transparent!important}
html body #app[data-ma402-home="1"][data-ma402-account="open"] .app-header .brand{display:none!important}
#app[data-ma402-home="1"] .ma402-shell{display:block!important;width:100%;max-width:960px;margin:0 auto;background:#fff;color:#17334f;box-sizing:border-box;font-family:inherit}
#app[data-ma402-home="1"] .ma402-top{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:44px;margin-bottom:12px}
#app[data-ma402-home="1"] .ma402-brand{font-size:19px;font-weight:750;color:#17334f}
#app[data-ma402-home="1"] .ma402-disclosure{position:relative;margin:0;padding:0;flex:none}
#app[data-ma402-home="1"] .ma402-disclosure summary{display:flex;justify-content:center;align-items:center;width:44px;height:44px;list-style:none;cursor:pointer;color:#17334f;font-size:25px}
#app[data-ma402-home="1"] .ma402-disclosure summary::-webkit-details-marker{display:none}
.ma402-lines{display:block;width:24px;height:18px;position:relative}.ma402-lines:before,.ma402-lines:after{content:"";position:absolute;left:0;top:4px;width:24px;height:2px;background:#17334f;border-radius:2px}.ma402-lines:after{top:12px;width:15px}
#app[data-ma402-home="1"] .ma402-menu{position:absolute;inset-inline-start:0;top:44px;z-index:1000;background:white;border:1px solid #dbe3eb;padding:5px;min-width:210px;max-width:calc(100vw - 36px);max-height:65vh;overflow:auto}.ma402-more .ma402-menu{inset-inline-start:auto!important;inset-inline-end:0!important}
#app[data-ma402-home="1"] .ma402-shell button{font:inherit;cursor:pointer;background:transparent!important;background-image:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;min-width:0;min-height:44px;padding:8px;color:inherit;white-space:normal;overflow-wrap:anywhere}
#app[data-ma402-home="1"] .ma402-menu button{display:block;width:100%;text-align:start;color:#17334f!important;font-size:14px!important}
#app[data-ma402-home="1"] .ma402-greet{font-size:clamp(21px,5vw,28px)!important;line-height:1.2!important;font-weight:700!important;margin:0 0 5px!important;color:#17334f!important}
#app[data-ma402-home="1"] .ma402-meta{font-size:12px!important;color:#64748b!important;margin:0 0 9px!important;line-height:1.45!important}
#app[data-ma402-home="1"] .ma402-resume{display:block;color:#2563ab!important;font-size:14px!important;font-weight:600!important;padding:4px 0!important;text-align:start!important;margin:0 0 8px!important}
#app[data-ma402-home="1"] .ma402-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 16px;margin:10px 0 12px}
#app[data-ma402-home="1"] .ma402-grid .ma402-link{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;text-align:center!important;gap:6px!important;min-height:98px!important;width:100%!important;height:auto!important;max-height:none!important;margin:0!important;position:static!important;transform:none!important}
#app[data-ma402-home="1"] .ma402-link svg{width:32px!important;height:32px!important;display:block!important;position:static!important;flex:none;color:inherit!important;fill:none!important;background:none!important;border:0!important}
#app[data-ma402-home="1"] .ma402-link strong{display:block!important;font-size:15px!important;line-height:1.25!important;color:inherit!important;position:static!important;margin:0!important}
#app[data-ma402-home="1"] .ma402-link small{display:block!important;font-size:11px!important;line-height:1.3!important;color:#64748b!important;position:static!important;margin:0!important}
#app[data-ma402-home="1"] .ma402-link progress{display:block!important;position:static!important;width:76px!important;height:6px!important;accent-color:#b45309!important;margin:2px 0!important}
#app[data-ma402-home="1"] .ma402-shortcuts{display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;margin:0 0 8px}
#app[data-ma402-home="1"] .ma402-shortcuts button{font-size:13px!important;color:#475569!important;min-height:40px!important;padding:5px!important}
#app[data-ma402-home="1"] .ma402-shell :is(button,summary):focus-visible{outline:2px solid #2563ab;outline-offset:2px}
@media(min-width:720px){#app[data-ma402-home="1"] .ma402-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}}
`;
const style=el('style');style.id='ma402-css';style.textContent=css;document.head.append(style);
function run(){const root=document.getElementById('app');if(!root)return;if(!safe()){clean(root);return}if(st.screen!=='student-home'){remember();clean(root);return}const screen=root.querySelector('.screen'),grid=screen?.querySelector('.ma-bento-student-home-grid'),header=root.querySelector('.app-header');if(!grid||!screen||!rows.slice(0,3).every(r=>valid(r[0]))){clean(root);return}const sig=[st.user.id,lang(),valid('student-ege'),last()?.[0]||''].join('|');const existing=screen.querySelector('.ma402-shell');if(oldGrid===grid&&oldHeader===header&&existing?.dataset.sig===sig){suppress(root,screen,existing);return;}clean(root);const shell=build(root,screen,grid,header);shell.dataset.sig=sig;oldGrid=grid;oldHeader=header;root.dataset.ma402Home='1';suppress(root,screen,shell)}
function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;try{run()}catch(e){clean(document.getElementById('app'));console.warn('E01 V403',e?.message)}})}
new MutationObserver(records=>{if(records.some(r=>r.type==='childList'||hidden.has(r.target)))schedule()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class']});document.addEventListener('click',schedule);window.addEventListener('pageshow',schedule);schedule();
})();
