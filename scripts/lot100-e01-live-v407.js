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
function paintHome(shell){if(!shell?.isConnected||!safe()||st.screen!=='student-home')return;const uid=st.user.id,items=homeItems(uid);const badge=shell.querySelector('.ma407-unread');if(badge){const n=homeOwner===uid?Number(homeSnapshot?.notices?.unread):0;const shown=Number.isInteger(n)&&n>0;const label=shown?String(n):'';if(badge.textContent!==label)badge.textContent=label;badge.hidden=!shown}const panel=shell.querySelector('.ma405-today');if(!panel)return;const sig=JSON.stringify([uid,lang(),items,homePending]);if(panel.dataset.sig===sig)return;panel.dataset.sig=sig;panel.replaceChildren();panel.hidden=items.length===0&&!homePending;if(panel.hidden)return;panel.append(el('h2','ma405-heading',tr('Mon travail aujourd’hui','My work today','عملي اليوم')));for(const r of items){const b=button('',()=>{if(st.user?.id!==uid||!valid(r.route))return;if(r.id==='revision'){openHomeReviews(uid);return}go(r.route)},'ma405-task');b.style.setProperty('--task-accent',r.color);const icon=glyph(homeGlyphs[r.id]);const copy=el('span','ma405-task-copy');copy.append(el('strong','',r.title),el('small','',r.detail));const arrow=glyph('M9 18l6-6-6-6');arrow.classList.add('ma405-arrow');b.append(icon,copy,arrow);panel.append(b)}if(homePending){const msg=el('p','ma405-loading',tr('Actualisation des activités…','Updating activities…','تحديث الأنشطة…'));msg.setAttribute('role','status');panel.append(msg)}}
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
