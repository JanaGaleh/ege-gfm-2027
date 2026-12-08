// Client de recette exclusivement. Pas d'accès à mon-bac.
// Clé PUBLIABLE fournie à l'exécution ; aucun secret ni jeton enregistré.
const ORIGIN='https://yxlyfgyviupkzoboxpte.supabase.co';
const SPACES=new Set(['E01','E02','E03','E04','E05']);
export function createRecetteClient(publishableKey,{request=globalThis.fetch}={}){
 if(typeof publishableKey!=='string'||!publishableKey.trim())throw Error('Clé publiable requise');
 if(publishableKey.startsWith('sb_secret_'))throw Error('Clé serveur interdite');
 if(!publishableKey.startsWith('sb_publishable_')){try{const raw=publishableKey.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');const claims=JSON.parse(atob(raw));if(claims.role!=='anon'||claims.ref!=='yxlyfgyviupkzoboxpte')throw Error('wrong key')}catch{throw Error('Utiliser exclusivement une clé publique de janagaleh-plateform')}}
 let token=null,user=null;
 async function call(path,body,auth=true,method='POST'){
  if(auth&&!token)throw Error('Session de recette absente');
  const response=await request(ORIGIN+path,{method,headers:{apikey:publishableKey,'Content-Type':'application/json',...(auth?{Authorization:'Bearer '+token}:{})},...(method==='GET'?{}:{body:JSON.stringify(body)})});
  if(!response.ok){if(response.status===401){token=null;user=null}throw Error('Requête recette refusée ('+response.status+')')}
  if(response.status===204)return null;return response.json();
 }
 const rpc=(name,data={})=>call('/rest/v1/rpc/'+name,data);
 async function signIn(email,password){
  if(token)await signOut();
  user=null;token=null;
  try{
   const result=await call('/auth/v1/token?grant_type=password',{email,password},false);
   if(!result?.access_token)throw Error('Connexion non confirmée');
   token=result.access_token;const profile=await call('/auth/v1/user',undefined,true,'GET');
   if(!profile?.id||await rpc('ma_lot100_status_v1')!==true)throw Error('Ce compte ne figure pas dans la liste des comptes de recette autorisés.');
   user=profile.id;return {id:user};
  }catch(e){if(token){try{await call('/auth/v1/logout?scope=local',{})}catch{}}token=null;user=null;throw e}
 }
 function ensure(){if(!user||!token)throw Error('Connexion de recette requise')}
 async function list(space=null){ensure();if(space!==null&&!SPACES.has(space))throw Error('Espace invalide');return rpc('ma_lot100_list_v1',{p_space:space})}
 async function save(space,key,payload,version){
  ensure();if(!SPACES.has(space)||!(/^[A-Za-z0-9_.:-]{1,100}$/).test(key)||!payload||typeof payload!=='object'||Array.isArray(payload)||!Number.isInteger(version)||version<0)throw Error('Brouillon invalide');
  const result=await rpc('ma_lot100_save_v1',{p_space:space,p_key:key,p_payload:payload,p_version:version});
  if(!['saved','conflict'].includes(result?.status))throw Error('Sauvegarde non confirmée');
  return result;
 }
 async function signOut(){try{if(token)await call('/auth/v1/logout?scope=local',{})}finally{token=null;user=null}}
 return {signIn,signOut,list,save,get userId(){return user}};
}
