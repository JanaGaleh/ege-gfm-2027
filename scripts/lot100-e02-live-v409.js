function smartLearningModel408(){
 const tabs=[['courses','Cours','Courses','الدروس','#2563ab'],['exercises','Exercices','Exercises','التمارين','#14836b'],['revision','Révisions','Revision','المراجعة','#7c3aed'],['exams','Examens','Exams','الاختبارات','#b45309']];
 const norm=v=>String(v??'').normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase().trim().replace(/\s+/g,' ');
 const matches=(v,q)=>norm(q).split(' ').filter(Boolean).every(x=>norm(v).includes(x));
 const modes={courses:['learning','uni-course','uni-project'],exercises:['interactive','uni-interactive','uni-td'],revision:[],exams:['exams','uni-exam']};
 const validTab=v=>tabs.some(t=>t[0]===v)?v:'courses';
 const reviewNext=(item,now)=>{const step=Math.min(3,Math.max(0,Number.isFinite(+item.step)?Math.trunc(+item.step):0)+1);return {...item,step,next:new Date(now+[2,7,21,30][step]*86400000).toISOString()}};
 const reviewDue=(item,now)=>!Number.isFinite(Date.parse(item.next))||Date.parse(item.next)<=now;
 const sorted=(items,now)=>[...items].sort((a,b)=>Number(reviewDue(b,now))-Number(reviewDue(a,now))||(Date.parse(a.next)||0)-(Date.parse(b.next)||0));
 return {tabs,norm,matches,modes,validTab,reviewNext,reviewDue,sorted};
}
(function lot100Learning409(){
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
 const overridden=new Map(), moved=new Map(), unhidden=new Map();
 function unhide(n){if(!unhidden.has(n))unhidden.set(n,[n.hidden,n.classList.contains('ma-bento-student-hidden')]);if(n.hidden)n.hidden=false;if(n.classList.contains('ma-bento-student-hidden'))n.classList.remove('ma-bento-student-hidden')}
 function prop(n,k,v){if(!n)return;if(!overridden.has(n))overridden.set(n,new Map());const m=overridden.get(n);if(!m.has(k))m.set(k,[n.style.getPropertyValue(k),n.style.getPropertyPriority(k)]);if(n.style.getPropertyValue(k)!==v||n.style.getPropertyPriority(k)!=='important')n.style.setProperty(k,v,'important')}
 function restore(n){const m=overridden.get(n);if(!m)return;for(const [k,[v,p]] of m){if(v)n.style.setProperty(k,v,p);else n.style.removeProperty(k)}overridden.delete(n)}
 function releasePresentation(){for(const [n,a] of moved){if(a.parent.isConnected)a.parent.insertBefore(n,a.next?.parentNode===a.parent?a.next:null);else n.remove()}moved.clear();for(const [n,[h,c]] of unhidden){n.hidden=h;n.classList.toggle('ma-bento-student-hidden',c)}unhidden.clear();for(const n of overridden.keys())restore(n);document.querySelectorAll('.ma409-other,.ma409-nav').forEach(n=>n.remove());const root=document.getElementById('app');if(root)delete root.dataset.ma409Account;}
 function present(x){
  const root=document.getElementById('app'),page=x.page,screen=page.closest('.screen');if(!root||!screen)return;
  const heading=page.querySelector('.ma-simple-heading'),account=root.dataset.ma409Account==='open';
  const backgrounds=new Set([document.documentElement,document.body,screen]);for(let n=root;n&&n!==document.body;n=n.parentElement)backgrounds.add(n);
  for(const n of backgrounds){prop(n,'background-color','rgb(255, 255, 255)');prop(n,'background-image','none')}
  const old=new Set([...root.querySelectorAll('.bottomnav'),...page.querySelectorAll('.ma-bento-student-tools,.ma-bento-student-empty,.ma-bento-student-heading')]);if(!account)root.querySelectorAll('.app-header').forEach(n=>old.add(n));
  for(const n of overridden.keys())if(!backgrounds.has(n)&&!old.has(n)&&n!==x.grid&&!x.grid?.contains(n)&&!page.contains(n))restore(n);
  for(const n of old)prop(n,'display','none');
  const header=root.querySelector('.app-header');if(account&&header)restore(header);
  if(heading&&!heading.querySelector('.ma409-nav')){
   const menu=el('details');menu.className='ma409-nav';const dot=el('summary','⋮');dot.setAttribute('aria-label',tr('Autres actions','More actions','خيارات أخرى'));const list=el('div');list.className='ma409-options';menu.append(dot,list);
   const add=(r,label)=>{if(has(r))list.append(button(label,()=>{if(!active(x.who))return;menu.open=false;nav(r)}))};
   add('student-home',tr('Accueil','Home','الرئيسية'));add('student-group',tr('Mes classes','My classes','صفوفي'));add('student-personal-hub',tr('Outils et mon espace','Tools and my space','الأدوات ومساحتي'));add('student-tools-hub',tr('Laboratoire numérique','Digital lab','المختبر الرقمي'));if((p().study_level||p().academic_level)==='Terminale'&&['GFM','OGRH','IAG'].includes(p().series||p().study_track))add('student-ege',tr('Mon EGE','My EGE','ملف EGE'));list.append(el('hr'));add('student-notices',tr('Notifications','Notifications','التنبيهات'));add('profile',tr('Profil et paramètres','Profile and settings','الملف والإعدادات'));add('student-help',tr('Aide','Help','المساعدة'));
   list.append(button(tr('Commandes du compte / langue','Account controls / language','إعدادات الحساب واللغة'),()=>{if(!active(x.who))return;menu.open=false;if(root.dataset.ma409Account==='open')delete root.dataset.ma409Account;else root.dataset.ma409Account='open';present(x)}));heading.append(menu);
  }
  // Preserve the original class/extra actions and their handlers, under one disclosure.
  const extra=[...page.querySelectorAll('.ma-bento-student-class-panel,.ma-simple-stack')].filter(n=>!n.closest('.ma409-other')&&!n.querySelector('[data-ma-open]'));
  if(extra.length){let other=page.querySelector('.ma409-other');if(!other){other=el('details');other.className='ma409-other';other.append(el('summary',tr('Autres accès','Other access','وصول آخر')));page.append(other)}for(const n of extra){if(!moved.has(n))moved.set(n,{parent:n.parentNode,next:n.nextSibling});other.append(n);unhide(n)}}
  if(x.grid){unhide(x.grid);prop(x.grid,'display',tab==='revision'?'none':'grid');for(const b of x.grid.querySelectorAll('[data-ma-subject],[data-ma-guided-subject]')){unhide(b);prop(b,'display',b.dataset.ma408Hide?'none':'flex');prop(b,'--ma409-color',M.tabs.find(t=>t[0]===tab)?.[4]||'#2563ab')}}
  for(const b of page.querySelectorAll('[data-ma-open]'))prop(b,'display',b.dataset.ma408Hide?'none':'flex');
 }
 function remove(){releasePresentation();if(installed){installed.panel.remove();installed=null}const root=document.getElementById('app');if(root)delete root.dataset.ma408;document.querySelectorAll('[data-ma408-hide]').forEach(n=>{delete n.dataset.ma408Hide});}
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
  for(const b of native){const mode=b.dataset.maOpen;if(['learning','uni-course','uni-project','interactive','uni-interactive','uni-td','exams','uni-exam'].includes(mode)){if(M.modes[tab].includes(mode))delete b.dataset.ma408Hide;else b.dataset.ma408Hide='1'}}
  present(x);if(!force&&x.renderedTab===tab&&x.renderedQuery===query)return;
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
 const compact=`
html:has(#app[data-ma408]),body:has(#app[data-ma408]){background:#fff!important;background-image:none!important}
html[data-mb-role] body #app[data-ma408],html body #app[data-ma408]{background:#fff!important;padding-bottom:0!important;min-height:100dvh!important}
html[data-mb-role] body #app[data-ma408] .screen,html body #app[data-ma408] .screen{box-sizing:border-box!important;width:100%!important;max-width:960px!important;margin:0 auto!important;padding:10px 16px 24px!important;min-height:0!important;overflow:visible!important;background:#fff!important;background-image:none!important}
html body #app[data-ma408] :is(.bottomnav,.ma-bento-student-tools,.ma-bento-student-empty,.ma-bento-student-heading),html body #app[data-ma408]:not([data-ma409-account=open]) .app-header{display:none!important}
html body #app[data-ma408][data-ma409-account=open] .app-header{position:static!important;background:#fff!important;color:#17334f!important;box-shadow:none!important;border:0!important}
html body #app[data-ma408][data-ma409-account=open] .app-header button{color:#17334f!important;background:transparent!important}
html body #app[data-ma408][data-ma409-account=open] .app-header .brand{display:none!important}
html body #app[data-ma408] .ma-simple-heading{display:flex!important;align-items:center!important;gap:8px!important;margin:0 0 8px!important;position:relative!important;padding:0!important;background:#fff!important;border:0!important;box-shadow:none!important}
html body #app[data-ma408] .ma-simple-heading>div{flex:1;min-width:0}
html body #app[data-ma408] .ma-simple-heading h1{font-size:clamp(19px,4.8vw,25px)!important;line-height:1.2!important;margin:0 0 3px!important;color:#17334f!important;overflow-wrap:anywhere}
html body #app[data-ma408] .ma-simple-heading p{font-size:12px!important;margin:0!important;color:#64748b!important}
html body #app[data-ma408] .ma-simple-back{width:40px!important;min-width:40px!important;min-height:44px!important;padding:7px!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;color:#17334f!important}
html body #app[data-ma408] .ma-simple-back svg{color:#17334f!important;stroke:currentColor!important}
#app[data-ma408] .ma409-nav{position:relative;flex:none;margin:0!important}#app[data-ma408] .ma409-nav>summary{list-style:none;display:grid;place-items:center;width:44px;height:44px;cursor:pointer;font-size:25px;color:#17334f}#app[data-ma408] .ma409-nav>summary::-webkit-details-marker{display:none}
#app[data-ma408] .ma409-options{position:absolute;inset-inline-end:0;top:44px;width:min(270px,calc(100vw - 42px));max-height:55dvh;overflow:auto;z-index:1001;background:#fff;border:1px solid #dce3eb;border-radius:12px;padding:5px;box-shadow:0 8px 28px #17334f20}#app[data-ma408] .ma409-options button{display:block;width:100%;min-height:40px;padding:8px;text-align:start;white-space:normal;background:transparent!important;border:0!important;box-shadow:none!important;color:#17334f!important;font:inherit;font-size:13px}
html body #app[data-ma408] .ma408-panel{padding:0 0 5px!important}#app[data-ma408] .ma408-tabs{margin:0 0 5px!important}#app[data-ma408] .ma408-tabs button{min-height:58px!important}#app[data-ma408] .ma408-filter{margin:0!important;padding:7px 0!important}#app[data-ma408] .ma408-filter summary{font-size:13px;color:#475569;cursor:pointer}#app[data-ma408] .ma408-message{font-size:12px!important;margin:4px 0!important}#app[data-ma408] .ma408-actions{gap:6px!important;margin-bottom:6px}#app[data-ma408] .ma408-actions button{min-height:36px!important;padding:6px 8px!important;border:0!important;border-radius:0!important;background:#fff!important;color:#2563ab!important;box-shadow:none!important;font-size:12px!important;text-decoration:underline;text-underline-offset:3px}
html[data-mb-role] body #app[data-ma408].ma-student-bento .screen .ma-simple-subject-grid,html body #app[data-ma408] .screen .ma-simple-subject-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:0 12px!important;background:#fff!important;align-items:stretch!important;padding:0!important;margin:0!important}
html[data-mb-role] body #app[data-ma408].ma-student-bento .screen :is(.ma-simple-subject-grid,.ma-simple-stack,.ma409-other)>:is(button.ma-simple-tile,button.ma-simple-row,button.mga-guide-subject,a.ma-simple-tile),html body #app[data-ma408] .screen :is(.ma-simple-subject-grid,.ma-simple-stack,.ma409-other)>button{grid-column:auto!important;grid-row:auto!important;min-height:56px!important;max-height:none!important;height:auto!important;box-sizing:border-box!important;min-width:0!important;padding:9px 3px!important;margin:0!important;background:transparent!important;background-image:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:8px!important;text-align:start!important;color:#17334f!important;font-size:13px!important;font-weight:600!important;white-space:normal!important;overflow-wrap:anywhere!important;border-bottom:1px solid #edf1f5!important}
html[data-mb-role] body #app[data-ma408].ma-student-bento .screen :is(.ma-simple-subject-grid,.ma-simple-stack)>:is(button.ma-simple-tile,button.ma-simple-row,button.mga-guide-subject,a.ma-simple-tile):first-of-type{grid-column:auto!important;min-height:56px!important}
html[data-mb-role] body #app[data-ma408].ma-student-bento .screen :is(.ma-simple-subject-grid,.ma-simple-stack) button svg,html body #app[data-ma408] .screen :is(.ma-simple-subject-grid,.ma-simple-stack) button svg{width:22px!important;height:22px!important;flex:none!important;max-width:22px!important;margin:0!important;padding:0!important;background:transparent!important;box-shadow:none!important;border:0!important;color:var(--ma409-color,#2563ab)!important;stroke:currentColor!important}
html body #app[data-ma408] .ma-simple-subject-grid button>span{min-width:0!important;white-space:normal!important;overflow-wrap:anywhere!important}
html body #app[data-ma408] .ma-simple-page{width:100%!important;min-width:0!important;background:#fff!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important}
html body #app[data-ma408] .ma409-other{margin:12px 0 0;padding:7px 0;border-top:1px solid #e5e7eb}#app[data-ma408] .ma409-other>summary{font-size:13px;color:#475569;cursor:pointer;min-height:36px;line-height:36px}#app[data-ma408] .ma409-other:not([open])>:not(summary){display:none!important}#app[data-ma408] .ma409-other[open] .ma-bento-student-class-panel{grid-template-columns:1fr;gap:4px}#app[data-ma408] .ma409-other[open] .ma-bento-student-class-panel button{min-height:44px!important}
@media(min-width:720px){html[data-mb-role] body #app[data-ma408].ma-student-bento .screen .ma-simple-subject-grid,html body #app[data-ma408] .screen .ma-simple-subject-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}}@media(min-width:1100px){html[data-mb-role] body #app[data-ma408].ma-student-bento .screen .ma-simple-subject-grid,html body #app[data-ma408] .screen .ma-simple-subject-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important}}
`;
 const style=el('style');style.id='ma408-learning-css';style.textContent=css+compact;document.head.append(style);
 function schedule(){if(queue)return;queue=true;requestAnimationFrame(()=>{queue=false;try{renderPanel()}catch(e){remove();console.warn('E02 V409',e?.message)}})}
 new MutationObserver(records=>{if(records.some(r=>r.type==='childList'||overridden.has(r.target)||unhidden.has(r.target)))schedule()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class','hidden']});document.addEventListener('click',e=>{if(!e.target.closest?.('.ma409-nav'))document.querySelectorAll('.ma409-nav[open]').forEach(n=>n.open=false);schedule()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){const d=document.querySelector('.ma409-nav[open]');if(d){d.open=false;d.querySelector('summary')?.focus()}}});window.addEventListener('pageshow',schedule);schedule();
})();
