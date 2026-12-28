// 방 없이 초대하기, 빈방 자동 정리
const K=require('./play.js');const{mk,drop,w,tap,has,txt,until,get,set,errs,chromium,poke,shot}=K;
(async()=>{mk.b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const ok=m=>console.log('OK',m);
const N=()=>Object.keys(get('rooms')||{}).length,live=c=>Object.values(get('rooms/'+c+'/p')||{}).filter(x=>x.on).length;
const sh=x=>x.pg.evaluate(()=>{window.__sh=[];navigator.share=o=>new Promise((y,n)=>{__sh.push(o.url);window.__y=y;window.__n=()=>n(Object.assign(new Error('x'),{name:'AbortError'}))})});
const a=await mk('홍홍');await until(()=>has(a,'invnew'),'홈');await w(300);await sh(a);
await tap(a,'invnew');await w(300);if(N())throw Error('보내기 전에 방이 생김');await a.pg.evaluate(()=>__n());await w(500);if(N()||!(await has(a,'invnew')))throw Error('취소했는데 방이 생김');ok('초대 취소하면 그대로');
await tap(a,'invnew');await w(200);const url=await a.pg.evaluate(()=>__sh[1]),c=/r=(\d{4})$/.exec(url)[1];await a.pg.evaluate(()=>__y());await until(()=>live(c)===1,'방 열림');await until(()=>has(a,'invite'),'로비');ok('한 번 눌러 링크 보내고 바로 방 '+get('rooms/'+c+'/name'));
await w(700);await drop(a);await w(200);if(N())throw Error('빈방 남음');ok('혼자 있다 닫으면 방 사라짐');
const b=await mk('친구','#r='+c);await until(()=>live(c)===1,'다시 열림');ok('방이 없어도 링크로 열림: '+get('rooms/'+c+'/name'));
const a2=await mk('홍홍','#r='+c);await until(()=>live(c)===2,'둘');await w(800);ok('초대한 사람도 같은 방');
const d=await mk('셋째','#r='+c);await until(()=>live(c)===3,'셋');await w(600);
await drop(b);await until(()=>get('rooms/'+c+'/host')!==b.uid,'방장 넘어감',12000);if(live(c)!==2)throw Error('둘 남아야');await w(600);ok('방장이 나가도 방 유지');
await drop(a2);await w(7000);if(live(c)!==1)throw Error('하나 남아야');await drop(d);await w(200);if(N())throw Error('빈방 남음2 '+JSON.stringify(get('rooms')));ok('다 나가면 사라짐');
// 방장 폰이 잠든 사이 친구가 들어오고, 뒤늦게 서버가 방을 지운 경우
const e=await mk('잠든방장');await until(()=>has(e,'invnew'),'홈');await w(300);await sh(e);await tap(e,'invnew');await w(200);const c2=/r=(\d{4})$/.exec(await e.pg.evaluate(()=>__sh[0]))[1];await e.pg.evaluate(()=>__y());await until(()=>live(c2)===1,'방');await w(700);
await e.pg.evaluate(()=>{S.ab=true;S.room=null});const f=await mk('먼저온친구','#r='+c2);await until(()=>live(c2)===2,'들어옴');await w(500);await drop(e);await until(()=>get('rooms/'+c2+'/host')===f.uid&&live(c2)===1,'되살림');if(!(await has(f,'invite')))throw Error('쫓겨남');ok('방이 지워져도 안에 있던 친구가 되살림');
const h=await mk('돌아온방장','#r='+c2);await until(()=>live(c2)===2,'복귀');await w(900);
// 관리자가 닫으면 되살아나지 않아야 해요
await f.pg.evaluate(()=>{S.re=0});await h.pg.evaluate(()=>{S.re=0});set('rooms/'+c2,null);await poke('rooms/'+c2);await w(1500);if(N())throw Error('관리자가 닫았는데 살아남');if(!(await has(f,'invnew'))||!(await has(h,'invnew')))throw Error('첫 화면으로 안 감');ok('관리자가 닫으면 끝');
await f.pg.fill('#code',c2);await f.pg.click('[data-f=code] button');await w(500);if(N())throw Error('코드 입력으로 방이 생김');ok('틀린 코드로는 방이 안 생김');
// 게임 중에는 혼자 남아도 지우지 않아요
await tap(f,'mk');await f.pg.click('[data-f=mk] .btn.d');await until(()=>N()===1,'방3');const c3=Object.keys(get('rooms'))[0];const g=await mk('상대','#r='+c3);await until(()=>live(c3)===2,'둘');await w(500);await tap(f,'game','bomb');await tap(f,'go');await until(()=>get('rooms/'+c3+'/g'),'게임');await drop(g);await w(800);await drop(f);await w(200);if(!get('rooms/'+c3+'/g'))throw Error('게임 중 방이 지워짐');ok('게임 중엔 유지');
console.log('화면 오류:',errs);process.exit()})().catch(e=>{console.log('실패',e.message,errs);process.exit(1)})
