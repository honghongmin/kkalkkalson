// 폰끼리 연결하는 부분 (Firebase 실시간 데이터베이스)
(function(){
const V='https://www.gstatic.com/firebasejs/10.12.2/';
const load=s=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=V+s;e.onload=ok;e.onerror=()=>no(new Error('인터넷 연결을 확인해 주세요'));document.head.append(e)});
let db,off=0,ready=null;
const r=p=>db.ref(p);
window.NET={
 TS:{'.sv':'timestamp'},
 init(){
  if(!ready)ready=(async()=>{
   await load('firebase-app-compat.js');await Promise.all([load('firebase-auth-compat.js'),load('firebase-database-compat.js')]);
   firebase.initializeApp(window.FB_CONFIG);
   const a=firebase.auth();
   if(/[?&]t=/.test(location.search))await a.setPersistence('none'); // 시험용: 탭마다 다른 사람
   const u=await new Promise((ok,no)=>{const x=a.onAuthStateChanged(u=>{if(u){x();ok(u)}else a.signInAnonymously().catch(no)},no)});
   db=firebase.database();r('.info/serverTimeOffset').on('value',s=>off=s.val()||0);
   return u.uid;
  })().catch(e=>{ready=null;throw e});
  return ready;
 },
 now:()=>Date.now()+off,
 sub(p,f,e){const q=r(p),h=s=>f(s.val());q.on('value',h,e||(()=>{}));return()=>q.off('value',h)},
 get:p=>r(p).once('value').then(s=>s.val()),
 set:(p,v)=>r(p).set(v),upd:(p,v)=>r(p).update(v),del:p=>r(p).remove(),
 tx:(p,f)=>r(p).transaction(f).then(x=>x.committed),
 disc:(p,v)=>r(p).onDisconnect().set(v),undisc:p=>r(p).onDisconnect().cancel(),
 conn(f){return this.sub('.info/connected',f)}
};
})();
