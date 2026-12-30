/* ALT SAT v1: user-specified heat-treat control TC evaluation rules.
   Fixed-point micro-degrees prevent floating-point errors at tolerance edges. */
const AltSat291=(()=>{
 const scale=1000000,keys=['set','oldCF','newCF','minTUS','maxTUS'];
 function number(v){
  if(typeof v!=='string'&&typeof v!=='number')return null;
  let s=String(v).trim(),m=/^([+-]?)(?:(\d+)(?:\.(\d{0,6}))?|\.(\d{1,6}))$/.exec(s);
  if(!m)return null;
  let whole=Number(m[2]||0),fraction=Number((m[3]??m[4]??'').padEnd(6,'0'));
  if(!Number.isSafeInteger(whole)||whole>1000000)return null;
  let n=whole*scale+fraction;return n<=1000000*scale?(m[1]==='-'?-n:n):null;
 }
 function classFor(value){let sp=number(value);if(sp===null||sp<0||sp>2200*scale||sp%scale!==0)return null;return sp<=1400*scale?{cls:2,tolerance:10}:{cls:3,tolerance:15}}
 function evaluate(row){
  let n=keys.map(k=>number(row?.[k]));
  if(n.some(v=>v===null))return {valid:false,message:'Enter all five numbers (up to six decimal places).'};
  let [sp,oldCF,newCF,minTUS,maxTUS]=n;
  if(!classFor(row.set))return {valid:false,message:'Set temperature must be a whole number from 0 to 2200°F.'};
  if(minTUS>maxTUS)return {valid:false,message:'Minimum TUS cannot exceed maximum TUS.'};
  let classification=classFor(row.set),cls=classification.cls,tolerance=classification.tolerance*scale,difference=newCF-oldCF,
      actualMin=minTUS+difference,actualMax=maxTUS+difference,lower=sp-tolerance,upper=sp+tolerance,
      minPass=actualMin>=lower&&actualMin<=upper,maxPass=actualMax>=lower&&actualMax<=upper;
  return {valid:true,cls,tolerance:tolerance/scale,difference:difference/scale,actualMin:actualMin/scale,actualMax:actualMax/scale,lower:lower/scale,upper:upper/scale,minPass,maxPass,pass:minPass&&maxPass};
 }
 function overall(rows){let points=Array.isArray(rows)?rows.map(evaluate):[],complete=points.length>0&&points.every(p=>p.valid);return {points,complete,pass:complete&&points.every(p=>p.pass),failed:points.filter(p=>p.valid&&!p.pass).length,passed:points.filter(p=>p.valid&&p.pass).length}}
 function certText(v){return String(v??'').trim().replace(/^N\s*[-–—−]\s*/i,'').trim()}
 function certKey(v){return certText(v).toUpperCase()}
 function requirement(oldCert,newCert){let a=certKey(oldCert),b=certKey(newCert);return !a||!b?'unknown':a===b?'not-required':'required'}
 function eligible(f,unit){return f?.kind==='ht'&&unit==='control'}
 function previous(r){if(!r?.install||!Array.isArray(r.history))return null;return r.history.reduce((best,h)=>h?.install&&h.install<r.install&&(!h.removed||h.removed<=r.install)&&(!best||h.install>=best.install)?h:best,null)}
 function context(r){let candidate=r?.altSatPending292;if(candidate)return {install:candidate.install,serial:candidate.serial,cert:certText(candidate.cert),previousInstall:r.install||'',previousSerial:String(r.serial??''),previousCert:certText(r.cert),replacementId:candidate.id};let p=previous(r);return {install:r?.install||'',serial:String(r?.serial??''),cert:certText(r?.cert),previousInstall:p?.install||'',previousSerial:String(p?.serial??''),previousCert:certText(p?.cert),...(r?.altSatAccepted292?{replacementId:r.altSatAccepted292}:{})}}
 function matches(record,ctx){return !!ctx.install&&!!ctx.previousInstall&&(!ctx.replacementId||record?.replacementId===ctx.replacementId)&&record?.install===ctx.install&&record?.previousInstall===ctx.previousInstall&&record?.serial===ctx.serial&&record?.previousSerial===ctx.previousSerial&&requirement(record.oldCert,ctx.previousCert)==='not-required'&&requirement(record.newCert,ctx.cert)==='not-required'}
 function matching(r){let ctx=context(r);return (Array.isArray(r?.altSat291)?r.altSat291:[]).filter(x=>matches(x,ctx)).at(-1)||null}
 function validRecord(r){
  return !!r&&r.version===1&&typeof r.id==='string'&&!!r.id&&typeof r.date==='string'&&
   ['install','serial','previousInstall','previousSerial','oldCert','newCert','probeCert'].every(k=>typeof r[k]==='string')&&
   !!certKey(r.oldCert)&&!!certKey(r.newCert)&&(r.replacementId===undefined||typeof r.replacementId==='string'&&!!r.replacementId)&&Array.isArray(r.rows)&&(r.notRequired===true?r.rows.length===0&&requirement(r.oldCert,r.newCert)==='not-required':r.notRequired===undefined&&r.rows.length>0)&&
   r.rows.every(row=>row&&keys.every(k=>typeof row[k]==='string')&&evaluate(row).valid);
 }
 return Object.freeze({classFor,evaluate,overall,certText,certKey,requirement,eligible,previous,context,matches,matching,validRecord,keys});
})();
/* V2.0.285 — shared startup, validation and recovery boundary. */
function validate95(v){
 const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const fail=k=>{throw Error('Invalid '+k)};
 const date=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x+'T12:00:00Z'))&&new Date(x+'T12:00:00Z').toISOString().slice(0,10)===x;
 const optionalDate=(x,k)=>{if(x!=null&&x!==''&&!date(x))fail(k)};
 const array=(x,k,check)=>{if(x!==undefined&&(!Array.isArray(x)||!x.every(check)))fail(k)};
 const map=(x,k,check)=>{if(x!=null&&(!obj(x)||!Object.values(x).every(check)))fail(k)};
 if(!obj(v)||!obj(v.days))throw Error('Missing work records');
 const ids=new Set();
 for(const [d,rows] of Object.entries(v.days)){
  if(!date(d)||!Array.isArray(rows))fail('work date');
  for(const j of rows){
   if(!obj(j)||typeof j.id!=='string'||typeof j.name!=='string'||!Number.isFinite(j.ms)||j.ms<0||ids.has(d+'|'+j.id))fail('or duplicate work record');
   ids.add(d+'|'+j.id);array(j.parts,'job parts',obj);
  }
 }
 if(v.active!=null&&(!obj(v.active)||!date(v.active.day)||typeof v.active.id!=='string'||!Number.isFinite(v.active.start)||!ids.has(v.active.day+'|'+v.active.id)))fail('active timer');
 array(v.equipmentDirectory,'equipment directory',x=>typeof x==='string');
 array(v.partsDirectory,'parts directory',x=>obj(x)&&(x.equipment===undefined||Array.isArray(x.equipment)&&x.equipment.every(y=>typeof y==='string')));
 array(v.types,'calendar types',obj);
 array(v.schedules,'schedules',x=>obj(x)&&typeof x.id==='string'&&typeof x.name==='string'&&date(x.date)&&typeof x.repeat==='string'&&(x.moves==null||obj(x.moves)&&Object.entries(x.moves).every(([k,d])=>date(k)&&date(d))));
 array(v.periodic63,'periodic tasks',x=>obj(x)&&typeof x.name==='string'&&typeof x.id==='string'&&Array.isArray(x.history));
 map(v.notes,'notes',x=>typeof x==='string');map(v.savedDays,'saved days',()=>true);
 for(const k of ['maintenancePolicies67','maintenanceReminders67','warnings86','directoryChanges92','upcoming97','taskGroups42'])if(v[k]!=null&&!obj(v[k])&&!Array.isArray(v[k]))fail(k);
 map(v.categories,'categories',x=>Array.isArray(x)&&x.every(y=>typeof y==='string'));
 map(v.categoryAssignments,'category assignments',obj);map(v.partSubs86,'parts subcategories',x=>Array.isArray(x)&&x.every(y=>typeof y==='string'));
 map(v.summaryCopies,'summary copies',x=>obj(x)&&Array.isArray(x.jobs)&&x.jobs.every(obj)&&typeof x.notes==='string');
 map(v.todos,'to-do records',x=>Array.isArray(x)&&x.every(obj));array(v.todoReminders67,'to-do reminders',obj);
 optionalDate(v.todoRollover67,'to-do rollover');
 const survey=(r,k)=>{if(!obj(r))fail(k);for(const field of ['last','install','removed','scheduled'])optionalDate(r[field],k+' '+field);if(r.history!==undefined&&!Array.isArray(r.history))fail(k+' history');return true};
 map(v.tus51,'TUS',r=>{survey(r,'TUS');if(r.annual277!=null){if(!obj(r.annual277))fail('annual TUS');for(const x of Object.values(r.annual277))survey(x,'annual TUS')}return true});
 map(v.tc55,'TC',r=>obj(r)&&Object.values(r).every(x=>{survey(x,'TC');array(x.altSat291,'ALT SAT history',h=>AltSat291.validRecord(h)&&date(h.date)&&(!h.install||date(h.install))&&(!h.previousInstall||date(h.previousInstall)));if(x.altSatPending292!==undefined){let p=x.altSatPending292;if(!obj(p)||typeof p.id!=='string'||!p.id||!date(p.install)||!date(x.install)||p.install<=x.install||(x.removed&&p.install<x.removed)||typeof p.serial!=='string'||typeof p.cert!=='string')fail('ALT SAT pending replacement');if(p.trial294!==undefined&&(!AltSat291.validRecord(p.trial294)||!date(p.trial294.date)||!AltSat291.matches(p.trial294,AltSat291.context(x))||!AltSat291.overall(p.trial294.rows).failed))fail('ALT SAT pending trial')}if(x.altSatAccepted292!==undefined&&(typeof x.altSatAccepted292!=='string'||!x.altSatAccepted292))fail('ALT SAT accepted replacement');array(x.altSatCanceled292,'ALT SAT cancellation history',c=>obj(c)&&date(c.date)&&date(c.install)&&typeof c.serial==='string'&&typeof c.cert==='string'&&typeof c.replacementId==='string'&&typeof c.attemptId==='string');return true}));
 map(v.dfrt61,'DFRT',r=>survey(r,'DFRT'));map(v.csi61,'CSI',r=>survey(r,'CSI'));
 array(v.controllers138,'controllers',f=>obj(f)&&typeof f.name==='string'&&Array.isArray(f.controllers)&&f.controllers.every(c=>obj(c)&&typeof c.id==='string'&&typeof c.role==='string'&&Array.isArray(c.groups)&&Array.isArray(c.history)&&c.groups.every(g=>obj(g)&&typeof g.name==='string'&&Array.isArray(g.rows)&&g.rows.every(r=>obj(r)&&typeof r.name==='string'&&typeof r.value==='string'))));
 let media=new Set();
 array(v.attachments38,'attachments',m=>{if(!obj(m)||typeof m.id!=='string'||media.has(m.id)||typeof m.name!=='string'||!['photo','pdf'].includes(m.type)||typeof m.content!=='string'||!m.content.startsWith('data:'))return false;media.add(m.id);return true});
}
// Keep only metadata in UI lists. Blobs stay in IndexedDB until viewed/exported.
function mediaMeta289(m){
 return {id:m?.id,kind:m?.kind,key:m?.key,type:m?.type,name:m?.name,revision289:m?.revision289,size:m?.blob instanceof Blob?m.blob.size:(m?.size??0),mime:m?.blob instanceof Blob?m.blob.type:(m?.mime||''),hasBlob:m?.blob instanceof Blob?true:m?.hasBlob===true};
}
function sameMediaMeta289(a,b){return JSON.stringify(mediaMeta289(a))===JSON.stringify(mediaMeta289(b))}
function backupMeta289(b){return {date:b?.date,size:new Blob([JSON.stringify(b?.data||{}),typeof b?.originalRaw==='string'?b.originalRaw:'']).size+(Array.isArray(b?.media)?b.media:[]).reduce((n,m)=>n+(m?.blob instanceof Blob?m.blob.size:0),0),count:Array.isArray(b?.media)?b.media.length:0}}
const MaintenanceStorage285=(()=>{
 const key='maintenance-log-v1';let phase='checking',initialData=null,connection,originalRaw=null,noticeNode=null;
 function db(){if(!connection){connection=new Promise((resolve,reject)=>{
  let r;try{r=indexedDB.open('maintenance-log-attachments',1)}catch(e){reject(e);return}
  r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('media'))r.result.createObjectStore('media',{keyPath:'id'});if(!r.result.objectStoreNames.contains('backups'))r.result.createObjectStore('backups',{keyPath:'date'})};
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error||Error('Attachment database unavailable'));r.onblocked=()=>reject(Error('Attachment database is blocked by another window'));
 });connection.catch(()=>{})}return connection}
 async function op(store,method,arg){let d=await db();return new Promise((resolve,reject)=>{let tx=d.transaction(store,['get','getAll'].includes(method)?'readonly':'readwrite'),r=tx.objectStore(store)[method](arg);tx.oncomplete=()=>resolve(r.result);tx.onerror=()=>reject(tx.error||r.error||Error('Storage transaction failed'));tx.onabort=()=>reject(tx.error||r.error||Error('Storage transaction aborted'))})}
 // A cursor projects one value at a time; no array of attachment bytes is kept by the UI.
 async function scan289(store,project){let d=await db();return new Promise((resolve,reject)=>{let tx=d.transaction(store,'readonly'),rows=[],error,r=tx.objectStore(store).openCursor();r.onsuccess=()=>{try{let c=r.result;if(c){rows.push(project(c.value));c.continue()}}catch(e){error=e;tx.abort()}};tx.oncomplete=()=>resolve(rows);tx.onerror=()=>reject(error||tx.error||r.error||Error('Storage scan failed'));tx.onabort=()=>reject(error||tx.error||Error('Storage scan aborted'))})}
 function listMedia289(){return scan289('media',mediaMeta289)}
 function listBackups289(){return scan289('backups',backupMeta289)}
 function backupChecks289(project){return scan289('backups',project)}
 function mediaReady289(){if(phase!=='ready')throw Error('Attachment writes are unavailable during startup or recovery');currentRaw288()}
 function validMediaOwner289(m){return ['equipment','part','work','controller'].includes(m.kind)&&typeof m.key==='string'&&!!m.key.trim()}
 function revision289(){return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)}
 // One read/write transaction, use add rather than put for new records, compare displayed metadata before destructive edits.
 async function mediaWrite289(command){
  mediaReady289();if(command.mode==='add'){validateMedia(command.rows);if(!command.rows.length||command.rows.some(m=>!m.id||!validMediaOwner289(m)))throw Error('Invalid attachment owner or empty selection')}
  if(command.mode==='move'&&(!validMediaOwner289({kind:command.kind,key:command.from})||!validMediaOwner289({kind:command.kind,key:command.to})))throw Error('Invalid attachment association');
  if(!['add','move','rename','replace','relink','delete'].includes(command.mode))throw Error('Unknown attachment action');
  let d=await db();mediaReady289();return new Promise((resolve,reject)=>{let tx=d.transaction('media','readwrite'),store=tx.objectStore('media'),result=[],error;
   function abort(e){error=e;try{tx.abort()}catch{reject(e)}}
   function put(m){validateMedia([m]);store.put(m);result.push(m)}
   function change(current){if(!current||!sameMediaMeta289(current,command.expected))throw Error('Attachment changed or is missing. Refresh and try again.');mediaReady289();if(command.mode==='delete'){store.delete(current.id);return}let next={...current,revision289:revision289()};
    if(command.mode==='rename'){if(typeof command.name!=='string'||!command.name.trim())throw Error('Enter an attachment name');next.name=command.name.trim()}
    if(command.mode==='replace'){next.name=command.name;next.blob=command.blob}
    if(command.mode==='relink'){if(command.kind!==current.kind||!validMediaOwner289({kind:command.kind,key:command.key}))throw Error('Invalid attachment association');next.key=command.key}
    put(next)
   }
   tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(error||tx.error||Error('Attachment transaction failed'));tx.onabort=()=>reject(error||tx.error||Error('Attachment transaction aborted'));
   try{if(command.mode==='add'){for(let m of command.rows){let next={...m,revision289:revision289()};store.add(next);result.push(next)}}
    else if(command.mode==='move'){let r=store.getAll();r.onsuccess=()=>{try{mediaReady289();for(let m of r.result)if(m.kind===command.kind&&m.key===command.from)put({...m,key:command.to,revision289:revision289()})}catch(e){abort(e)}}}
    else {let r=store.get(command.expected?.id);r.onsuccess=()=>{try{change(r.result)}catch(e){abort(e)}}}
   }catch(e){abort(e)}
  })
 }
 function record(raw){let v=JSON.parse(raw);validate95(v);return v}
 function fileDownload(name,blob){let a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)}
 function blobContent(blob){return new Promise((resolve,reject)=>{let r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.readAsDataURL(blob)})}
 function validateMedia(media){if(!Array.isArray(media))throw Error('Missing attachment collection');let ids=new Set();for(const m of media){if(!m||typeof m.id!=='string'||!m.id||ids.has(m.id)||typeof m.name!=='string'||!['photo','pdf'].includes(m.type)||!(m.blob instanceof Blob)||!m.blob.size)throw Error('Invalid or duplicate attachment');ids.add(m.id)}}
 async function exportSnapshot(snap){
  if(!snap.data){if(typeof snap.originalRaw==='string'){fileDownload('maintenance-recovery-raw.json',new Blob([snap.originalRaw],{type:'application/json'}));return}throw Error('This recovery copy has no readable main record')}
  validateMedia(snap.media);let base=JSON.stringify({...snap.data,attachments38:undefined,...(snap.dataOnly?{emergencyDataOnly285:true}:{})}),parts=[base.slice(0,-1),',"attachments38":['];
  for(let i=0;i<snap.media.length;i++){let m=snap.media[i];parts.push((i?',':'')+JSON.stringify({...m,blob:undefined,content:await blobContent(m.blob)}))}
  parts.push(']}');fileDownload(snap.emergency||snap.dataOnly?'maintenance-emergency-backup.json':'maintenance-backup.json',new Blob(parts,{type:'application/json'}));
 }
 async function readBackup(file){
  let v=JSON.parse(await file.text());validate95(v);
  let media=await Promise.all((v.attachments38||[]).map(async m=>{let response=await fetch(m.content);let blob=await response.blob();let {content,...rest}=m;return {...rest,blob}}));validateMedia(media);
  let dataOnly=v.emergencyDataOnly285===true;delete v.attachments38;delete v.emergencyDataOnly285;return {data:v,media,dataOnly};
 }
 function restoreMessage(incoming){let count=Object.values(incoming.data.days).reduce((n,a)=>n+a.length,0);return 'Backup validated: '+count+' work records, '+incoming.media.length+' attachments. Replace all local records? '+(incoming.dataOnly?'This is a records-only emergency backup. Existing attachments will be kept, but missing files cannot be restored.':'Missing records and attachments will be removed.')+' A recovery copy will be saved first.'}
 async function sameMedia(a,b){if(a.length!==b.length)return false;for(let i=0;i<a.length;i++){let x=a[i],y=b[i];if(JSON.stringify({...x,blob:undefined})!==JSON.stringify({...y,blob:undefined})||x.blob.size!==y.blob.size||x.blob.type!==y.blob.type)return false;let u=new Uint8Array(await x.blob.arrayBuffer()),v=new Uint8Array(await y.blob.arrayBuffer());if(!u.every((n,j)=>n===v[j]))return false}return true}
 async function verifySnapshot(saved,expected){if(!saved||JSON.stringify(saved.data)!==JSON.stringify(expected.data)||saved.originalRaw!==expected.originalRaw||!await sameMedia(saved.media,expected.media))throw Error('Recovery/backup readback mismatch');return saved}
 async function addDated(date,snap,weekly=false){
  validate95(snap.data);validateMedia(snap.media);let row={date,...snap};
  try{await op('backups','add',row)}catch(e){
   // A failed add may mean this date exists. Never replace the existing record.
   let existing=await op('backups','get',date);if(!existing)throw e;validate95(existing.data);validateMedia(existing.media);
   if(!weekly)return {...existing,existingDate:true};
   if(JSON.stringify(existing.data)===JSON.stringify(snap.data)&&await sameMedia(existing.media,snap.media))return existing;
   let alternate={...snap,date:'recovery95-weekly-'+new Date().toISOString()+'-'+Math.random().toString(36).slice(2,8)};
   await op('backups','add',alternate);return verifySnapshot(await op('backups','get',alternate.date),alternate)
  }
  return verifySnapshot(await op('backups','get',date),row);
 }
 // Optimistic stale-window detection; localStorage does not provide atomic compare-and-swap.
 function currentRaw288(){let raw=localStorage.getItem(key);if(raw!==originalRaw)throw Error('Saved records changed in another window. Export an emergency backup of this window, then reopen the app.');return raw}
 function persist288(raw){let previous=currentRaw288();if(previous===raw)return false;localStorage.setItem(key,raw);if(localStorage.getItem(key)!==raw)throw Error('Local save readback did not match. Export an emergency backup before closing.');originalRaw=raw;return true}
 async function restore(incoming,recovery){
  validate95(incoming.data);validateMedia(incoming.media);validateMedia(recovery.media);
  let oldRaw=phase==='ready'?currentRaw288():localStorage.getItem(key),previousPhase=phase,committed=false,rawForRestore;phase='restoring';
  try{
   // Preserve exact previous local bytes as well as in-memory records and attachment contents.
   let row={...recovery,originalRaw:oldRaw,date:'recovery95-'+new Date().toISOString()+'-'+Math.random().toString(36).slice(2,8)};
   await op('backups','add',row);await verifySnapshot(await op('backups','get',row.date),row);
   if(localStorage.getItem(key)!==oldRaw)throw Error('Records changed in another window. Recovery copy retained; retry after closing other windows.');
   let v=incoming.data,next={...v,restoreBaseline93:true,active:null,notes:v.notes||{},savedDays:v.savedDays||{},tus51:v.tus51||{},tc55:v.tc55||{}};
   validate95(next);let raw=rawForRestore=JSON.stringify(next),d=await db();
   await new Promise((resolve,reject)=>{let tx=d.transaction('media','readwrite'),store=tx.objectStore('media');
    if(!incoming.dataOnly){store.clear();for(let m of incoming.media)store.put(m)}
    let req=store.count();req.onsuccess=()=>{try{if(!incoming.dataOnly&&req.result!==incoming.media.length)throw Error('Restored attachment count mismatch');if(localStorage.getItem(key)!==oldRaw)throw Error('Saved records changed during restore.');localStorage.setItem(key,raw);committed=true;if(localStorage.getItem(key)!==raw)throw Error('Main record readback mismatch')}catch(e){tx.abort();reject(e)}};
    tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error||Error('Restore aborted'));tx.onerror=()=>reject(tx.error||Error('Restore failed'));
   });phase='restored';
  }catch(e){if(committed){try{if(localStorage.getItem(key)!==rawForRestore)throw Error('Records changed after restore write');if(oldRaw===null)localStorage.removeItem(key);else localStorage.setItem(key,oldRaw)}catch{phase='recovery';throw Error('Restore interrupted. Recovery copy retained; reload to recovery and verify your data.')}}phase=previousPhase;throw e}
 }
 function notice(text){
  if(!noticeNode&&!text)return;if(!noticeNode){noticeNode=document.createElement('div');noticeNode.setAttribute('role','alert');noticeNode.className='storageWarning285';Object.assign(noticeNode.style,{padding:'8px 12px',background:'#472c18',color:'#fff',fontSize:'14px',border:'1px solid #e9bc58',borderRadius:'8px'});let host=document.querySelector('main')||document.body;host.prepend(noticeNode)}
  noticeNode.textContent=text;noticeNode.hidden=!text;noticeNode.style.display=text?'':'none';
 }
 function button(label,fn){let b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;return b}
 function recoveryPanel(reason,raw,existingDialog){
  phase='recovery';let dlg=existingDialog||document.createElement('dialog');if(!dlg.isConnected)document.body.append(dlg);dlg.replaceChildren();dlg.setAttribute('aria-label','Maintenance Log recovery');dlg.addEventListener('cancel',e=>e.preventDefault());
  let title=document.createElement('h2');title.textContent='DATA RECOVERY';let desc=document.createElement('p');desc.textContent=reason+' Normal startup and automatic backups are blocked. Existing records and backups have not been replaced.';let status=document.createElement('p');status.setAttribute('role','status');let actions=document.createElement('div');actions.style.display='grid';actions.style.gap='8px';dlg.append(title,desc,status,actions);
  let busy=false;async function run(fn){if(busy)return;busy=true;for(let b of actions.querySelectorAll('button'))b.disabled=true;try{await fn()}catch(e){status.textContent=e.message||String(e)}finally{busy=false;for(let b of actions.querySelectorAll('button'))b.disabled=false}}
  async function recover(incoming){for(let old of actions.querySelectorAll('[data-confirm-restore]'))old.remove();status.textContent=restoreMessage(incoming);let yes=button('Confirm restore',()=>run(async()=>{let current=null;try{if(raw!==null)current=record(raw)}catch{}let media=await op('media','getAll');await restore(incoming,{data:current,media});location.reload()}));yes.dataset.confirmRestore='yes';actions.append(yes)}
  if(raw!==null)actions.append(button('Export original record (raw)',()=>fileDownload('maintenance-recovery-raw.json',new Blob([raw],{type:'application/json'}))));
  let file=document.createElement('input');file.type='file';file.accept='.json,application/json';file.hidden=true;dlg.append(file);file.onchange=()=>run(async()=>{if(file.files[0])await recover(await readBackup(file.files[0]));file.value=''});
  actions.append(button('Restore from backup file',()=>file.click()),button('Show saved backups',()=>run(async()=>{let rows=await op('backups','getAll');status.textContent=rows.length?rows.length+' saved backups found. Select one to review or export.':'No saved backups found.';for(let old of actions.querySelectorAll('[data-backup]'))old.remove();for(let row of rows.sort((a,b)=>String(b.date).localeCompare(String(a.date)))){let exportButton=button('Export '+row.date,()=>run(()=>exportSnapshot(row)));exportButton.dataset.backup='yes';actions.append(exportButton);try{validate95(row.data);validateMedia(row.media);let b=button('Restore '+row.date,()=>run(()=>recover(row)));b.dataset.backup='yes';actions.append(b)}catch{}}})),button('Retry startup',()=>location.reload()));
  if(!dlg.open)dlg.showModal();
 }
 async function boot(){
  let dlg=document.createElement('dialog');dlg.setAttribute('aria-label','Checking saved records');dlg.textContent='Checking saved records…';document.body.append(dlg);dlg.addEventListener('cancel',e=>e.preventDefault());dlg.showModal();
  try{
   originalRaw=localStorage.getItem(key);
   if(originalRaw!==null){initialData=record(originalRaw)}
   else{let [backups,media]=await Promise.all([op('backups','getAll'),op('media','getAll')]);if(backups.length||media.length)throw Error('The main record is missing but saved backups or attachments still exist.');initialData={days:{},active:null}}
   if(localStorage.getItem(key)!==originalRaw)throw Error('Saved records changed during startup. Retry.');
   phase='booting';let error=null;let capture=e=>{error=e.message||'Startup script failed'};window.addEventListener('error',capture);
   try{for(let inert of [...document.querySelectorAll('script[type="application/x-maintenance-script"]')]){let active=document.createElement('script');if(inert.id)active.id=inert.id;active.textContent=inert.textContent;inert.replaceWith(active);if(error)throw Error(error)}}finally{window.removeEventListener('error',capture)}
   if(localStorage.getItem(key)!==originalRaw)throw Error('Saved records changed during initialization. Retry.');
   validate95(initialData);phase='ready';dlg.close();dlg.remove();
   // Normal startup only commits once the full app has initialized successfully.
   if(!save())notice('Local storage could not be saved. Export a backup in Settings before closing.');
   document.dispatchEvent(new Event('maintenance-boot-complete'));weeklyReset59();
  }catch(e){recoveryPanel('Saved records could not be safely opened: '+(e.message||e),originalRaw,dlg)}
 }
 return Object.freeze({get phase(){return phase},get initialData(){return initialData},db,op,exportSnapshot,readBackup,restoreMessage,restore,addDated,notice,boot,currentRaw288,persist288,listMedia289,listBackups289,backupChecks289,mediaWrite289});
})();
MaintenanceStorage285.boot();
