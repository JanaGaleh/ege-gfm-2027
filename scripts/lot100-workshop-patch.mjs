// LOT100 : modifications ciblées, compatibles avec le module source déjà versionné.
export function patchWorkshop(source) {
  const replace=(a,b)=>{if(source.split(a).length!==2)throw Error('Atelier incompatible : '+a.slice(0,80));source=source.replace(a,()=>b)};
  replace("add(13,1,'Plan comptable général','Référentiel officiel à raccorder ; aucune liste inventée','',null,'pending');", "add(13,1,'Plan comptable général','PCG Djibouti 2012 : référentiel officiel et recherche dans une liste importée localement','',null,'pcg');");
  replace("let current=null,cleanup=()=>{};", "let current=null,cleanup=()=>{},generation=0; const isActive=(id,g)=>current===id&&generation===g&&allowed(id)&&host.isConnected;");
  replace("function open(id){cleanup();cleanup=()=>{};", "function open(id){generation++;cleanup();cleanup=()=>{};");
  replace("current=id;body.replaceChildren();", "current=id;const g=generation;const active=()=>isActive(id,g);body.replaceChildren();");
  replace("()=>{cleanup();cleanup=()=>{};body.replaceChildren();catalog.hidden=false;top.hidden=false;current=null}","()=>{generation++;cleanup();cleanup=()=>{};body.replaceChildren();catalog.hidden=false;top.hidden=false;current=null}");
  replace("()=>native?.(id)","()=>{if(active())native?.(id)}");
  replace("if(t.kind==='pending'){",`if(t.kind==='pcg'){
  const official=node('a','Consulter le PCG Djibouti 2012 — Ministère des Finances');official.href='https://www.ministere-finances.dj/PlanComptableGeneralDjibouti2012.php';official.target='_blank';official.rel='noopener noreferrer';
  const pdf=node('a','Document officiel intégral (PDF)');pdf.href='https://budget.gouv.dj/wp-content/uploads/2022/07/PLAN-COMPTABLE-GENERAL-DE-DJIBOUT.pdf';pdf.target='_blank';pdf.rel='noopener noreferrer';
  const upload=node('input');upload.type='file';upload.accept='.csv,.txt,text/csv,text/plain';upload.setAttribute('aria-label','Importer une liste de comptes CSV');
  const q=node('input');q.type='search';q.setAttribute('aria-label','Rechercher un compte');q.placeholder='Numéro ou libellé';
  const list=node('div');let accounts=[];const normalize=v=>String(v).normalize('NFD').replace(/\\p{M}/gu,'').toLowerCase();
  function render(){list.replaceChildren();const query=normalize(q.value.trim());const matches=accounts.filter(x=>normalize(x.join(' ')).includes(query));list.append(node('p',matches.length+' compte(s) dans la liste importée'));const table=node('table');for(const [code,label] of matches.slice(0,100)){const row=node('tr');row.append(node('td',code),node('td',label));table.append(row)}list.append(table)}
  upload.onchange=async()=>{const f=upload.files?.[0];if(!f||!active())return;if(f.size>2*1024*1024){status.textContent='Fichier trop volumineux.';return}try{const raw=await f.text();if(!active())return;const lines=raw.replace(/^\\uFEFF/,'').split(/\\r?\\n/).filter(x=>x.trim());const next=[];const seen=new Set();for(let i=0;i<lines.length;i++){const row=lines[i],sep=row.indexOf(';');if(i===0&&/^(numero|numéro|code|compte);/i.test(row))continue;if(sep<0)throw Error('Format attendu : numéro;libellé');const code=row.slice(0,sep).trim(),label=row.slice(sep+1).trim();if(!/^\\d{1,12}$/.test(code)||!label||label.length>300||seen.has(code))throw Error('Compte invalide ou dupliqué à la ligne '+(i+1));seen.add(code);next.push([code,label])}if(!next.length||next.length>20000)throw Error('Liste vide ou trop longue');accounts=next;status.textContent='Liste importée non certifiée. Vérifiez-la avec le document officiel.';render()}catch(e){if(active())status.textContent=e.message}};q.oninput=render;
  body.append(official,pdf,node('p','La nomenclature intégrale n’est pas encore embarquée. Import facultatif : une ligne numéro;libellé par compte. La liste importée reste locale et non certifiée.'),upload,q,status,list);render();return
}if(t.kind==='pending'){`);
  replace("let canvas=node('canvas'),label=node('input'),ctx=canvas.getContext('2d'),url;", "let canvas=node('canvas'),label=node('input'),ctx=canvas.getContext('2d'),url,loaded=false,revision=0;");
  replace("file.onchange=()=>{let f=file.files?.[0];", "file.onchange=()=>{if(!active())return;loaded=false;const version=++revision;let f=file.files?.[0];");
  replace("img.onload=()=>{canvas.width=", "img.onerror=()=>{if(active()&&version===revision)status.textContent='Image illisible.'};img.onload=()=>{if(!active()||version!==revision)return;canvas.width=");
  replace("ctx.drawImage(img,0,0,canvas.width,canvas.height)};img.src=url", "ctx.drawImage(img,0,0,canvas.width,canvas.height);loaded=true;status.textContent='Image chargée.'};img.src=url");
  replace("canvas.onclick=e=>{if(!label.value.trim())return;", "canvas.onclick=e=>{if(!active()||!loaded||!label.value.trim())return;");
  replace("btn('Exporter PNG',()=>{let a=node('a');", "btn('Exporter PNG',()=>{if(!active()||!loaded){status.textContent='Importez une image valide.';return}let a=node('a');");
  replace("let rec,stream,chunks=[],url;body.append(btn('Enregistrer',async()=>{try{need(!rec||rec.state==='inactive','Enregistrement en cours');stream=await navigator.mediaDevices.getUserMedia({audio:true});rec=new MediaRecorder(stream);", "let rec,stream,chunks=[],url,pending=false;body.append(btn('Enregistrer',async()=>{if(!active()||pending)return;pending=true;try{need(!rec||rec.state==='inactive','Enregistrement en cours');const requested=await navigator.mediaDevices.getUserMedia({audio:true});if(!active()){requested.getTracks().forEach(t=>t.stop());return}stream=requested;rec=new MediaRecorder(stream);");
  replace("rec.onstop=()=>{if(url)", "rec.onstop=()=>{stream?.getTracks().forEach(t=>t.stop());if(!active())return;if(url)");
  replace("rec.start();status.textContent='Enregistrement en cours'}catch(e){status.textContent=e.message}})", "rec.start();status.textContent='Enregistrement en cours'}catch(e){stream?.getTracks().forEach(t=>t.stop());if(active())status.textContent=e.message}finally{pending=false}})");
  replace("const execute=()=>{try{", "const execute=()=>{if(!active())return;try{");
  replace("global.speechSynthesis.speak(u);status.textContent='Lecture demandée';", "u.onstart=()=>{if(active())status.textContent='Lecture en cours'};u.onend=()=>{if(active())status.textContent='Lecture terminée'};u.onerror=()=>{if(active())status.textContent='Lecture audio indisponible ou interrompue.'};status.textContent='Lecture demandée';global.speechSynthesis.speak(u);");
  replace("()=>{try{localStorage.setItem(key(id),input.value);", "()=>{if(!active())return;try{localStorage.setItem(key(id),input.value);");
  replace("()=>{let u=URL.createObjectURL(new Blob([input.value", "()=>{if(!active())return;let u=URL.createObjectURL(new Blob([input.value");
  replace("destroy(){cleanup();host.replaceChildren()}", "destroy(){generation++;current=null;cleanup();host.replaceChildren()}");
  return source;
}
