function smartLearningModel408(){
 const tabs=[['courses','Cours','Courses','الدروس','#2563ab'],['exercises','Exercices','Exercises','التمارين','#14836b'],['revision','Révisions','Revision','المراجعة','#7c3aed'],['exams','Examens','Exams','الاختبارات','#b45309']];
 const norm=v=>String(v??'').normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase().trim().replace(/\s+/g,' ');
 const matches=(v,q)=>norm(q).split(' ').filter(Boolean).every(x=>norm(v).includes(x));
 const modes={courses:['learning','uni-course'],exercises:['interactive','uni-interactive','uni-td'],revision:[],exams:['exams','uni-exam']};
 const validTab=v=>tabs.some(t=>t[0]===v)?v:'courses';
 const reviewNext=(item,now)=>{const step=Math.min(3,Math.max(0,Number.isFinite(+item.step)?Math.trunc(+item.step):0)+1);return {...item,step,next:new Date(now+[2,7,21,30][step]*86400000).toISOString()}};
 const reviewDue=(item,now)=>!Number.isFinite(Date.parse(item.next))||Date.parse(item.next)<=now;
 const sorted=(items,now)=>[...items].sort((a,b)=>Number(reviewDue(b,now))-Number(reviewDue(a,now))||(Date.parse(a.next)||0)-(Date.parse(b.next)||0));
 return {tabs,norm,matches,modes,validTab,reviewNext,reviewDue,sorted};
}
(function lot100Learning408(){
 'use strict';
 if(location.hostname!=='monavenir.janagaleh.com')return;
 const M=smartLearningModel408(), routes=new Set(['student-subjects','student-subject','student-guided','student-progress-hub']);
 const tr=(f,e,a)=>language()==='ar'?a:language()==='en'?e:f;
 function language(){return String(window.MBLang?.get?.()||document.documentElement.lang||'fr').slice(0,2)}
 const p=()=>st.profile||{},uid=()=>String(st.user?.id||'');
 const safe=()=>typeof st!=='undefined'&&typeof go==='function'&&typeof screenList!=='undefined'&&st.role==='eleve'&&!!uid()&&st.loaded&&!st.pendingPasswordReset&&!!p().avatar_path&&!!window.EGEAccount&&!window.EGEAccount.blocked(p())&&!window.EGEAccount.incomplete(p(),st.role);
 const has=r=>screenList.some(x=>x[0]===r);
 const el=(t,s)=>{const n=document.createElement(t);if(s!=null)n.textContent=s;return n};
 const button=(s,fn)=>{const b=el('button',s);b.type='button';b.addEventListener('click',fn);return b};
 const nav=r=>{if(safe()&&has(r))go(r)};
 const svgs=['M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3z','M4 16L16 4l4 4L8 20H4zM14 6l4 4','M12 5c-5-5-10 3-7 7-3 5 3 9 7 5m0-12c5-5 10 3 7 7 3 5-3 9-7 5V5','M5 3h9l5 5v13H5zM14 3v6h5M8 13h8M8 17h8'];
 let owner='',tab='courses',query='',onlyDue=false,subject='',queue=false,installed=null;
 const prefKey=()=>`ma:lot100:E02:tab:${uid()}`;
 function readTab(){try{return M.validTab(sessionStorage.getItem(prefKey()))}catch{return 'courses'}}
 function saveTab(){try{sessionStorage.setItem(prefKey(),tab)}catch{}}
 const active=who=>safe()&&uid()===who&&routes.has(st.screen);
 function makeIcon(i){const n=document.createElementNS('http://www.w3.org/2000/svg','svg'),s=document.createElementNS(n.namespaceURI,'path');n.setAttribute('viewBox','0 0 24 24');n.setAttribute('aria-hidden','true');s.setAttribute('d',svgs[i]);s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','1.6');s.setAttribute('fill','none');s.setAttribute('stroke-linejoin','round');s.setAttribute('stroke-linecap','round');n.append(s);return n}
 const reviewKey=()=>`maw309:${uid()}:revisions`;
 function rawReviews(){const a=JSON.parse(localStorage.getItem(reviewKey())||'[]');if(!Array.isArray(a))throw Error('Invalid notebook');return a}
 function readReviews(){try{return rawReviews().filter(x=>x&&typeof x==='object'&&x.id!=null&&x.title).slice(0,100)}catch{return []}}
 function reviewPanel(host,who){
  host.replaceChildren();
  const header=el('div');header.className='ma408-review-head';header.append(el('h2',tr('Mon cahier de révision','My revision notebook','دفتر المراجعة')));
  const toggle=button(onlyDue?tr('Toutes les fiches','All cards','كل البطاقات'):tr('À réviser','Due now','للمراجعة'),()=>{if(!active(who))return;onlyDue=!onlyDue;reviewPanel(host,who)});header.append(toggle);host.append(header,el('small',tr('Notes privées enregistrées sur cet appareil. Aucune modification des notes officielles.','Private notes saved on this device. Official grades are not changed.','ملاحظات خاصة محفوظة على هذا الجهاز. لا تتغير الدرجات الرسمية.')));
  const list=el('div'),status=el('p');status.setAttribute('role','status');
  function write(items){if(!active(who))return false;try{const prior=rawReviews();if(prior.length>100)throw Error('Notebook capacity');const updates=new Map(items.map(x=>[x.id,x]));const kept=prior.map(x=>{if(x&&updates.has(x.id)){const n=updates.get(x.id);updates.delete(x.id);return n}return x});const next=[...updates.values(),...kept];if(next.length>100)throw Error('Notebook capacity');localStorage.setItem(reviewKey(),JSON.stringify(next));return true}catch{status.textContent=tr('Enregistrement impossible sur cet appareil.','Could not save on this device.','تعذر الحفظ على الجهاز.');return false}}
  const items=M.sorted(readReviews(),Date.now()).filter(x=>(!onlyDue||M.reviewDue(x,Date.now()))&&M.matches([x.title,x.note,x.subject].join(' '),query));
  if(!items.length)list.append(el('p',tr('Aucune fiche correspondante.','No matching revision card.','لا توجد بطاقة مطابقة.')));
  for(const item of items){const row=el('section');row.className='ma408-review-row';const d=Date.parse(item.next);row.append(el('strong',String(item.title).slice(0,140)));if(Number.isFinite(d))row.append(el('small',tr('Prochaine révision : ','Next review: ','المراجعة القادمة: ')+new Date(d).toLocaleDateString(language())));const answer=el('p',String(item.note||'').slice(0,4000));answer.hidden=true;const reveal=button(tr('Afficher la réponse','Show answer','إظهار الإجابة'),()=>{answer.hidden=!answer.hidden;reveal.textContent=answer.hidden?tr('Afficher la réponse','Show answer','إظهار الإجابة'):tr('Masquer la réponse','Hide answer','إخفاء الإجابة')});row.append(reveal,answer);const done=button(tr('Révisé','Reviewed','تمت المراجعة'),()=>{if(!active(who))return;const next=readReviews().map(x=>x.id===item.id?M.reviewNext(x,Date.now()):x);if(write(next))reviewPanel(host,who)});const retry=button(tr('À revoir demain','Review tomorrow','مراجعة غداً'),()=>{if(!active(who))return;const next=readReviews().map(x=>x.id===item.id?{...x,step:0,next:new Date(Date.now()+86400000).toISOString()}:x);if(write(next))reviewPanel(host,who)});row.append(done,retry);list.append(row)}
  host.append(list,status);
  const add=el('details');add.append(el('summary',tr('Ajouter une fiche personnelle','Add a personal card','إضافة بطاقة شخصية')));
  const form=el('form'),title=el('input'),note=el('textarea');title.required=note.required=true;title.maxLength=140;note.maxLength=4000;title.placeholder=tr('Notion ou question','Topic or question','الموضوع أو السؤال');note.placeholder=tr('Réponse ou explication','Answer or explanation','الإجابة أو الشرح');title.setAttribute('aria-label',title.placeholder);note.setAttribute('aria-label',note.placeholder);note.rows=4;
  const submit=el('button',tr('Enregistrer','Save','حفظ'));submit.type='submit';form.append(title,note,submit);form.onsubmit=e=>{e.preventDefault();if(!active(who)||!title.value.trim()||!note.value.trim())return;const all=readReviews();if(all.length>=100){status.textContent=tr('Le cahier contient déjà 100 fiches.','The notebook already contains 100 cards.','الدفتر يحتوي على 100 بطاقة.');return}const item={id:crypto.randomUUID(),kind:'fiche',title:title.value.trim(),note:note.value.trim(),subject,step:0,next:new Date().toISOString()};if(write([item,...all])){query='';if(installed?.field)installed.field.value='';onlyDue=false;reviewPanel(host,who)}};add.append(form);host.append(add);
  if(has('student-progress'))host.append(button(tr('Mes résultats et progrès','My results and progress','نتائجي وتقدمي'),()=>nav('student-progress')));
  if(has('student-favorites'))host.append(button(tr('Mes favoris','My favourites','مفضلتي'),()=>nav('student-favorites')));
 }
 function remove(){if(installed){installed.panel.remove();installed=null}const root=document.getElementById('app');if(root)delete root.dataset.ma408;document.querySelectorAll('[data-ma408-hide]').forEach(n=>{delete n.dataset.ma408Hide});}
 function renderPanel(){
  if(!safe()||!routes.has(st.screen)){remove();owner='';return}
  const root=document.getElementById('app'),screen=root?.querySelector('.screen'),page=screen?.querySelector('.ma-simple-page');if(!root||!page){remove();return}
  const who=uid(),route=st.screen;
  if(owner!==who){remove();owner=who;tab=readTab();query='';onlyDue=false;subject=''}
  if(route==='student-guided')tab='exercises';
  if(route==='student-progress-hub')tab='revision';
  const grid=page.querySelector('.ma-simple-subject-grid'),heading=page.querySelector('.ma-simple-heading');
  if(route==='student-subject')subject=heading?.querySelector('h1')?.textContent.trim()||'';else subject='';
  const signature=[language(),subject].join('|');
  if(installed?.page===page&&installed.route===route&&installed.who===who&&installed.grid===grid&&installed.signature===signature&&installed.panel.isConnected){apply();return}
  remove();root.dataset.ma408='1';const panel=el('section');panel.className='ma408-panel';const tabs=el('nav');tabs.className='ma408-tabs';tabs.setAttribute('aria-label',tr('Modes d’apprentissage','Learning modes','طرق التعلم'));
  for(let i=0;i<M.tabs.length;i++){const t=M.tabs[i],b=button('',()=>{if(!active(who))return;tab=t[0];query='';saveTab();if((route==='student-guided'&&tab!=='exercises')||(route==='student-progress-hub'&&tab!=='revision')){nav('student-subjects');return}field.value='';apply(true)});b.dataset.ma408Tab=t[0];b.style.color=t[4];b.append(makeIcon(i),el('span',tr(t[1],t[2],t[3])));tabs.append(b)}
  const filter=el('details');filter.className='ma408-filter';filter.append(el('summary',tr('Rechercher et filtrer','Search and filter','بحث وتصفية')));const field=el('input');field.type='search';field.placeholder=tr('Matière ou notion…','Subject or topic…','المادة أو الموضوع…');field.setAttribute('aria-label',field.placeholder);field.value=query;field.oninput=()=>{if(!active(who))return;query=field.value;apply(true)};filter.append(field);
  const message=el('p');message.className='ma408-message';const actions=el('div');actions.className='ma408-actions';const reviews=el('div');reviews.className='ma408-reviews';
  panel.append(tabs,filter,message,actions,reviews);(heading||page.firstElementChild)?.after(panel);if(!panel.isConnected)page.prepend(panel);
  installed={page,panel,route,who,grid,actions,reviews,message,field,signature,renderedTab:'',renderedQuery:''};
  apply(true);
 }
 function apply(force=false){
  const x=installed;if(!x||!active(x.who))return;
  const {page,panel,route,grid,actions,reviews,message}=x;
  for(const b of panel.querySelectorAll('[data-ma408-tab]'))b.setAttribute('aria-current',b.dataset.ma408Tab===tab?'true':'false');
  if(grid){let total=0;for(const b of grid.querySelectorAll('[data-ma-subject],[data-ma-guided-subject]')){const show=M.matches(b.textContent,query)&&tab!=='revision';if(show){delete b.dataset.ma408Hide;total++}else b.dataset.ma408Hide='1'}if(tab==='revision')grid.dataset.ma408Hide='1';else delete grid.dataset.ma408Hide;const text=tab==='revision'?'':tr('Choisissez une matière','Choose a subject','اختر مادة')+' · '+total;if(message.textContent!==text)message.textContent=text}
  else if(message.textContent)message.textContent='';
  const native=Array.from(page.querySelectorAll('[data-ma-open]'));
  for(const b of native){const mode=b.dataset.maOpen;if(['learning','uni-course','interactive','uni-interactive','uni-td','exams','uni-exam'].includes(mode)){if(M.modes[tab].includes(mode))delete b.dataset.ma408Hide;else b.dataset.ma408Hide='1'}}
  if(!force&&x.renderedTab===tab&&x.renderedQuery===query)return;
  x.renderedTab=tab;x.renderedQuery=query;actions.replaceChildren();reviews.replaceChildren();reviews.hidden=tab!=='revision';
  if(tab==='revision'){reviewPanel(reviews,x.who);return}
  const shortcut=(label,r)=>{if(has(r))actions.append(button(label,()=>nav(r)))};
  if(tab==='courses'){if(route!=='student-subject')shortcut(tr('Toutes les ressources','All resources','جميع الموارد'),'student-learning');shortcut(tr('Favoris','Favourites','المفضلة'),'student-favorites')}
  if(tab==='exercises'){
   if(route==='student-subject'&&subject){const name=subject;actions.append(button(tr('Exercices guidés','Guided exercises','تمارين موجهة'),()=>{if(!active(x.who)||!window.MonBacInteractive?.open)return;window.MonBacInteractive.open({subject:name,level:p().study_level||p().academic_level||'',series:p().series||p().study_track||'',guided:true})}))}
   else if(route!=='student-guided')shortcut(tr('Exercices guidés','Guided exercises','تمارين موجهة'),'student-guided');
   shortcut(tr('Mes exercices et résultats','My exercises and results','تماريني ونتائجي'),'student-progress');
  }
  if(tab==='exams'){if(route!=='student-subject')shortcut(tr('Tous les sujets et corrigés','All exams and answers','جميع الاختبارات والحلول'),'student-exams');shortcut(tr('Devoirs et sujets reçus','Received assignments','الواجبات المستلمة'),'student-shares')}
 }
 const css=`#app[data-ma408] .ma408-panel{padding:4px 0 12px;background:#fff;color:#17334f}#app[data-ma408] .ma408-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin:0 0 12px}#app[data-ma408] .ma408-tabs button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-height:62px;padding:6px 2px;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;font:inherit;font-size:13px;font-weight:550;min-width:0;border-bottom:3px solid transparent!important}#app[data-ma408] .ma408-tabs button[aria-current=true]{border-bottom-color:currentColor!important;font-weight:700}#app[data-ma408] .ma408-tabs svg{width:23px;height:23px}#app[data-ma408] .ma408-filter{padding:6px 0;margin-bottom:6px}#app[data-ma408] .ma408-filter input,#app[data-ma408] .ma408-reviews input,#app[data-ma408] .ma408-reviews textarea{display:block;width:100%;box-sizing:border-box;font-size:16px;padding:10px;border:1px solid #d6dfe8;border-radius:8px;margin:6px 0;background:#fff;color:#172b42}#app[data-ma408] [data-ma408-hide]{display:none!important}#app[data-ma408] .ma408-message{font-size:13px;margin:4px 0;color:#64748b}#app[data-ma408] .ma408-actions{display:flex;gap:8px;flex-wrap:wrap}#app[data-ma408] .ma408-actions button,#app[data-ma408] .ma408-reviews button{background:#fff;color:#334155;border:1px solid #dce3eb;border-radius:8px;min-height:44px;padding:8px 12px;font:inherit;font-size:13px}#app[data-ma408] .ma408-review-head{display:flex;justify-content:space-between;align-items:center;gap:6px}#app[data-ma408] .ma408-review-head h2{font-size:16px}#app[data-ma408] .ma408-review-row{padding:10px 0;border-bottom:1px solid #e5e7eb}#app[data-ma408] .ma408-review-row strong,#app[data-ma408] .ma408-review-row small{display:block;overflow-wrap:anywhere}#app[data-ma408] .ma408-review-row button{margin:4px 4px 0 0}#app[data-ma408] .ma408-review-row p{white-space:pre-wrap;overflow-wrap:anywhere}#app[data-ma408] .ma408-reviews details{padding:12px 0}#app[data-ma408] .ma408-tabs button:focus-visible,#app[data-ma408] .ma408-actions button:focus-visible{outline:2px solid #2563ab;outline-offset:2px}@media(max-width:360px){#app[data-ma408] .ma408-tabs button{font-size:11px}}`;
 const style=el('style');style.id='ma408-learning-css';style.textContent=css;document.head.append(style);
 function schedule(){if(queue)return;queue=true;requestAnimationFrame(()=>{queue=false;try{renderPanel()}catch(e){remove();console.warn('E02 V408',e?.message)}})}
 new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});document.addEventListener('click',schedule);window.addEventListener('pageshow',schedule);schedule();
})();
