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
