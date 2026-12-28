// 관리자 접속 (구글 로그인). 실제 권한은 서버 규칙이 확인해요.
(function(){
const V='https://www.gstatic.com/firebasejs/10.12.2/';
const load=s=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=V+s;e.onload=ok;e.onerror=()=>no(new Error('인터넷 연결을 확인해 주세요'));document.head.append(e)});
const CID='332324926218-17pe0mk0b9vpr2q6sd7956gcvvtkgdam.apps.googleusercontent.com',BACK=location.origin+location.pathname.replace(/index\.html$/,'');
// 구글에서 돌아왔으면 표를 꺼내고, 내가 보낸 요청이 맞는지 확인해요
function back(){const h=new URLSearchParams(location.hash.slice(1));if(!h.has('id_token')&&!h.has('error'))return null;
 let w=null;try{w=JSON.parse(localStorage.getItem('kk_login'));localStorage.removeItem('kk_login')}catch{}history.replaceState(null,'',location.pathname);
 if(h.has('error')){if(h.get('error')==='access_denied')return null;throw new Error('구글 로그인이 안 됐어요. '+h.get('error'))}
 const t=h.get('id_token');let p={};try{p=JSON.parse(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))}catch{}
 if(!w||w.st!==h.get('state')||w.no!==p.nonce||Date.now()-w.at>9e5)throw new Error('로그인 시간이 지났어요. 새로고침하고 다시 해주세요');return t}
let a,db;
window.API={
 async init(cb){const tk=back();await load('firebase-app-compat.js');await Promise.all([load('firebase-auth-compat.js'),load('firebase-database-compat.js')]);
  const app=firebase.initializeApp(window.FB_CONFIG,'admin');a=app.auth();db=app.database();if(tk)await a.signInWithCredential(firebase.auth.GoogleAuthProvider.credential(tk));a.onAuthStateChanged(u=>cb(u?u.email||'':null))},
 // 팝업은 아이폰 사파리에서 막혀서, 구글 로그인 화면으로 갔다가 이 페이지로 바로 돌아와요
 login(){const rnd=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');const st=rnd(),no=rnd();
  localStorage.setItem('kk_login',JSON.stringify({st,no,at:Date.now()}));
  location.assign('https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:CID,redirect_uri:BACK,response_type:'id_token',scope:'openid email profile',prompt:'select_account',state:st,nonce:no}));return new Promise(()=>{})},
 logout:()=>a.signOut(),
 sub(p,f,e){const q=db.ref(p),h=s=>f(s.val());q.on('value',h,e);return()=>q.off('value',h)},
 upd:v=>db.ref().update(v),key:()=>db.ref('topics').push().key
};
})();
