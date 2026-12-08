(function lot100Home401(){
 'use strict';
 if(location.hostname!=='monavenir.janagaleh.com')return;
 const routes=[['student-home','Accueil','Home','الرئيسية','home','#2563ab'],['student-subjects','Apprentissage','Learning','التعلم','book','#2563ab'],['student-group','Mes classes','My classes','صفوفي','users','#14836b'],['student-tools-hub','Outils','Tools','الأدوات','calculator','#0e7490'],['student-ege','EGE','EGE','EGE','cap','#b45309']];
 const resumes=[...routes.slice(1),['student-progress-hub','Ma progression','My progress','تقدمي','chart','#7c3aed'],['student-exams','Examens','Exams','الاختبارات','file','#b45309'],['student-learning','Ressources','Resources','الموارد','book','#14836b'],['student-guided','Exercices','Exercises','التمارين','edit','#2563ab'],['student-personal-hub','Mon espace','My space','مساحتي','user','#64748b']];
 const context=[['profile','Profil et paramètres','Profile and settings','الملف والإعدادات','user','#64748b'],['student-notices','Notifications','Notifications','الإشعارات','bell','#b45309'],['student-help','Aide','Help','المساعدة','help-circle','#2563ab'],['student-personal-hub','Autres services','Other services','خدمات أخرى','folder','#64748b']];
 const p=()=>st.profile||{}, lang=()=>String(window.MBLang?.get?.()||document.documentElement.lang||'fr').slice(0,2), t=r=>r[lang()==='en'?2:lang()==='ar'?3:1];
 const valid=r=>Array.isArray(screenList)&&screenList.some(x=>x[0]===r)&&(r!=='student-ege'||((p().study_level||p().academic_level)==='Terminale'&&['GFM','OGRH','IAG'].includes(p().series||p().study_track)));
 const safe=()=>typeof st!=='undefined'&&typeof screenList!=='undefined'&&typeof go==='function'&&st.role==='eleve'&&!!st.user?.id&&st.loaded&&!st.pendingPasswordReset&&!st.busy&&!!p().avatar_path&&!!window.EGEAccount&&!window.EGEAccount.blocked(p())&&!window.EGEAccount.incomplete(p(),st.role);
 const el=(tag,txt)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;return e};
 const key=()=>`ma:lot100:E01:last:${st.user.id}`;
 const read=()=>{try{const r=sessionStorage.getItem(key());return resumes.find(x=>x[0]===r&&valid(r))||null}catch(_){return null}};
 const write=r=>{try{if(resumes.some(x=>x[0]===r)&&valid(r))sessionStorage.setItem(key(),r)}catch(_){}};
 const icon=(b,r)=>{try{if(typeof I==='function'&&typeof paths!=='undefined'&&paths[r[4]]){const span=el('span');span.setAttribute('aria-hidden','true');span.innerHTML=I(r[4]);b.append(span)}}catch(_){}};
 const makeButton=(r,d)=>{const b=el('button');b.type='button';b.style.color=r[5];icon(b,r);b.append(el('span',t(r)));b.addEventListener('click',()=>{if(safe()&&valid(r[0])){if(d)d.open=false;go(r[0])}});return b};
 const css=`html body #app[data-lot100-e01="401"] .screen{background:#fff!important}
html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px 12px!important;background:#fff!important;padding:4px 0!important}
html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid>button[data-to]{display:flex!important;flex-direction:column!important;justify-content:center!important;align-items:center!important;text-align:center!important;grid-column:auto!important;grid-row:auto!important;width:100%!important;min-width:0!important;height:auto!important;min-height:92px!important;max-height:none!important;margin:0!important;padding:10px 5px!important;background:transparent!important;background-image:none!important;box-shadow:none!important;border:0!important;border-radius:0!important;color:#2563ab!important;gap:6px!important}
html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid>button[data-to]::before,html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid>button[data-to]::after{display:none!important}
html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid>button[data-to]>svg{width:30px!important;height:30px!important;max-width:32px!important;min-width:0!important;background:none!important;box-shadow:none!important;border:0!important;color:inherit!important;margin:0!important;padding:0!important}
html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid>button[data-to] .ma-bento-student-copy{display:block!important;min-width:0!important;text-align:center!important;color:inherit!important}
html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid>button[data-to] .ma-bento-student-copy>span,html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid>button[data-to]>span:not(.ma-bento-student-arrow){font-size:14px!important;line-height:1.3!important;font-weight:650!important;color:inherit!important;white-space:normal!important}
html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid>button[data-to] .ma-bento-student-desc{font-size:11px!important;color:#526173!important;line-height:1.35!important;white-space:normal!important}
html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid>button[data-to="student-ege"]{color:#b45309!important}
html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid>button[data-to="student-group"]{color:#14836b!important}
html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid>button[data-to="student-challenge"]{color:#7c3aed!important}
html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid>button[data-to="student-personal-hub"]{color:#475569!important}
html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid>button[data-to="ads-directory"]{color:#147d78!important}
html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-arrow{display:none!important}
#app[data-lot100-e01="401"] .ma-bento-learning-banner{display:none!important}
#app[data-lot100-e01="401"] .ma401-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 4px 5px;position:relative;color:#17334f;background:white}
#app[data-lot100-e01="401"] .ma401-head details{position:relative}
#app[data-lot100-e01="401"] .ma401-head summary{display:flex;align-items:center;justify-content:center;list-style:none;cursor:pointer;min-width:44px;min-height:44px;font-size:24px}
#app[data-lot100-e01="401"] .ma401-head summary::-webkit-details-marker{display:none}
#app[data-lot100-e01="401"] .ma401-lines{width:24px;height:20px;position:relative;display:block}
#app[data-lot100-e01="401"] .ma401-lines:before,#app[data-lot100-e01="401"] .ma401-lines:after{content:"";position:absolute;left:1px;height:2px;background:currentColor;border-radius:2px;top:5px;width:22px}
#app[data-lot100-e01="401"] .ma401-lines:after{top:13px;width:15px}
#app[data-lot100-e01="401"] .ma401-menu{position:absolute;z-index:100;top:44px;inset-inline-start:0;min-width:200px;max-width:calc(100vw - 32px);background:white;border:1px solid #e2e8f0;padding:4px}
#app[data-lot100-e01="401"] .ma401-context .ma401-menu{inset-inline-start:auto;inset-inline-end:0}
#app[data-lot100-e01="401"] .ma401-menu button,#app[data-lot100-e01="401"] .ma401-resume{display:flex!important;align-items:center;gap:8px;background:transparent!important;border:0!important;box-shadow:none!important;min-height:44px;text-align:start;font:inherit;padding:6px 10px;width:100%;cursor:pointer}
#app[data-lot100-e01="401"] .ma401-menu svg,#app[data-lot100-e01="401"] .ma401-resume svg{width:20px;height:20px}
#app[data-lot100-e01="401"] .ma401-resume{font-weight:600;color:#2563ab!important;margin:2px 0 6px}
#app[data-lot100-e01="401"] button:focus-visible,#app[data-lot100-e01="401"] summary:focus-visible{outline:2px solid #2563ab;outline-offset:2px}
@media(min-width:720px){html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
@media(min-width:1100px){html[data-mb-role] body #app.ma-student-bento[data-ma-bento-screen="student-home"][data-lot100-e01="401"] .ma-bento-student-home-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important}}`;
 const style=el('style');style.id='ma401-home-css';style.textContent=css;document.head.append(style);
 let queued=false;
 function cleanup(root){if(!root)return;delete root.dataset.lot100E01;root.querySelectorAll('.ma401-head,.ma401-resume').forEach(n=>n.remove())}
 function run(){
  const root=document.getElementById('app');if(!root)return;
  if(!safe()){cleanup(root);return}
  if(st.screen!=='student-home'){write(st.screen);cleanup(root);return}
  const screen=root.querySelector('.screen'),grid=screen?.querySelector('.ma-bento-student-home-grid');
  if(!grid||!root.classList.contains('ma-student-bento')){cleanup(root);return}
  const last=read(),signature=[st.user.id,lang(),valid('student-ege'),last?.[0]||''].join('|');
  if(screen.querySelector('.ma401-head')?.dataset.signature===signature){root.dataset.lot100E01='401';return}
  cleanup(root);root.dataset.lot100E01='401';
  const head=el('div');head.className='ma401-head';head.dataset.signature=signature;
  const menu=el('details'),summary=el('summary');summary.setAttribute('aria-label',lang()==='ar'?'القائمة':lang()==='en'?'Main menu':'Menu principal');
  const lines=el('span');lines.className='ma401-lines';lines.setAttribute('aria-hidden','true');summary.append(lines);menu.append(summary);
  const nav=el('nav');nav.className='ma401-menu';routes.filter(r=>valid(r[0])).forEach(r=>nav.append(makeButton(r,menu)));menu.append(nav);
  const more=el('details'),dot=el('summary','⋮');more.className='ma401-context';dot.setAttribute('aria-label',lang()==='ar'?'خيارات':lang()==='en'?'More options':'Autres actions');more.append(dot);
  const options=el('nav');options.className='ma401-menu';context.filter(r=>valid(r[0])).forEach(r=>options.append(makeButton(r,more)));more.append(options);
  menu.addEventListener('toggle',()=>{if(menu.open)more.open=false});more.addEventListener('toggle',()=>{if(more.open)menu.open=false});
  head.append(menu,el('strong','MonAvenir'),more);
  const greeting=screen.querySelector('.ma-bento-student-greeting');(greeting||grid).before(head);
  if(last){const label=lang()==='ar'?'متابعة':lang()==='en'?'Resume':'Reprendre';const r=[last[0],label+' — '+t(last),label+' — '+t(last),label+' — '+t(last),last[4],last[5]];const b=makeButton(r);b.className='ma401-resume';grid.before(b)}
 }
 function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;try{run()}catch(e){cleanup(document.getElementById('app'));console.warn('E01 LOT100',e?.message)}})}
 const root=document.getElementById('app');if(root)new MutationObserver(schedule).observe(root,{childList:true,subtree:true});
 document.addEventListener('click',schedule);window.addEventListener('pageshow',schedule);schedule();
})();
