import {auth,db} from './firebase-config.js';
import {doc,getDocFromServer,collection,addDoc,serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
export async function recordActivity(type,user=auth.currentUser){
  if(!user||!['login','logout','register'].includes(type))return;
  try{
    const teacher=await getDocFromServer(doc(db,'teachers',user.uid));
    const student=teacher.exists()?null:await getDocFromServer(doc(db,'students',user.uid));
    if(!teacher.exists()&&!student?.exists())return;
    const p=student?.data();
    await addDoc(collection(db,'activityLogs'),{uid:user.uid,role:teacher.exists()?'guru':'murid',name:teacher.exists()?'Guru':p.name,kelas:teacher.exists()?'':p.kelas,type,at:serverTimestamp()});
  }catch(e){console.warn('Activity log gagal:',e.code||e.message);}
}
