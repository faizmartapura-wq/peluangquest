import {auth,app} from './firebase-base.js';
import {onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
// Load the smaller Firestore SDK only after finding a signed-in user.
let db, doc, collection, getDocFromServer, getDocsFromServer, setDoc, deleteDoc, serverTimestamp;
async function loadDatabase(){
 const sdk=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore-lite.js');
 db=sdk.getFirestore(app);
 ({doc,collection,getDoc:getDocFromServer,getDocs:getDocsFromServer,setDoc,deleteDoc,serverTimestamp}=sdk);
}
const allowed=new Set(['misi1','misi2','misi3','misi4','refleksi2','skor3','adventure_v1','lkpd1','lkpd2','diagnostik','refleksi','quiz1_hasil','quiz2_hasil'].map(x=>'peluangquest_'+x));
const host=document.createElement('aside');host.className='pq-cloud-status';host.setAttribute('role','status');
const text=document.createElement('span'), retry=document.createElement('button');retry.type='button';retry.textContent='Coba lagi';retry.hidden=true;host.append(text,retry);document.body.prepend(host);
const say=(s,again=false)=>{text.textContent=s;retry.hidden=!again;};
let owner=null, teacherMode=false, ready=false, failed=false, running=null, pending=new Map(), values=new Map(), invalidated=false;
const script=document.querySelector('script[data-pq-script]')?.dataset.pqScript;
const status=()=>{if(invalidated)return;if(failed)say('⚠ Sinkronisasi gagal. Jangan tutup halaman; coba lagi.',true);else if(pending.size||running)say('☁ Menyinkronkan perubahan…');else say('✓ Progres akun tersinkron ke cloud.');};
function flush(){
 if(!owner)return Promise.resolve(true);
 if(invalidated||auth.currentUser?.uid!==owner)return Promise.resolve(false);
 if(running)return running;
 failed=false;
 running=(async()=>{
  while(pending.size){
   const [key,value]=pending.entries().next().value;pending.delete(key);
   try{if(invalidated||auth.currentUser?.uid!==owner)throw Error('Sesi berubah');const ref=doc(db,'learningProgress',owner,'items',key);if(value===null)await deleteDoc(ref);else await setDoc(ref,{value,updatedAt:serverTimestamp()});}
   catch(e){console.error('Cloud progress:',e.code||e.message);if(!pending.has(key))pending.set(key,value);failed=true;return false;}
  }return true;
 })().finally(()=>{running=null;status();});status();return running;
}
function change(key,value){
 if(!allowed.has(key))throw Error('Kunci penyimpanan tidak diizinkan');
 if(!owner){const localKey=teacherMode?"pq_teacher_"+key:key;if(value===null)localStorage.removeItem(localKey);else localStorage.setItem(localKey,value);return;}
 if(invalidated||auth.currentUser?.uid!==owner)throw Error('Sesi berubah');
 if(value!==null&&new TextEncoder().encode(value).length>350000){say('⚠ Data terlalu besar. Unduh hasil secara lokal; kecilkan isi sebelum menyimpan.');throw Error('Data terlalu besar');}
 if((values.get(key)??null)===value)return;
 if(value===null)values.delete(key);else values.set(key,value);pending.set(key,value);void flush();
}
window.pqStorage={getItem(key){if(invalidated)throw Error('Sesi berubah');return owner?values.get(key)??null:localStorage.getItem(teacherMode?"pq_teacher_"+key:key);},setItem(key,value){change(key,String(value));},removeItem(key){change(key,null);},flush};
// Wait for pending cloud writes before ordinary same-tab navigation.
let navigating=false;
document.addEventListener('click', async e=>{
 const a=e.target.closest?.('a[href]');
 if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.hasAttribute('download')||(a.target&&a.target!=='_self'))return;
 const url=new URL(a.href,location.href);
 if(url.origin!==location.origin||!['http:','https:'].includes(url.protocol)||(url.pathname===location.pathname&&url.search===location.search&&url.hash))return;
 if(!owner||(!pending.size&&!running))return;
 e.preventDefault(); if(navigating)return; navigating=true;
 try{const ok=await flush();if(ok&&!pending.size&&!invalidated)location.assign(url.href);else say('⚠ Penyimpanan belum berhasil. Klik Coba lagi sebelum pindah halaman.',true);}
 finally{navigating=false;}
},true);
window.addEventListener('beforeunload',e=>{if(pending.size||running){e.preventDefault();e.returnValue='';}});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
window.addEventListener('online',()=>{if(ready&&pending.size)void flush();});
retry.onclick=()=>{if(ready)void flush();else location.reload();};
function loadOriginal(){return new Promise((resolve,reject)=>{if(!script)return reject(Error('Script halaman tidak ditemukan'));const tag=document.createElement('script');tag.src=script;tag.onload=resolve;tag.onerror=()=>reject(Error('Script gagal dimuat'));document.body.append(tag);});}
let initialUid;
say('Memeriksa sesi dan memuat progres…');
onAuthStateChanged(auth,async user=>{
 const uid=user?.uid??null;
 if(initialUid!==undefined){if(uid!==initialUid){invalidated=true;values.clear();location.reload();}return;}
 initialUid=uid;
 try{
  if(user){await loadDatabase();if(invalidated||(auth.currentUser?.uid??null)!==uid)return;const t=await getDocFromServer(doc(db,'teachers',uid));teacherMode=t.exists();if(!teacherMode){const s=await getDocFromServer(doc(db,'students',uid));if(!s.exists())throw Error('Lengkapi profil murid dahulu');owner=uid;const result=await getDocsFromServer(collection(db,'learningProgress',uid,'items'));result.forEach(d=>{if(allowed.has(d.id)&&typeof d.data().value==='string')values.set(d.id,d.data().value);});}}
  if(invalidated||(auth.currentUser?.uid??null)!==uid)return;
  await loadOriginal();ready=true;
  if(owner)status();else say(user?'Mode guru: latihan lokal, tidak masuk progres murid.':'Mode tamu: progres tersimpan di browser ini.');
 }catch(e){console.error('Cloud progress init:',e.code||e.message);say('⚠ Progres gagal dimuat. Periksa koneksi, profil atau Firestore Rules; coba lagi.',true);}
},e=>{console.error(e);say('⚠ Sesi gagal diperiksa. Coba lagi.',true);});
