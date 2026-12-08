(()=>{'use strict';document.addEventListener('click',function(e){try{if(typeof st==='undefined'||typeof homes==='undefined'||typeof go!=='function'||!st.user||st.pendingPasswordReset||st.busy||!homes[st.role]||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const el=e.target?.closest?.('a,button');if(!el||el.hasAttribute('download')||el.target==='_blank')return;const text=(el.getAttribute('aria-label')||el.textContent||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();let hit=el.dataset.egeHeader==='home'||el.dataset.to==='welcome'&&/accueil|home|retour|الرئيسية/.test(text)||/^(accueil|retour a mon espace|retour a l espace|mon accueil)$/.test(text);if(el.tagName==='A'){const u=new URL(el.href,location.href);if(u.origin===location.origin&&['/','/index.html','/app-2027.html'].includes(u.pathname)&&(/accueil|retour|home|mon espace|الرئيسية/.test(text)))hit=true;}if(!hit)return;e.preventDefault();e.stopImmediatePropagation();go(homes[st.role]);}catch(_){}} ,true);})();
(function lot100Home407(){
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
const hidden=new Map(),white=new Map(),moved=new Map();
function whiten(root,screen){
 const targets=new Set([document.documentElement,document.body,screen]);for(let n=root;n&&n!==document.body;n=n.parentElement)targets.add(n);
 for(const n of targets){if(!white.has(n))white.set(n,['background-color','background-image'].map(k=>[k,n.style.getPropertyValue(k),n.style.getPropertyPriority(k)]));for(const [k,v] of [['background-color','#ffffff'],['background-image','none']])if(n.style.getPropertyValue(k)!==(k==='background-color'?'rgb(255, 255, 255)':v)||n.style.getPropertyPriority(k)!=='important')n.style.setProperty(k,v,'important');}
}
function restoreWhite(){for(const [n,props] of white){for(const [k,v,p] of props){if(v)n.style.setProperty(k,v,p);else n.style.removeProperty(k)}}white.clear()}
function restoreServices(){for(const [n,m] of moved){if(m.parent.isConnected)m.parent.insertBefore(n,m.next?.parentNode===m.parent?m.next:null);else n.remove()}moved.clear()}
function moveServices(screen,shell){const slot=shell.querySelector('.ma404-services');if(!slot)return;for(const n of screen.querySelectorAll('.ma-bento-student-more')){if(slot.contains(n)||n.contains(shell))continue;moved.set(n,{parent:n.parentNode,next:n.nextSibling});slot.append(n)}}
function closeMenus(){document.querySelectorAll('.ma402-shell .ma402-disclosure[open]').forEach(n=>n.open=false)}
function group(nav,title){const g=el('section','ma404-group');g.append(el('h3','ma404-group-title',title));nav.append(g);return g}
const menuMeta={
 'student-guided':['S’entraîner pas à pas','Practice step by step','التدرب خطوة بخطوة','#2563ab','M13 2L4 14h7l-1 8 10-12h-7z'],
 'student-progress-hub':['Suivre mes résultats','Track my results','متابعة نتائجي','#14836b','M3 20h18M5 17v-5h3v5M11 17V8h3v9M17 17V3h3v14'],
 'student-learning':['Cours, fiches et documents','Courses and documents','الدروس والوثائق','#0284c7','M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5'],
 'student-favorites':['Retrouver mes contenus','Find saved content','المحتوى المحفوظ','#d97706','M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z'],
 'student-challenge':['Défis et classements','Challenges and rankings','التحديات والترتيب','#7c3aed','M8 3h8v5a4 4 0 0 1-8 0zM8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 12v5m-5 3h10'],
 'ads-directory':['Aide et accompagnement','Help and support','المساعدة والدعم','#14836b','M3 9l9-5 9 5-9 5zM6 11v6q6 5 12 0v-6M21 9v7'],
 'student-tools-hub':['Expérimenter et créer','Experiment and create','التجربة والإبداع','#0e7490','M9 3h6M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10'],
 'student-notices':['Mes alertes et messages','Alerts and messages','التنبيهات والرسائل','#475569','M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4'],
 'profile':['Mon compte et préférences','Account and preferences','حسابي وتفضيلاتي','#475569','M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2l2 3 4-1 1 4 3 2-2 3 1 4-4 1-3 4-3-2-4 1-1-4-4-2 2-3-1-4 4-1z'],
 'student-help':['Questions et assistance','Questions and support','الأسئلة والمساعدة','#475569','M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9 8a3 3 0 1 1 5 2c-2 1-2 2-2 4M12 17h.01'],
 purchase:['Gérer mes abonnements','Manage subscriptions','إدارة الاشتراكات','#2563ab','M3 5h18v14H3zM3 9h18M6 15h4'],
 language:['Français','English','العربية','#475569','M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20z'],
 logout:['Quitter mon compte','Leave my account','الخروج من حسابي','#b91c1c','M10 3H3v18h7M9 12h12m-5-5 5 5-5 5'],
 other:['','','','#475569','M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 11v6M12 7h.01']
};
function menuItem(label,description,color,path,action,main=false){const b=button('',action,'ma406-item'+(main?' ma406-main':''));b.style.setProperty('--ma406-color',color);const badge=el('span','ma406-icon');badge.append(glyph(path));const copy=el('span','ma406-copy');copy.append(el('strong','',label));if(description)copy.append(el('small','',description));const arrow=glyph('M9 5l7 7-7 7');arrow.classList.add('ma406-chevron');b.append(badge,copy,arrow);return b}
function navItem(r,action){const descriptions={ 'student-subjects':['Courses, exercises, revision','الدروس والتمارين والمراجعة'],'student-group':['Resources, assignments, results','الموارد والواجبات والنتائج'],'student-personal-hub':['Calculations, files and tools','الحسابات والملفات والأدوات'],'student-ege':['Dossier and progress','الملف والتقدم']};return menuItem(txt(r),tr(r[4],...descriptions[r[0]]),r[5],r[6],action,true)}
function quickItem(r,action){const m=menuMeta[r[0]]||menuMeta.other;return menuItem(txt(r),tr(m[0],m[1],m[2]),m[3],m[4],action)}
function progressModel(){try{if(st.draft&&typeof currentDoc==='function'&&currentDoc()?.owner_id===st.user.id&&window.MAEgeGPS?.model){const list=window.MAEgeGPS.model(st.draft);if(list.length)return {total:list.length,done:list.filter(x=>x.done).length}}}catch(_){}return null}
function avatarSource(header){const img=header?.querySelector('.ege-header-avatar img,.mb95-identity img,img.ege-header-avatar');return img?.getAttribute('src')||''}

// Smart Home V405: données existantes, lecture seule, cache mémoire lié à la session.
let homeOwner='',homeClient=null,homeEpoch=0,homePending=false,homeSnapshot=null,homeAt=0,homeVisible=false;
const arr=x=>Array.isArray(x)?x:[];
const stamp=x=>typeof x==='string'?Date.parse(x):NaN;
const clip=x=>String(x??'').trim().slice(0,160);
const plural=(n,fr1,fr2,en1,en2,ar)=>tr(n+' '+(n===1?fr1:fr2),n+' '+(n===1?en1:en2),n+' '+ar);
const nowDay=ms=>new Intl.DateTimeFormat(lang()==='ar'?'ar':lang()==='en'?'en-GB':'fr-FR',{timeZone:'Africa/Djibouti',day:'numeric',month:'short'}).format(new Date(ms));
function homeReset(drop=true){homeVisible=false;homeEpoch++;homePending=false;if(drop){homeOwner='';homeClient=null;homeSnapshot=null;homeAt=0}}
function activeHome(uid,db){return safe()&&st.screen==='student-home'&&st.user.id===uid&&st.db===db}
function localDue(uid,now){try{return arr(JSON.parse(localStorage.getItem('maw309:'+uid+':revisions')||'[]')).slice(0,100).filter(r=>r&&Number.isFinite(stamp(r.next))&&stamp(r.next)<=now&&clip(r.title)).sort((a,b)=>stamp(a.next)-stamp(b.next))}catch(_){return []}}
function workModel(data,uid,now){
 const shares=data?.shares,works=data?.works,catalogue=data?.catalogue,student=data?.student;
 const out=[];
 // Only label a shared subject as work due when a genuine deadline is supplied and own submission lookup succeeded.
 if(Array.isArray(shares)&&Array.isArray(works)){const sent=new Set(works.filter(w=>w.student_id===uid&&w.status!=='draft').map(w=>w.share_id));for(const r of shares){const due=stamp(r.due_at);if(!r.id||!Number.isFinite(due)||sent.has(r.id))continue;const exam=typeof MonBac!=='undefined'?arr(MonBac.state?.rows).find(e=>e.id===r.exam_id):null;out.push({id:'share:'+r.id,title:clip(exam?.title)||tr('Devoir reçu','Assigned work','واجب مستلم'),due,route:'student-homework'})}}
 if(Array.isArray(catalogue)&&Array.isArray(student?.submissions)){const sent=new Set(student.submissions.filter(w=>w.student_id===uid&&w.submitted_at).map(w=>w.resource_id));for(const r of catalogue){const due=stamp(r.due_at);if(r.kind!=='devoir'||r.accessible!==true||r.eligible!==true||!r.id||!Number.isFinite(due)||sent.has(r.id))continue;out.push({id:'resource:'+r.id,title:clip(r.title)||tr('Devoir','Assignment','واجب'),due,route:'student-learning'})}}
 return [...new Map(out.map(x=>[x.id,x])).values()].sort((a,b)=>a.due-b.due);
}
function recentResources(data,now){const level=p().study_level||p().academic_level,series=p().series||p().study_track;if(!level||!series)return [];return arr(data?.catalogue).filter(r=>r.accessible===true&&r.eligible===true&&r.academic_level===level&&r.series===series&&clip(r.title)&&Number.isFinite(stamp(r.created_at))&&stamp(r.created_at)<=now&&stamp(r.created_at)>=now-7*86400000).sort((a,b)=>stamp(b.created_at)-stamp(a.created_at))}
function incompleteAttempt(data,uid){const eligible=new Map(arr(data?.catalogue).filter(r=>r.accessible===true&&r.eligible===true).map(r=>[r.id,r]));return arr(data?.student?.attempts).filter(a=>a.student_id===uid&&Object.hasOwn(a,'finished_at')&&!a.finished_at&&a.started_at&&eligible.has(a.resource_id)).sort((a,b)=>stamp(b.started_at)-stamp(a.started_at))[0]}
const homeGlyphs={resume:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM10 8l6 4-6 4z',work:'M7 4H4v17h16V4h-3M8 3h8v4H8zM8 12h8M8 16h8',revision:'M9 4a3 3 0 0 0-5 3 4 4 0 0 0 0 7 3 3 0 0 0 5 5M15 4a3 3 0 0 1 5 3 4 4 0 0 1 0 7 3 3 0 0 1-5 5M12 3v18M7 10l2 2-2 3m10-5-2 2 2 3',notice:'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',resource:'M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3z',ege:'M3 9l9-5 9 5-9 5zM6 11v6q6 5 12 0v-6M21 9v7'};
function homeItems(uid,now=Date.now()){
 const data=homeOwner===uid?homeSnapshot:null,items=[];
 const add=(id,title,detail,route,color)=>{if(valid(route))items.push({id,title,detail,route,color})};
 const works=workModel(data,uid,now);if(works.length){const w=works[0];const overdue=w.due<now;add('work',plural(works.filter(x=>x.route===w.route).length,'devoir à rendre','devoirs à rendre','assignment due','assignments due','واجبات'),w.title+' · '+(overdue?tr('Échéance dépassée','Overdue','انتهى الموعد'):tr('À rendre le ','Due ','الموعد ')+nowDay(w.due)),w.route,'#b45309');const other=works.filter(x=>x.route!==w.route);if(other.length){const a=other[0];add('work',plural(other.length,'devoir à rendre','devoirs à rendre','assignment due','assignments due','واجبات'),a.title+' · '+(a.due<now?tr('Échéance dépassée','Overdue','انتهى الموعد'):tr('À rendre le ','Due ','الموعد ')+nowDay(a.due)),a.route,'#b45309')}}
 const attempt=incompleteAttempt(data,uid),resume=last();if(attempt)add('resume',tr('Reprendre mon travail','Resume my work','متابعة العمل'),clip(attempt.title)||tr('Activité commencée','Started activity','نشاط بدأته'),'student-learning','#2563ab');else if(resume)add('resume',tr('Reprendre mon travail','Resume my work','متابعة العمل'),txt(resume),resume[0],'#2563ab');
 const revisions=localDue(uid,now);if(revisions.length)add('revision',plural(revisions.length,'révision prévue','révisions prévues','revision due','revisions due','مراجعات'),clip(revisions[0].title)+' · '+tr('Sur cet appareil','On this device','على هذا الجهاز'),'student-progress-hub','#7c3aed');
 const unread=Number(data?.notices?.unread);if(Number.isInteger(unread)&&unread>0)add('notice',tr('Mes nouveautés','My updates','مستجداتي'),plural(unread,'notification non lue','notifications non lues','unread notification','unread notifications','إشعارات غير مقروءة'),'student-notices','#14836b');
 const resources=recentResources(data,now);if(resources.length)add('resource',plural(resources.length,'ressource récente','ressources récentes','recent resource','recent resources','موارد حديثة'),clip(resources[0].title),'student-learning','#2563ab');
 try{const doc=typeof currentDoc==='function'?currentDoc():null;if(valid('student-ege')&&st.draft&&doc?.owner_id===uid&&!doc.archived_at&&!doc.deleted_at&&!doc.suspended_at&&window.MAEgeGPS?.model){const next=arr(window.MAEgeGPS.model(st.draft)).find(x=>x.done===false&&clip(x.label));if(next)add('ege',tr('Mon prochain objectif EGE','My next EGE goal','هدفي التالي في EGE'),clip(next.label),'student-ege','#b45309')}}catch(_){}
 return items;
}
function homeMetrics416(shell,uid){const data=homeOwner===uid?homeSnapshot:null,items=[];const add=(n,f,e,a,route,color)=>{if(n!==null&&n!==undefined&&valid(route))items.push([String(n),tr(f,e,a),route,color])};if(Array.isArray(data?.catalogue))add(data.catalogue.filter(r=>r.accessible===true&&r.eligible===true).length,'Ressources accessibles','Accessible resources','موارد متاحة','student-learning','#1677c8');if(Array.isArray(data?.student?.attempts)){const rows=data.student.attempts.filter(a=>a.student_id===uid&&a.finished_at);add(rows.length,'Activités terminées','Completed activities','أنشطة مكتملة','student-progress','#00856e');const scored=rows.filter(a=>a.score!=null&&a.maximum>0&&a.score>=0&&a.score<=a.maximum);if(scored.length)add(Math.round(scored.reduce((s,a)=>s+100*a.score/a.maximum,0)/scored.length)+' %','Score moyen d’entraînement','Mean practice score','متوسط التدريب','student-progress','#7950c7')}add(localDue(uid,Date.now()).length,'Fiches à réviser','Cards due','بطاقات للمراجعة','student-progress-hub','#7950c7');if(data?.notices&&Number.isInteger(Number(data.notices.unread)))add(Number(data.notices.unread),'Notifications non lues','Unread notifications','إشعارات غير مقروءة','student-notices','#087e9c');if(Array.isArray(st.groups)&&Array.isArray(st.members)){const gids=new Set(st.members.filter(m=>m.student_id===uid).map(m=>m.group_id));add(st.groups.filter(g=>gids.has(g.id)&&g.active!==false&&!g.deleted_at&&!g.archived_at&&!g.suspended_at).length,'Classes actives','Active classes','صفوف نشطة','student-group','#00856e')}const model=progressModel();if(model?.total>0)add(Math.round(100*model.done/model.total)+' %','Progression EGE','EGE progress','تقدم الملف','student-ege','#b96500');const sig=JSON.stringify([uid,lang(),items]);let box=shell.querySelector('.ma416-home-metrics');if(box?.dataset.sig===sig)return;if(box)box.remove();box=el('section','ma416-home-metrics');box.dataset.sig=sig;for(const [n,label,route,color] of items){const b=button('',()=>{if(st.user?.id===uid&&valid(route))go(route)},'ma416-home-metric');b.style.setProperty('--ma416-accent',color);b.append(el('strong','',n),el('span','',label));box.append(b)}shell.querySelector('.ma404-identity')?.after(box)}
function paintHome(shell){if(!shell?.isConnected||!safe()||st.screen!=='student-home')return;const uid=st.user.id,items=homeItems(uid);homeMetrics416(shell,uid);const badge=shell.querySelector('.ma407-unread');if(badge){const n=homeOwner===uid?Number(homeSnapshot?.notices?.unread):0;const shown=Number.isInteger(n)&&n>0;const label=shown?String(n):'';if(badge.textContent!==label)badge.textContent=label;badge.hidden=!shown}const panel=shell.querySelector('.ma405-today');if(!panel)return;const sig=JSON.stringify([uid,lang(),items,homePending]);if(panel.dataset.sig===sig)return;panel.dataset.sig=sig;panel.replaceChildren();panel.hidden=items.length===0&&!homePending;if(panel.hidden)return;panel.append(el('h2','ma405-heading',tr('Mon travail aujourd’hui','My work today','عملي اليوم')));for(const r of items){const b=button('',()=>{if(st.user?.id!==uid||!valid(r.route))return;if(r.id==='revision'){openHomeReviews(uid);return}go(r.route)},'ma405-task');b.style.setProperty('--task-accent',r.color);const icon=glyph(homeGlyphs[r.id]);const copy=el('span','ma405-task-copy');copy.append(el('strong','',r.title),el('small','',r.detail));const arrow=glyph('M9 18l6-6-6-6');arrow.classList.add('ma405-arrow');b.append(icon,copy,arrow);panel.append(b)}if(homePending){const msg=el('p','ma405-loading',tr('Actualisation des activités…','Updating activities…','تحديث الأنشطة…'));msg.setAttribute('role','status');panel.append(msg)}}
function openHomeReviews(uid){if(st.user?.id!==uid||!safe()||st.screen!=='student-home')return;const d=el('dialog','ma405-review-dialog');d.setAttribute('aria-label',tr('Mes révisions prévues','My planned reviews','مراجعاتي المقررة'));const heading=el('h2','',tr('Mes révisions prévues','My planned reviews','مراجعاتي المقررة'));const close=el('button','','×');close.type='button';close.setAttribute('aria-label',tr('Fermer','Close','إغلاق'));close.onclick=()=>d.close();d.append(close,heading);for(const r of localDue(uid,Date.now())){const line=el('section');line.append(el('strong','',clip(r.title)),el('p','',clip(r.note)));d.append(line)}const link=el('button','',tr('Ouvrir ma progression','Open my progress','فتح تقدمي'));link.type='button';link.onclick=()=>{d.close();if(st.user?.id===uid&&safe()&&st.screen==='student-home'&&valid('student-progress-hub'))go('student-progress-hub')};d.append(link);document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});try{d.showModal()}catch(_){d.remove()}}
async function loadHome(shell){
 if(!safe()||st.screen!=='student-home')return;const uid=st.user.id,db=st.db;if(uid!==homeOwner||db!==homeClient){document.querySelectorAll('.ma405-review-dialog').forEach(n=>n.remove());homeReset();homeOwner=uid;homeClient=db}homeVisible=true;
 if(homePending||homeAt||!db?.auth?.getSession||!navigator.onLine||st.offlineSession){paintHome(shell);return}
 homePending=true;const seq=++homeEpoch;paintHome(shell);const live=()=>homeEpoch===seq&&homeVisible&&activeHome(uid,db);
 const checkSession=async()=>{const res=await db.auth.getSession();return !res.error&&res.data?.session?.user?.id===uid};
 const get=async fn=>{try{const r=await fn();return r?.error?null:r?.data??null}catch(_){return null}};
 try{if(!await checkSession()||!live())return;const [shares,works,catalogue,student,notices]=await Promise.all([
 get(()=>db.rpc('mon_bac_my_shares')),
 get(()=>db.from('mon_bac_work_submissions').select('share_id,student_id,status,submitted_at').eq('student_id',uid)),
 get(()=>db.rpc('mon_bac_learning',{p_action:'catalogue',p_data:{}})),
 get(()=>db.rpc('mon_bac_learning',{p_action:'student_data',p_data:{}})),
 get(()=>db.rpc('mon_bac_push',{action:'inbox',d:{}}))]);
 if(!live()||!await checkSession()||!live())return;
 homeSnapshot={shares,works,catalogue,student,notices};homeAt=Date.now();
 }catch(_){}finally{if(homeEpoch===seq){homePending=false;homeAt=Date.now();if(live())paintHome(document.querySelector('#app .ma402-shell'))}}
}

const grids='.ma-bento-student-home-grid,.ma-simple-home-grid,.mb-tiles,.mbed-grid';
function restore(n){const prior=hidden.get(n);if(!prior)return;if(prior.value)n.style.setProperty('display',prior.value,prior.priority);else n.style.removeProperty('display');hidden.delete(n)}
function suppress(root,screen,shell){
 const targets=new Set([...screen.querySelectorAll(grids+',.ma-bento-student-greeting,.ma-bento-learning-banner'),...root.querySelectorAll('.bottomnav')]);
 if(root.dataset.ma402Account!=='open')root.querySelectorAll('.app-header').forEach(n=>targets.add(n));
 for(const n of targets){if(n===shell||n.contains(shell)||shell.contains(n)||n.matches('[data-ege-ad-slot],.mb72-ad'))targets.delete(n)}
 for(const n of hidden.keys())if(!targets.has(n))restore(n);
 for(const n of targets){if(!hidden.has(n))hidden.set(n,{value:n.style.getPropertyValue('display'),priority:n.style.getPropertyPriority('display')});if(n.style.getPropertyValue('display')!=='none'||n.style.getPropertyPriority('display')!=='important')n.style.setProperty('display','none','important')}
}
function clean(root){restoreServices();restoreWhite();for(const n of hidden.keys())restore(n);if(!root)return;delete root.dataset.ma402Home;delete root.dataset.ma402Account;root.querySelectorAll('.ma402-shell').forEach(n=>n.remove());oldGrid=oldHeader=null}
function build(root,screen,grid,header){
 const shell=el('section','ma402-shell');const top=el('div','ma402-top');const menu=el('details','ma402-disclosure'),more=el('details','ma402-disclosure ma402-more');
 const summary=el('summary');summary.setAttribute('aria-label',tr('Menu principal','Main menu','القائمة الرئيسية'));summary.append(el('span','ma402-lines'));menu.append(summary);
 const dot=el('summary','','⋮');dot.setAttribute('aria-label',tr('Autres actions','Other actions','خيارات أخرى'));more.append(dot);
 const nav=el('nav','ma402-menu'),options=el('nav','ma402-menu');
 const close=()=>{menu.open=false;more.open=false};
 const navTitle=el('div','ma404-drawer-title');navTitle.append(el('strong','','MonAvenir'),button('×',close,'ma404-close'));nav.append(navTitle);
 const home=menuItem(tr('Accueil','Home','الرئيسية'),'', '#17334f','M3 10l9-7 9 7v10h-6v-7H9v7H3z',close);home.classList.add('ma407-active');home.setAttribute('aria-current','page');nav.append(home);
 const workspace=group(nav,tr('Espaces de travail','Workspaces','مساحات العمل'));
 for(const r of rows.filter(r=>valid(r[0])))workspace.append(menuItem(txt(r),'',r[5],r[6],()=>{close();go(r[0])},true));
 const services=group(nav,tr('Services','Services','الخدمات'));
 const addRoute=(target,id)=>{const r=extra.find(x=>x[0]===id),m=menuMeta[id];if(r&&valid(id))target.append(menuItem(txt(r),'',m[3],m[4],()=>{close();go(id)}))};
 for(const id of ['student-challenge','ads-directory'])addRoute(services,id);
 // Transitional access until E02–E04 are refactored. Preserve every existing route.
 const quick=el('details','ma407-quick');const quickSummary=el('summary','',tr('Raccourcis de travail','Work shortcuts','اختصارات العمل'));quick.append(quickSummary);
 for(const id of ['student-guided','student-progress-hub','student-learning','student-favorites','student-tools-hub'])addRoute(quick,id);if(quick.children.length>1)nav.append(quick);
 const seen=new Set([...rows,...extra].map(r=>r[0])),labels=new Set(),purchases=[];const other=el('div','ma404-services'),otherDetails=el('details','ma406-other');const otherSummary=el('summary');const otherLabel=tr('Autres informations','Other information','معلومات أخرى');const otherMeta=menuMeta.other;otherSummary.append(glyph(otherMeta[4]),el('span','',otherLabel),glyph('M9 5l7 7-7 7'));otherDetails.append(otherSummary,other);
 for(const n of new Set([...screen.querySelectorAll(grids)].flatMap(g=>[...g.querySelectorAll('button,a[href]')]))){const route=n.dataset.to;if(route&&seen.has(route))continue;const label=(n.getAttribute('aria-label')||n.querySelector('.ma-bento-student-copy>span,strong,:scope > span')?.textContent||n.textContent||'').trim().replace(/\s+/g,' ');if(!label||labels.has(label))continue;labels.add(label);const purchase=/achat|abonnement|purchase|subscription|اشتراك/i.test(label),m=purchase?menuMeta.purchase:menuMeta.other;const item=menuItem(label,'',m[3],m[4],()=>{close();if(n.isConnected)n.click()});if(purchase)purchases.push(item);else other.append(item)}
 // Secondary actions in the requested order, without descriptions or category titles.
 addRoute(options,'student-notices');const notice=options.lastElementChild;if(notice&&valid('student-notices')){const n=el('span','ma407-unread');n.hidden=true;notice.append(n);}
 addRoute(options,'profile');
 if(header){const m=menuMeta.language;const language=el('details','ma406-language'),summary=el('summary');summary.append(glyph(m[4]),el('span','ma407-language-label',tr('Langue','Language','اللغة')),el('span','ma407-language-code',lang().toUpperCase()),glyph('M9 5l7 7-7 7'));language.append(summary);if(typeof window.MBLang?.set==='function'){for(const [code,label] of [['fr','Français'],['en','English'],['ar','العربية']]){const b=button(label,()=>{close();window.MBLang.set(code);schedule()});if(lang()===code)b.setAttribute('aria-current','true');language.append(b)}}else{language.append(button(tr('Commandes du compte / langue','Account controls / language','إعدادات الحساب واللغة'),()=>{close();if(root.dataset.ma402Account==='open')delete root.dataset.ma402Account;else root.dataset.ma402Account='open';suppress(root,screen,shell)}))}options.append(language)}
 for(const item of purchases)options.append(item);
 addRoute(options,'student-help');options.append(otherDetails);
 const logout=header?.querySelector('[data-ege-header="logout"],.mb97-logout');if(logout){const m=menuMeta.logout;options.append(el('hr','ma406-divider'),menuItem(tr('Se déconnecter','Sign out','تسجيل الخروج'),'',m[3],m[4],()=>{close();logout.click()}));options.lastElementChild.classList.add('ma407-logout')}
 if(valid('profile')){const footer=button('',()=>{close();go('profile')},'ma407-profile');const image=avatarSource(header);const nm=String(p().full_name||st.user?.user_metadata?.full_name||'').trim();const av=el('span','ma407-avatar',nm.charAt(0).toUpperCase()||'•');if(image){const im=el('img');im.src=image;im.alt='';im.onerror=()=>im.remove();av.append(im)}const info=el('span','ma407-profile-copy');info.append(el('strong','',nm||tr('Mon profil','My profile','ملفي')),el('small','',[p().study_level||p().academic_level,p().series||p().study_track].filter(Boolean).join(' · ')));footer.append(av,info,glyph('M9 9l3-3 3 3m-6 6 3 3 3-3'));nav.append(footer)}
 menu.append(nav);more.append(options);menu.ontoggle=()=>{if(menu.open)more.open=false};more.ontoggle=()=>{if(more.open){menu.open=false;const badge=options.querySelector('.ma407-unread');if(badge){const n=homeOwner===st.user.id?Number(homeSnapshot?.notices?.unread):0;badge.hidden=!(Number.isInteger(n)&&n>0);badge.textContent=badge.hidden?'':String(n)}}else options.querySelectorAll('details[open]').forEach(n=>n.open=false)};top.append(menu,el('strong','ma402-brand','MonAvenir'),more);shell.append(top);
 const name=String(p().full_name||st.user?.user_metadata?.full_name||'').trim().split(/\s+/)[0];const greet=el('h1','ma402-greet',tr('Bonjour','Hello','مرحبًا')+(name?', '+name:''));const identity=el('div','ma404-identity'),copy=el('div');copy.append(greet,el('p','ma402-meta',[p().study_level||p().academic_level,p().series||p().study_track,p().school||p().establishment].filter(Boolean).join(' · ')));identity.append(copy);const avatar=avatarSource(header);if(avatar&&valid('profile')){const b=button('',()=>go('profile'),'ma404-avatar');b.setAttribute('aria-label',tr('Mon profil','My profile','ملفي الشخصي'));const im=el('img');im.src=avatar;im.alt='';im.onerror=()=>b.remove();b.append(im);identity.append(b)}shell.append(identity);
 
 const main=el('div','ma402-grid');for(const r of rows.filter(r=>valid(r[0]))){const b=button('',()=>go(r[0]),'ma402-link');b.style.color=r[5];b.append(glyph(r[6]),el('strong','',txt(r)));if(lang()==='fr')b.append(el('small','',r[4]));if(r[0]==='student-ege'){const model=progressModel();if(model){const wrap=el('div','ma404-progress'),progress=el('progress');progress.max=model.total;progress.value=model.done;progress.setAttribute('aria-label',tr('Progression EGE','EGE progress','تقدم الملف'));wrap.append(progress,el('span','',Math.round(model.done/model.total*100)+' %'));b.append(wrap)}}main.append(b)}shell.append(main);
 const shortcuts=el('div','ma402-shortcuts');for(const r of extra.slice(1,3).filter(r=>valid(r[0]))){const b=button('',()=>go(r[0]));b.style.setProperty('--ma404-shortcut',r[0]==='student-challenge'?'#7c3aed':'#14836b');b.append(glyph(r[0]==='student-challenge'?'M8 3h8v5a4 4 0 0 1-8 0zM8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 12v5m-5 3h10M8 17h8':'M3 20v-3c0-4 8-4 8 0v3m2 0v-3c0-4 8-4 8 0v3M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6m10 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6'),el('span','',txt(r)));shortcuts.append(b)}shell.append(shortcuts);const today=el('section','ma405-today');today.hidden=true;shell.append(today);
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

html body #app[data-ma402-home="1"] .screen{padding:8px 14px 14px!important;max-width:960px!important}
#app[data-ma402-home="1"] .ma402-top{margin-bottom:8px}
#app[data-ma402-home="1"] .ma404-identity{display:flex;justify-content:space-between;align-items:center;gap:8px}
#app[data-ma402-home="1"] .ma404-identity>div{min-width:0}
#app[data-ma402-home="1"] .ma404-avatar{width:38px;height:38px;min-height:38px!important;flex:0 0 38px;padding:0!important;margin:0!important}
#app[data-ma402-home="1"] .ma404-avatar img{width:38px;height:38px;object-fit:cover;border-radius:50%;display:block}
#app[data-ma402-home="1"] .ma402-grid{gap:6px 12px;margin:8px 0 10px}
#app[data-ma402-home="1"] .ma402-grid .ma402-link{min-height:96px!important;gap:5px!important;justify-content:flex-start!important;padding:10px 4px!important}
#app[data-ma402-home="1"] .ma404-progress{display:flex;align-items:center;justify-content:center;gap:6px;font-size:11px;color:#b45309}
#app[data-ma402-home="1"] .ma404-progress progress{width:60px!important;margin:0!important}
#app[data-ma402-home="1"] .ma402-shortcuts{border-top:1px solid #edf0f3;padding:10px 0 0;gap:24px}
#app[data-ma402-home="1"] .ma402-shortcuts button{display:flex!important;flex-direction:column;align-items:center;gap:5px;color:var(--ma404-shortcut,#475569)!important;min-height:50px!important}
#app[data-ma402-home="1"] .ma402-shortcuts svg{width:22px;height:22px;stroke:currentColor}
#app[data-ma402-home="1"] .ma402-disclosure[open]::before{content:"";position:fixed;inset:0;background:#17334f25;z-index:9998}
#app[data-ma402-home="1"] .ma402-menu{position:fixed!important;top:0!important;bottom:0!important;inset-inline-start:0!important;inset-inline-end:auto!important;width:min(310px,86vw)!important;max-width:86vw!important;max-height:100dvh!important;height:100dvh!important;box-sizing:border-box;z-index:9999!important;background:#fff!important;border:0!important;padding:14px!important;overflow:auto!important;overscroll-behavior:contain;box-shadow:0 0 20px #17334f14}
#app[data-ma402-home="1"] .ma402-more .ma402-menu{inset-inline-start:auto!important;inset-inline-end:0!important}
#app[data-ma402-home="1"] .ma404-drawer-title{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px;margin-bottom:10px;color:#17334f}
#app[data-ma402-home="1"] .ma404-drawer-title .ma404-close{width:44px!important;flex:none;font-size:24px!important;text-align:center!important}
#app[data-ma402-home="1"] .ma402-menu>button{display:flex!important;align-items:center;gap:10px;color:var(--ma404-accent,#17334f)!important}
#app[data-ma402-home="1"] .ma402-menu>button svg{width:23px;height:23px;flex:none}
#app[data-ma402-home="1"] .ma404-group{margin:6px 0 10px;padding:0 0 6px;border-bottom:1px solid #edf0f3}
#app[data-ma402-home="1"] .ma404-group-title{font-size:11px!important;color:#64748b!important;font-weight:650;text-transform:uppercase;margin:6px 0 0!important;letter-spacing:.03em}
#app[data-ma402-home="1"] .ma404-group button{min-height:40px!important;padding:6px!important}
#app[data-ma402-home="1"] .ma404-services .ma-bento-student-more{padding:0!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:#fff!important}
#app[data-ma402-home="1"] .ma404-services .ma-bento-student-more>summary{display:block!important;padding:8px 6px!important;width:auto!important;height:auto!important;font-size:14px!important;color:#17334f!important}

#app[data-ma402-home="1"] .ma405-today{border-top:1px solid #edf0f3;margin:8px 0 0;padding:11px 0 2px}
#app[data-ma402-home="1"] .ma405-today[hidden]{display:none!important}
#app[data-ma402-home="1"] .ma405-heading{font-size:16px!important;font-weight:700!important;color:#17334f!important;margin:0 0 5px!important;line-height:1.4!important}
#app[data-ma402-home="1"] .ma405-task{display:flex!important;align-items:center;gap:11px;width:100%;text-align:start!important;min-height:53px!important;padding:7px 2px!important;margin:0!important}
#app[data-ma402-home="1"] .ma405-task>svg{width:24px;height:24px;flex:none;color:var(--task-accent)!important}
#app[data-ma402-home="1"] .ma405-task-copy{display:flex;flex-direction:column;gap:3px;flex:1;min-width:0}
#app[data-ma402-home="1"] .ma405-task-copy strong{font-size:14px!important;color:#17334f!important;line-height:1.3!important}
#app[data-ma402-home="1"] .ma405-task-copy small{font-size:11.5px!important;color:#64748b!important;line-height:1.35!important;overflow-wrap:anywhere}
#app[data-ma402-home="1"] .ma405-task .ma405-arrow{width:16px;height:16px;color:#8492a6!important}
#app[data-ma402-home="1"] .ma405-loading{font-size:11px!important;color:#64748b!important;margin:5px 0!important}
.ma405-review-dialog{border:1px solid #e5e7eb;border-radius:12px;padding:16px;max-width:min(88vw,540px);max-height:80dvh;overflow:auto;background:white;color:#17334f}.ma405-review-dialog>button:first-child{float:inline-end}.ma405-review-dialog section{border-bottom:1px solid #edf0f3;padding:8px 0}

#app[data-ma402-home="1"] .ma402-disclosure[open]::before{background:#172b4845!important}
#app[data-ma402-home="1"] .ma402-menu{width:min(330px,84vw)!important;max-width:84vw!important;border-radius:0 16px 16px 0!important;padding:14px 14px 20px!important;box-shadow:0 8px 36px #172b4829!important;scrollbar-width:thin!important}
#app[data-ma402-home="1"] .ma402-more .ma402-menu{top:8px!important;bottom:auto!important;inset-inline-end:8px!important;width:min(345px,calc(100vw - 24px))!important;max-width:calc(100vw - 24px)!important;height:auto!important;max-height:calc(100dvh - 16px)!important;border-radius:16px!important;padding:9px 12px 10px!important}
#app[data-ma402-home="1"] .ma404-drawer-title{position:sticky;top:0;z-index:1;background:#fff;margin:0 0 8px!important;min-height:42px!important;align-items:center}
#app[data-ma402-home="1"] .ma404-drawer-title strong{font-size:19px!important;font-weight:750!important}
#app[data-ma402-home="1"] .ma402-more .ma404-drawer-title strong{font-size:17px!important}
#app[data-ma402-home="1"] .ma402-menu .ma406-item{display:flex!important;align-items:center!important;gap:10px!important;width:100%!important;text-align:start!important;color:#17334f!important;min-height:44px!important;padding:4px 2px!important;margin:0!important;border-radius:9px!important}
#app[data-ma402-home="1"] .ma402-menu .ma406-main{min-height:69px!important;padding:7px 2px!important}
#app[data-ma402-home="1"] .ma406-icon{display:flex;align-items:center;justify-content:center;width:27px;height:32px;flex:0 0 27px;color:var(--ma406-color)}
#app[data-ma402-home="1"] .ma406-main .ma406-icon{width:44px;height:44px;flex-basis:44px;border-radius:12px;background:color-mix(in srgb,var(--ma406-color) 10%,white)}
#app[data-ma402-home="1"] .ma406-icon svg{width:23px!important;height:23px!important;flex:none;color:inherit!important}
#app[data-ma402-home="1"] .ma406-main .ma406-icon svg{width:28px!important;height:28px!important}
#app[data-ma402-home="1"] .ma406-copy{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1;align-items:flex-start}
#app[data-ma402-home="1"] .ma406-copy strong{font-size:13px!important;font-weight:650!important;line-height:1.22!important;color:#172b48!important}
#app[data-ma402-home="1"] .ma406-main .ma406-copy strong{font-size:17px!important;color:var(--ma406-color)!important}
#app[data-ma402-home="1"] .ma406-copy small{font-size:11px!important;line-height:1.25!important;color:#526174!important;white-space:normal!important}
#app[data-ma402-home="1"] .ma406-chevron{width:15px!important;height:15px!important;flex:0 0 15px!important;color:#64748b!important}
#app[data-ma402-home="1"] .ma404-group{margin:2px 0 5px!important;padding:0 0 4px!important}
#app[data-ma402-home="1"] .ma404-group-title{font-size:10.5px!important;letter-spacing:.06em!important;margin:5px 0 2px!important;color:#526174!important}
#app[data-ma402-home="1"] .ma406-divider{border:0;border-top:1px solid #e2e8f0;margin:12px 0 6px}
#app[data-ma402-home="1"] .ma406-language>summary,#app[data-ma402-home="1"] .ma406-other>summary{display:flex!important;align-items:center!important;justify-content:flex-start!important;width:100%!important;height:auto!important;min-height:44px!important;gap:10px!important;padding:4px 2px!important;font-size:13px!important;box-sizing:border-box!important;color:#172b48!important}
#app[data-ma402-home="1"] .ma406-language>summary>svg,#app[data-ma402-home="1"] .ma406-other>summary>svg{width:23px;height:23px;flex:none;color:#526174}
#app[data-ma402-home="1"] .ma406-language>summary>svg:last-child,#app[data-ma402-home="1"] .ma406-other>summary>svg:last-child{width:15px;height:15px}
#app[data-ma402-home="1"] .ma406-other>summary{background:#f1f4f7;border-radius:9px;padding:6px!important;font-weight:650}
#app[data-ma402-home="1"] .ma406-other>summary>span{flex:1;min-width:0}
#app[data-ma402-home="1"] .ma406-language button{padding-inline-start:38px!important;min-height:40px!important}
#app[data-ma402-home="1"] .ma406-language button[aria-current=true]{font-weight:700!important;color:#2563ab!important}
@media(hover:hover){#app[data-ma402-home="1"] .ma402-menu .ma406-item:hover{background:#f1f4f7!important}}

/* V407 — compact contextual menu; no full-height overlay. */
#app[data-ma402-home="1"] .ma402-more[open]::before{display:none!important;content:none!important}
#app[data-ma402-home="1"] .ma402-more .ma402-menu{position:absolute!important;top:calc(100% + 4px)!important;bottom:auto!important;inset-inline-start:auto!important;inset-inline-end:0!important;width:min(280px,calc(100vw - 36px))!important;min-width:0!important;max-width:280px!important;height:auto!important;max-height:min(55dvh,calc(100dvh - 100px))!important;z-index:10001!important;padding:6px!important;border:1px solid #e2e8f0!important;border-radius:14px!important;box-shadow:0 8px 24px #172b4820!important;overflow:auto!important;overscroll-behavior:contain!important}
#app[data-ma402-home="1"] .ma402-more .ma406-item{min-height:38px!important;padding:5px 6px!important;gap:8px!important}
#app[data-ma402-home="1"] .ma402-more .ma406-icon{width:21px;height:22px;flex-basis:21px}
#app[data-ma402-home="1"] .ma402-more .ma406-icon svg{width:19px!important;height:19px!important}
#app[data-ma402-home="1"] .ma402-more .ma406-chevron{display:none!important}
#app[data-ma402-home="1"] .ma402-more .ma406-copy strong{font-size:13px!important;font-weight:500!important;line-height:1.3!important}
#app[data-ma402-home="1"] .ma402-more :is(.ma406-language,.ma406-other)>summary{min-height:38px!important;padding:5px 6px!important;gap:8px!important;background:none!important;font-weight:500!important}
#app[data-ma402-home="1"] .ma402-more :is(.ma406-language,.ma406-other)>summary>svg{width:19px;height:19px}
#app[data-ma402-home="1"] .ma407-language-label{flex:1}.ma407-language-code,.ma407-unread{font-size:11px;color:#64748b;flex:none}.ma407-unread[hidden]{display:none!important}
#app[data-ma402-home="1"] .ma402-more .ma407-logout strong{color:#b91c1c!important}
#app[data-ma402-home="1"] .ma402-more .ma406-divider{margin:3px 2px!important}
#app[data-ma402-home="1"] .ma402-disclosure:not(.ma402-more) .ma402-menu{display:flex;flex-direction:column;gap:3px;padding:14px 12px!important}
#app[data-ma402-home="1"] .ma402-disclosure:not(.ma402-more) .ma404-group{margin:5px 0!important;padding:0 0 5px!important}
#app[data-ma402-home="1"] .ma402-disclosure:not(.ma402-more) .ma406-item{min-height:44px!important;padding:6px!important;gap:10px!important}
#app[data-ma402-home="1"] .ma402-disclosure:not(.ma402-more) .ma406-main .ma406-icon{width:27px;height:28px;flex-basis:27px;background:none;border-radius:0}
#app[data-ma402-home="1"] .ma402-disclosure:not(.ma402-more) .ma406-main .ma406-icon svg{width:23px!important;height:23px!important}
#app[data-ma402-home="1"] .ma402-disclosure:not(.ma402-more) .ma406-main .ma406-copy strong{font-size:14px!important;font-weight:550!important}
#app[data-ma402-home="1"] .ma402-menu .ma407-active{background:#f1f5f9!important}
#app[data-ma402-home="1"] .ma407-quick>summary{display:flex!important;width:100%!important;justify-content:flex-start!important;height:auto!important;min-height:44px!important;font-size:13px!important;padding:5px 6px!important;box-sizing:border-box;color:#475569!important}
#app[data-ma402-home="1"] .ma402-menu .ma407-profile{display:flex!important;align-items:center;gap:9px;margin-top:auto!important;border-top:1px solid #e2e8f0!important;padding:12px 4px 3px!important;text-align:start;width:100%}
#app[data-ma402-home="1"] .ma407-avatar{position:relative;width:36px;height:36px;border-radius:50%;background:#e8eef4;display:grid;place-items:center;flex:none;overflow:hidden;color:#17334f}
#app[data-ma402-home="1"] .ma407-avatar img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#app[data-ma402-home="1"] .ma407-profile-copy{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.ma407-profile-copy strong{font-size:13px;overflow-wrap:anywhere}.ma407-profile-copy small{font-size:11px;color:#64748b}
#app[data-ma402-home="1"] .ma407-profile>svg{width:17px;height:17px;flex:none;color:#64748b}
`;
const style=el('style');style.id='ma402-css';style.textContent=css;document.head.append(style);
function run(){const root=document.getElementById('app');if(!root)return;if(!safe()){homeReset();document.querySelectorAll('.ma405-review-dialog').forEach(n=>n.remove());clean(root);return}if(st.screen!=='student-home'){remember();if(homeVisible){homeReset(false);homeAt=0;homeSnapshot=null}document.querySelectorAll('.ma405-review-dialog').forEach(n=>n.remove());clean(root);return}const screen=root.querySelector('.screen'),grid=screen?.querySelector('.ma-bento-student-home-grid'),header=root.querySelector('.app-header');if(!grid||!screen||!rows.slice(0,3).every(r=>valid(r[0]))){clean(root);return}const m=progressModel();const sig=[st.user.id,lang(),valid('student-ege'),last()?.[0]||'',m?.done,m?.total,avatarSource(header),p().full_name].join('|');const existing=screen.querySelector('.ma402-shell');if(oldGrid===grid&&oldHeader===header&&existing?.dataset.sig===sig){suppress(root,screen,existing);whiten(root,screen);moveServices(screen,existing);loadHome(existing);return;}clean(root);const shell=build(root,screen,grid,header);shell.dataset.sig=sig;oldGrid=grid;oldHeader=header;root.dataset.ma402Home='1';suppress(root,screen,shell);whiten(root,screen);moveServices(screen,shell);loadHome(shell)}
function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;try{run()}catch(e){clean(document.getElementById('app'));console.warn('E01 V407',e?.message)}})}
new MutationObserver(records=>{if(records.some(r=>r.type==='childList'||hidden.has(r.target)||white.has(r.target)))schedule()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class']});document.addEventListener('click',e=>{if(!e.target.closest?.('.ma402-disclosure'))closeMenus();schedule()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){const open=document.querySelector('.ma402-shell .ma402-disclosure[open]');closeMenus();open?.querySelector(':scope > summary')?.focus()}});window.addEventListener('pageshow',schedule);schedule();
})();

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
(function lot100Learning415(){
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
 const desktop=matchMedia('(min-width:1024px) and (hover:hover) and (pointer:fine)');
 const palette=[['gestion financiere','#1677c8','#e7eff6'],['mercatique','#c44375','#f6e9ed'],['management','#00856e','#e5f0ed'],['economie droit','#b96500','#f5eee2'],['mathematiques','#7950c7','#eee9f6'],['anglais','#087e9c','#e6f0f3'],['arabe','#a36c06','#f5f0e5'],['francais','#cf5944','#f6ebe5'],['histoire geographie','#168349','#e7eee8'],['philosophie','#9333b8','#eeeaf3']];
 const desktopColors=['#1677C8','#00856E','#7950C7','#B96500'];
 let vision415=null;
 function freshModel415(data,now){
 const arr=x=>Array.isArray(x)?x:[];
 const score=(a,b)=>a!=null&&b!=null&&a!==''&&b!==''&&Number.isFinite(Number(a))&&Number.isFinite(Number(b))&&Number(b)>0&&Number(a)>=0&&Number(a)<=Number(b)?100*Number(a)/Number(b):null;
 const byId=xs=>[...new Map(xs.filter(x=>x&&x.id).map(x=>[x.id,x])).values()];
 const exercises=data.exercises===null?null:byId(arr(data.exercises).filter(x=>x.accessible===true));
 const catalogue=data.catalogue===null?null:byId(arr(data.catalogue).filter(x=>x.accessible===true&&x.eligible!==false));
 const attempts=data.student===null?null:byId(arr(data.student?.attempts));
 const corrected=exercises?.filter(x=>x.attempt?.status==='graded'&&score(x.attempt.score,x.attempt.total)!==null)||[];
 const pending=exercises?.filter(x=>x.attempt?.status==='review')||[];
 const finished=attempts?.filter(a=>Number.isFinite(Date.parse(a.finished_at))&&score(a.score,a.maximum)!==null)||[];
 const avg=xs=>xs.length?Math.round(xs.reduce((s,x)=>s+x,0)/xs.length):null;
 const days=Array.from({length:7},(_,i)=>new Date(now-(6-i)*86400000).toISOString().slice(0,10));
 const completed=attempts?.filter(a=>Number.isFinite(Date.parse(a.finished_at)))||[];
 const weekly=days.map(day=>({day,n:completed.filter(a=>new Date(a.finished_at).toISOString().slice(0,10)===day).length}));
 const timeline=[...finished].sort((a,b)=>Date.parse(a.finished_at)-Date.parse(b.finished_at)).slice(-12).map(a=>({date:a.finished_at,value:Math.round(score(a.score,a.maximum))}));
 const resourceMap=new Map((catalogue||[]).map(a=>[a.id,a]));
 const ongoing=(attempts||[]).filter(a=>!a.finished_at&&resourceMap.has(a.resource_id)).sort((a,b)=>Date.parse(b.started_at)-Date.parse(a.started_at));
 return {exercises,catalogue,attempts,corrected,pending,finished,average:avg(corrected.map(x=>score(x.attempt.score,x.attempt.total))),resourceAverage:avg(finished.map(a=>score(a.score,a.maximum))),weekly,timeline,ongoing,examCount:data.exams===null?null:new Set(arr(data.exams).filter(x=>x.exam_id&&['sujet','corrige'].includes(x.last_kind)).map(x=>x.exam_id)).size};
}
 function freshDesktop415(root,x){
 const page=x.page;
 if(!desktop.matches||!active(x.who))return;
 const key=x.who,db=st.db;
 if(!vision415||vision415.who!==key||vision415.db!==db)vision415={who:key,db,data:null,pending:false,at:0};
 const v=vision415;
 const live=()=>vision415===v&&desktop.matches&&active(key)&&st.db===db;
 const load=async()=>{
  if(v.pending||!db?.auth?.getSession||!navigator.onLine||st.offlineSession)return;
  v.pending=true;
  const ok=async()=>{const r=await db.auth.getSession();return !r.error&&r.data?.session?.user?.id===key};
  const get=async fn=>{try{const r=await fn();return r?.error?null:r?.data??null}catch{return null}};
  try{
   if(!await ok()){v.data=null;return}if(!live())return;
   const [exercises,catalogue,student,exams]=await Promise.all([
    get(()=>db.rpc('mon_bac_interactive',{p_action:'list',p_data:{}})),
    get(()=>db.rpc('mon_bac_learning',{p_action:'catalogue',p_data:{}})),
    get(()=>db.rpc('mon_bac_learning',{p_action:'student_data',p_data:{}})),
    get(()=>db.from('mon_bac_exam_progress').select('exam_id,last_kind,updated_at').eq('user_id',key).limit(300))
   ]);
   if(!live())return;if(!await ok()){v.data=null;return}if(!live())return;
   v.data={exercises:Array.isArray(exercises)?exercises:null,catalogue:Array.isArray(catalogue)?catalogue:null,student:student&&Array.isArray(student.attempts)?{attempts:student.attempts}:null,exams:Array.isArray(exams)?exams:null};
  }catch{}finally{v.pending=false;v.at=Date.now();if(live())schedule()}
 };
 if(!v.pending&&(!v.at||Date.now()-v.at>120000))void load();
 const m=freshModel415(v.data||{exercises:null,catalogue:null,student:null,exams:null},Date.now());
 const nodes=[...(x.grid?.querySelectorAll('[data-ma-subject],[data-ma-guided-subject]')||[])];
 const recent=desktopRecent(),due=readReviews().filter(a=>M.reviewDue(a,Date.now()));
 if(x.grid&&x.route==='student-subjects'&&tab!=='revision'){page.dataset.ma415Layout='split';x.grid.dataset.ma415Subjects='1'}else{delete page.dataset.ma415Layout;if(x.grid)delete x.grid.dataset.ma415Subjects;}
 const sig=JSON.stringify([key,language(),tab,x.route,nodes.map(n=>n.textContent.trim()),recent,due.map(a=>[a.id,a.title]),v.at,v.pending,navigator.onLine,!!st.offlineSession,m.average,m.weekly]);
 let box=page.querySelector('.ma415-vision'),strip=page.querySelector('.ma415-kpis');
 if(box?.dataset.sig===sig&&strip?.dataset.sig===sig)return;
 if(box)box.remove();if(strip)strip.remove();
 const T=(f,e,a)=>tr(f,e,a);
 const E=(t,c,txt)=>{const n=el(t,txt);n.className=c;return n};
 const goTab=t=>{if(!live())return;tab=t;saveTab();if(x.route==='student-guided'||x.route==='student-progress-hub'){nav('student-subjects');return}query='';x.field.value='';apply(true)};
 const link=(label,fn)=>button(label,()=>{if(live())fn()});
 strip=E('section','ma415-kpis');strip.dataset.sig=sig;
 const metrics=[];
 if(nodes.length&&x.route==='student-subjects')metrics.push([nodes.length,T('Matières','Subjects','المواد'),'#1677c8',()=>goTab('courses')]);
 if(m.exercises!==null){metrics.push([m.corrected.length,T('Exercices corrigés','Graded exercises','تمارين مصححة'),'#00856e',()=>goTab('exercises')]);if(m.average!==null)metrics.push([m.average+' %',T('Score moyen • exercices','Mean exercise score','متوسط التمارين'),'#7950c7',()=>goTab('exercises')]);}
 if(m.catalogue!==null)metrics.push([m.catalogue.length,T('Ressources accessibles','Accessible resources','موارد متاحة'),'#1677c8',()=>nav('student-learning')]);
 metrics.push([due.length,T('Fiches à réviser','Cards due','بطاقات للمراجعة'),'#b96500',()=>goTab('revision')]);
 if(m.examCount!==null)metrics.push([m.examCount,T('Sujets consultés','Exam papers viewed','اختبارات تمت مطالعتها'),'#b96500',()=>goTab('exams')]);
 for(const [n,label,color,fn] of metrics){const b=link('',fn);b.className='ma415-metric';b.style.setProperty('--ma415-ink',color);b.append(E('strong','',String(n)),E('span','',label));strip.append(b)}
 if(!v.data){strip.append(E('small','ma415-status',v.pending?T('Chargement des données…','Loading data…','جاري تحميل البيانات…'):T('Statistiques serveur indisponibles','Server statistics unavailable','إحصاءات الخادم غير متاحة')))}
 else if(!navigator.onLine||st.offlineSession)strip.append(E('small','ma415-status',T('Données de la dernière consultation, hors connexion.','Last viewed data, offline.','بيانات آخر عرض، دون اتصال.')));
 else if(Object.values(v.data).some(a=>a===null))strip.append(E('small','ma415-status',T('Certaines données sont indisponibles.','Some data is unavailable.','بعض البيانات غير متاحة.')));
 x.panel.querySelector('.ma408-tabs')?.after(strip);
 box=E('section','ma415-vision');box.dataset.sig=sig;
 const part=(title)=>{const s=E('section','ma415-section');s.append(E('h2','',title));box.append(s);return s};
 const resume=part(T('Continuer mon apprentissage','Continue learning','متابعة التعلم'));
 const item=m.ongoing[0],name=item?.subject||recent[0];
 function visual(name){
 const illustration=E('div','ma415-illustration');
 // Original inline SVG illustrations, no external image requests.
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 160 96');svg.setAttribute('role','img');svg.setAttribute('aria-label',name||T('Illustration pédagogique','Learning illustration','رسم تعليمي'));
 const shape=(tag,attrs)=>{const n=document.createElementNS(ns,tag);for(const [k,a] of Object.entries(attrs))n.setAttribute(k,String(a));svg.append(n);return n};
 const cat=M.norm(name||'');
 shape('rect',{x:0,y:0,width:160,height:96,rx:8,fill:'#e7f5ff'});
 if(/gestion|compt|financ|math|econom/.test(cat)){
  shape('rect',{x:15,y:12,width:82,height:72,rx:5,fill:'#fff',stroke:'#86b9e7'});for(let i=0;i<4;i++)shape('path',{d:`M25 ${25+i*14}h60`,stroke:'#afcfe6','stroke-width':2});
  shape('rect',{x:91,y:22,width:53,height:62,rx:5,fill:'#1677c8'});shape('rect',{x:100,y:30,width:35,height:13,rx:2,fill:'#c9f5e4'});for(let i=0;i<3;i++)for(let j=0;j<3;j++)shape('rect',{x:100+j*12,y:49+i*10,width:8,height:7,rx:1,fill:'#fff'});
 }else if(/mercat|management|organisation/.test(cat)){
  for(let i=0;i<3;i++)shape('rect',{x:18+i*45,y:75-(i+1)*17,width:30,height:(i+1)*17,rx:3,fill:['#1677c8','#00856e','#e08a14'][i]});shape('path',{d:'M15 42L60 30L105 15L143 11',fill:'none',stroke:'#7950c7','stroke-width':4,'stroke-linecap':'round'});
 }else{
  shape('path',{d:'M18 18Q51 8 80 25Q109 8 142 18V77Q109 67 80 82Q51 67 18 77Z',fill:'#fff',stroke:'#1677c8','stroke-width':3});shape('path',{d:'M80 25V82M30 33h35M30 45h35M94 33h35M94 45h35',stroke:'#00856e','stroke-width':3,'stroke-linecap':'round'});
 }
 illustration.append(svg);return illustration;}
 const illustration=visual(name);const intro=E('div','ma415-resume');intro.append(illustration);
 const copy=E('div','');
 if(item){copy.append(E('strong','',item.title||name||T('Ressource en cours','Resource in progress','مورد قيد العمل')),E('small','',T('Activité commencée, non terminée','Started, not finished','نشاط بدأ ولم يكتمل')),link(T('Ouvrir mes ressources','Open my resources','فتح مواردي'),()=>nav('student-learning')));}
 else if(name){copy.append(E('strong','',name),E('small','',T('Dernière matière consultée sur cet appareil','Last subject viewed on this device','آخر مادة على هذا الجهاز')),link(T('Reprendre la matière','Resume subject','متابعة المادة'),()=>{const hit=nodes.find(n=>M.norm(n.textContent)===M.norm(name));if(hit){goTab('courses');if(hit.isConnected)hit.click()}else nav('student-subjects')}));}
 else copy.append(E('strong','',T('Mon programme','My programme','برنامجي')),E('small','',T('Choisissez une matière pour commencer.','Choose a subject to start.','اختر مادة للبدء.')));
 intro.append(copy);resume.append(intro);
 const priorities=part(T('Mes priorités','My priorities','أولوياتي'));
 for(const a of due.slice(0,3))priorities.append(link(String(a.title).slice(0,110),()=>goTab('revision')));
 if(m.pending.length)priorities.append(E('p','',m.pending.length+' · '+T('Corrections en attente','Awaiting review','تصحيح قيد الانتظار')));
 if(m.ongoing.length)priorities.append(link(m.ongoing.length+' · '+T('Activités commencées','Started activities','أنشطة بدأت'),()=>nav('student-learning')));
 if(!due.length&&!m.pending.length&&!m.ongoing.length)priorities.append(E('small','',T('Aucune priorité enregistrée dans les données disponibles.','No priority recorded in available data.','لا توجد أولويات مسجلة في البيانات المتاحة.')));
 if(m.exercises!==null&&m.exercises.length){
  const perf=part(T('Exercices par matière','Exercises by subject','تمارين حسب المادة'));
  const groups=new Map();for(const a of m.exercises){const k=String(a.subject||'').trim();if(!k)continue;const g=groups.get(k)||{n:0,c:0};g.n++;if(m.corrected.includes(a))g.c++;groups.set(k,g)}
  for(const [k,g] of [...groups].sort((a,b)=>b[1].n-a[1].n).slice(0,12)){
   const r=E('div','ma415-progress');const label=E('div','');label.append(E('span','',k),E('small','',g.c+' / '+g.n));const bar=E('div','ma415-track');const fill=E('span','');fill.style.width=Math.round(g.c/g.n*100)+'%';fill.style.background=palette.find(a=>colorKey(k).includes(a[0]))?.[1]||'#1677c8';bar.append(fill);r.append(label,bar);perf.append(r)
  }
  perf.append(E('small','',T('Corrigés / exercices accessibles dans la liste du serveur (300 maximum).','Graded / accessible exercises in server list (300 maximum).','المصححة / التمارين المتاحة في قائمة الخادم (300 كحد أقصى).')));
 }
 if(m.attempts!==null){
  const activity=part(T('Activité des 7 derniers jours','Activity in last 7 days','نشاط آخر 7 أيام'));
  const chart=E('div','ma415-chart');const detail=E('small','ma415-chart-detail',T('Sélectionnez un jour.','Select a day.','اختر يوماً.'));detail.setAttribute('role','status');const max=Math.max(1,...m.weekly.map(a=>a.n));
  m.weekly.forEach((a,i)=>{const col=link('',()=>{detail.textContent=a.day+' · '+a.n+' '+T('activité(s) terminée(s)','finished activities','أنشطة مكتملة')});col.className='ma415-barcol';col.setAttribute('aria-label',a.day+' · '+a.n);col.append(E('strong','',String(a.n)));const bar=E('div','ma415-bar');bar.style.height=Math.max(2,Math.round(64*a.n/max))+'px';bar.style.background=['#1677c8','#00856e','#7950c7','#b96500','#c44375','#087e9c','#219653'][i];col.append(bar,E('small','',a.day.slice(5)));chart.append(col)});activity.append(chart,detail,E('small','',T('Activités de ressources terminées • dates UTC','Finished resource activities • UTC dates','أنشطة الموارد المكتملة • توقيت UTC')));
  if(m.timeline.length){const evolution=part(T('Résultats des activités de ressources','Resource activity scores','نتائج أنشطة الموارد'));const graph=E('div','ma415-chart');const scoreDetail=E('small','ma415-chart-detail',T('Sélectionnez un résultat.','Select a score.','اختر نتيجة.'));scoreDetail.setAttribute('role','status');for(const a of m.timeline){const col=link('',()=>{scoreDetail.textContent=new Date(a.date).toLocaleDateString(language())+' · '+a.value+' %'});col.className='ma415-barcol';col.setAttribute('aria-label',a.date+' · '+a.value+' %');col.append(E('strong','',a.value+'%'));const bar=E('div','ma415-bar');bar.style.height=Math.max(2,a.value*.64)+'px';bar.style.background='#00856e';col.append(bar,E('small','',a.date.slice(5,10)));graph.append(col)}evolution.append(graph,scoreDetail,E('small','',T('Derniers scores enregistrés, pas des notes officielles.','Latest recorded scores, not official grades.','آخر النتائج المسجلة، ليست درجات رسمية.')));}
 }
 if(m.catalogue?.length){const discover=part(T('Ressources accessibles récentes','Recent accessible resources','موارد متاحة حديثة'));for(const a of [...m.catalogue].sort((a,b)=>(Date.parse(b.created_at)||0)-(Date.parse(a.created_at)||0)).slice(0,4)){const line=E('div','ma415-resource');const content=E('div','');content.append(link(String(a.title||a.subject||'').slice(0,120),()=>nav('student-learning')),E('small','',String(a.subject||'').slice(0,90)));line.append(visual(a.subject),content);discover.append(line)}}
 const foot=E('small','ma415-status',T('Indicateurs personnels d’entraînement. Liste du serveur : 300 exercices, 300 sujets consultés et 1 000 ressources maximum. Les taux de maîtrise et le temps de travail ne sont pas estimés.','Personal practice metrics. Server list: up to 300 exercises, 300 viewed exam papers and 1,000 resources. Mastery and study time are not estimated.','مؤشرات التدريب الشخصية. لا يتم تقدير الإتقان أو وقت الدراسة.'));
 box.append(foot);if(x.grid&&page.dataset.ma415Layout==='split')x.grid.after(box);else page.append(box);
}
 const colorKey=v=>M.norm(v).replace(/[-–—]/g,' ').replace(/\s+/g,' ');
 const recentKey=()=>`ma:lot100:E02:recent:${uid()}`;
 function desktopRecent(){try{const a=JSON.parse(sessionStorage.getItem(recentKey())||'[]');return Array.isArray(a)?a.filter(x=>typeof x==='string'&&x.trim()).slice(0,3):[]}catch{return []}}
 function desktopClear(root,page){if(page){delete page.dataset.ma415Layout;page.querySelectorAll('[data-ma415-subjects]').forEach(n=>delete n.dataset.ma415Subjects);page.querySelectorAll('.ma415-vision,.ma415-kpis').forEach(n=>n.remove());}if(!desktop.matches||!safe()||!routes.has(st.screen)||vision415?.who!==uid())vision415=null;if(root){delete root.dataset.ma410;delete root.dataset.ma412Density;}if(page)page.querySelectorAll('.ma412-density-control').forEach(n=>n.remove());if(page){const menu=page.querySelector('.ma409-nav');const heading=page.querySelector('.ma-simple-heading');if(menu&&heading&&!heading.contains(menu))heading.append(menu);page.querySelectorAll('.ma410-top,.ma410-activity').forEach(n=>n.remove())}}
 function typographyDesktop(root,x){
  const key=`ma:lot100:E02:density:${x.who}`;
  const allowed=['compact','standard','comfort'];
  let value='standard';try{const saved=localStorage.getItem(key);if(allowed.includes(saved))value=saved}catch{}
  const list=x.page.querySelector('.ma409-options');if(!list)return;
  let label=list.querySelector('.ma412-density-control');
  if(!label){
   label=el('label');label.className='ma412-density-control';label.append(el('span',tr('Densité d’affichage','Display density','كثافة العرض')));
   const select=el('select');for(const [v,t] of [['compact',tr('Compacte','Compact','مدمجة')],['standard',tr('Standard','Standard','قياسية')],['comfort',tr('Confort','Comfort','مريحة')]]){const o=el('option',t);o.value=v;select.append(o)}
   select.value=value;select.addEventListener('change',()=>{if(!active(x.who)||!desktop.matches||!allowed.includes(select.value))return;root.dataset.ma412Density=select.value;try{localStorage.setItem(key,select.value)}catch{}});label.append(select);list.append(label);
  }
  const select=label.querySelector('select');if(!allowed.includes(root.dataset.ma412Density))root.dataset.ma412Density=value;if(select.value!==root.dataset.ma412Density)select.value=root.dataset.ma412Density;
 }
 function desktopPresent(root,x){
  const page=x.page,heading=page.querySelector('.ma-simple-heading');
  if(!desktop.matches){desktopClear(root,page);return}
  root.dataset.ma410='1';
  for(const b of x.panel.querySelectorAll('[data-ma408-tab]')){const i=M.tabs.findIndex(t=>t[0]===b.dataset.ma408Tab);if(i>=0&&b.style.getPropertyValue('--ma410-tab')!==desktopColors[i])b.style.setProperty('--ma410-tab',desktopColors[i])}
  for(const b of x.grid?.querySelectorAll('[data-ma-subject],[data-ma-guided-subject]')||[]){const k=colorKey(b.textContent),r=palette.find(a=>k.includes(a[0]))||['','#526d8c','#e6edf5'];if(b.style.getPropertyValue('--ma410-ink')!==r[1])b.style.setProperty('--ma410-ink',r[1]);if(b.style.getPropertyValue('--ma410-bg')!==r[2])b.style.setProperty('--ma410-bg',r[2])}
  if(!page.querySelector('.ma410-top')){
   const top=el('div');top.className='ma410-top';const brand=el('strong','monAvenir');brand.className='ma410-brand';top.append(brand);
   const links=el('nav');links.setAttribute('aria-label',tr('Navigation principale','Main navigation','القائمة الرئيسية'));
   const items=[['student-home',tr('Accueil','Home','الرئيسية')],['student-subjects',tr('Apprentissage','Learning','التعلم')],['student-group',tr('Mes classes','My classes','صفوفي')],['student-personal-hub',tr('Outils','Tools','الأدوات')]];
   if((p().study_level||p().academic_level)==='Terminale'&&['GFM','OGRH','IAG'].includes(p().series||p().study_track))items.push(['student-ege',tr('Mon EGE','My EGE','ملف EGE')]);
   for(const [r,label] of items)if(has(r)){const b=button(label,()=>{if(active(x.who)){if(r==='student-subjects'&&st.screen!=='student-subjects'){nav(r)}else if(r!=='student-subjects')nav(r)}});if(r==='student-subjects')b.setAttribute('aria-current','page');links.append(b)}top.append(links);
   const tools=el('div');tools.className='ma410-account';if(has('student-notices'))tools.append(button(tr('Notifications','Notifications','التنبيهات'),()=>{if(active(x.who))nav('student-notices')}));if(has('profile')){const b=button('',()=>{if(active(x.who))nav('profile')});b.setAttribute('aria-label',tr('Profil','Profile','الملف'));const avatar=root.querySelector('.app-header .ege-header-avatar img,.app-header .mb95-identity img,.app-header img.ege-header-avatar');const src=avatar?.getAttribute('src');if(src&&/^(https?:|blob:|\/)/.test(src)){const img=el('img');img.src=src;img.alt='';b.append(img)}else b.textContent=String(p().full_name||p().first_name||'•').trim().slice(0,1).toUpperCase();tools.append(b)}top.append(tools);page.prepend(top);
  }
  const top=page.querySelector('.ma410-top'),menu=page.querySelector('.ma409-nav');if(menu&&top&&!top.contains(menu))top.append(menu);typographyDesktop(root,x);
  if(x.route==='student-subject'&&subject){try{const recent=desktopRecent();if(recent[0]!==subject)sessionStorage.setItem(recentKey(),JSON.stringify([subject,...recent.filter(v=>v!==subject)].slice(0,3)))}catch{}}
  freshDesktop415(root,x);
  const recent=desktopRecent(),due=readReviews().filter(v=>M.reviewDue(v,Date.now()));const sig=JSON.stringify([recent,due.length,language(),x.who]);let box=page.querySelector('.ma410-activity');if(box?.dataset.sig===sig)return;if(box)box.remove();if(!recent.length&&!due.length)return;
  box=el('section');box.className='ma410-activity';box.dataset.sig=sig;
  if(recent.length){const card=el('div');card.append(el('h2',tr('Activités récentes','Recent activity','النشاط الأخير')),el('small',tr('Dernières matières consultées sur cet appareil','Latest subjects viewed on this device','آخر المواد على هذا الجهاز')));for(const name of recent){card.append(button(name,()=>{if(!active(x.who))return;const hit=[...(x.grid?.querySelectorAll('[data-ma-subject]')||[])].find(b=>M.norm(b.textContent)===M.norm(name));if(hit){if(tab==='revision'){tab='courses';saveTab()}query='';if(installed?.field)installed.field.value='';apply(true);hit.click();return}nav('student-subjects')}))}box.append(card)}
  if(due.length){const card=el('div');card.append(el('h2',tr('Mes objectifs','My goals','أهدافي')),el('p',tr(due.length+' fiche(s) à réviser',due.length+' card(s) due',due.length+' بطاقات للمراجعة')),button(tr('Ouvrir mes révisions','Open revision','فتح المراجعة'),()=>{if(!active(x.who))return;tab='revision';saveTab();if(x.route==='student-guided'){nav('student-progress-hub')}else apply(true)}));box.append(card)}page.append(box);
 }
 function unhide(n){if(!unhidden.has(n))unhidden.set(n,[n.hidden,n.classList.contains('ma-bento-student-hidden')]);if(n.hidden)n.hidden=false;if(n.classList.contains('ma-bento-student-hidden'))n.classList.remove('ma-bento-student-hidden')}
 function prop(n,k,v){if(!n)return;if(!overridden.has(n))overridden.set(n,new Map());const m=overridden.get(n);if(!m.has(k))m.set(k,[n.style.getPropertyValue(k),n.style.getPropertyPriority(k)]);if(n.style.getPropertyValue(k)!==v||n.style.getPropertyPriority(k)!=='important')n.style.setProperty(k,v,'important')}
 function restore(n){const m=overridden.get(n);if(!m)return;for(const [k,[v,p]] of m){if(v)n.style.setProperty(k,v,p);else n.style.removeProperty(k)}overridden.delete(n)}
 function releasePresentation(){desktopClear(document.getElementById('app'),installed?.page);for(const [n,a] of moved){if(a.parent.isConnected)a.parent.insertBefore(n,a.next?.parentNode===a.parent?a.next:null);else n.remove()}moved.clear();for(const [n,[h,c]] of unhidden){n.hidden=h;n.classList.toggle('ma-bento-student-hidden',c)}unhidden.clear();for(const n of overridden.keys())restore(n);document.querySelectorAll('.ma409-other,.ma409-nav').forEach(n=>n.remove());const root=document.getElementById('app');if(root)delete root.dataset.ma409Account;}
 function present(x){
  const root=document.getElementById('app'),page=x.page,screen=page.closest('.screen');if(!root||!screen)return;
  const heading=page.querySelector('.ma-simple-heading'),account=root.dataset.ma409Account==='open';
  const backgrounds=new Set([document.documentElement,document.body,screen]);for(let n=root;n&&n!==document.body;n=n.parentElement)backgrounds.add(n);
  for(const n of backgrounds){prop(n,'background-color','rgb(255, 255, 255)');prop(n,'background-image','none')}
  const old=new Set([...root.querySelectorAll('.bottomnav'),...page.querySelectorAll('.ma-bento-student-tools,.ma-bento-student-empty,.ma-bento-student-heading')]);if(!account)root.querySelectorAll('.app-header').forEach(n=>old.add(n));
  for(const n of overridden.keys())if(!backgrounds.has(n)&&!old.has(n)&&n!==x.grid&&!x.grid?.contains(n)&&!page.contains(n))restore(n);
  for(const n of old)prop(n,'display','none');
  const header=root.querySelector('.app-header');if(account&&header)restore(header);
  if(heading&&!page.querySelector('.ma409-nav')){
   const menu=el('details');menu.className='ma409-nav';const dot=el('summary','⋮');dot.setAttribute('aria-label',tr('Autres actions','More actions','خيارات أخرى'));const list=el('div');list.className='ma409-options';menu.append(dot,list);
   const add=(r,label)=>{if(has(r))list.append(button(label,()=>{if(!active(x.who))return;menu.open=false;nav(r)}))};
   add('student-home',tr('Accueil','Home','الرئيسية'));add('student-group',tr('Mes classes','My classes','صفوفي'));add('student-personal-hub',tr('Outils et mon espace','Tools and my space','الأدوات ومساحتي'));add('student-tools-hub',tr('Laboratoire numérique','Digital lab','المختبر الرقمي'));if((p().study_level||p().academic_level)==='Terminale'&&['GFM','OGRH','IAG'].includes(p().series||p().study_track))add('student-ege',tr('Mon EGE','My EGE','ملف EGE'));list.append(el('hr'));add('student-notices',tr('Notifications','Notifications','التنبيهات'));add('profile',tr('Profil et paramètres','Profile and settings','الملف والإعدادات'));add('student-help',tr('Aide','Help','المساعدة'));
   list.append(button(tr('Commandes du compte / langue','Account controls / language','إعدادات الحساب واللغة'),()=>{if(!active(x.who))return;menu.open=false;if(root.dataset.ma409Account==='open')delete root.dataset.ma409Account;else root.dataset.ma409Account='open';present(x)}));heading.append(menu);
  }
  // Preserve the original class/extra actions and their handlers, under one disclosure.
  const extra=[...page.querySelectorAll('.ma-bento-student-class-panel,.ma-simple-stack')].filter(n=>!n.closest('.ma409-other')&&!n.querySelector('[data-ma-open]'));
  if(extra.length){let other=page.querySelector('.ma409-other');if(!other){other=el('details');other.className='ma409-other';other.append(el('summary',tr('Autres accès','Other access','وصول آخر')));page.append(other)}for(const n of extra){if(!moved.has(n))moved.set(n,{parent:n.parentNode,next:n.nextSibling});other.append(n);unhide(n)}}
  if(x.grid){unhide(x.grid);prop(x.grid,'display',tab==='revision'?'none':'grid');for(const b of x.grid.querySelectorAll('[data-ma-subject],[data-ma-guided-subject]')){unhide(b);prop(b,'display',b.dataset.ma408Hide?'none':'flex');prop(b,'--ma409-color',M.tabs.find(t=>t[0]===tab)?.[4]||'#2563ab')}}
  for(const b of page.querySelectorAll('[data-ma-open]'))prop(b,'display',b.dataset.ma408Hide?'none':'flex');desktopPresent(root,x);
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
 const academicSoft=`
@media(min-width:1024px) and (hover:hover) and (pointer:fine){
html:has(#app[data-ma410]),body:has(#app[data-ma410]){background:#F5F7FA!important}
html body #app[data-ma410],html[data-mb-role] body #app[data-ma410]{background:#F5F7FA!important}
html body #app[data-ma408][data-ma410] .screen,html[data-mb-role] body #app[data-ma408][data-ma410] .screen{width:94%!important;max-width:1600px!important;padding:16px 0 28px!important;background:#F5F7FA!important}
html body #app[data-ma408][data-ma410] .ma-simple-page{background:transparent!important;color:#1F3A5F!important}
#app[data-ma410] .ma410-top{display:flex;align-items:center;gap:18px;background:#FCFCFD;border:1px solid #E4E7EC;border-radius:12px;padding:8px 16px;margin:0 0 14px;min-width:0;box-sizing:border-box}
#app[data-ma410] .ma410-brand{font-size:21px;color:#1F3A5F;white-space:nowrap}
#app[data-ma410] .ma410-top nav{display:flex;align-items:center;justify-content:center;gap:4px;flex:1;flex-wrap:wrap;min-width:0}
#app[data-ma410] .ma410-top button{min-height:42px;padding:8px 12px;border:0!important;box-shadow:none!important;background:transparent!important;border-radius:8px!important;color:#526D8C!important;font:inherit;font-size:14px!important;white-space:nowrap;cursor:pointer}
#app[data-ma410] .ma410-top button[aria-current=page]{background:#E6EDF5!important;color:#1F3A5F!important;font-weight:700!important}
#app[data-ma410] .ma410-account{display:flex;align-items:center;gap:4px}
#app[data-ma410] .ma410-account button[aria-label]{background:#E7EFF6!important;border-radius:50%!important;width:38px;height:38px;min-height:38px;padding:0!important;overflow:hidden}
#app[data-ma410] .ma410-account img{width:100%;height:100%;object-fit:cover}
html body #app[data-ma408][data-ma410] .ma-simple-heading{background:#E6EDF5!important;border-radius:12px!important;padding:20px 22px!important;margin-bottom:14px!important;min-height:86px;box-sizing:border-box}
html body #app[data-ma408][data-ma410] .ma-simple-heading h1{font-size:clamp(24px,2vw,32px)!important;color:#1F3A5F!important}html body #app[data-ma408][data-ma410] .ma-simple-heading p{font-size:14px!important;color:#526D8C!important}
html body #app[data-ma408][data-ma410] .ma408-panel{background:transparent!important;padding:0 0 12px!important}
#app[data-ma410] .ma408-tabs{gap:12px!important;margin-bottom:14px!important}
#app[data-ma410] .ma408-tabs button{min-height:84px!important;border-radius:10px!important;gap:7px!important;font-size:15px!important;color:var(--ma410-tab)!important;border-bottom:3px solid transparent!important}
#app[data-ma410] .ma408-tabs [data-ma408-tab=courses]{background:#E5EDF7!important}#app[data-ma410] .ma408-tabs [data-ma408-tab=exercises]{background:#E4F1ED!important}#app[data-ma410] .ma408-tabs [data-ma408-tab=revision]{background:#EEE8F5!important}#app[data-ma410] .ma408-tabs [data-ma408-tab=exams]{background:#F7EFDF!important}
#app[data-ma410] .ma408-tabs button[aria-current=true]{border-bottom-color:var(--ma410-tab)!important;font-weight:700!important}#app[data-ma410] .ma408-tabs svg{width:26px;height:26px}
#app[data-ma410] .ma408-filter,#app[data-ma410] .ma408-message,#app[data-ma410] .ma408-actions,#app[data-ma410] .ma408-reviews:not([hidden]){background:#FCFCFD!important;border-radius:10px;padding:10px 14px!important;margin:6px 0!important}
#app[data-ma410] .ma408-message:empty,#app[data-ma410] .ma408-actions:empty{display:none!important}
#app[data-ma410] .ma408-filter summary,#app[data-ma410] .ma408-message,#app[data-ma410] .ma408-actions button{font-size:14px!important}
#app[data-ma410] .ma408-actions button{background:transparent!important;color:#386b92!important;text-decoration:none!important;border:1px solid #E4E7EC!important;border-radius:7px!important;min-height:38px!important}
html[data-mb-role] body #app[data-ma408][data-ma410].ma-student-bento .screen .ma-simple-subject-grid,html body #app[data-ma408][data-ma410] .screen .ma-simple-subject-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:12px!important;padding:16px!important;border-radius:12px!important;background:#FCFCFD!important;border:1px solid #E4E7EC!important;box-sizing:border-box}
html[data-mb-role] body #app[data-ma408][data-ma410].ma-student-bento .screen .ma-simple-subject-grid>button,html body #app[data-ma408][data-ma410] .screen .ma-simple-subject-grid>button{min-height:94px!important;flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;gap:10px!important;padding:14px!important;border:1px solid #E4E7EC!important;border-radius:10px!important;background:var(--ma410-bg,#E6EDF5)!important;color:var(--ma410-ink,#526D8C)!important;font-size:15px!important;box-shadow:none!important;text-decoration:none!important}
html[data-mb-role] body #app[data-ma408][data-ma410].ma-student-bento .screen .ma-simple-subject-grid>button:first-of-type{grid-column:auto!important;min-height:94px!important}
html[data-mb-role] body #app[data-ma408][data-ma410].ma-student-bento .screen .ma-simple-subject-grid button svg,html body #app[data-ma408][data-ma410] .screen .ma-simple-subject-grid button svg{color:var(--ma410-ink,#526D8C)!important;width:25px!important;height:25px!important;max-width:25px!important}
html body #app[data-ma408][data-ma410] .ma-simple-stack:not(.ma409-other .ma-simple-stack){background:#FCFCFD!important;border-radius:10px;padding:12px!important}
#app[data-ma410] .ma409-other{background:#FCFCFD!important;border:1px solid #E4E7EC;border-radius:10px;padding:6px 14px!important}
#app[data-ma410] .ma410-activity{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin-top:14px}#app[data-ma410] .ma410-activity>div{background:#FCFCFD;border:1px solid #E4E7EC;border-radius:12px;padding:16px;min-width:0}#app[data-ma410] .ma410-activity h2{font-size:17px;color:#1F3A5F;margin:0 0 10px}#app[data-ma410] .ma410-activity small{color:#667085}#app[data-ma410] .ma410-activity button{display:block;text-align:start;min-height:40px;border:0;background:transparent;color:#386b92;font:inherit;padding:8px 0;cursor:pointer}
#app[data-ma410] button:focus-visible,#app[data-ma410] summary:focus-visible{outline:2px solid #3E7CB1;outline-offset:2px}
}
@media(min-width:1500px) and (hover:hover) and (pointer:fine){html[data-mb-role] body #app[data-ma408][data-ma410].ma-student-bento .screen .ma-simple-subject-grid,html body #app[data-ma408][data-ma410] .screen .ma-simple-subject-grid{grid-template-columns:repeat(5,minmax(0,1fr))!important}}
`;
 const academicPro=`
/* V411: desktop only, no tiles; native buttons and data preserved. */
@media(min-width:1024px) and (hover:hover) and (pointer:fine){
#app[data-ma410] .ma410-top{background:#20364b;border:0;border-radius:8px;padding:6px 16px;margin-bottom:20px;gap:14px}
#app[data-ma410] .ma410-brand{color:#fff;font-size:20px}
#app[data-ma410] .ma410-top button{color:#e3eaf1!important;border-radius:4px!important;font-size:14px!important;padding:7px 10px}
#app[data-ma410] .ma410-top button[aria-current=page]{background:transparent!important;color:#fff!important;box-shadow:inset 0 -2px #a9c3db!important}
#app[data-ma410] .ma410-top button:hover{background:#ffffff12!important}
#app[data-ma410] .ma410-top .ma410-account button[aria-label]{color:#20364b!important;background:#e7eff6!important}
#app[data-ma410] .ma410-top .ma409-nav>summary{color:#fff}
#app[data-ma410] .ma410-top .ma409-options button{color:#20364b!important;text-align:start;white-space:normal}
#app[data-ma410] .ma410-top .ma409-options button:hover{background:#f0f3f7!important}
html body #app[data-ma408][data-ma410] .ma-simple-heading{background:transparent!important;border-radius:0!important;padding:4px 0 12px!important;min-height:0;margin-bottom:6px!important}
html body #app[data-ma408][data-ma410] .ma-simple-heading h1{color:#20364b!important;font-size:clamp(25px,2vw,30px)!important}
html body #app[data-ma408][data-ma410] .ma408-panel{background:#fff!important;border-radius:8px 8px 0 0;padding:0 20px 8px!important;margin:0!important}
#app[data-ma410] .ma408-tabs{gap:0!important;margin:0!important;border-bottom:1px solid #e4e7ec}
#app[data-ma410] .ma408-tabs button[data-ma408-tab]{min-height:54px!important;flex-direction:row!important;gap:8px!important;background:transparent!important;border-radius:0!important;color:#526275!important;font-size:15px!important;border-bottom:2px solid transparent!important}
#app[data-ma410] .ma408-tabs button[data-ma408-tab][aria-current=true]{color:var(--ma410-tab)!important;border-bottom-color:var(--ma410-tab)!important}
#app[data-ma410] .ma408-tabs svg{width:21px;height:21px;color:var(--ma410-tab)}
#app[data-ma410] :is(.ma408-filter,.ma408-message,.ma408-actions,.ma408-reviews:not([hidden])){background:transparent!important;border-radius:0;padding:8px 0!important;margin:4px 0!important}
#app[data-ma410] .ma408-message{font-weight:600;color:#20364b!important}
#app[data-ma410] .ma408-actions button{border:0!important;border-radius:0!important;color:#386b92!important;text-decoration:underline;text-underline-offset:3px;padding:4px 8px!important;min-height:32px!important}
html[data-mb-role] body #app[data-ma408][data-ma410].ma-student-bento .screen .ma-simple-subject-grid,html body #app[data-ma408][data-ma410] .screen .ma-simple-subject-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:0 26px!important;padding:0 20px 14px!important;background:#fff!important;border:0!important;border-radius:0 0 8px 8px!important}
html[data-mb-role] body #app[data-ma408][data-ma410].ma-student-bento .screen .ma-simple-subject-grid>button,html body #app[data-ma408][data-ma410] .screen .ma-simple-subject-grid>button{min-height:52px!important;height:auto!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:12px!important;padding:10px 8px!important;background:transparent!important;border:0!important;border-bottom:1px solid #edf0f4!important;border-radius:0!important;color:#20364b!important;font-size:15px!important;font-weight:550!important;box-shadow:none!important;text-align:start!important}
html[data-mb-role] body #app[data-ma408][data-ma410].ma-student-bento .screen .ma-simple-subject-grid>button:first-of-type{min-height:52px!important}
html[data-mb-role] body #app[data-ma408][data-ma410].ma-student-bento .screen .ma-simple-subject-grid>button:hover,html body #app[data-ma408][data-ma410] .screen .ma-simple-subject-grid>button:hover{background:#f4f6f9!important}
html[data-mb-role] body #app[data-ma408][data-ma410].ma-student-bento .screen .ma-simple-subject-grid button svg,html body #app[data-ma408][data-ma410] .screen .ma-simple-subject-grid button svg{width:23px!important;height:23px!important;max-width:23px!important}
#app[data-ma410] .ma-simple-subject-grid>button::after{content:"";display:block;flex:none;width:6px;height:6px;border:solid #8a99a8;border-width:0 1.5px 1.5px 0;transform:rotate(-45deg);margin-inline-start:auto;margin-inline-end:4px}
[dir=rtl] #app[data-ma410] .ma-simple-subject-grid>button::after{transform:rotate(135deg)}
html body #app[data-ma408][data-ma410] .ma-simple-stack:not(.ma409-other .ma-simple-stack){background:#fff!important;border-radius:0 0 8px 8px;padding:0 20px 12px!important}
#app[data-ma410] .ma409-other{background:transparent!important;border:0;border-bottom:1px solid #dce3eb;border-radius:0;padding:6px 0!important}
#app[data-ma410] .ma410-activity{gap:24px;margin-top:12px}
#app[data-ma410] .ma410-activity>div{background:transparent;border:0;border-radius:0;padding:8px 0;box-shadow:none}
#app[data-ma410] .ma410-activity h2{color:#20364b;font-size:16px}
}
`;
 const smartTypography=`
/* V412: desktop E02 only; CSS pixels follow browser zoom. */
@media(min-width:1024px) and (hover:hover) and (pointer:fine){
#app[data-ma408][data-ma410]{--ma412-unit:clamp(1px,.074vw,1.12px);--ma412-density:1;--ma412-text:calc(17 * var(--ma412-unit) * var(--ma412-density));--ma412-secondary:calc(15 * var(--ma412-unit) * var(--ma412-density));--ma412-icon:calc(26 * var(--ma412-unit) * var(--ma412-density));--ma412-small-icon:calc(22 * var(--ma412-unit) * var(--ma412-density));}
#app[data-ma408][data-ma410][data-ma412-density=compact]{--ma412-density:.92}
#app[data-ma408][data-ma410][data-ma412-density=comfort]{--ma412-density:1.12}
html body #app[data-ma408][data-ma410] .ma-simple-page{font-size:var(--ma412-text)!important;line-height:1.5!important;}
#app[data-ma408][data-ma410] .ma410-top{flex-wrap:wrap;gap:8px 16px;padding:10px 18px;min-height:64px;}
#app[data-ma408][data-ma410] .ma410-brand{font-size:calc(26 * var(--ma412-unit) * var(--ma412-density))!important;line-height:1.3;}
#app[data-ma408][data-ma410] .ma410-top nav{flex:1 1 510px;gap:2px 6px;}
#app[data-ma408][data-ma410] .ma410-top button{font-size:calc(18 * var(--ma412-unit) * var(--ma412-density))!important;min-height:44px!important;line-height:1.35!important;padding:8px 10px!important;}
#app[data-ma408][data-ma410] .ma410-top .ma409-nav>summary{font-size:28px!important;}
#app[data-ma408][data-ma410] .ma410-top .ma409-options{width:min(280px,calc(100vw - 42px));}
#app[data-ma408][data-ma410] .ma410-top .ma409-options button{font-size:var(--ma412-text)!important;overflow-wrap:anywhere;}
#app[data-ma408][data-ma410] .ma412-density-control{display:grid;gap:6px;padding:10px 8px;border-top:1px solid #dce3eb;font-size:var(--ma412-secondary)!important;color:#334155;line-height:1.4;}
#app[data-ma408][data-ma410] .ma412-density-control select{width:100%;min-width:0;min-height:42px;box-sizing:border-box;border:1px solid #bdc9d5;border-radius:6px;background:white;color:#20364b;font:inherit;font-size:var(--ma412-text)!important;padding:6px 8px;}
html body #app[data-ma408][data-ma410] .ma-simple-heading h1{font-size:calc(32 * var(--ma412-unit) * var(--ma412-density))!important;line-height:1.2!important;}
html body #app[data-ma408][data-ma410] .ma-simple-heading p{font-size:var(--ma412-secondary)!important;color:#475569!important;line-height:1.4!important;}
#app[data-ma408][data-ma410] .ma408-tabs button[data-ma408-tab]{font-size:calc(19 * var(--ma412-unit) * var(--ma412-density))!important;min-height:60px!important;line-height:1.3!important;gap:9px!important;white-space:normal!important;}
#app[data-ma408][data-ma410] .ma408-tabs button span{font-size:inherit!important;line-height:inherit!important;}
#app[data-ma408][data-ma410] .ma408-tabs button[aria-current=true]{color:#20364b!important;}
#app[data-ma408][data-ma410] .ma408-tabs svg{width:var(--ma412-icon)!important;height:var(--ma412-icon)!important;flex:none;}
#app[data-ma408][data-ma410] :is(.ma408-filter summary,.ma408-actions button,.ma408-reviews button,.ma409-other>summary,.ma410-activity button){font-size:var(--ma412-text)!important;line-height:1.5!important;min-height:44px;}
#app[data-ma408][data-ma410] :is(.ma408-message,.ma408-reviews small,.ma410-activity small){font-size:var(--ma412-secondary)!important;color:#475569!important;line-height:1.5!important;}
#app[data-ma408][data-ma410] :is(.ma408-filter input,.ma408-reviews input,.ma408-reviews textarea){font-size:var(--ma412-text)!important;line-height:1.5!important;min-height:44px;}
#app[data-ma408][data-ma410] :is(.ma408-reviews,.ma410-activity) :is(p,strong,summary){font-size:var(--ma412-text)!important;line-height:1.5!important;}
#app[data-ma408][data-ma410] :is(.ma408-review-head,.ma410-activity) h2{font-size:calc(20 * var(--ma412-unit) * var(--ma412-density))!important;line-height:1.3!important;}
html[data-mb-role] body #app[data-ma408][data-ma410].ma-student-bento .screen :is(.ma-simple-subject-grid,.ma-simple-stack,.ma409-other)>:is(button.ma-simple-tile,button.ma-simple-row,button.mga-guide-subject,a.ma-simple-tile),html body #app[data-ma408][data-ma410] .screen :is(.ma-simple-subject-grid,.ma-simple-stack,.ma409-other)>button{font-size:calc(18 * var(--ma412-unit) * var(--ma412-density))!important;line-height:1.4!important;min-height:calc(60 * var(--ma412-unit) * var(--ma412-density))!important;gap:12px!important;color:#20364b!important;}
html[data-mb-role] body #app[data-ma408][data-ma410].ma-student-bento .screen :is(.ma-simple-subject-grid,.ma-simple-stack)>:is(button.ma-simple-tile,button.ma-simple-row,button.mga-guide-subject,a.ma-simple-tile):first-of-type,html body #app[data-ma408][data-ma410] .screen .ma-simple-subject-grid>button:first-of-type{min-height:calc(60 * var(--ma412-unit) * var(--ma412-density))!important;}
html[data-mb-role] body #app[data-ma408][data-ma410].ma-student-bento .screen :is(.ma-simple-subject-grid,.ma-simple-stack)>button :is(span,strong,b),html body #app[data-ma408][data-ma410] .screen :is(.ma-simple-subject-grid,.ma-simple-stack)>button :is(span,strong,b){font-size:inherit!important;line-height:inherit!important;}
html[data-mb-role] body #app[data-ma408][data-ma410].ma-student-bento .screen :is(.ma-simple-subject-grid,.ma-simple-stack) button svg,html body #app[data-ma408][data-ma410] .screen :is(.ma-simple-subject-grid,.ma-simple-stack) button svg{width:var(--ma412-icon)!important;height:var(--ma412-icon)!important;max-width:var(--ma412-icon)!important;flex:none!important;}
#app[data-ma408][data-ma410] :is(.ma-simple-back,.ma409-options,.ma408-actions,.ma410-activity) svg{width:var(--ma412-small-icon)!important;height:var(--ma412-small-icon)!important;}
}
`;
 const style=el('style');style.id='ma408-learning-css';style.textContent=css+compact+academicSoft+academicPro+smartTypography+"\n@media(min-width:1024px) and (hover:hover) and (pointer:fine){\nhtml:has(#app[data-ma410]),body:has(#app[data-ma410]),html body #app[data-ma410],html[data-mb-role] body #app[data-ma410],html body #app[data-ma408][data-ma410] .screen,html[data-mb-role] body #app[data-ma408][data-ma410] .screen{background:#fff!important}\n#app[data-ma410] .ma410-top{background:#fff;border:0;border-bottom:1px solid #dbe7f0;border-radius:0;margin-bottom:12px}\n#app[data-ma410] .ma410-brand{color:#1768ac}\n#app[data-ma410] .ma410-top button{color:#34495e!important}\n#app[data-ma410] .ma410-top button[aria-current=page]{color:#1768ac!important;box-shadow:inset 0 -3px #1677c8!important}\n#app[data-ma410] .ma410-top .ma409-nav>summary{color:#1768ac}\n#app[data-ma410] .ma410-top button:hover{background:#edf7ff!important}\n#app[data-ma410] .ma410-activity{display:none!important}\n#app[data-ma410] .ma415-kpis{display:flex;align-items:stretch;flex-wrap:wrap;gap:10px 22px;border-bottom:1px solid #e1eaf1;padding:12px 0;margin:0 0 10px}\n#app[data-ma410] .ma415-metric{flex:1 1 135px;background:transparent!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:6px 0;text-align:start;min-width:0;cursor:pointer}\n#app[data-ma410] .ma415-metric strong{display:block;color:var(--ma415-ink);font-size:clamp(27px,2.6vw,38px);line-height:1.18}\n#app[data-ma410] .ma415-metric span{display:block;color:#34495e;font-size:16px;line-height:1.35}\n#app[data-ma410] .ma415-status{flex-basis:100%;color:#52657a;font-size:15px;line-height:1.5}\n#app[data-ma410] .ma415-vision{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 30px;padding:14px 20px;border-top:1px solid #dbe7f0;margin:10px 0;color:#20364b;font-size:17px}\n#app[data-ma410] .ma415-section{min-width:0;padding:0 0 12px;border-bottom:1px solid #e1eaf1}\n#app[data-ma410] .ma415-section h2{font-size:20px;line-height:1.35;margin:0 0 10px;color:#1768ac}\n#app[data-ma410] .ma415-section small{display:block;color:#52657a;font-size:15px;line-height:1.4}\n#app[data-ma410] .ma415-section button{display:block;text-align:start;color:#1768ac!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:7px 0!important;min-height:38px;white-space:normal;overflow-wrap:anywhere;font-size:17px!important;cursor:pointer}\n#app[data-ma410] .ma415-resume{display:flex;align-items:center;gap:14px}\n#app[data-ma410] .ma415-illustration{width:132px;flex:0 0 132px}\n#app[data-ma410] .ma415-illustration svg{width:100%;height:auto;display:block}\n#app[data-ma410] .ma415-progress{padding:6px 0}\n#app[data-ma410] .ma415-progress>div:first-child{display:flex;gap:8px;justify-content:space-between}\n#app[data-ma410] .ma415-track{height:5px;background:#e8edf3;border-radius:3px;margin-top:5px}\n#app[data-ma410] .ma415-track span{display:block;height:100%;border-radius:3px}\n#app[data-ma410] .ma415-chart{display:flex;align-items:end;gap:5px;min-height:100px;margin:10px 0;overflow-x:auto}\n#app[data-ma410] .ma415-barcol{flex:1;min-width:36px;display:flex;flex-direction:column;align-items:center;gap:4px}\n#app[data-ma410] .ma415-barcol strong{font-size:15px;color:#20364b}\n#app[data-ma410] .ma415-barcol small{font-size:12px;white-space:nowrap}\n#app[data-ma410] .ma415-bar{width:65%;max-width:36px;border-radius:3px 3px 0 0}\n#app[data-ma410] .ma415-resource{border-bottom:1px solid #edf2f6;padding:3px 0}\n#app[data-ma410] .ma415-vision>.ma415-status{grid-column:1/-1}\n#app[data-ma410][data-ma412-density=compact] .ma415-section button,#app[data-ma410][data-ma412-density=compact] .ma415-vision{font-size:16px!important}\n#app[data-ma410][data-ma412-density=comfort] .ma415-section button,#app[data-ma410][data-ma412-density=comfort] .ma415-vision{font-size:19px!important}\n#app[data-ma410][data-ma412-density=comfort] .ma415-section h2{font-size:22px}\n}\n@media(min-width:1440px) and (hover:hover) and (pointer:fine){#app[data-ma410] .ma415-vision{grid-template-columns:repeat(3,minmax(0,1fr))}}\n";style.textContent+="\n@media(min-width:1024px) and (hover:hover) and (pointer:fine){\nhtml body #app[data-ma408][data-ma410] .ma-simple-page[data-ma415-layout=split]{display:grid!important;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:0 24px;align-items:start}\n#app[data-ma410] .ma-simple-page[data-ma415-layout=split]>*{grid-column:1/-1;min-width:0}\nhtml[data-mb-role] body #app[data-ma408][data-ma410].ma-student-bento .screen .ma-simple-subject-grid[data-ma415-subjects],html body #app[data-ma408][data-ma410] .screen .ma-simple-subject-grid[data-ma415-subjects]{grid-column:1;grid-template-columns:minmax(0,1fr)!important;padding:0 10px 0 20px!important;align-content:start}\n#app[data-ma410] .ma-simple-page[data-ma415-layout=split]>.ma415-vision{grid-column:2;grid-template-columns:minmax(0,1fr);margin:0;padding:0 0 8px 20px;border-top:0;border-inline-start:1px solid #dbe7f0}\n#app[data-ma408][data-ma410] .ma415-metric span,#app[data-ma408][data-ma410] .ma415-section small,#app[data-ma408][data-ma410] .ma415-status{font-size:var(--ma412-secondary,15px)!important}\n#app[data-ma408][data-ma410] .ma415-section button{font-size:var(--ma412-text,17px)!important}\n#app[data-ma408][data-ma410] .ma415-section h2{font-size:calc(20 * var(--ma412-unit,1px) * var(--ma412-density,1))!important}\n#app[data-ma408][data-ma410] .ma408-tabs button[data-ma408-tab][aria-current=true]{color:var(--ma410-tab)!important}\n#app[data-ma410] .ma415-barcol{position:relative}\n#app[data-ma410] .ma415-barcol:focus-within{outline:2px solid #1677c8}\n}\n@media(min-width:1400px) and (hover:hover) and (pointer:fine){#app[data-ma410] .ma-simple-page[data-ma415-layout=split]>.ma415-vision{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 22px}}\n";style.textContent+="\n@media(min-width:1024px) and (hover:hover) and (pointer:fine){\n#app[data-ma408][data-ma410] .ma415-chart button.ma415-barcol{display:flex!important;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;min-height:96px;min-width:34px;padding:4px 1px!important;border-radius:3px!important}\n#app[data-ma410] .ma415-chart button.ma415-barcol:hover{background:#edf7ff!important}\n#app[data-ma410] .ma415-chart button.ma415-barcol:focus-visible{outline:2px solid #1677c8;outline-offset:-2px}\n#app[data-ma410] .ma415-resource{display:flex;align-items:center;gap:10px}\n#app[data-ma410] .ma415-resource>.ma415-illustration{width:74px;flex:0 0 74px}\n#app[data-ma410] .ma415-resource>div:last-child{min-width:0;flex:1}\n}\n";document.head.append(style);
 function schedule(){if(queue)return;queue=true;requestAnimationFrame(()=>{queue=false;try{renderPanel()}catch(e){remove();console.warn('E02 V415',e?.message)}})}
 new MutationObserver(records=>{if(records.some(r=>r.type==='childList'||overridden.has(r.target)||unhidden.has(r.target)))schedule()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class','hidden']});document.addEventListener('click',e=>{if(!e.target.closest?.('.ma409-nav'))document.querySelectorAll('.ma409-nav[open]').forEach(n=>n.open=false);schedule()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){const d=document.querySelector('.ma409-nav[open]');if(d){d.open=false;d.querySelector('summary')?.focus()}}});window.addEventListener('pageshow',schedule);desktop.addEventListener('change',schedule);schedule();
})();

function studentDesignModel416(){
 const main=[['student-home','Accueil','Home','الرئيسية','#1768ac','M3 10l9-7 9 7v10h-6v-7H9v7H3z'],['student-subjects','Apprentissage','Learning','التعلم','#1677c8','M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3z'],['student-group','Mes classes','My classes','صفوفي','#00856e','M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6m8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6M2 20v-3c0-4 12-4 12 0v3m2-6c3 0 6 1 6 4v2'],['student-personal-hub','Outils','Tools','الأدوات','#087e9c','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],['student-ege','Mon EGE','My EGE','ملف EGE','#b96500','M3 9l9-5 9 5-9 5zM6 11v6q6 5 12 0v-6M21 9v7']];
 const sections={ 'student-home':['student-home'],'student-subjects':['student-subjects','student-subject','student-guided','student-progress-hub','student-learning','student-exams','student-corrections','student-favorites','student-progress'],'student-group':['student-group','student-classroom','student-homework','student-shares'],'student-personal-hub':['student-personal-hub','student-tools-hub','laboratory-hub','student-calculator','student-simulator'],'student-ege':['student-ege','student-annex','student-docs','student-dossiers','student-export','student-terrain','student-wizard']};
 const extras=[['student-challenge','Challenge','Challenge','تحدي','#9333b8'],['ads-directory','Soutien scolaire','Tutoring','الدعم الدراسي','#168349'],['student-group-tutoring','Mon soutien scolaire','My tutoring','دعمي الدراسي','#168349'],['student-notices','Notifications','Notifications','الإشعارات','#1677c8'],['profile','Profil et paramètres','Profile and settings','الملف والإعدادات','#1768ac'],['student-help','Aide','Help','المساعدة','#52657a']];
 const section=r=>Object.keys(sections).find(k=>sections[k].includes(r))||r;
 const allowed=r=>Object.values(sections).some(v=>v.includes(r))||extras.some(x=>x[0]===r);
 const eligible=p=>(p.study_level||p.academic_level)==='Terminale'&&['GFM','OGRH','IAG'].includes(p.series||p.study_track);
 const density=v=>['compact','standard','comfort'].includes(v)?v:'standard';
 const normalize=v=>String(v??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/\s+/g,' ').trim();
 const toolFamily=t=>{const x=normalize(t);if(/bac|its|examen|scolair/.test(x))return 'school';if(/compt|financ|factur|journal|pcg|bilan/.test(x))return 'finance';if(/html|css|javascript|python|algo|sql|reseau|informat|program|code|laboratoire/.test(x))return 'digital';if(/chim|phys|circuit|periodique|scientif|science/.test(x))return 'science';if(/calcul|equation|matrice|geometr|statist|graphique|convert|math/.test(x))return 'math';if(/tableur|texte|bureaut|fichier|pdf/.test(x))return 'office';if(/langue|diction|conjug|audio|lecteur|enregistr/.test(x))return 'language';if(/organigram|gantt|carte|planifi|chronolog|communication|bibliograph/.test(x))return 'org';return 'other'};
 return {main,sections,extras,section,allowed,eligible,density,normalize,toolFamily};
}
function installStudentDesign416(){
 'use strict';
 if(location.hostname!=='monavenir.janagaleh.com')return;
 const S=studentDesignModel416(),D=document;
 const style=D.createElement('style');style.id='ma416-student-design';style.textContent="\n/* MonAvenir Student Design System V1.0. Strictly scoped to authenticated student UI. */\n@media screen{\nhtml:has(#app[data-ma416]),body:has(#app[data-ma416]){background:#fff!important;background-image:none!important}\nhtml body #app[data-ma416]{--ma416-blue:#1768ac;--ma416-ink:#20364b;--ma416-muted:#52657a;--ma416-line:#e1eaf1;--ma416-unit:clamp(1px,.074vw,1.12px);--ma416-scale:1;--ma416-text:calc(17 * var(--ma416-unit) * var(--ma416-scale));--ma416-small:calc(15 * var(--ma416-unit) * var(--ma416-scale));--ma416-title:calc(32 * var(--ma416-unit) * var(--ma416-scale));--ma416-icon:calc(26 * var(--ma416-unit) * var(--ma416-scale));background:#fff!important;background-image:none!important;color:var(--ma416-ink);padding-bottom:0!important}\n#app[data-ma416][data-ma416-density=compact]{--ma416-scale:.92}\n#app[data-ma416][data-ma416-density=comfort]{--ma416-scale:1.12}\nhtml body #app[data-ma416]>.ma416-bar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:8px 3%;min-height:64px;box-sizing:border-box;width:100%;background:#fff;border-bottom:1px solid var(--ma416-line);position:relative;z-index:20;box-shadow:none;color:var(--ma416-ink)}\n#app[data-ma416] .ma416-brand,#app[data-ma416] .ma416-link,#app[data-ma416] .ma416-icon-button,#app[data-ma416] .ma416-menu button{font:inherit;color:inherit;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;min-height:44px;cursor:pointer;white-space:normal}\n#app[data-ma416] .ma416-brand{font-size:calc(26 * var(--ma416-unit) * var(--ma416-scale));font-weight:750;color:var(--ma416-blue)!important;padding:4px 8px}\n#app[data-ma416] .ma416-links{display:flex;flex:1;justify-content:center;align-items:stretch;gap:4px;flex-wrap:wrap;min-width:0}\n#app[data-ma416] .ma416-link{display:flex;align-items:center;justify-content:center;gap:7px;padding:7px 10px;font-size:calc(18 * var(--ma416-unit) * var(--ma416-scale));border-bottom:3px solid transparent!important;color:var(--ma416-muted)!important}\n#app[data-ma416] .ma416-link[aria-current=page]{border-bottom-color:var(--ma416-accent)!important;color:var(--ma416-accent)!important;font-weight:650}\n#app[data-ma416] .ma416-link svg,#app[data-ma416] .ma416-icon-button svg{width:22px;height:22px;flex:none;color:var(--ma416-accent,var(--ma416-blue))}\n#app[data-ma416] .ma416-account{display:flex;align-items:center;gap:2px;margin-inline-start:auto}\n#app[data-ma416] .ma416-icon-button{width:44px;display:grid;place-items:center}\n#app[data-ma416] .ma416-more{position:relative}\n#app[data-ma416] .ma416-more>summary{list-style:none;display:grid;place-items:center;min-width:44px;min-height:44px;cursor:pointer;color:var(--ma416-blue);font-size:28px}\n#app[data-ma416] .ma416-more>summary::-webkit-details-marker{display:none}\n#app[data-ma416] .ma416-menu{position:absolute;inset-inline-end:0;top:100%;width:min(300px,calc(100vw - 28px));max-height:65dvh;overflow:auto;overscroll-behavior:contain;border:1px solid var(--ma416-line);background:#fff;padding:6px;z-index:50}\n#app[data-ma416] .ma416-menu button{display:block;width:100%;text-align:start;padding:8px 10px;font-size:var(--ma416-text)}\n#app[data-ma416] .ma416-menu button:hover,#app[data-ma416] .ma416-link:hover{background:#edf7ff!important}\n#app[data-ma416] .ma416-density{display:grid;gap:5px;padding:8px;color:var(--ma416-muted);font-size:var(--ma416-small)}\n#app[data-ma416] .ma416-density select,#app[data-ma416] .ma416-density input,#app[data-ma416] .ma416-tool-filter select{max-width:100%;min-width:0;min-height:44px;border:1px solid #cbd8e4;border-radius:6px;padding:8px;background:#fff;color:var(--ma416-ink);font:inherit;font-size:var(--ma416-text)}\n#app[data-ma416] .ma416-bar :is(button,summary,select):focus-visible{outline:2px solid var(--ma416-blue);outline-offset:2px}\nhtml body #app[data-ma416]:not([data-ma416-legacy=open]) :is(.ma402-top,.ma410-top,.bottomnav){display:none!important}\nhtml body #app[data-ma416]:not([data-ma416-legacy=open])>.app-header{display:none!important}\nhtml body #app[data-ma416][data-ma416-legacy=open]>.app-header{display:flex!important;position:relative!important;top:auto!important;background:#fff!important;color:var(--ma416-ink)!important}\nhtml body #app[data-ma416] .screen{background:#fff!important;background-image:none!important;color:var(--ma416-ink);box-sizing:border-box}\nhtml body #app[data-ma416] .ma-simple-page,html body #app[data-ma416] .ma402-shell{background:#fff!important;box-shadow:none!important;border:0!important;max-width:none!important;font-size:var(--ma416-text)!important;line-height:1.45}\nhtml body #app[data-ma416] :is(.ma-simple-heading h1,.ma402-greet){font-size:var(--ma416-title)!important;color:var(--ma416-ink)!important;line-height:1.2!important}\nhtml body #app[data-ma416] :is(.ma-simple-heading p,.ma402-meta){font-size:var(--ma416-small)!important;color:var(--ma416-muted)!important}\nhtml body #app[data-ma416] .ma402-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px}\nhtml body #app[data-ma416] .ma402-grid .ma402-link{min-height:72px!important;display:grid!important;grid-template-columns:auto minmax(0,1fr);justify-items:start;align-content:center;align-items:center;gap:4px 12px!important;text-align:start!important;padding:9px 0!important;border-bottom:1px solid var(--ma416-line)!important}\nhtml body #app[data-ma416] .ma402-link svg{grid-row:1/3;width:var(--ma416-icon)!important;height:var(--ma416-icon)!important}\nhtml body #app[data-ma416] .ma402-link strong{font-size:var(--ma416-text)!important}\nhtml body #app[data-ma416] .ma402-link small{font-size:var(--ma416-small)!important}\nhtml body #app[data-ma416] .ma402-link .ma404-progress{grid-column:2}\nhtml body #app[data-ma416] .ma402-shortcuts button,html body #app[data-ma416] .ma405-task-copy strong{font-size:var(--ma416-text)!important}\nhtml body #app[data-ma416] .ma405-task-copy small{font-size:var(--ma416-small)!important}\nhtml body #app[data-ma416] .ma405-heading{font-size:calc(22 * var(--ma416-unit) * var(--ma416-scale))!important;color:var(--ma416-blue)!important}\n#app[data-ma416] .ma416-home-metrics{display:flex;flex-wrap:wrap;gap:10px 24px;padding:12px 0;border-block:1px solid var(--ma416-line);margin:8px 0}\n#app[data-ma416] .ma416-home-metric{flex:1 1 125px;text-align:start;padding:4px 0!important}\n#app[data-ma416] .ma416-home-metric strong{display:block;font-size:calc(32 * var(--ma416-unit) * var(--ma416-scale));color:var(--ma416-accent);line-height:1.2}\n#app[data-ma416] .ma416-home-metric span{font-size:var(--ma416-small);color:var(--ma416-muted)}\nhtml[data-mb-role] body #app[data-ma416].ma-student-bento .screen :is(.ma-simple-subject-grid,.ma-simple-stack,.ma-simple-extra)>:is(button.ma-simple-tile,button.ma-simple-row,button.mga-guide-subject,a.ma-simple-tile),html body #app[data-ma416] .screen :is(.ma-simple-subject-grid,.ma-simple-stack,.ma-simple-extra)>:is(button.ma-simple-tile,button.ma-simple-row,button.mga-guide-subject,a.ma-simple-tile){display:flex;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;min-height:58px!important;height:auto!important;max-height:none!important;padding:9px 4px!important;margin:0!important;gap:10px!important;background:transparent!important;background-image:none!important;box-shadow:none!important;border:0!important;border-bottom:1px solid var(--ma416-line)!important;border-radius:0!important;color:var(--ma416-ink)!important;font-size:var(--ma416-text)!important;white-space:normal!important;overflow-wrap:anywhere!important;text-align:start!important}\nhtml[data-mb-role] body #app[data-ma416].ma-student-bento .screen :is(.ma-simple-subject-grid,.ma-simple-stack,.ma-simple-extra)>:is(button.ma-simple-tile,button.ma-simple-row,button.mga-guide-subject,a.ma-simple-tile) svg{width:var(--ma416-icon)!important;height:var(--ma416-icon)!important;color:var(--ma410-ink,var(--ma416-blue))!important;flex:none}\n#app[data-ma416] .ma416-tool-filter{display:flex;align-items:end;flex-wrap:wrap;gap:8px 14px;border-bottom:1px solid var(--ma416-line);padding:6px 0;margin-bottom:8px}\n#app[data-ma416] .ma416-tool-filter label{flex:1 1 180px;padding:0}\n#app[data-ma416] .ma416-count{color:var(--ma416-muted);font-size:var(--ma416-small)}\n#app[data-ma416] [data-ma416-filtered]{display:none!important}\n#app[data-ma416] .ma-ege-native-page>.mbenc-body{background:#fff!important;max-width:1600px!important}\n#app[data-ma416] .ma-ege-native-page .ma-ege-tabs{background:#fff!important}\n#app[data-ma416] .ma-ege-native-page>.mbenc-body>.mbenc-card{border:0!important;border-bottom:1px solid var(--ma416-line)!important;border-radius:0!important;box-shadow:none!important}\n}\n@media screen and (min-width:1024px){\nhtml[data-mb-role] body #app[data-ma416] .screen,html body #app[data-ma416] .screen,html body #app[data-ma416][data-ma402-home] .screen,html[data-mb-role] body #app[data-ma416][data-ma408][data-ma410] .screen{width:95%!important;max-width:1680px!important;margin-inline:auto!important}\nhtml body #app[data-ma416] .ma402-shell{width:100%!important;max-width:none!important}\nhtml body #app[data-ma416] .ma402-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:0 24px}\nhtml body #app[data-ma416] .ma405-today{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px}\nhtml body #app[data-ma416] .ma405-today[hidden]{display:none!important}\nhtml body #app[data-ma416] .ma405-today .ma405-heading{grid-column:1/-1}\n}\n@media screen and (max-width:767px){\nhtml body #app[data-ma416]{--ma416-title:calc(24px * var(--ma416-scale));--ma416-text:calc(16px * var(--ma416-scale));--ma416-small:calc(14px * var(--ma416-scale));--ma416-icon:24px}\nhtml body #app[data-ma416]>.ma416-bar{padding:4px 10px;gap:2px 6px}\n#app[data-ma416] .ma416-brand{font-size:21px}\n#app[data-ma416] .ma416-links{order:3;flex:1 0 100%;justify-content:space-around;gap:0;flex-wrap:nowrap}\n#app[data-ma416] .ma416-link{flex:1;min-width:0;flex-direction:column;gap:3px;font-size:11px;padding:5px 2px;overflow-wrap:anywhere}\n#app[data-ma416] .ma416-link svg{width:22px;height:22px}\nhtml body #app[data-ma416] .ma402-grid{grid-template-columns:minmax(0,1fr);gap:0}\n}\n@media print{#app[data-ma416]>.ma416-bar,#app[data-ma416] .ma416-tool-filter{display:none!important}}\n";style.textContent+="\n@media screen{\n#app[data-ma416] .ma416-section-summary{margin:8px 0 14px;padding:4px 0 10px;border-bottom:1px solid var(--ma416-line);color:var(--ma416-ink)}\n#app[data-ma416] .ma416-subnav{display:flex;flex-wrap:wrap;gap:4px 12px;margin:0 0 10px}\n#app[data-ma416] .ma416-subnav button{background:transparent!important;border:0!important;border-radius:0!important;border-bottom:3px solid transparent!important;box-shadow:none!important;color:var(--ma416-muted)!important;font-size:var(--ma416-text)!important;padding:8px 10px;min-height:44px;white-space:normal;cursor:pointer}\n#app[data-ma416] .ma416-subnav button[aria-current=page]{border-bottom-color:#00856e!important;color:#00856e!important;font-weight:650}\n#app[data-ma416] .ma416-summary-metrics{display:flex;flex-wrap:wrap;gap:8px 24px}\n#app[data-ma416] .ma416-summary-metric{flex:1 1 150px;min-width:0}\n#app[data-ma416] .ma416-summary-metric strong{display:block;color:var(--ma416-accent);font-size:calc(26 * var(--ma416-unit) * var(--ma416-scale));overflow-wrap:anywhere;line-height:1.25}\n#app[data-ma416] .ma416-summary-metric small{display:block;color:var(--ma416-muted);font-size:var(--ma416-small)}\n#app[data-ma416] .screen>.page-head h1{font-size:var(--ma416-title)!important;line-height:1.2;color:var(--ma416-ink)!important}\n#app[data-ma416] .screen>.page-head :is(p,.page-eyebrow){color:var(--ma416-muted)!important;font-size:var(--ma416-small)!important}\n#app[data-ma416] .screen>:is(.card,.section-stack)>.card,#app[data-ma416] .screen>.card{background:#fff!important;box-shadow:none!important;border-radius:0!important;border:0!important;border-bottom:1px solid var(--ma416-line)!important}\n#app[data-ma416] .screen>:is(.card,.section-stack) :is(.field>.input,.field>.select,.field>textarea){font-size:var(--ma416-text)!important;max-width:100%;box-sizing:border-box}\nbody:has(#app[data-ma416]) dialog:is(.mm-dialog,.mgc-dialog,.mpg-dialog,.mpa-dialog,.mce-dialog,.mfa-dialog,.mad3-dialog,.mad4-dialog,.ms-stock-dialog,.maam-dialog,.magf-dialog,.mapr-dialog,.mac1-dialog,.mac2-dialog,.mad-dialog,.lr-dialog){background:#fff!important;box-shadow:none!important;border:1px solid #e1eaf1!important}\n}\n@media print{#app[data-ma416] .ma416-section-summary{display:none!important}}\n";D.head.append(style);
 const tr=(f,e,a)=>lang()==='ar'?a:lang()==='en'?e:f,lang=()=>String(window.MBLang?.get?.()||D.documentElement.lang||'fr').slice(0,2);
 const profile=()=>st.profile||{},uid=()=>String(st.user?.id||'');
 const safe=()=>typeof st!=='undefined'&&typeof go==='function'&&typeof screenList!=='undefined'&&st.role==='eleve'&&!!uid()&&st.loaded&&!st.pendingPasswordReset&&!!profile().avatar_path&&!!window.EGEAccount&&!window.EGEAccount.blocked(profile())&&!window.EGEAccount.incomplete(profile(),st.role);
 const routeValid=r=>screenList.some(x=>x[0]===r)&&(r!=='student-ege'||S.eligible(profile()));
 const el=(tag,cls='',str='')=>{const n=D.createElement(tag);if(cls)n.className=cls;if(str)n.textContent=str;return n};
 const key=()=>`ma:lot100:E02:density:${uid()}`;
 function stored(){try{return S.density(localStorage.getItem(key()))}catch{return 'standard'}}
 let queued=false,bar=null,owner='',rootRef=null,signature='',toolsState=null,summaryState=null;
 const glyph=d=>{const n=D.createElementNS('http://www.w3.org/2000/svg','svg'),p=D.createElementNS(n.namespaceURI,'path');n.setAttribute('viewBox','0 0 24 24');n.setAttribute('aria-hidden','true');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.7');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');n.append(p);return n};
 function nav(r,who){if(!safe()||uid()!==who||!routeValid(r)||st.busy)return;if(r===st.screen)return;go(r)}
 function button(label,fn,cls=''){const b=el('button',cls,label);b.type='button';b.addEventListener('click',fn);return b}
 function clearTools(){if(toolsState){for(const n of toolsState.rows)delete n.dataset.ma416Filtered;toolsState.ui.remove();toolsState=null}}
 function clearSummary(){summaryState?.remove();summaryState=null}
 function clear(){clearSummary();clearTools();bar?.remove();bar=null;signature='';owner='';if(rootRef){delete rootRef.dataset.ma416;delete rootRef.dataset.ma416Density;delete rootRef.dataset.ma416Legacy}rootRef=null;toolsState=null}
 function build(root){
  const who=uid();const host=el('header','ma416-bar'),brand=button('MonAvenir',()=>nav('student-home',who),'ma416-brand'),links=el('nav','ma416-links');links.setAttribute('aria-label',tr('Navigation principale','Main navigation','القائمة الرئيسية'));
  for(const r of S.main.filter(a=>routeValid(a[0]))){const b=button('',()=>nav(r[0],who),'ma416-link');b.dataset.route=r[0];b.style.setProperty('--ma416-accent',r[4]);b.append(glyph(r[5]),el('span','',tr(r[1],r[2],r[3])));if(S.section(st.screen)===r[0])b.setAttribute('aria-current','page');links.append(b)}
  const actions=el('div','ma416-account');
  for(const r of S.extras.filter(a=>['student-notices','profile'].includes(a[0])&&routeValid(a[0]))){const b=button('',()=>nav(r[0],who),'ma416-icon-button');b.setAttribute('aria-label',tr(r[1],r[2],r[3]));b.title=tr(r[1],r[2],r[3]);b.append(glyph(r[0]==='profile'?'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21v-2a8 8 0 0 1 16 0v2':'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4'));actions.append(b)}
  const more=el('details','ma416-more'),dot=el('summary','','⋮');dot.setAttribute('aria-label',tr('Autres actions','More actions','خيارات أخرى'));const menu=el('div','ma416-menu');more.append(dot,menu);
  for(const r of S.extras.filter(a=>routeValid(a[0]))){menu.append(button(tr(r[1],r[2],r[3]),()=>{more.open=false;nav(r[0],who)}))}
  for(const [r,f,e,a] of [['student-tools-hub','Laboratoire numérique','Digital lab','المختبر الرقمي'],['student-favorites','Favoris','Favourites','المفضلة'],['student-progress','Mes résultats','My results','نتائجي'],['student-shares','Documents reçus','Received documents','الوثائق المستلمة']])if(routeValid(r))menu.append(button(tr(f,e,a),()=>{more.open=false;nav(r,who)}));
  const density=el('label','ma416-density');density.append(el('span','',tr('Densité d’affichage','Display density','كثافة العرض')));const select=el('select');for(const [v,f,e,a] of [['compact','Compacte','Compact','مدمجة'],['standard','Standard','Standard','قياسية'],['comfort','Confort','Comfort','مريحة']]){const o=el('option','',tr(f,e,a));o.value=v;select.append(o)}select.value=stored();select.addEventListener('change',()=>{if(!safe()||uid()!==who)return;const value=S.density(select.value);try{localStorage.setItem(key(),value)}catch{}root.dataset.ma416Density=value;if(root.dataset.ma410)root.dataset.ma412Density=value});density.append(select);menu.append(density);
  if(typeof window.MBLang?.set==='function'){const label=el('label','ma416-density');label.append(el('span','',tr('Langue','Language','اللغة')));const s=el('select');for(const [v,t] of [['fr','Français'],['en','English'],['ar','العربية']]){const o=el('option','',t);o.value=v;s.append(o)}s.value=lang();s.onchange=()=>{if(safe()&&uid()===who&&['fr','en','ar'].includes(s.value))window.MBLang.set(s.value)};label.append(s);menu.append(label)}
  const legacy=button(tr('Autres commandes existantes','Original account and screen controls','الأوامر الأصلية'),()=>{if(!safe()||uid()!==who)return;const open=root.dataset.ma416Legacy==='open';root.dataset.ma416Legacy=open?'closed':'open';legacy.setAttribute('aria-expanded',String(!open));more.open=false});legacy.setAttribute('aria-expanded',String(root.dataset.ma416Legacy==='open'));menu.append(legacy);
  const logout=root.querySelector('.app-header [data-ege-header="logout"],.app-header .mb97-logout');if(logout)menu.append(button(tr('Se déconnecter','Sign out','تسجيل الخروج'),()=>{if(safe()&&uid()===who&&logout.isConnected)logout.click()}));
  actions.append(more);host.append(brand,links,actions);return host;
 }
 function installTools(root,screen){
  if(!['student-personal-hub','student-tools-hub','laboratory-hub'].includes(st.screen)||!screen){clearTools();return}
  const page=screen.querySelector('.ma-simple-page');if(!page){clearTools();return}
  const rows=[...page.querySelectorAll('.ma-simple-stack>button.ma-simple-row,.ma-simple-stack>button.ma-simple-tile,.ma-simple-stack>a.ma-simple-tile')];
  if(!rows.length){clearTools();return}
  // Retain every native tool node and handler. Only add search and family metadata.
  const sig=rows.map(n=>n.textContent).join('|');let ui=page.querySelector('.ma416-tool-filter');
  if(ui?.dataset.sig===sig&&toolsState?.ui===ui&&toolsState.rows.length===rows.length&&rows.every((n,i)=>n===toolsState.rows[i]))return;
  clearTools();if(ui)ui.remove();
  ui=el('section','ma416-tool-filter');ui.dataset.sig=sig;
  const label=el('label','ma416-density');label.append(el('span','',tr('Rechercher un outil','Find a tool','البحث عن أداة')));const input=el('input');input.type='search';input.placeholder=tr('Nom ou fonction…','Name or function…','الاسم أو الوظيفة…');label.append(input);
  const family=el('select');family.setAttribute('aria-label',tr('Famille d’outils','Tool family','فئة الأدوات'));
  const names={math:tr('Calcul et mathématiques','Math and calculation','الحساب والرياضيات'),finance:tr('Gestion financière','Finance','الإدارة المالية'),science:tr('Sciences','Science','العلوم'),digital:tr('Informatique','Computing','المعلوماتية'),office:tr('Bureautique','Office tools','المكتب'),org:tr('Organisation','Organisation','التنظيم'),language:tr('Langues','Languages','اللغات'),school:tr('Préparation scolaire','School preparation','الاستعداد المدرسي'),other:tr('Autres','Other','أخرى')};
  const all=el('option','',tr('Toutes les familles','All families','كل الفئات'));all.value='';family.append(all);
  for(const k of [...new Set(rows.map(n=>S.toolFamily(n.textContent)))]){const o=el('option','',names[k]);o.value=k;family.append(o)}
  const status=el('small','ma416-count');status.setAttribute('role','status');const filter=()=>{let count=0;const q=S.normalize(input.value);for(const n of rows){const match=(!family.value||S.toolFamily(n.textContent)===family.value)&&S.normalize(n.textContent).includes(q);if(match){delete n.dataset.ma416Filtered;count++}else n.dataset.ma416Filtered='1'}status.textContent=String(count)+' '+tr('accès disponibles','available links','روابط متاحة')};input.oninput=filter;family.onchange=filter;ui.append(label,family,status);const heading=page.querySelector('.ma-simple-heading');if(heading)heading.after(ui);else page.prepend(ui);toolsState={ui,rows};filter();
 }
function sectionSummary416(root,screen){
 const route=st.screen;
 const classes=['student-group','student-shares','student-homework','student-classroom'];
 const egeRoutes=['student-ege','student-docs','student-dossiers'];
 if(!classes.includes(route)&&!egeRoutes.includes(route)){clearSummary();return}
 const host=egeRoutes.includes(route)&&root.classList.contains('ma-ege-page-active')?root.querySelector('.ma-ege-native-page>.mbenc-body'):screen?.querySelector('.ma-simple-page')||screen;
 if(!host){clearSummary();return}
 const who=uid(),items=[],metrics=[];
 if(classes.includes(route)){
   for(const [r,f,e,a] of [['student-group','Classes','Classes','الصفوف'],['student-shares','Documents reçus','Received documents','الوثائق المستلمة'],['student-homework','Travaux','Assignments','الواجبات'],['student-classroom','Suivi scolaire','School progress','المتابعة الدراسية']])if(routeValid(r))items.push([r,tr(f,e,a)]);
   if(Array.isArray(st.groups)&&Array.isArray(st.members)){
    const own=new Set(st.members.filter(m=>m.student_id===who).map(m=>m.group_id));
    const groups=st.groups.filter(g=>own.has(g.id)&&g.active!==false&&!g.deleted_at&&!g.archived_at&&!g.suspended_at);
    metrics.push([String(groups.length),tr('Classes actives','Active classes','صفوف نشطة'),'#00856e']);
   }
 }else if(S.eligible(profile())){
  if(Array.isArray(st.docs)){
   const docs=st.docs.filter(d=>d.owner_id===who&&!d.deleted_at&&!d.archived_at&&!d.suspended_at);
   metrics.push([String(docs.length),tr('Dossiers actifs','Active files','ملفات نشطة'),'#b96500']);
   try{
    const doc=typeof currentDoc==='function'?currentDoc():null;
    if(doc&&docs.some(d=>d.id===doc.id)&&st.draft&&window.MAEgeGPS?.model){
     const model=window.MAEgeGPS.model(st.draft);
     if(Array.isArray(model)&&model.length&&model.every(x=>typeof x.done==='boolean')){
      const done=model.filter(x=>x.done).length;
      metrics.push([Math.round(100*done/model.length)+' %',tr('Avancement du dossier ouvert','Open file progress','تقدم الملف المفتوح'),'#b96500'],[done+' / '+model.length,tr('Étapes réalisées','Completed steps','مراحل مكتملة'),'#00856e']);
      const next=model.find(x=>!x.done&&x.label);
      if(next)metrics.push([String(next.label).slice(0,100),tr('Prochaine étape','Next step','المرحلة التالية'),'#7950c7']);
     }
    }
   }catch{}
  }
 }
 if(!metrics.length&&!items.length){clearSummary();return}
 const sig=JSON.stringify([route,who,lang(),items,metrics]);
 if(summaryState?.isConnected&&summaryState.parentElement===host&&summaryState.dataset.sig===sig)return;
 clearSummary();const node=el('section','ma416-section-summary');node.dataset.sig=sig;
 if(items.length){const navEl=el('nav','ma416-subnav');navEl.setAttribute('aria-label',tr('Navigation des classes','Class navigation','قائمة الصفوف'));for(const [r,label] of items){const b=button(label,()=>nav(r,who));if(route===r)b.setAttribute('aria-current','page');navEl.append(b)}node.append(navEl)}
 if(metrics.length){const row=el('div','ma416-summary-metrics');for(const [value,label,color] of metrics){const n=el('div','ma416-summary-metric');n.style.setProperty('--ma416-accent',color);n.append(el('strong','',value),el('small','',label));row.append(n)}node.append(row)}
 const heading=host.querySelector(':scope > .ma-simple-heading,:scope > .page-head');if(heading)heading.after(node);else host.prepend(node);summaryState=node;
}
 function run(){
  const root=D.getElementById('app');
  if(!root||!safe()||!S.allowed(st.screen)||!routeValid(st.screen)){clear();return}
  if(rootRef!==root||owner!==uid()){clear();rootRef=root;owner=uid()}
  const screen=root.querySelector('.screen'),ege=root.querySelector('.ma-ege-native-page');
  if(!screen&&!ege){if(bar)bar.remove();bar=null;return}
  const next=[uid(),st.screen,lang(),S.eligible(profile()),root.querySelector('.app-header')?'header':'no-header'].join('|');
  root.dataset.ma416='1';if(root.dataset.ma416Density!==stored())root.dataset.ma416Density=stored();
  if(!bar?.isConnected||signature!==next){bar?.remove();bar=build(root);root.prepend(bar);signature=next;delete root.dataset.ma416Legacy}
  if(root.dataset.ma410&&root.dataset.ma412Density!==root.dataset.ma416Density)root.dataset.ma412Density=root.dataset.ma416Density;
  installTools(root,screen);sectionSummary416(root,screen);
 }
 function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;try{run()}catch(e){clear();console.warn('Student Design V416',e?.message)}})}
 new MutationObserver(r=>{if(r.some(m=>m.type==='childList'||m.type==='attributes'&&m.target===rootRef&&m.attributeName==='class'))schedule()}).observe(D.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 D.addEventListener('click',e=>{if(!e.target.closest?.('.ma416-more')){const d=bar?.querySelector('details[open]');if(d)d.open=false}schedule()});
 D.addEventListener('keydown',e=>{if(e.key==='Escape'){const d=bar?.querySelector('details[open]');if(d){d.open=false;d.querySelector('summary')?.focus()}}});
 window.addEventListener('pageshow',schedule);window.addEventListener('storage',schedule);schedule();
}
installStudentDesign416();
