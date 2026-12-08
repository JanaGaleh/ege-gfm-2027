export function patchEgeConsent(src){
 const rep=(a,b)=>{if(src.split(a).length!==2)throw Error("EGE consentement : motif incompatible "+a.slice(0,100));src=src.replace(a,()=>b)};
 rep("if(refresh(p)){touchTerrain();queueMicrotask(()=>{if(own()&&st.draft===p)Promise.resolve(saveDoc({silent:true})).catch(()=>{})})}\n  const stage=key==='professional'?'interview':key;\n  if(eligible(p,stage))queueMicrotask(()=>ai(p,stage));","// LOT100 : aucun appel IA ni remplacement de contenu à la simple consultation.\n  return;");
 rep("if(maCmp372Fill(p))queueMicrotask(()=>Promise.resolve(saveDoc({silent:true})).catch(()=>{}));","// Le rapprochement documentaire est proposé à la demande, sans réaffectation automatique.");
 rep("const migrated=maCmp374Legacy(p);","const migrated=false; // aucune modification automatique des textes historiques");
 rep("function maEge364Audit(){",`function lot100EgeProposalContext(p){return JSON.stringify({uid:st.user?.id,dossier:st.selectedDocId,mode:p.mode,topic:EGEStudy.topic(p,official)||{},problem:p.problem,company:p.company,annexTitles:p.annexTitles,annexes:p.annexes,questions:p.terrain?.questions,comparisons:p.terrain?.comparisons,similarities:p.terrain?.similarities,differences:p.terrain?.differences,synthesis:p.study?.workspace?.synthesis});}
function maEge364Audit(){`);
 rep("if(!String(r.practice||'').trim())result.push('Document '+i+' : résumé du professionnel absent.');","if(!String(r.practice||'').trim())result.push('Document '+i+' : résumé du professionnel absent.');\n  if(lot100WordCount(r.theory)>70)result.push('Annexe '+i+' : résumé documentaire supérieur à 70 mots.');\n  if(lot100WordCount(r.practice)>40)result.push('Annexe '+i+' : résumé du professionnel supérieur à 40 mots.');");
 rep("const p=st.draft,t=EGETerrain.normalize(p.terrain,p),topic=EGEStudy.topic(p,official)||{},n=p.mode==='binome'?4:3;\n const answers=","const p=st.draft,docId=st.selectedDocId,uid=st.user?.id,context=lot100EgeProposalContext(p),t=EGETerrain.normalize(p.terrain,p),topic=EGEStudy.topic(p,official)||{},n=p.mode==='binome'?4:3;\n const same=()=>own()&&st.draft===p&&st.selectedDocId===docId&&st.user?.id===uid&&lot100EgeProposalContext(p)===context;\n maEge365Proposal=null;\n const answers=");
 rep("const session=await st.db.auth.getSession(),token=session.data?.session?.access_token;if(!token)throw Error('Connexion requise');\n  const data={mode:p.mode==='binome'","const session=await st.db.auth.getSession(),token=session.data?.session?.access_token;if(!token)throw Error('Connexion requise');if(!same())throw Error('Dossier modifié ou changé : recommencez la proposition');\n  const data={mode:p.mode==='binome'");
 rep("engine:maGeminiProvider377,dossier:st.selectedDocId,variant:maEge365Variant","engine:maGeminiProvider377,dossier:docId,variant:maEge365Variant");
 rep("maEge365Proposal={stage,values:Object.fromEntries(keys.map(k=>[k,String(values[k]).trim()]))};","if(!same()||!out.isConnected)throw Error('Le contexte a changé : proposition non appliquée');\n  maEge365Proposal={stage,docId,uid,context,values:Object.fromEntries(keys.map(k=>[k,String(values[k]).trim()]))};");
 rep("const proposal=maEge365Proposal,values=proposal.values;\n if(proposal.stage===","const proposal=maEge365Proposal,values=proposal.values;\n if(proposal.docId!==st.selectedDocId||proposal.uid!==st.user?.id||proposal.context!==lot100EgeProposalContext(st.draft)){maEge365Proposal=null;toast('Le dossier ou ses sources ont changé. Demandez une nouvelle proposition.');return}\n if(proposal.stage===");
 const anchor="const maCmp374PreviousForm=form;";
 rep(anchor,`// LOT100 : rapprochement manuel, préparé sans écrire dans le dossier.
function lot100PrepareComparison(p){
 const n=count(p),t=EGETerrain.normalize(p.terrain,p),rows=t.comparisons||[],questions=t.questions||[];
 return Array.from({length:n},(_,i)=>{const a=i+1,row=rows.find(x=>Number(x.annex)===a)||{annex:a,theory:'',practice:''};return {...row,annex:a,theory:maCmp375Theory(p,a)||String(row.theory||''),practice:maCmp375Practice(questions.filter(q=>Number(q.annex)===a&&String(q.answer||'').trim()).map(q=>q.answer).join(' '))||String(row.practice||'')};});
}
document.addEventListener('click',event=>{
 const b=event.target.closest?.('[data-lot100-comparison]');if(!b||!own()||!st.draft)return;
 event.preventDefault();event.stopPropagation();const p=st.draft,docId=st.selectedDocId,context=lot100EgeProposalContext(p),rows=lot100PrepareComparison(p);
 if(!rows.some(r=>String(r.theory||'').trim()||String(r.practice||'').trim())){toast('Renseignez les annexes et les réponses réelles.');return}
 const d=document.createElement('dialog'),body=document.createElement('div'),h=document.createElement('h2');h.textContent='Proposition de résumés';body.append(h);
 const msg=document.createElement('p');msg.textContent='Rapprochement selon les annexes associées aux questions. Aucune réponse manquante n’est inventée. Relisez avant de confirmer.';body.append(msg);
 for(const r of rows){const section=document.createElement('section'),title=document.createElement('h3'),a=document.createElement('p'),t=document.createElement('p');title.textContent='Annexe '+r.annex;a.textContent='Théorie : '+(r.theory||'À compléter')+' ('+lot100WordCount(r.theory)+'/70 mots)';t.textContent='Professionnel : '+(r.practice||'À compléter')+' ('+lot100WordCount(r.practice)+'/40 mots)';section.append(title,a,t);body.append(section)}
 const apply=document.createElement('button'),close=document.createElement('button');apply.type=close.type='button';apply.textContent='Appliquer les résumés';close.textContent='Annuler';close.onclick=()=>d.close();body.append(apply,close);d.append(body);d.style.maxWidth='min(92vw, 760px)';d.style.maxHeight='85vh';document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});
 apply.onclick=async()=>{if(!own()||st.draft!==p||st.selectedDocId!==docId||context!==lot100EgeProposalContext(p)){msg.textContent='Dossier modifié : recommencez.';return}
 if(rows.some(r=>lot100WordCount(r.theory)>70||lot100WordCount(r.practice)>40)){msg.textContent='Des résumés dépassent les plafonds : raccourcissez-les avant validation.';return}
 if(!confirm('Appliquer ces résumés ? Les textes existants seront conservés dans une sauvegarde du dossier.'))return;
 apply.disabled=close.disabled=true;const prior=structuredClone(p.terrain||{}),w=state(),oldBackup=w.lot100ComparisonBackup;
 w.lot100ComparisonBackup={at:new Date().toISOString(),comparisons:structuredClone(prior.comparisons||[])};
 p.terrain={...p.terrain,comparisons:rows};touchTerrain();const applied=lot100EgeProposalContext(p);
 try{if(!await saveDoc({silent:true}))throw Error('Sauvegarde non confirmée');d.close();if(own()&&st.draft===p&&st.selectedDocId===docId){toast('Résumés enregistrés');render()}}
 catch(e){if(st.draft===p&&st.selectedDocId===docId&&lot100EgeProposalContext(p)===applied){p.terrain=prior;if(oldBackup===undefined)delete w.lot100ComparisonBackup;else w.lot100ComparisonBackup=oldBackup;touchTerrain()}msg.textContent=e?.message||'Échec de sauvegarde';apply.disabled=close.disabled=false}
 };d.showModal();
},true);
${anchor}`);
 rep("<button type=\"button\" data-ma-cmp374=\"regenerate\">Recalculer les résumés (70 mots par annexe)</button>","<button type=\"button\" data-lot100-comparison>Préparer les résumés (70 / 40 mots)</button><button type=\"button\" data-ma-cmp374=\"regenerate\">Recalculer la partie documentaire</button>");
 return src;
}
