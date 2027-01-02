'use strict';
/* ===== 그림 ===== */
const FACE=(s=28)=>`<svg aria-hidden="true" width="${s}" height="${s}" viewBox="30 -2 184 230"><path d="M104 30L96 8M122 26V4M140 30L150 10" stroke="#1A1A1A" stroke-width="10" stroke-linecap="round"/><path d="M38 122C38 62 78 24 122 24s82 38 82 98-30 98-83 98-83-38-83-98Z" fill="#FF4B2E" stroke="#1A1A1A" stroke-width="9"/><path d="M72 94q16-22 32 0M140 94q16-22 32 0" stroke="#1A1A1A" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M64 116H180C180 170 152 196 122 196S64 170 64 116Z" fill="#1A1A1A"/><path d="M74 116H170V134H74Z" fill="#fff"/><path d="M88 176C100 156 144 156 156 176C146 188 134 192 122 192S98 188 88 176Z" fill="#FF9EB0"/></svg>`;
const TEARS=FACE(260).replace('</svg>','<path d="M50 96c-14 14-18 22-12 30s18 2 18-10c0-8-2-12-6-20ZM194 96c14 14 18 22 12 30s-18 2-18-10c0-8 2-12 6-20Z" fill="#7FDBFF" stroke="#1A1A1A" stroke-width="5"/></svg>').replace('width="260" height="260" viewBox="30 -2 184 230"','width="260" height="280" viewBox="20 -2 204 230"');
const LIARART=`<svg aria-hidden="true" viewBox="0 0 390 300"><path d="M130 0H260L350 300H40Z" fill="#2B3F6B"/><g fill="#fff"><ellipse cx="42" cy="78" rx="15" ry="18"/><ellipse cx="78" cy="78" rx="15" ry="18"/><ellipse cx="312" cy="58" rx="15" ry="18"/><ellipse cx="348" cy="58" rx="15" ry="18"/><ellipse cx="28" cy="206" rx="12" ry="14"/><ellipse cx="58" cy="206" rx="12" ry="14"/><ellipse cx="334" cy="190" rx="12" ry="14"/><ellipse cx="364" cy="190" rx="12" ry="14"/></g><g fill="#1A1A1A"><circle cx="50" cy="82" r="7"/><circle cx="86" cy="82" r="7"/><circle cx="304" cy="64" r="7"/><circle cx="340" cy="64" r="7"/><circle cx="35" cy="204" r="6"/><circle cx="65" cy="204" r="6"/><circle cx="327" cy="188" r="6"/><circle cx="357" cy="188" r="6"/></g><path d="M134 170C134 118 160 92 195 92s61 26 61 78-22 82-61 82-61-30-61-82Z" fill="#FF4B2E" stroke="#0E1729" stroke-width="6"/><ellipse cx="173" cy="152" rx="17" ry="20" fill="#fff"/><ellipse cx="217" cy="152" rx="17" ry="20" fill="#fff"/><circle cx="184" cy="154" r="8"/><circle cx="228" cy="154" r="8"/><path d="M168 206q8-10 16 0t16 0 16 0 8-4" stroke="#1A1A1A" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M250 112c-9 14-12 20-7 27s14 2 14-8c0-7-3-11-7-19Z" fill="#7FDBFF" stroke="#0E1729" stroke-width="4"/></svg>`;
const HAND='<g stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round"><rect x="-90" y="-26" width="70" height="62" fill="#fff"/><path d="M-22 -30H26C36 -30 36 -24 36 -20H92C108 -20 108 4 92 4H40V26C40 38 30 40 20 40H-22Z" fill="#FFD9B8"/><path d="M12 4H40M12 20H40" fill="none"/></g>';
const HANDS=`<svg aria-hidden="true" viewBox="0 0 390 170"><g transform="translate(18 60) rotate(24) scale(.8)">${HAND}</g><g transform="translate(372 60) rotate(156) scale(.8 -.8)">${HAND}</g><g transform="translate(196 146) rotate(-90) scale(.8)">${HAND}</g></svg>`;
const BOMBART=`<svg aria-hidden="true" viewBox="0 0 270 300"><path d="M166 62C176 30 206 20 226 40" stroke="#1A1A1A" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M230 8l6 18 18-6-8 17 17 9-18 6 4 18-15-11-13 13 0-19-19-2 16-10-8-17 18 4Z" fill="#FF4B2E" stroke="#1A1A1A" stroke-width="4" stroke-linejoin="round"/><rect x="132" y="52" width="58" height="36" rx="6" transform="rotate(16 160 70)" fill="#1A1A1A"/><circle cx="132" cy="182" r="108" fill="#1A1A1A"/><path d="M56 150c8-26 24-40 44-46" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="100" cy="176" r="17" fill="#fff"/><circle cx="164" cy="176" r="17" fill="#fff"/><circle cx="103" cy="179" r="7"/><circle cx="161" cy="179" r="7"/><path d="M102 226h60v18h-60zM117 226v18M132 226v18M147 226v18" fill="#fff" stroke="#1A1A1A" stroke-width="3"/></svg>`;
const BOOMART=`<svg aria-hidden="true" viewBox="0 0 350 340"><path d="M175 8L204 84 268 34 262 112 342 102 286 164 344 214 264 218 284 300 212 256 175 332 138 256 66 300 86 218 6 214 64 164 8 102 88 112 82 34 146 84Z" fill="#FF4B2E" stroke="#1A1A1A" stroke-width="7" stroke-linejoin="round"/><text x="175" y="210" text-anchor="middle" font-family="'Black Han Sans',sans-serif" font-size="112" fill="#fff" stroke="#1A1A1A" stroke-width="10" paint-order="stroke" stroke-linejoin="round">펑!</text></svg>`;
const HC=['#fff','#FF4B2E','#B5733C','#FF8FB1','#7E8AA0','#F3E3B0','#7FDBFF','#C9A0FF','#9BE564','#FFA64D'];
const HORSE=c=>`<svg aria-hidden="true" viewBox="-18 -16 124 88"><g stroke="#1A1A1A" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="${c}"><path d="M8 26C-6 24 -10 34 -14 44" fill="none" stroke-width="7"/><path d="M18 46L4 64M28 48L22 68M56 48L66 66M64 44L82 58" fill="none" stroke-width="7"/><path d="M8 24C20 16 46 20 56 18L70 -2L74 -12L80 -4C92 0 100 8 102 14C100 22 92 20 84 16L74 40C66 54 20 54 10 44C4 38 4 30 8 24Z"/><path d="M56 18L68 -2" fill="none" stroke-width="8"/><circle cx="82" cy="4" r="1.5"/></g></svg>`;

/* ===== 게임 소개 ===== */
const GAMES={
deb:{n:'아무말대잔치',o:'엠씨를 꼬시는 토론. 진 편이 벌칙!',m:['3명부터','10~12분'],s:'엠씨를 꼬시는 토론. 진 편이 벌칙!',d:'엠씨를 꼬시면 이기는 토론, 10~12분',min:3,p:'엠씨 포함 5명부터 제맛 (최소 3명)',h:['랜덤으로 뽑힌 엠씨가 주제 3장 중 1장을 골라 읽어요.','찬성, 반대 자리를 선착순으로 차지해요. 늦으면 남은 편!','6분 동안 자유토론. 엠씨는 입틀막과 너 말해봐를 2번씩 써요.','한 명당 30초씩 마지막 발언을 해요.','엠씨 혼자 승자를 정하고, 진 편이 벌칙을 받아요.']},
vote:{n:'지목투표',o:'질문에 제일 잘 맞을 것 같은 사람 찍기!',m:['3명부터','1분'],s:'질문에 제일 잘 맞을 것 같은 사람 찍기!',d:'질문에 제일 잘 맞을 것 같은 사람 찍기, 1분',min:3,p:'4명부터 제맛 (최소 3명)',h:['익명으로 할지 공개로 할지 정해요.','질문에 제일 잘 맞을 것 같은 사람을 한 명 찍어요.','익명은 몇 표인지만, 공개는 누가 찍었는지도 나와요.','제일 많이 찍힌 사람이 벌칙을 받아요.']},
liar:{n:'라이어게임',o:'라이어 찾기. 못 찾으면 라이어 승리!',m:['3명부터','5~8분'],s:'라이어 찾기. 못 찾으면 라이어 승리!',d:'거짓말쟁이 잡기, 인원에 따라 5~8분',min:3,p:'4명부터 제맛 (최소 3명)',h:['주제는 모두에게 보여요. 단어는 나만 몰래 봐요.','라이어 한 명은 단어를 모르고 주제만 알아요.','돌아가며 단어를 한마디씩 설명해요. 너무 뻔하면 라이어가 눈치채요.','시간이 끝나면 투표해요. 그 전에도 방장이 투표를 열 수 있어요. 라이어를 못 찾으면 라이어 승리!','라이어를 찾아도 끝이 아니에요. 라이어가 마지막에 단어를 맞히면 라이어 승리!','진 쪽이 벌칙을 받아요.']},
race:{n:'흔들기경마',o:'빨리 흔들수록 빨리 달려요. 꼴찌가 벌칙!',m:['2명부터','30초'],s:'빨리 흔들수록 빨라요. 꼴찌가 벌칙!',d:'폰 흔들어 달리기, 30초',min:2,p:'2명부터',h:['폰을 꽉 잡고 옆 사람과 떨어져 서요.','빨리 흔들수록 내 말이 빨리 달려요.','30초 안에 먼저 들어오면 1등! 시간이 끝나면 더 멀리 간 순서예요.','꼴찌로 들어온 사람이 벌칙을 받아요.']},
chain:{n:'끝말잇기',o:'끝 글자로 단어 잇기. 터지면 벌칙!',m:['2명부터','2~3분'],s:'끝 글자로 단어 잇기. 터지면 벌칙!',d:'타자로 하는 끝말잇기, 2~3분',min:2,p:'멀리 있어도 할 수 있어요 (2명부터)',h:['첫 글자가 랜덤으로 나와요.','내 차례에 끝 글자로 시작하는 단어를 쳐요. 맞으면 폭탄이 다음 사람에게 넘어가요.','30초 안에 못 치면 바로 펑! 포기를 눌러도 바로 펑!','폭탄은 2~3분 사이에 갑자기 터져요. 들고 있던 사람이 벌칙!','없는 단어 같으면 무효를 눌러요. 절반이 누르면 폭탄이 되돌아가요.','첫 바퀴에는 한방단어를 못 써요. 력은 역으로 이어도 돼요.']},
bomb:{n:'폭탄돌리기',o:'단어 말하고 넘기기. 터지면 벌칙!',m:['2명부터','1분'],s:'단어 말하고 넘기기. 터지면 벌칙!',d:'단어 말하고 넘기기, 40~80초',min:2,p:'3명부터 제맛 (최소 2명)',h:['주제가 나오면 맞는 단어를 하나 말해요.','말했으면 바로 다음 사람에게 넘겨요.','이미 나온 단어면 친구들이 무효를 눌러요. 폭탄이 되돌아와요!','폭탄은 언제 터질지 몰라요. 들고 있던 사람이 벌칙!']}
};

const KS=['deb','vote','liar','race','bomb','chain'];
/* ===== 도구 ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const store={get(k){try{return JSON.parse(localStorage.getItem('kk_'+k))}catch{return null}},set(k,v){try{localStorage.setItem('kk_'+k,JSON.stringify(v))}catch{}}};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const BAD=/(시발|씨발|씨팔|ㅅㅂ|병신|ㅂㅅ|개새|좆|존나|지랄|보지|자지|섹스|창녀|강간|fuck|sex)/i;
let TP=TOPICS;
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),2600)}
function draw(k,n=1){ // 한 바퀴 돌 때까지 같은 주제가 안 나와요
 const T=TP[k],sg=T.length+TID(T.join());let d=store.get('deck_'+k);if(store.get('sig_'+k)!==sg){d=null;store.set('sig_'+k,sg)}const out=[];
 while(out.length<n){if(!d||!d.length||d.some(i=>i>=T.length))d=shuf(T.map((_,i)=>i));out.push(T[d.pop()])}
 store.set('deck_'+k,d);return n===1?out[0]:out}
function draw3(){ // 엠씨 카드 3장: 연애가 꼭 한 장은 들어가요
 let c=draw('deb',3);const T=TP.deb,L=T.map((x,i)=>i).filter(i=>T[i][0]==='연애');if(!L.length||c.some(x=>x[0]==='연애'))return shuf(c);
 const d=store.get('deck_deb')||[];let j=d.findIndex(i=>L.includes(i));const out=T.indexOf(c[2]);
 c[2]=T[j<0?rnd(L):d[j]];if(j>=0)d[j]=out;else d.push(out);store.set('deck_deb',shuf(d));return shuf(c)}
let AC;function beep(f=660,ms=120,t='square',v=.12){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),g=AC.createGain();o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+ms/1000);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+ms/1000)}catch{}}
const bell=()=>[0,350,700].forEach(d=>setTimeout(()=>beep(880,500,'sine',.3),d));
const boomS=()=>{beep(90,900,'sawtooth',.35);beep(55,1100,'square',.3);buzz([400,80,400])};
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch{}};
let wl;async function awake(on){try{if(on&&!wl){wl=await navigator.wakeLock.request('screen');wl.onrelease=()=>wl=null}else if(!on&&wl){wl.release();wl=null}}catch{}}
const mmss=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

/* ===== 상태 ===== */
const S={uid:null,nick:store.get('nick')||'',code:null,room:null,sec:null,list:{},scr:'home',sheet:null,busy:false,online:false,l:{}};
const R=()=>`rooms/${S.code}`,G=()=>R()+'/g';
const g_=()=>S.room&&S.room.g;
const P=()=>S.room&&S.room.p||{};
const isOn=u=>!!(P()[u]&&P()[u].on);
const mem=()=>Object.keys(P()).sort((a,b)=>P()[a].at-P()[b].at||(a<b?-1:1));
const live=()=>mem().filter(isOn);
const host=()=>S.room&&S.room.host===S.uid;
// 혼자거나 사람이 모자라면 로봇 친구가 같이 해요. 로봇은 방장 폰이 움직여요
const BN={bot1:'로봇철수',bot2:'로봇영희',bot3:'로봇길동'},isBot=u=>!!BN[u];
const gOn=u=>isBot(u)||(isOn(u)&&!((g_()||{}).aw||{})[u]); // aw: 게임 중에 혼자 방으로 간 사람
const ended=g=>!!g&&['res','boom','void'].includes(g.ph);
const nm=u=>BN[u]?BN[u]:P()[u]?P()[u].nick:(g_()&&g_().nm&&g_().nm[u])||'나간 사람';
const nme=u=>esc(nm(u));
const act=g=>(g.pl||[]).filter(gOn);
const inG=g=>(g.pl||[]).includes(S.uid);
const cnt=o=>Object.keys(o||{}).length;
const put=v=>NET.upd(G(),v).catch(fail);
const fail=e=>{console.warn(e);toast('연결이 잠깐 끊겼어요. 다시 해보세요')};

/* ===== 접속, 방 ===== */
async function connect(){
 if(S.uid)return;S.uid=await NET.init();
 NET.conn(on=>{if(on&&S.off){S.re=NET.now();S.arm=false}S.off=!on;S.online=!!on;if(on&&S.code)present();draw_()});
 sweepOwn();S.ic=await freeCode().catch(()=>null);
 NET.get('topics').then(v=>{TP=mergeTopics(TOPICS,v)}).catch(()=>{});
 NET.get('notice').then(v=>{S.notice=v;draw_()}).catch(()=>{});
}
const newCode=()=>String(1000+Math.floor(Math.random()*9000));
async function freeCode(){for(let i=0;i<8;i++){const c=newCode();if(!await NET.get('rooms/'+c))return c}return newCode()}
// 예전에 내가 방장이던 방에 아무도 없으면 지워요
async function sweepOwn(){try{const c=store.get('last');if(!c||c===S.want||c===S.code)return;const v=await NET.get('rooms/'+c);if(v&&v.host===S.uid&&c!==S.code&&!Object.values(v.p||{}).some(x=>x.on)){await NET.del('list/'+c);await NET.del('votes/'+c);await NET.del('secrets/'+c);await NET.del('rooms/'+c)}store.set('last',null)}catch(e){console.warn(e)}}
// 혼자 남은 방은 내 연결이 끊기면 서버가 바로 지워요. 돌아오면 같은 코드로 다시 열려요
async function armTick(){const c=S.code,r=S.room;if(!c||!r||!S.online||S.ab)return;const solo=host()&&(!r.g||ended(r.g))&&live().length===1&&isOn(S.uid);const late=host()&&live().length>1&&Date.now()-(S.at||0)>1500&&live().some(u=>u!==S.uid&&P()[u].at>r.at); // 새로 온 사람이 있으면 방 시각을 새로 찍어요
 if(solo===!!S.arm&&!late)return;S.ab=true;S.at=Date.now();
 try{if(solo&&!S.arm){S.arm=true;await NET.disc('rooms/'+c,null)}
  else{if(S.arm){S.arm=false;await NET.undisc('rooms/'+c);await NET.disc(`rooms/${c}/p/${S.uid}/on`,false)}if(host())await NET.upd('rooms/'+c,{at:NET.TS})}}catch(e){console.warn(e)}finally{S.ab=false}}
const seatMe=(c,n)=>NET.set(`rooms/${c}/p/${S.uid}`,{nick:n,on:true,at:NET.now()});
const make=(c,name,pub,n=S.nick)=>NET.set('rooms/'+c,{host:S.uid,name,pub:!!pub,at:NET.TS,p:{[S.uid]:{nick:n,on:true,at:NET.now()}}});
async function revive(){const c=S.code,r=S.room||{},n=((r.p||{})[S.uid]||{}).nick||S.nick;if(!c||S.rv)return;S.rv=true;
 try{const v=await NET.get('rooms/'+c);if(S.code!==c)return;if(v&&v.ban&&v.ban[S.uid]){exit();return}
  if(v&&v.p){if(!v.p[S.uid])await seatMe(c,n)}else await make(c,r.name||'친구 모임 방',r.pub,n).then(()=>{S.jt=0},()=>seatMe(c,n));
  S.arm=false;S.lk='';await NET.disc(`rooms/${c}/p/${S.uid}/on`,false)}catch(e){console.warn(e)}finally{S.rv=false}}
async function present(){ // 다시 연결되면 자리 되찾기
 const c=S.code;if(!c)return;
 try{const me=await NET.get(`rooms/${c}/p/${S.uid}`);if(S.code!==c)return;if(!me)return revive();
  await NET.disc(`rooms/${c}/p/${S.uid}/on`,false);await NET.set(`rooms/${c}/p/${S.uid}/on`,true);S.lk=''}catch(e){console.warn(e)}
}
const offs=[];
function watchRooms(on){if(S.lo){S.lo();S.lo=null}if(on)S.lo=NET.sub('list',v=>{S.list=v||{};draw_()},fail)}
function enter(code){
 watchRooms(false);S.code=code;S.scr='room';S.room=null;S.sec=null;S.l={};S.lk='';S.h=null;S.arm=false;store.set('last',code);history.replaceState(null,'','#r='+code);
 let seen=false;
 offs.push(NET.sub(`rooms/${code}`,v=>{
  if(S.code!==code)return;
  if(!v||!v.p||!v.p[S.uid]){if(seen||v===null){const bn=v&&v.ban&&v.ban[S.uid];if(!bn&&seen&&S.room&&(v||NET.now()-(S.re||0)<9e4||(S.jt&&S.room.at<S.jt)))return void revive();exit();toast(bn?'방장이 내보냈어요':'방이 없어졌어요')}return}
  seen=true;const pg=S.room&&S.room.g;S.room=v;onG(pg,v.g);draw_();
 },e=>{exit();fail(e)}));
 offs.push(NET.sub(`secrets/${code}/${S.uid}`,v=>{S.sec=v;draw_()}));
 present();awake(true);
}
function exit(){while(offs.length)offs.pop()();stopMotion();awake(false);S.code=null;S.room=null;S.sec=null;S.sheet=null;S.l={};S.h=null;history.replaceState(null,'',location.pathname);S.scr=S.nick&&S.uid?'rooms':'home';if(S.scr==='rooms')watchRooms(true);draw_()}
async function leave(){
 const c=S.code,o=live().filter(u=>u!==S.uid),h=host();if(!c)return;while(offs.length)offs.pop()();
 try{await NET.undisc('rooms/'+c);await NET.undisc(`rooms/${c}/p/${S.uid}/on`);S.arm=false;store.set('last',null);
  if(h&&o.length){await NET.undisc('list/'+c);await NET.upd(`rooms/${c}`,{host:o[0]})}
  if(h&&!o.length){await NET.undisc('list/'+c);await NET.del('list/'+c);await NET.del('votes/'+c);await NET.del('secrets/'+c);await NET.del('rooms/'+c)}
  else await NET.del(`rooms/${c}/p/${S.uid}`)}catch(e){console.warn(e)}
 exit()}
async function create(name,pub){
 await connect();
 for(let i=0;i<12;i++){const c=newCode(),old=await NET.get('rooms/'+c);
  if(old&&old.at>NET.now()-432e5)continue;
  await make(c,name,pub);stat('room');S.jt=0;return enter(c)}
 throw new Error('방이 꽉 찼어요. 잠시 후 다시 해주세요')}
async function join(c,mk,name){ // mk: 초대 링크로 왔는데 방이 비어서 사라졌으면 같은 코드로 다시 열어요
 await connect();if(!/^\d{4}$/.test(c))return toast('초대 코드는 숫자 4자리예요');
 const v=await NET.get('rooms/'+c);if(!v||!v.p){if(!mk)return toast('그런 방이 없어요. 코드를 확인해 주세요');const ok=await make(c,name||'친구 모임 방',false).then(()=>true,()=>false);if(ok){stat('room');S.jt=0;return enter(c)}return join(c)}
 if(v.ban&&v.ban[S.uid])return toast('들어갈 수 없는 방이에요');
 const o=Object.entries(v.p).filter(([u,x])=>u!==S.uid&&x.on);
 if(o.length>=10)return toast('방이 꽉 찼어요. 10명까지 들어올 수 있어요');
 let n=S.nick,i=2;while(o.some(([,x])=>x.nick===n))n=S.nick.slice(0,8)+i++;
 const old=v.p[S.uid];
 await NET.set(`rooms/${c}/p/${S.uid}`,{nick:n,on:true,at:old?old.at:NET.now()});S.jt=NET.now();enter(c)}
async function invite(c=S.code){c=typeof c==='string'&&c?c:S.code;const u=location.origin+location.pathname+'#r='+c,t=`깔깔슨에서 ${S.nick}이(가) 불러요! 코드 ${c}`;
 if(navigator.share)try{await navigator.share({title:'깔깔슨',text:t,url:u});return true}catch(e){if(e&&e.name==='AbortError')return false}
 if(navigator.clipboard)try{await navigator.clipboard.writeText(t+' '+u);toast('초대 링크를 복사했어요. 카톡에 붙여넣으세요');return true}catch{}
 toast('초대 코드 '+c);return true}
/* ===== 게임 시작과 진행 (방장 폰이 진행을 맡아요) ===== */
function base(k,pl,x){return{k,pl,nm:Object.fromEntries(pl.map(u=>[u,nm(u)])),id:Math.floor(Math.random()*1e9),...x}}
const stat=k=>{const d=new Date(NET.now()+324e5).toISOString().slice(0,10);NET.set(`stats/${d}/${k}`,{'.sv':{increment:1}}).catch(()=>{})};
async function start(k,o={}){
 if(!host())return;const pl=live(),want=pl.length===1?4:Math.max(pl.length,GAMES[k].min);if(pl.length<want){for(const b of Object.keys(BN))if(pl.length<want)pl.push(b);toast('로봇 친구가 같이 해요!')}
 const c=S.code;let g;S.h=null;S.opt=o;
 try{await NET.del('votes/'+c);await NET.del('secrets/'+c);
 if(k==='vote')g=base(k,pl,{ph:'ask',anon:o.anon!==false,q:draw('vote'),i:1});
 if(k==='liar'){const[cat,w]=draw('liar'),l=rnd(pl),s={_h:{l,w}};pl.forEach(u=>s[u]=u===l?{l:true}:{w});await NET.set('secrets/'+c,s);g=base(k,pl,{ph:'see',cat,ord:shuf(pl)})}
 if(k==='race')g=base(k,pl,{ph:'set',bs:Object.fromEntries(pl.filter(isBot).map(u=>[u,2.4+Math.random()*2]))});
  if(k==='chain')g=base(k,pl,{ph:'ready',ch:rnd(FIRST)});
 if(k==='bomb')g=base(k,pl,{ph:'ready',tp:draw('bomb')});
 if(k==='deb')g=base(k,pl,{ph:'mc',mc:rnd(pl),end:NET.now()+4500});
 await NET.set(G(),g);stat(k)}catch(e){fail(e)}
}
async function stopGame(){if(!host())return;try{await NET.del(G());await NET.del('votes/'+S.code);await NET.del('secrets/'+S.code)}catch(e){fail(e)}}
async function hsec(){if(!S.h)S.h=await NET.get(`secrets/${S.code}/_h`);return S.h||{}}
const nextOf=(g,u)=>{const a=g.pl,i=a.indexOf(u);for(let j=1;j<=a.length;j++){const x=a[(i+j)%a.length];if(gOn(x)&&x!==u)return x}return u};
const allDone=(g,key='dn')=>{const a=act(g).filter(u=>!isBot(u));return a.length>0&&a.every(u=>(g[key]||{})[u])};
// 끝말잇기: 두음법칙(력→역, 녀→여), 한방단어
const FIRST=[...'가나다마바사아자하고구기수도주지대소시오우이'];
const HAN=new Set([...'늠름릇쁨듐륨늄슭녘릎튬뮴륵픔슘엌즙늪쯤켓븐꾼껌냑퓸']);
function heads(c){const n=c.charCodeAt(0)-44032;if(n<0||n>11171)return[c];const i=Math.floor(n/588),v=Math.floor(n%588/28),t=n%28,y=[2,3,6,7,12,17,20].includes(v),mk=i=>String.fromCharCode(44032+i*588+v*28+t);return i===5?[c,mk(y?11:2)]:i===2&&y?[c,mk(11)]:[c]}
const wsOf=g=>Object.values(g.ws||{});
function bad(g,w){if(!/^[가-힣]+$/.test(w))return'한글 단어만 돼요';if(w.length<2)return'두 글자부터 돼요';if(!heads(g.ch).includes(w[0]))return`"${heads(g.ch).join('" 또는 "')}"(으)로 시작해야 해요`;if(wsOf(g).some(x=>x.w===w))return'이미 나온 단어예요';if(BAD.test(w))return'다른 단어로 해주세요';if(wsOf(g).length<g.pl.length&&HAN.has(w[w.length-1]))return'첫 바퀴에는 한방단어 금지! 다른 단어로';return''}
const addWord=(u,w)=>NET.tx(G(),g=>{if(!g||g.k!=='chain'||g.ph!=='play'||g.h!==u||bad(g,w))return;const l=wsOf(g);l.push({w,u,c:g.ch});return{...g,ws:l,ch:w[w.length-1],h:nextOf(g,u),pv:u,np:null,end:NET.now()+30000}});
const boomBy=(u,why)=>NET.tx(G(),g=>{if(!g||g.k!=='chain'||g.ph!=='play'||g.h!==u)return;return{...g,ph:'boom',lose:u,why,np:null}});
const needNo=g=>Math.max(1,Math.ceil(act(g).filter(u=>!isBot(u)&&u!==g.pv).length/2));
const liarMs=n=>(n<=4?5:n<=6?6:n<=8?7:8)*60000;
// 로봇이 생각하는 시간. 차례가 바뀔 때마다 새로 정해요
function botReady(g,now,lo=1500,hi=3800,x=''){const k=[g.id,g.ph,g.i,g.h,wsOf(g).length,cnt(g.seat),x].join();if(S.bk!==k){S.bk=k;S.bat=now+lo+Math.random()*(hi-lo);return false}return now>=S.bat}
const SAY=['다들 아는 거예요','저는 좋아해요','생각보다 흔해요','어릴 때부터 알았어요','요즘은 잘 못 봤어요','설명하기 어렵네요','없으면 아쉬워요','보면 바로 알아요'];
async function botTick(g,now){
 if(g.k==='liar'&&g.ph==='talk'&&isBot(g.ord[g.i])&&botReady(g,now)){await put({['sy/'+g.ord[g.i]]:rnd(SAY)});await liarNext(g);return true}
 if(g.k==='liar'&&g.ph==='guess'&&isBot(g.liar)&&botReady(g,now,2500,4500)){const h=await hsec();await put({ph:'res',win:Math.random()>.3,w:h.w});return true}
 if(g.k==='race'&&g.ph==='run'&&g.bs&&now>g.st&&now<g.end&&now-(S.bp||0)>500){S.bp=now;const u={};for(const b in g.bs){const p=Math.min(100,Math.round((now-g.st)/100*g.bs[b])/10);u['pos/'+b]=p;if(p>=100&&!(g.fin||{})[b])u['fin/'+b]=now}await put(u)}
 if(g.k==='bomb'&&g.ph==='play'&&isBot(g.h)&&botReady(g,now)){await put({h:nextOf(g,g.h),pv:g.h,np:null});return true}
 if(g.k==='chain'&&g.ph==='play'&&isBot(g.h)&&botReady(g,now,2000,5000)){const L=WORDS.concat(TOPICS.liar.map(x=>x[1])).filter(w=>!bad(g,w));L.length?await addWord(g.h,rnd(L)):await boomBy(g.h,'give');return true}
 if(g.k==='deb'&&g.ph==='seat'&&g.st&&now>g.st+500){const s=g.seat||{},b=debs(g).find(u=>isBot(u)&&!s[u]);if(b&&botReady(g,now,700,1800)){const c=x=>Object.values(s).filter(y=>y===x).length,o=[['A',g.cA],['B',g.cB]].filter(([x,m])=>c(x)<m);if(o.length){const d=rnd(o)[0];await NET.tx(G()+'/seat',t=>{t=t||{};if(t[b]||Object.values(t).filter(x=>x===d).length>=(d==='A'?g.cA:g.cB))return;t[b]=d;return t})}}}
 if(g.k==='deb'&&g.ph==='last'&&isBot(g.ord[g.i])&&botReady(g,now,3000,5000)){await lastNext(g);return true}}
let hb=false;
async function hostTick(){
 if(hb||!host()||!S.online)return;hb=true;
 try{
  const r=S.room,c=S.code,g=r.g,now=NET.now();
  if(r.pub){const st=g?'게임 중':'대기 중',n=live().length,key=[n,st].join();if(key!==S.lk||now-(S.lt||0)>45000){if(!S.lk)await NET.disc('list/'+c,null);S.lk=key;S.lt=now;await NET.set('list/'+c,{name:r.name,n,st,at:now})}}
  if(!g)return;
  if(!ended(g)){const inn=u=>isBot(u)||(!!P()[u]&&!(g.aw||{})[u]);
   if(g.k==='liar'){const h=await hsec();if(h.l&&!inn(h.l))return await put({ph:'void',why:'라이어가 나갔어요'})}
   if(g.pl.filter(inn).length<2)return await put({ph:'void',why:'같이 할 사람이 없어요'});
   if(g.pl.some(isBot)&&await botTick(g,now))return}
  if(g.k==='vote'&&g.ph==='ask'&&allDone(g))await tally(g);
  if(g.k==='liar'){
   if(g.ph==='see'&&allDone(g))await put({ph:'talk',i:0,dn:null,end:now+liarMs(g.pl.length)});
   if((g.ph==='talk'||g.ph==='mid')&&g.end&&now>g.end)return await put({ph:'vote',dn:null});
   if(g.ph==='talk'&&g.ord[g.i]&&!gOn(g.ord[g.i]))await liarNext(g);
   if(g.ph==='vote'&&allDone(g))await tally(g)}
  if(g.k==='race'){
   if(g.ph==='set'&&allDone(g))await put({ph:'run',st:now+4000,end:now+34000,dn:null,pos:null,fin:null});
   if(g.ph==='run'&&(now>g.end+900||allDone(g,'fin'))){const f=g.fin||{},p=g.pos||{};await put({ph:'res',rk:[...g.pl].sort((a,b)=>(f[a]||9e15)-(f[b]||9e15)||(p[b]||0)-(p[a]||0))})}}
  if(g.k==='bomb'&&g.ph==='play'){
   const h=await hsec();
   if(h.at&&now>=h.at)await put({ph:'boom',lose:g.h});
   else if(!gOn(g.h))await put({h:nextOf(g,g.h),pv:null,np:null});
   else if(g.pv&&gOn(g.pv)&&cnt(g.np)>=needNo(g))await put({h:g.pv,pv:null,np:null,bk:now})}
  if(g.k==='chain'&&g.ph==='play'){const h=await hsec();
   if(h.at&&now>=h.at)await boomBy(g.h,'bomb');
   else if(!gOn(g.h))await put({h:nextOf(g,g.h),pv:null,np:null,end:now+30000});
   else if(now>g.end+300)await boomBy(g.h,'time');
   else if(g.pv&&gOn(g.pv)&&cnt(g.np)>=needNo(g)){const l=wsOf(g),x=l.pop();if(x)await put({ws:l.length?l:null,ch:x.c,h:g.pv,pv:null,np:null,bk:now,end:now+30000})}}
  if(g.k==='deb')await debTick(g,now);
 }catch(e){console.warn(e)}finally{hb=false}
}
let tl=false;
async function tally(g){
 if(tl)return;tl=true;try{await tally_(g)}finally{tl=false}}
async function tally_(g){
 const now=g_();if(!now||now.id!==g.id||now.ph!==g.ph||now.i!==g.i)return;
 const v=await NET.get('votes/'+S.code)||{},n={};for(const u of g.pl)if(isBot(u))v[u]=rnd(act(g).filter(x=>x!==u));for(const u of g.pl)if(v[u]&&g.pl.includes(v[u]))n[v[u]]=(n[v[u]]||0)+1;
 const mx=Math.max(0,...Object.values(n)),top=Object.keys(n).filter(u=>n[u]===mx);
 if(g.k==='vote')await put({ph:'res',cnt:n,top,who:g.anon?null:v,dn:null});
 else{const h=await hsec();const hit=top.length===1&&top[0]===h.l;await put({ph:hit?'guess':'res',cnt:n,acc:top.length===1?top[0]:null,liar:h.l,w:hit?null:h.w,win:hit?null:false,dn:null})}
 await NET.del('votes/'+S.code)}
async function liarNext(g){const i=g.i+1;await put(i>=g.ord.length?{ph:'mid',i}:{i})}
const debs=g=>g.pl.filter(u=>u!==g.mc);
async function toLast(g){const s=g.seat||{},A=shuf(debs(g).filter(u=>s[u]==='A'&&gOn(u))),B=shuf(debs(g).filter(u=>s[u]==='B'&&gOn(u))),o=[];while(A.length||B.length){if(A.length)o.push(A.pop());if(B.length)o.push(B.pop())}
 await put(o.length?{ph:'last',ord:o,i:0,end:NET.now()+30000}:{ph:'judge'})}
async function lastNext(g){let i=g.i+1;while(i<g.ord.length&&!gOn(g.ord[i]))i++;await put(i>=g.ord.length?{ph:'judge'}:{i,end:NET.now()+30000})}
async function debTick(g,now){
 if(g.ph==='mc'&&now>g.end)await put({ph:'pick'});
 if(g.ph==='seat'&&g.st&&now>g.st){const s={...(g.seat||{})},left=debs(g).filter(u=>!s[u]);
  if(!left.length||now>g.end){let a=Object.values(s).filter(x=>x==='A').length;for(const u of shuf(left)){if(a<g.cA){s[u]='A';a++}else s[u]='B'}await put({ph:'talk',seat:s,end:now+360000})}}
 if(g.ph==='talk'&&now>g.end)await toLast(g);
 if(g.ph==='last'&&(now>g.end||!gOn(g.ord[g.i])))await lastNext(g)}
const ctl=g=>g.mc===S.uid||(host()&&(isBot(g.mc)||!gOn(g.mc)));
async function seat(side){const g=g_();if(!g||g.ph!=='seat'||!g.st||NET.now()<g.st||g.mc===S.uid)return;
 const cap=side==='A'?g.cA:g.cB;
 const ok=await NET.tx(G()+'/seat',s=>{s=s||{};if(s[S.uid]||Object.values(s).filter(x=>x===side).length>=cap)return;s[S.uid]=side;return s}).catch(()=>false);
 if(!ok&&!((g_()||{}).seat||{})[S.uid])toast('한발 늦었어요!');else buzz(60)}

/* 방장이 나가면 다음 사람이 이어받아요 */
let hostGone=0;
function hostWatch(){const r=S.room;if(!r||!S.online||!isOn(S.uid))return;if(r.host===S.uid||isOn(r.host)){hostGone=0;return}
 hostGone=hostGone||Date.now();if(Date.now()-hostGone>5000&&live()[0]===S.uid){hostGone=Date.now();NET.set(R()+'/host',S.uid).then(()=>{S.h=null;S.lk='';toast('방장이 되었어요')},()=>{})}}

/* 상태가 바뀔 때 소리, 진동 */
function onG(a,b){
 if(!b){if(a){S.sheet=null;S.l={};stopMotion()}return}
 if(S.back===b.id&&a&&ended(a)&&!ended(b))S.back=null; // 결과를 보고 먼저 방에 간 사람도 다음 판엔 같이 해요
 const nw=!a||a.id!==b.id;if(nw){S.l={};S.sheet=null;if(b.k!=='race')stopMotion()}
 if(nw||a.ph!==b.ph||a.i!==b.i){S.l.pick=null;S.l.sent=false;S.l.show=false;S.l.lastSec=null;if(!nw)window.scrollTo(0,0)}
 if((b.k==='bomb'||b.k==='chain')&&b.ph==='play'&&inG(b)&&S.back!==b.id){if(b.h===S.uid&&(nw||a.h!==b.h||a.ph!=='play')){beep(520,120);buzz(120)}if(!nw&&b.bk&&b.bk!==a.bk)toast(b.k==='chain'?'무효! 그 전 사람이 다시 이어요':'무효! 다시 말하세요')}
 if((b.k==='bomb'||b.k==='chain')&&b.ph==='boom'&&S.back!==b.id&&(nw||a.ph!=='boom'))boomS();
 if(b.k==='deb'&&b.ph==='last'&&(nw||a.ph!=='last'||a.i!==b.i))beep(700,250,'sine',.25);
 if(b.k==='liar'&&b.ph==='talk'&&b.ord[b.i]===S.uid&&(nw||a.i!==b.i||a.ph!=='talk')){beep(620,150);buzz(100)}
 if(b.ph==='res'&&S.back!==b.id&&(nw||a.ph!=='res')){if(b.k==='deb')S.l.rev=Date.now()+2600;if(b.k==='race')stopMotion();beep(784,150);setTimeout(()=>beep(1046,300),160)}
}

/* ===== 흔들기 ===== */
const M={on:false,last:0,pos:0,sent:0,r:0,st:0,b:0,tb:0,lp:null,v:null};
function shake(k=.6){const g=g_();if(!g||g.k!=='race'||g.ph!=='run'||!inG(g))return;const n=NET.now();if(n<g.st||n>g.end||M.pos>=100)return;
 // 한 번 흔들 때마다 같은 거리만큼 가요. 그래서 빨리 흔들수록 빨라요
 const dt=Math.max(60,n-M.last);M.last=n;M.r=dt>900?1:M.r*.7+300/dt;M.pos=Math.min(100,M.pos+k);
 M.z=M.r<3.5?0:M.r<6.5?1:2;M.zt=n;
 if(M.pos>=100&&!M.f){M.f=true;NET.upd(G(),{['pos/'+S.uid]:100,['fin/'+S.uid]:NET.TS}).catch(fail);beep(1046,400)}}
function onMotion(e){const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;M.real=true;const c=[a.x,a.y,a.z],t=performance.now();
 // 중력을 빼고, 움직이는 방향이 반대로 바뀔 때마다 한 번으로 세요
 M.lp=M.lp?M.lp.map((x,i)=>x*.95+c[i]*.05):c;const v=c.map((x,i)=>x-M.lp[i]);if(Math.hypot(...v)<4)return;
 if((!M.v||v[0]*M.v[0]+v[1]*M.v[1]+v[2]*M.v[2]<0)&&t-M.b>45){M.v=v;M.b=t;shake()}}
async function startMotion(){Object.assign(M,{pos:0,sent:0,r:0,last:0,f:false,z:0,lp:null,v:null});
 try{if(window.DeviceMotionEvent&&DeviceMotionEvent.requestPermission){const r=await DeviceMotionEvent.requestPermission();if(r!=='granted')toast('센서를 못 써요. 화면을 두드려서 달리세요')}}catch{}
 if(!M.on){window.addEventListener('devicemotion',onMotion);M.on=true}}
function stopMotion(){if(M.on){window.removeEventListener('devicemotion',onMotion);M.on=false}}

/* ===== 화면 ===== */
const btn=(t,a,c='',v='',x='')=>`<button type="button" class="btn d ${c}" data-a="${a}" data-v="${esc(v)}" ${x}>${t}</button>`;
const top_=(l,r='')=>`<div class="top">${l?`<button type="button" data-a="${l[0]}">${l[1]}</button>`:'<span></span>'}<span class="brand d">${FACE()}깔깔슨</span><span>${r}</span></div>`;
const gtop=(r='')=>top_([host()?'stop':'back','방으로'],r);
const scr=(c,h)=>`<div class="s ${c}">${h}</div>`;
const again=(t='한 판 더',a='again')=>`${host()?btn(t,a):'<p class="p b c wait">방장이 다음 판을 준비해요</p>'}<div class="two">${btn('방 나가기','leave','o sm')}${btn('방으로 돌아가기','back','w sm')}</div>`;
const waitN=g=>{const l=act(g).filter(u=>!isBot(u)&&!(g.dn||{})[u]);return l.length?`기다리는 중: ${l.map(nme).join(', ')}`:'다 됐어요!'};
const namesG=(g,a)=>`<div class="names">${g.pl.filter(u=>u!==S.uid).map(u=>`<button type="button" class="${S.l.pick===u?'on':''}" aria-pressed="${S.l.pick===u}" data-a="${a}" data-v="${u}">${nme(u)}</button>`).join('')}</div>`;
const share_=`<button type="button" class="btn o sm" data-a="card">결과 카드 공유</button>`;
const V={
home:()=>`<div class="s home"><div class="grow art" style="padding-top:12px">${TEARS}</div><h1 class="d">깔깔슨</h1><p class="p b">친구들이랑 하는 파티게임</p><form class="f" data-f="nick"><label for="nick">닉네임</label><input class="box" id="nick" maxlength="8" autocomplete="nickname" placeholder="8글자까지" value="${esc(S.nick)}"><button class="btn d" ${S.busy?'disabled':''}>${S.busy?'들어가는 중':S.want?'초대받은 방 들어가기':'놀러 가기'}</button></form></div>`,
rooms(){const n=NET.now(),L=Object.entries(S.list).filter(([,x])=>x.at>n-15e4).sort((a,b)=>b[1].at-a[1].at);
 return scr('rooms',`${top_(['rename','닉네임 변경'],esc(S.nick))}<h1 class="d">뭐 하고 놀까</h1>${S.notice?`<div class="card" style="background:#1A1A1A;color:#fff;padding:12px 16px"><p class="p b">${esc(S.notice)}</p></div>`:''}<div class="games">${KS.map(k=>`<button type="button" class="gm bg-${k}" data-a="game" data-v="${k}"><span><b class="d">${GAMES[k].n}</b>${GAMES[k].o}</span><span class="m">${GAMES[k].m.join('<br>')}</span></button>`).join('')}</div><p class="p c b" style="font-size:15px">게임을 누르면 자세한 방법이 나와요</p><h2 style="font-size:20px;margin-top:8px">열린 방</h2><div class="list">${L.length?L.map(([c,x])=>{const full=x.n>=10;return`<button type="button" class="card room" data-a="join" data-v="${c}" ${full?'disabled':''}><span><b>${esc(x.name)}</b>${x.n}명 모임</span><span class="b">${full?'꽉 참':x.st==='게임 중'?'게임 중':'들어가기'}</span></button>`}).join(''):'<div class="card"><p class="p">지금 열린 공개 방이 없어요. 방을 만들고 친구를 불러보세요!</p></div>'}</div><form data-f="code"><label for="code">초대 코드</label><div style="display:flex;gap:10px;margin-top:8px"><input class="box" id="code" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="4자리"><button class="btn w sm" style="width:110px;min-height:58px">입장</button></div></form><div class="cta two">${btn('초대 링크 보내기','invnew','w')}${btn('방 만들기','mk')}</div>`)},
lobby(){const r=S.room,h=host(),pg=r.g&&!ended(r.g);return scr('',`${top_(['leave','나가기'],'코드 '+S.code)}<h1 class="d" style="font-size:34px">${esc(r.name)}</h1><div class="chips">${mem().map(u=>`<button type="button" class="chip ${u===S.uid?'me':''} ${isOn(u)?'':'off'}" data-a="chip" data-v="${u}">${nme(u)}${u===r.host?' (방장)':''}</button>`).join('')}</div><button type="button" class="btn o sm" data-a="invite">초대 링크 보내기</button>${pg?btn('게임으로 돌아가기','rejoin'):''}<h2 style="font-size:18px">${h&&live().length===1?'뭐 할까? 혼자면 로봇 친구가 같이 해요':h?'뭐 할까? 누르면 방법이 나와요':'방장이 고르는 중! 누르면 방법이 나와요'}</h2><div class="tiles grow">${KS.map(k=>`<button type="button" class="tile bg-${k} ${k}" data-a="game" data-v="${k}"><span class="m">${GAMES[k].m.join(', ')}</span><b class="d">${GAMES[k].n}</b><span>${GAMES[k].s}</span></button>`).join('')}</div>`)},
spec:g=>scr('bg-'+g.k,`${top_(['back','방으로'])}<div class="grow art">${FACE(180)}</div><h1 class="d c">${GAMES[g.k].n} 하는 중</h1><p class="p c b">이번 판이 끝나면 같이 할 수 있어요</p>`),
vote(g){const me=(g.dn||{})[S.uid]||S.l.sent,t=gtop(g.i+'번째 질문'),q=`<div class="card d q">${esc(g.q)}</div>`;
 if(g.ph==='ask')return scr('bg-vote',`${t}<div class="grow art" style="margin:0 -20px;max-height:190px">${HANDS}</div>${q}${me?`<p class="p b c" style="font-size:20px">투표 완료!</p><p class="p c">${waitN(g)}</p><div class="grow"></div>${host()?btn('그만 기다리고 결과 보기','tally','w'):''}`:`${namesG(g,'pick')}<p class="p b c">${g.anon?'익명이에요. 몇 표인지만 나와요':'공개예요! 누가 찍었는지 다 나와요'}</p>${btn('이 사람으로 확정','cast','','',S.l.pick?'':'disabled')}`}`);
 const n=g.cnt||{},L=[...g.pl].filter(u=>n[u]).sort((a,b)=>n[b]-n[a]),tp=g.top||[],tot=Object.values(n).reduce((a,b)=>a+b,0);
 return scr('bg-vote',`${t}${q}<h1 class="d c pop">${!tp.length?'아무도 안 찍었어요':tp.length===1&&n[tp[0]]===tot&&tot>2?`만장일치! ${nme(tp[0])}`:tp.map(nme).join(', ')+' 당첨!'}</h1><div class="grow bar">${L.map(u=>`<div class="${tp.includes(u)?'top1':''}"><span class="row"><span>${nme(u)}</span><span>${n[u]}표</span></span>${g.who?`<small>찍은 사람: ${g.pl.filter(x=>g.who[x]===u).map(nme).join(', ')}</small>`:''}</div>`).join('')}</div>${tp.length?share_:''}${again('다음 질문','nextq')}`)},
liar(g){const s=S.sec||{},t=gtop((g.ph==='talk'||g.ph==='mid')&&g.end?`<span data-t="${g.end}" data-bell="60" style="font-size:20px"></span>`:'라이어 1명'),cat=`<div class="c"><h1 class="d" style="color:#FFC917">주제: ${esc(g.cat)}</h1></div>`;
 const flip=(big)=>{const o=S.l.show,b=!o?'':s.l?'style="background:#FF4B2E"':'style="background:#fff"';return`<button type="button" class="flip" ${b} data-a="flip"><span>${!o?'옆 사람 몰래':s.l?'당신은':'내 단어'}</span><span class="d">${!o?'눌러서 보기':s.l?'라이어!':esc(s.w||'...')}</span><span>${!o?'나만 보세요':s.l?'주제만 보고 아는 척하세요':'다시 누르면 가려져요'}</span></button>`};
 if(g.ph==='see'){const d=(g.dn||{})[S.uid];return scr('bg-liar',`${t}<div class="grow art" style="margin:0 -20px">${LIARART}</div>${cat}${flip()}<p class="p c">${d?waitN(g):'라이어는 주제만 알고 단어는 몰라요.'}</p>${d?(host()?btn('그만 기다리고 시작','liargo','w'):''):btn('다 봤어요','done','w','',S.l.seen?'':'disabled')}`)}
 if(g.ph==='talk'){const u=g.ord[g.i],my=u===S.uid;return scr('bg-liar',`${t}${cat}<h1 class="d c pop" style="font-size:52px">${my?'내 차례!':nme(u)+' 차례'}</h1><p class="p c">${my?'단어를 한마디로 설명하세요':'잘 듣고 수상한 사람을 찾으세요'}</p>${flip()}<div class="grow bar">${g.ord.map((x,i)=>`<div class="${i===g.i?'top1':''}" ${i<g.i?'style="opacity:.5"':''}>${i+1}. ${nme(x)}${(g.sy||{})[x]&&i<g.i?`<small>${esc(g.sy[x])}</small>`:''}</div>`).join('')}</div>${host()?`<div class="two">${btn('투표하기','lvote','o')}${btn(my?'말했어요, 다음':'다음 사람','lnext','w')}</div>`:my?btn('말했어요, 다음','lnext','w'):''}`)}
 if(g.ph==='mid')return scr('bg-liar',`${t}${cat}<div class="grow art" style="margin:0 -20px">${LIARART}</div><h1 class="d c">누가 수상해요?</h1><p class="p c">다 같이 이야기해 보세요</p>${flip()}${host()?`<div class="two">${btn('한 바퀴 더','lmore','o')}${btn('투표하기','lvote','w')}</div>`:'<p class="p b c">방장이 투표를 열어요</p>'}`);
 if(g.ph==='vote'){const d=(g.dn||{})[S.uid]||S.l.sent;return scr('bg-liar',`${t}${cat}<h1 class="d c">라이어는 누구?</h1>${d?`<p class="p b c">투표 완료! ${waitN(g)}</p><div class="grow"></div>${host()?btn('그만 기다리고 결과 보기','tally','w'):''}`:`<div class="grow list">${namesG(g,'pick')}</div>${btn('이 사람으로 확정','cast','w','',S.l.pick?'':'disabled')}`}`)}
 if(g.ph==='guess'){const me=g.liar===S.uid,bl=isBot(g.liar),alone=me&&!g.pl.some(u=>u!==S.uid&&!isBot(u)&&gOn(u));return scr('bg-liar',`${t}${cat}<div class="grow art" style="margin:0 -20px">${LIARART}</div><p class="p b c">라이어를 찾았다!</p><h1 class="d c pop" style="color:#FFC917">${me?'마지막 기회!':nme(g.liar)+'의 마지막 기회'}</h1><p class="p b c">${me?'단어가 뭐였을까요? '+(alone?'한 번만 칠 수 있어요. 맞히면 역전승!':'크게 한 번만 말하세요. 맞히면 역전승!'):s.w?`단어는 "${esc(s.w)}". 라이어가 말할 때까지 알려주지 마세요!`:'라이어가 단어를 말하고 있어요'}</p>${alone?`<form data-f="lg" style="display:flex;gap:10px"><input class="box" id="lg" maxlength="12" autocomplete="off" placeholder="단어"><button class="btn w sm" style="width:110px;min-height:58px">맞히기</button></form>`:''}${!me&&!bl&&s.w?`<div class="two">${btn('틀렸다','lguess','o','')}${btn('맞혔다','lguess','w','1')}</div>`:''}`)}
 const n=g.cnt||{};return scr('bg-liar',`${t}<div class="grow art" style="margin:0 -20px">${LIARART}</div><p class="p b c">${g.acc?`제일 많이 찍힌 사람: ${nme(g.acc)}`:'표가 갈렸어요!'}</p><h1 class="d c pop" style="color:#FFC917">${g.win?'라이어를 잡았다!':g.acc===g.liar?'라이어 역전승!':'라이어 승리!'}</h1><div class="card c"><p class="p b">라이어는</p><p class="d" style="font-size:44px">${nme(g.liar)}</p><p class="p b">단어는 "${esc(g.w)}"${g.win?'<br>단어도 못 맞혔어요':g.acc===g.liar?'<br>단어를 맞혔어요!':''}</p></div><p class="p c">${g.pl.filter(u=>n[u]).sort((a,b)=>n[b]-n[a]).map(u=>`${nme(u)} ${n[u]}표`).join(', ')}</p><p class="p b c">${g.win?nme(g.liar)+' 벌칙!':'라이어 빼고 모두 벌칙!'}</p>${share_}${again()}`)},
race(g){const t=gtop(g.ph==='run'?'<span data-t="'+g.end+'"></span>':'');
 const lanes=`<div class="track grow">${g.pl.map((u,i)=>`<div class="lane ${u===S.uid?'me':''}"><b>${nme(u)}</b><div class="h" data-h="${u}">${HORSE(HC[i%HC.length])}</div></div>`).join('')}</div>`;
 if(g.ph==='set'){const d=(g.dn||{})[S.uid];return scr('bg-race',`${t}<h1 class="d c">폰 꽉 잡으세요!</h1>${lanes}<div class="card"><p class="p"><b>빨리 흔들수록 빨리 달려요!</b> 폰이 날아가지 않게 꽉 잡고, 옆 사람과 떨어져 서세요.</p></div>${d?`<p class="p b c">${waitN(g)}</p>${host()?btn('그만 기다리고 출발','racego','w'):''}`:btn('준비 됐어요','rready')}`)}
 if(g.ph==='run')return scr('bg-race',`${t}<h1 class="d c" id="rmsg" style="font-size:54px">준비</h1>${lanes}<div class="card" style="padding:12px"><div class="meter" id="meter"><span>느려!</span><span>달린다!</span><span>엄청 빨라!</span></div></div><button type="button" class="btn sm w" data-a="tap">흔들어도 안 가면 여기를 빨리 두드리세요</button>`);
 const last=g.rk[g.rk.length-1];return scr('bg-race',`${t}<h1 class="d c pop">1등 ${nme(g.rk[0])}!</h1><div class="grow bar">${g.rk.map((u,i)=>`<div class="${i===0?'top1':''}"><span class="row"><span>${i+1}등 ${nme(u)}</span><span>${(g.fin||{})[u]?'완주':Math.round((g.pos||{})[u]||0)+'%'}</span></span></div>`).join('')}</div><p class="p b c" style="font-size:20px">꼴찌 ${nme(last)} 벌칙!</p>${share_}${again()}`)},
bomb(g){const t=gtop('시간은 랜덤'),tp=`<div class="c"><p class="p b">이번 주제</p><h1 class="d">${esc(g.tp)}</h1></div>`;
 if(g.ph==='ready')return scr('bg-bomb',`${t}${tp}<div class="grow art">${BOMBART}</div><p class="p b c">맞는 단어를 하나 말하고 넘기세요. 이미 나온 단어는 무효!</p>${host()?btn('다른 주제','btopic','w sm')+btn('불 붙이기','light'):'<p class="p b c wait">방장이 곧 불을 붙여요</p>'}`);
 if(g.ph==='play'){const my=g.h===S.uid,nx=nextOf(g,g.h),nop=g.pv&&g.pv!==S.uid;return scr('bg-bomb',`${t}${tp}<div class="grow art shk">${BOMBART}</div><h1 class="d c">${my?'내 차례!':nme(g.h)+' 차례'}</h1>${my?`<p class="p b c">하나 말하고 바로 넘기세요</p>${btn(nme(nx)+'에게 넘기기','pass','big')}`:''}${nop?`<button type="button" class="btn w sm" data-a="nope" ${(g.np||{})[S.uid]?'disabled':''}>방금 ${nme(g.pv)} 무효! ${g.np?`(${cnt(g.np)})`:''}</button>`:my?'':'<p class="p b c">곧 나한테 와요. 단어를 생각해 두세요!</p>'}`)}
 return scr('bg-bomb',`${t}${tp}<div class="grow art pop">${BOOMART}</div><h1 class="d c">${nme(g.lose)} 당첨!</h1><p class="p b c">들고 있던 사람이 벌칙이에요</p>${share_}${again('새 주제로')}`)},
chain(g){const my=g.h===S.uid,L=wsOf(g),hd=heads(g.ch||'가');
 if(g.ph==='ready')return scr('bg-chain',`${gtop('끝말잇기')}<p class="p b c">첫 글자</p><p class="d c pop" style="font-size:130px;line-height:1">${esc(g.ch)}</p><div class="grow art">${BOMBART}</div><p class="p b c">타자로 단어를 이어요. 30초를 넘기거나 포기하면 바로 펑!</p>${host()?btn('다른 글자','cfirst','w sm')+btn('불 붙이기','light'):'<p class="p b c wait">방장이 곧 불을 붙여요</p>'}`);
 if(g.ph==='play'){const nop=g.pv&&g.pv!==S.uid,lw=L[L.length-1];
  return scr('bg-chain',`<div data-part="t">${gtop(L.length+'단어')}</div><div data-part="h" class="c">${lw?`<p class="p b">${nme(lw.u)}: ${esc(lw.w)}</p>`:'<p class="p b">첫 단어를 치세요</p>'}<p class="d" style="font-size:76px;line-height:1.05">${esc(hd[0])}${hd[1]?`<span style="font-size:38px"> 또는 ${esc(hd[1])}</span>`:''}</p><h1 class="d" style="font-size:30px">${my?'내 차례!':nme(g.h)+' 차례'} <span data-s="${g.end}"></span></h1></div><form data-f="cw" style="display:flex;gap:10px"><input class="box" id="cw" maxlength="12" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="send" aria-label="단어" placeholder="단어 치기"><button class="btn sm" style="width:100px;min-height:58px">넘기기</button></form><div data-part="b" class="two">${nop?`<button type="button" class="btn w sm" data-a="nope" ${(g.np||{})[S.uid]?'disabled':''}>${esc(lw?lw.w:'')} 무효!${g.np?` (${cnt(g.np)})`:''}</button>`:'<span></span>'}${my?btn('포기','giveup','o sm'):'<span></span>'}</div><div data-part="w" class="chips" style="overflow:auto">${[...L].reverse().map(x=>`<span class="chip" style="display:flex;align-items:center">${esc(x.w)}<small style="margin-left:6px;font-weight:500">${nme(x.u)}</small></span>`).join('')}</div><div class="grow art shk" style="max-height:260px;margin-top:auto">${BOMBART}</div>`)}
 return scr('bg-chain',`${gtop()}<div class="grow art pop">${BOOMART}</div><h1 class="d c">${nme(g.lose)} 당첨!</h1><p class="p b c">${{give:'포기해서 펑!',time:'30초가 지나서 펑!'}[g.why]||'폭탄을 들고 있었어요!'}<br>모두 ${L.length}단어를 이었어요</p>${share_}${again()}`)},
deb(g){const me=S.uid,mc=g.mc===me,t=gtop(g.ph==='mc'?'':'엠씨 '+nme(g.mc)),c=ctl(g),s=g.seat||{};
 const tp=g.tp?`<div class="card c" style="background:#FFC917"><p class="b" style="font-size:15px">${esc(g.tp.c)}</p><p class="d" style="font-size:29px;line-height:1.2;word-break:keep-all;text-wrap:balance">${esc(g.tp.t)}</p></div>`:'';
 const sides=`<div class="two">${['A','B'].map(x=>`<div class="card c" style="padding:10px"><p class="d" style="font-size:28px">${x==='A'?'찬성':'반대'}</p><p class="p b">${debs(g).filter(u=>s[u]===x).map(nme).join('<br>')||'-'}</p></div>`).join('')}</div>`;
 if(g.ph==='mc')return scr('bg-deb',`${t}<div class="grow"></div><p class="p b c">오늘의 엠씨는</p><h1 class="d c" id="roul" style="font-size:64px">두구두구</h1><div class="art" style="height:200px">${FACE(180)}</div><div class="grow"></div>`);
 if(g.ph==='pick'){if(!c)return scr('bg-deb',`${t}<div class="grow art">${FACE(200)}</div><h1 class="d c">${nme(g.mc)} 엠씨가<br>주제를 고르고 있어요</h1><p class="p c b">곧 자리 뺏기! 폰을 들고 준비하세요</p><div class="grow"></div>`);
  if(!S.l.cards)S.l.cards=draw3();
  return scr('bg-deb',`${t}<h1 class="d c">하나만 고르세요</h1><p class="p b c">${mc?'엠씨만 보고 있어요':'엠씨 대신 골라주세요'}</p>${S.l.cards.map((x,i)=>`<button type="button" class="card c" style="background:#FFC917;min-height:116px" data-a="dpick" data-v="${i}"><span class="b" style="font-size:15px">${esc(x[0])}</span><br><span class="d" style="font-size:26px;line-height:1.25;word-break:keep-all;text-wrap:balance;display:inline-block">${esc(x[1])}</span></button>`).join('')}<div class="grow"></div>${btn('세 장 다시 뽑기','dredraw','w')}`)}
 if(g.ph==='seat'){const f=x=>debs(g).filter(u=>s[u]===x).length,mine=s[me];
  if(!g.st)return scr('bg-deb',`${t}${tp}<div class="grow art">${FACE(190)}</div>${c?`<p class="p b c">큰 소리로 읽어주세요!</p>${btn('다 읽었어요, 자리 열기','dopen','w')}`:'<h1 class="d c">엠씨가 읽는 중</h1><p class="p b c">다 읽으면 찬성, 반대 자리가 열려요. 선착순!</p>'}`);
  return scr('bg-deb',`${t}${tp}<h1 class="d c" data-cd="${g.st}" data-go="${mc?'자리 싸움 중':mine?'자리 확보!':'지금!'}">3</h1>${mc?sides+'<div class="grow"></div>':`<div class="two grow">${['A','B'].map(x=>{const cap=x==='A'?g.cA:g.cB,n=f(x);return`<button type="button" class="card d" style="font-size:44px;background:${mine===x?'#FFC917':'#fff'}" data-a="seat" data-v="${x}" ${mine||n>=cap?'disabled':''}>${x==='A'?'찬성':'반대'}<br><span style="font-size:20px">${mine===x?'내 자리':n>=cap?'꽉 참':`${cap-n}자리 남음`}</span></button>`}).join('')}</div>`}`)}
 const pw=`<div class="card" style="background:#1A1A1A;color:#fff"><p class="b" style="font-size:16px">엠씨의 권력 (이름 부르고 쓰세요, 2번씩)</p><p class="d" style="font-size:23px;color:#FFC917;margin-top:8px">입틀막</p><p class="p" style="font-size:16px">지목한 사람은 20초 동안 말 금지</p><p class="d" style="font-size:23px;color:#FFC917;margin-top:6px">너 말해봐</p><p class="p" style="font-size:16px">지목한 사람만 15초 동안 말하기</p></div>`;
 if(g.ph==='talk')return scr('bg-deb',`${t}${tp}${sides}<div class="row"><b style="font-size:19px">자유토론</b><span class="d clock" data-t="${g.end}" data-bell="60"></span></div>${mc?pw:`<p class="p b c">폰은 내려놓고 엠씨를 꼬시세요!<br>1분 남으면 종이 울려요</p>`}<div class="grow"></div>${c?btn('마지막 발언으로','dlast','w'):''}`);
 if(g.ph==='last'){const u=g.ord[g.i];return scr('bg-deb',`${t}${tp}<p class="p b c">마지막 발언 ${g.i+1}/${g.ord.length}, 끼어들기 금지</p><h1 class="d c pop" style="font-size:56px">${u===me?'내 차례!':nme(u)}</h1><p class="p b c">${s[u]==='A'?'찬성':'반대'}</p><p class="d c clock" style="font-size:96px" data-t="${g.end}"></p><div class="grow"></div>${c||u===me?btn('다 했어요, 다음','dnext','w'):''}`)}
 if(g.ph==='judge')return scr('bg-deb',`${t}${tp}${sides}<div class="grow art">${FACE(170)}</div>${c?`<h1 class="d c">이긴 편은?</h1><div class="two">${btn('찬성 승','win','w big','A')}${btn('반대 승','win','w big','B')}</div>`:`<h1 class="d c">엠씨가 고민 중</h1><p class="p b c">지금이 마지막 아부 기회예요</p>`}`);
 if(S.l.rev&&Date.now()<S.l.rev)return scr('bg-deb',`${t}<div class="grow"></div><h1 class="d c" style="font-size:60px">두구두구</h1><div class="grow"></div>`);
 const L=debs(g).filter(u=>s[u]&&s[u]!==g.win);return scr('bg-deb',`${t}${tp}<div class="grow art">${FACE(190)}</div><h1 class="d c pop" style="font-size:60px;color:#FFC917">${g.win==='A'?'찬성':'반대'} 승!</h1><div class="card c"><p class="p b">진 편 벌칙</p><p class="d" style="font-size:30px">${L.map(nme).join(', ')||'없음'}</p></div>${share_}${again()}`)}
};
function view(){
 if(S.scr==='home')return V.home();if(S.scr==='rooms')return V.rooms();
 if(!S.room)return scr('',`${top_(['leave','나가기'])}<div class="grow art">${FACE(180)}</div><h1 class="d c">들어가는 중</h1><div class="grow"></div>`);
 const g=g_();if(!g||S.back===g.id)return V.lobby();if(g.ph==='void')return scr('bg-'+g.k,`${gtop()}<div class="grow art">${FACE(180)}</div><h1 class="d c">이번 판은 무효!</h1><p class="p b c">${esc(g.why)}</p><div class="grow"></div>${again('다시 하기')}`);if(!inG(g))return V.spec(g);return V[g.k](g)}
function sheetView(){const s=S.sheet;if(!s)return'';let h='';
 if(s.t==='game'){const G=GAMES[s.k];h=`<div class="row" style="align-items:flex-start"><h1 class="d">${G.n}</h1><button type="button" data-a="close" style="height:44px;border:0;background:none;font-weight:700">닫기</button></div><p class="p b">${G.d}<br>${G.p}</p>${s.how||!S.room?`<ol>${G.h.map(x=>`<li>${x}</li>`).join('')}</ol>`:''}${!S.room?'':`<button type="button" class="btn w sm" data-a="how" aria-expanded="${!!s.how}">${s.how?'게임방법 접기':'게임방법 보기'}</button>`}${s.k==='vote'&&S.room&&host()?`<div class="seg"><button type="button" class="${s.open?'':'on'}" data-a="anon" data-v="1">익명</button><button type="button" class="${s.open?'on':''}" data-a="anon" data-v="">공개</button></div>`:''}${!S.room?btn('방 만들기','mk'):host()?btn('시작하기','go'):'<p class="p b c">시작은 방장이 할 수 있어요</p>'}`}
 if(s.t==='mk')h=`<h1 class="d">방 만들기</h1><form data-f="mk" style="display:flex;flex-direction:column;gap:12px"><label for="rn">방 이름</label><input class="box" id="rn" maxlength="14" value="${esc((S.nick+'네 방').slice(0,14))}"><div class="seg"><button type="button" class="${s.pub?'':'on'}" data-a="pub" data-v="">초대한 사람만</button><button type="button" class="${s.pub?'on':''}" data-a="pub" data-v="1">공개</button></div><p class="p">${s.pub?'방 목록에 떠서 모르는 사람도 들어올 수 있어요.':'목록에 안 보여요. 링크나 코드로만 들어와요.'}</p><button class="btn d">만들기</button></form>`;
 if(s.t==='ask')h=`<h1 class="d" style="font-size:32px">${esc(s.q)}</h1><div class="two">${btn('아니요','close','w')}${btn(esc(s.y),'yes')}</div>`;
 return`<div class="sheet" role="dialog" aria-modal="true"><button type="button" class="x" aria-label="닫기" data-a="close"></button><div class="in">${h}</div></div>`}
let lastV='',lastS='',lastK='';
function draw_(){
 const v=view(),k=S.scr+(g_()?g_().k+g_().ph:'');
 const cur=$('#app [data-part]');
 if(v!==lastV&&cur&&k===lastK&&v.includes('data-part')){const t=document.createElement('template');t.innerHTML=v;t.content.querySelectorAll('[data-part]').forEach(e=>{const o=$(`#app [data-part="${e.dataset.part}"]`);if(o&&o.dataset.h!==e.innerHTML){const h=e.innerHTML;o.innerHTML=h;o.dataset.h=h}});lastV=v}
 if(v!==lastV){const f=document.activeElement,id=f&&f.id,val=f&&f.value,ls=$('.list'),sy=ls&&ls.scrollTop;$('#app').innerHTML=v;lastV=v;
  if(id&&k===lastK&&$('#'+id)&&$('#app').contains($('#'+id))){const e=$('#'+id);e.value=val;e.focus()}if(sy&&k===lastK&&$('.list'))$('.list').scrollTop=sy;lastK=k}
 const s=sheetView();if(s!==lastS){const rn=$('#rn'),x=rn&&rn.value;$('#sheet').innerHTML=s;lastS=s;if(x!=null&&$('#rn'))$('#rn').value=x}
 tickUI()}
function tickUI(){const g=g_(),n=S.uid?NET.now():0;
 document.querySelectorAll('[data-t]').forEach(e=>{const l=+e.dataset.t-n,t=mmss(Math.min(l,g&&g.k==='race'?30000:9e9));if(e.textContent!==t)e.textContent=t;
  if(e.dataset.bell){const k='bell'+g.id;if(l<60000&&l>50000&&!S.l[k]){S.l[k]=1;bell()}}
  const s=Math.ceil(l/1000);if(g&&g.k==='deb'&&s<=5&&s>0&&s!==S.l.lastSec){S.l.lastSec=s;beep(500,90,'sine',.2)}});
 document.querySelectorAll('[data-s]').forEach(e=>{const s=Math.max(0,Math.min(30,Math.ceil((+e.dataset.s-n)/1000))),t=s+'초';if(e.textContent!==t){e.textContent=t;e.style.color=s<=10?'#C4231A':'';if(s<=5&&g&&g.h===S.uid)beep(500,80,'sine',.2)}});
 document.querySelectorAll('[data-cd]').forEach(e=>{const l=+e.dataset.cd-n,t=l>0?String(Math.ceil(l/1000)):e.dataset.go;if(e.textContent!==t){e.textContent=t;beep(l>0?440:880,120)}});
 if(!g)return;
 if(g.k==='deb'&&g.ph==='mc'){const e=$('#roul');if(e){const l=g.end-n,t=l<1800?nm(g.mc):nm(g.pl[Math.floor(n/110)%g.pl.length]);if(e.textContent!==t){e.textContent=t;if(l<1800){e.classList.add('pop');beep(880,300)}else beep(300,30)}}}
 if(g.k==='deb'&&g.ph==='res'&&S.l.rev&&Date.now()>=S.l.rev){S.l.rev=0;draw_()}
 if(g.k==='race'&&(g.ph==='run'||g.ph==='set')){
  document.querySelectorAll('[data-h]').forEach(e=>{const u=e.dataset.h,p=g.ph==='set'?0:u===S.uid?M.pos:(g.pos||{})[u]||0;e.style.left=`calc(70px + (100% - 150px) * ${p/100})`});
  const m=$('#rmsg');if(m&&g.ph==='run'){const l=g.st-n,t=l>0?(l>3000?'준비':String(Math.ceil(l/1000))):n>g.end?'끝!':M.f?'완주!':'흔들어!';if(m.textContent!==t){m.textContent=t;if(l>-300)beep(l>0?440:880,150)}
   const z=n-(M.zt||0)>700?0:M.z;document.querySelectorAll('#meter span').forEach((e,i)=>e.className=i===z?'on':'')}
  if(g.ph==='run'&&inG(g)&&!M.f&&M.pos-M.sent>=1&&n-(M.ts||0)>300){M.ts=n;M.sent=M.pos;NET.set(`${G()}/pos/${S.uid}`,Math.round(M.pos*10)/10).catch(()=>{})}}
}

/* ===== 결과 카드 ===== */
async function card(){const g=g_();if(!g)return;let a='',b='',s='';
 if(g.k==='vote'){a=g.q;b=(g.top||[]).map(nm).join(', ');s=g.cnt[g.top[0]]+'표로 당첨'}
 if(g.k==='liar'){a=g.win?'라이어를 잡았다!':g.acc===g.liar?'라이어 역전승!':'라이어 승리!';b=nm(g.liar);s='이 라이어였어요'}
 if(g.k==='race'){a='흔들기경마 꼴찌';b=nm(g.rk[g.rk.length-1]);s='1등은 '+nm(g.rk[0])}
 if(g.k==='bomb'){a='주제: '+g.tp;b=nm(g.lose);s='손에서 펑!'}
 if(g.k==='chain'){a=`끝말잇기 ${wsOf(g).length}단어`;b=nm(g.lose);s='손에서 펑!'}
 if(g.k==='deb'){a=g.tp.t;b=(g.win==='A'?'찬성':'반대')+' 승!';s='엠씨 '+nm(g.mc)+'의 판결'}
 const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 x.fillStyle='#FFC917';x.fillRect(0,0,W,H);x.fillStyle='#FFD84F';for(let i=0;i<15;i++){x.beginPath();x.moveTo(W/2,430);x.arc(W/2,430,1500,i*Math.PI/7.5,(i+.5)*Math.PI/7.5);x.fill()}
 const im=new Image();im.src='data:image/svg+xml,'+encodeURIComponent(FACE(520).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));await im.decode().catch(()=>{});x.drawImage(im,280,130,520,520);
 const F=(t,y,z,f="'Black Han Sans'")=>{do x.font=`${z}px ${f},sans-serif`;while(x.measureText(t).width>W-120&&(z-=4)>30);x.fillText(t,W/2,y)};
 x.fillStyle='#1A1A1A';x.textAlign='center';F(a,770,64);x.fillStyle='#1A1A1A';x.fillRect(60,830,W-120,210);x.fillStyle='#fff';F(b,975,130);x.fillStyle='#1A1A1A';F(s,1130,60);F('깔깔슨',1240,72);F(location.host+location.pathname.replace(/\/(index\.html)?$/,''),1300,34);
 const bl=await new Promise(r=>c.toBlob(r,'image/png')),f=new File([bl],'kkalkkalson.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});
 else{const l=document.createElement('a');l.href=URL.createObjectURL(bl);l.download='kkalkkalson.png';l.click();toast('결과 카드를 저장했어요')}}

/* ===== 누르기 ===== */
const guard=async f=>{if(S.busy)return;S.busy=true;draw_();try{await f()}catch(e){console.warn(e);toast(e&&/인터넷|꽉/.test(e.message)?e.message:'연결이 안 돼요. 잠시 후 다시 해주세요')}finally{S.busy=false;draw_()}};
const ask=(q,y,f)=>{S.sheet={t:'ask',q,y,f};draw_()};
const cast=()=>{const g=g_(),p=S.l.pick;if(!p||S.l.sent)return;S.l.sent=true;draw_();NET.set(`votes/${S.code}/${S.uid}`,p).then(()=>NET.set(`${G()}/dn/${S.uid}`,true)).catch(e=>{S.l.sent=false;fail(e);draw_()})};
const A={
 rename(){watchRooms(false);S.scr='home';draw_()},mk(){S.sheet={t:'mk',pub:false};draw_()},pub(v){S.sheet.pub=!!v;draw_()},
 join:v=>guard(()=>join(v)),close(){S.sheet=null;draw_()},yes(){const f=S.sheet.f;S.sheet=null;draw_();f()},
 invnew(){if(S.busy)return;const c=S.ic||newCode();invite(c).then(ok=>{if(ok&&!S.code)guard(async()=>{S.ic=null;await join(c,true,(S.nick+'네 방').slice(0,14))})})},
 leave(){S.room?ask('방에서 나갈까요?','나가기',leave):leave()},invite,
 chip(u){if(host()&&u!==S.uid)ask(`${nm(u)}, 내보낼까요?`,'내보내기',()=>NET.upd(R(),{['p/'+u]:null,['ban/'+u]:true}).catch(fail))},
 game(k){S.sheet={t:'game',k};draw_()},how(){S.sheet.how=!S.sheet.how;draw_()},anon(v){S.sheet.open=!v;draw_()},
 go(){const s=S.sheet;S.sheet=null;draw_();start(s.k,{anon:!s.open})},
 stop(){ended(g_())?stopGame():ask('게임을 끝내고 다 같이 방으로 갈까요?','방으로',stopGame)},
 back(){const g=g_();if(!g)return;if(host())return A.stop();const go=()=>{S.back=g.id;S.sheet=null;if(!ended(g)&&inG(g)){stopMotion();NET.set(`${G()}/aw/${S.uid}`,true).catch(fail)}draw_();window.scrollTo(0,0)};ended(g)||!inG(g)?go():ask('나만 방으로 갈까요? 게임은 계속돼요','방으로',go)},
 rejoin(){const g=g_();S.back=null;if(g&&inG(g))NET.del(`${G()}/aw/${S.uid}`).catch(fail);if(g&&g.k==='race'&&g.ph==='run')startMotion();draw_()}, // 방장은 모두 함께, 나머지는 혼자 먼저 방으로
 again(){const g=g_();start(g.k,{anon:g.anon})},
 pick(u){S.l.pick=u;draw_()},cast,tally(){const g=g_();if(host())tally(g).catch(fail)},
 nextq(){const g=g_();if(host())put({ph:'ask',q:draw('vote'),i:g.i+1,cnt:null,top:null,who:null,dn:null})},
 flip(){S.l.show=!S.l.show;S.l.seen=true;draw_()},done(){S.l.show=false;NET.set(`${G()}/dn/${S.uid}`,true).catch(fail)},
 liargo(){put({ph:'talk',i:0,dn:null,end:NET.now()+liarMs(g_().pl.length)})},lnext(){const g=g_();liarNext(g)},lmore(){put({ph:'talk',i:0})},lvote(){put({ph:'vote',dn:null})},lguess(v){const g=g_(),w=(S.sec||{}).w;if(g&&g.ph==='guess'&&w&&g.liar!==S.uid)put({ph:'res',win:!v,w})},
 async rready(){await startMotion();NET.set(`${G()}/dn/${S.uid}`,true).catch(fail)},racego(){const n=NET.now();put({ph:'run',st:n+4000,end:n+34000,dn:null,pos:null,fin:null})},tap(){const t=performance.now();if(t-M.tb>95){M.tb=t;shake(.45)}},
 btopic(){put({tp:draw('bomb')})},cfirst(){const g=g_();put({ch:rnd(FIRST.filter(x=>x!==g.ch))})},giveup(){ask('포기하면 바로 터져요. 포기할까요?','포기',()=>boomBy(S.uid,'give').catch(fail))},
 async light(){const g=g_();if(!host()||S.busy)return;S.busy=true;try{const c=g.k==='chain',n=NET.now(),at=n+(c?120000+Math.floor(Math.random()*60000):40000+Math.floor(Math.random()*40000));S.h={at};await NET.set(`secrets/${S.code}/_h`,{at});await put({ph:'play',h:rnd(act(g)),pv:null,np:null,...(c?{end:n+30000,ws:null}:{})})}catch(e){fail(e)}S.busy=false},
 pass(){const g=g_();if(g.ph==='play'&&g.h===S.uid)put({h:nextOf(g,S.uid),pv:S.uid,np:null})},
 nope(){NET.set(`${G()}/np/${S.uid}`,true).catch(fail)},
 dpick(i){const g=g_(),x=S.l.cards[i],n=act(g).filter(u=>u!==g.mc).length,m=debs(g).length,e=m%2&&Math.random()<.5;put({ph:'seat',tp:{c:x[0],t:x[1]},cA:e?Math.ceil(m/2):Math.floor(m/2),cB:e?Math.floor(m/2):Math.ceil(m/2),st:null,seat:null})},
 dredraw(){S.l.cards=draw3();draw_()},dopen(){const n=NET.now();put({st:n+3000,end:n+33000})},seat,
 dlast(){toLast(g_())},dnext(){lastNext(g_())},win(w){put({ph:'res',win:w})},card(){card().catch(fail)}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=A[b.dataset.a];if(f)f(b.dataset.v)});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.f;
 if(f==='nick'){const n=$('#nick').value.trim().replace(/\s+/g,' ');if(!n)return toast('닉네임을 넣어주세요');if(BAD.test(n))return toast('다른 닉네임으로 해주세요');S.nick=n;store.set('nick',n);
  guard(async()=>{await connect();const w=S.want;S.want=null;if(w)await join(w,true);if(!S.code){S.scr='rooms';watchRooms(true)}})}
 if(f==='cw'){const g=g_(),e=$('#cw'),x=e.value.trim();if(!g||g.ph!=='play')return;if(g.h!==S.uid)return toast('아직 내 차례가 아니에요');if(!x)return;const m=bad(g,x);if(m)return toast(m);e.value='';addWord(S.uid,x).then(ok=>{if(!ok)toast('다시 쳐주세요')}).catch(fail)}
 if(f==='lg'){const x=$('#lg').value.replace(/\s/g,'');if(x)hsec().then(h=>put({ph:'res',win:x!==String(h.w).replace(/\s/g,''),w:h.w})).catch(fail)}
 if(f==='code')guard(()=>join($('#code').value.trim()));
 if(f==='mk'){const n=$('#rn').value.trim()||S.nick+'네 방';if(BAD.test(n))return toast('다른 방 이름으로 해주세요');const p=S.sheet.pub;S.sheet=null;guard(()=>create(n.slice(0,14),p))}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.code){awake(true);present()}});
function hash(){const m=/r=(\d{4})/.exec(location.hash);return m&&m[1]}
window.addEventListener('hashchange',()=>{const c=hash();if(c&&c!==S.code){if(S.code)return;S.want=c;S.scr='home';draw_()}});
setInterval(()=>{if(S.room){hostWatch();hostTick();armTick();const m=P()[S.uid];if(m&&!m.on&&S.online&&Date.now()-(S.pt||0)>2000){S.pt=Date.now();present()}}},250);
setInterval(()=>{if(S.room)tickUI()},80);
setInterval(()=>{if(S.scr==='rooms')draw_()},20000);
S.want=hash();draw_();
if(document.fonts)document.fonts.load("20px 'Black Han Sans'",'깔깔슨').catch(()=>{});
