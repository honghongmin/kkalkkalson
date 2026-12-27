// 관리자 접속 (구글 로그인). 실제 권한은 서버 규칙이 확인해요.
(function(){
const V='https://www.gstatic.com/firebasejs/10.12.2/';
const load=s=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=V+s;e.onload=ok;e.onerror=()=>no(new Error('인터넷 연결을 확인해 주세요'));document.head.append(e)});
let a,db;
window.API={
 async init(cb){await load('firebase-app-compat.js');await Promise.all([load('firebase-auth-compat.js'),load('firebase-database-compat.js')]);
  const app=firebase.initializeApp(window.FB_CONFIG,'admin');a=app.auth();db=app.database();a.onAuthStateChanged(u=>cb(u?u.email||'':null))},
 async login(){const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});try{await a.signInWithPopup(p)}catch(e){if(/popup-blocked|not-supported/.test(e.code||''))return a.signInWithRedirect(p);throw e}},
 logout:()=>a.signOut(),
 sub(p,f,e){const q=db.ref(p),h=s=>f(s.val());q.on('value',h,e);return()=>q.off('value',h)},
 upd:v=>db.ref().update(v),key:()=>db.ref('topics').push().key
};
})();
