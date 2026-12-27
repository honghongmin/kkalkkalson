const K=require('./play.js');const{mk,drop,w,tap,has,txt,until,shot,get,errs,chromium,srv}=K;const fs=require('fs');fs.mkdirSync('/tmp/shots',{recursive:true});
(async()=>{mk.b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const ok=m=>console.log('OK',m);
const a=await mk('민수');await until(()=>has(a,'mk'),'rooms');await tap(a,'mk');await tap(a,'pub','1');await a.pg.click('[data-f=mk] .btn.d');await until(()=>has(a,'invite'),'lobby');
const code=Object.keys(K.T().rooms)[0],g=()=>get('rooms/'+code+'/g');
const all=[a];for(const n of['지은','태호','유리','민수']){all.push(await mk(n,'#r='+code))}
await until(()=>Object.keys(get('rooms/'+code+'/p')).length===5,'5명');await w(400);ok('방 입장 '+Object.values(get('rooms/'+code+'/p')).map(x=>x.nick));
const z=await mk('구경');await until(()=>get('list/'+code),'list');await w(400);await shot(z,'rooms');if(!(await txt(z)).includes('민수네 방'))throw Error('목록 없음');ok('공개 방 목록');
await shot(a,'lobby');await shot(all[2],'lobby_small');
const go=async k=>{const h=all.find(x=>x.uid===get('rooms/'+code+'/host'));await tap(h,'game',k);if(k==='vote'){await tap(h,'how');await shot(h,'sheet')}await tap(h,'go');await until(()=>g()&&g().k===k,k)};
const by=u=>all.find(x=>x.uid===u);const H=()=>by(get('rooms/'+code+'/host'));
// 지목투표
await go('vote');for(const x of all){const v=x===all[1]?all[2].uid:all[1].uid;await tap(x,'pick',v);if(x===a)await shot(a,'vote');await tap(x,'cast')}
await until(()=>g().ph==='res','vote res');if(g().cnt[all[1].uid]!==4||g().who)throw Error('투표 집계');await w(400);await shot(a,'vote_res');ok('지목투표 익명 '+JSON.stringify(g().cnt));if(get('votes/'+code))throw Error('투표 기록 남음');
await tap(a,'nextq');await until(()=>g().ph==='ask','next');for(const x of all.slice(0,4))await (await tap(x,'pick',all[4].uid),tap(x,'cast'));await tap(a,'tally');await until(()=>g().ph==='res','tally');if(g().cnt[all[4].uid]!==4)throw Error('수동집계');await tap(a,'stop');await until(()=>!g(),'stop');ok('다음 질문, 끝내기');
// 라이어
await go('liar');await w(400);await shot(a,'liar_see');for(const x of all){await tap(x,'flip');if(x===a)await shot(a,'liar_card');await tap(x,'done')}
await until(()=>g().ph==='talk','talk');const L=get('secrets/'+code+'/_h');let liarTxt=0;for(const x of all){const s=get('secrets/'+code+'/'+x.uid);if(s.l)liarTxt++}if(liarTxt!==1)throw Error('라이어 수');await w(300);await shot(all[2],'liar_talk');
for(let i=0;i<5;i++){const x=by(g().ord[i]);await until(()=>has(x,'lnext'),'lnext');await tap(x,'lnext');await until(()=>g().i===i+1,'i')}
await until(()=>has(a,'lvote'),'mid');await shot(a,'liar_mid');await tap(a,'lvote');await until(()=>g().ph==='vote','v');for(const x of all){const t=x.uid===L.l?all.find(y=>y!==x).uid:L.l;await tap(x,'pick',t);await tap(x,'cast')}
await until(()=>g().ph==='guess','guess');if(g().w)throw Error('단어 샘');const la=by(L.l),ot=all.find(x=>x!==la);await until(()=>has(ot,'lguess'),'맞혔다 버튼');if(await has(la,'lguess'))throw Error('라이어가 판정');if((await txt(la)).includes(L.w))throw Error('라이어에게 단어 보임');await w(400);await shot(la,'liar_guess_me');await shot(ot,'liar_guess');await tap(ot,'lguess','1');await until(()=>g().ph==='res','역전');if(g().win||g().w!==L.w)throw Error('역전 판정');await w(300);await shot(a,'liar_rev');K.set('rooms/'+code+'/g/ph','guess');K.set('rooms/'+code+'/g/w',null);await a.pg.evaluate(()=>0);for(const x of all)await x.pg.evaluate(p=>window.__poke&&__poke(p),'rooms/'+code);await until(async()=>(await txt(ot)).includes('마지막 기회'),'guess2');await ot.pg.click('[data-a=lguess]');await until(()=>g().ph==='res','liar res');if(!g().win||g().w!==L.w)throw Error('라이어 판정');ok('라이어 단어 맞히기: 맞히면 역전, 틀리면 잡힘');await w(400);await shot(a,'liar_res');await tap(a,'stop');await until(()=>!g(),'x');ok('라이어게임 단어 '+L.w);
// 폭탄
await go('bomb');await w(300);await shot(a,'bomb_ready');await tap(a,'light');await until(()=>g().ph==='play','play');let h=g().h;await until(()=>has(by(h),'pass'),'pass');await w(300);await shot(by(h),'bomb_me');await tap(by(h),'pass');await until(()=>g().h!==h,'passed');const h2=g().h;const oth=all.filter(x=>x.uid!==h);await until(()=>has(oth[0],'nope'),'nope');await shot(oth.find(x=>x.uid!==h2),'bomb_wait');await tap(oth[0],'nope');await tap(oth[1],'nope');await until(()=>g().h===h&&!g().pv,'무효');ok('폭탄 넘기기, 무효로 되돌리기');
const bt=get('secrets/'+code+'/_h').at-Date.now()*(+process.env.SPD||1);if(bt<30000*1||bt>80000)console.log('경고 폭탄시간',bt);K.set('secrets/'+code+'/_h/at',Date.now());await H().pg.evaluate(()=>{S.h=null});await until(()=>g().ph==='boom','boom');await w(400);await shot(a,'bomb_boom');await tap(a,'stop');await until(()=>!g(),'x');ok('폭탄 펑');
// 경마
await go('race');await w(200);await shot(a,'race_set');for(const x of all)await tap(x,'rready');await until(()=>g().ph==='run','run');await w(4300);const run=all.map((x,i)=>x.pg.evaluate(async i=>{const gap=[300,420,360,120,700][i];for(let k=0;k<95;k++){shake();await new Promise(r=>setTimeout(r,gap));if(!g_()||g_().ph!=='run')break}},i));await w(5000);await shot(a,'race_run');await until(()=>g().ph==='res','race res',45000);await Promise.all(run);await w(300);await shot(a,'race_res');ok('경마 '+g().rk.map(u=>by(u).name+Math.round(g().pos[u]||0)));await tap(a,'stop');await until(()=>!g(),'x');
// 토론
await go('deb');await w(1500);await shot(a,'deb_mc');await until(()=>g().ph==='pick','pick');const M=by(g().mc);await until(()=>has(M,'dpick'),'cards');await shot(M,'deb_pick');await tap(M,'dredraw');await tap(M,'dpick','1');await until(()=>g().ph==='seat','seat');await until(()=>has(M,'dopen'),'open');await shot(M,'deb_read');await tap(M,'dopen');await w(3400);const ds=all.filter(x=>x!==M);await shot(ds[0],'deb_seat');await Promise.all(ds.map(x=>x.pg.evaluate(()=>seat('A'))));await w(500);const A=Object.values(g().seat||{}).filter(x=>x==='A').length;if(A!==2)throw Error('자리 수 '+A);for(const x of ds)if(!(g().seat||{})[x.uid])await tap(x,'seat','B');
await until(()=>g().ph==='talk','talk');await w(300);await shot(M,'deb_talk');await shot(ds[0],'deb_talk_p');await tap(M,'dlast');await until(()=>g().ph==='last','last');await w(300);await shot(ds[0],'deb_last');for(let i=0;i<4;i++){await tap(M,'dnext');await w(300)}await until(()=>g().ph==='judge','judge');await shot(M,'deb_judge');await tap(M,'win','A');await w(3200);await shot(a,'deb_res');ok('토론 끝까지');
const dl=a.pg.waitForEvent('download',{timeout:8000}).catch(()=>null);await tap(a,'card');const f=await dl;if(f){await f.saveAs('/tmp/shots/card.png');ok('결과 카드')}else console.log('카드 안 나옴');
// 방장 이탈
await drop(a);await until(()=>get('rooms/'+code+'/host')!==a.uid,'방장 넘김',12000);const nh=H();ok('방장 이어받기 → '+nh.name);await until(()=>has(nh,'stop'),'stop btn');await tap(nh,'stop');await until(()=>!g(),'x');
// 엠씨/폭탄 이탈
await go('bomb');await tap(nh,'light');await until(()=>g().ph==='play','p');const hh=by(g().h);if(hh!==nh){await drop(hh);await until(()=>g().h!==hh.uid,'폭탄 든 사람 이탈');ok('폭탄 든 사람이 나가도 진행')}await tap(nh,'stop');await tap(nh,'yes');await until(()=>!g(),'x');
// 내보내기
const vic=all.find(x=>!x.dead&&x!==nh);await tap(nh,'chip',vic.uid);await tap(nh,'yes');await until(()=>has(vic,'mk'),'kick');ok('내보내기');
for(const x of all.filter(x=>!x.dead&&x!==vic)){await tap(x,'leave');await tap(x,'yes');await w(300)}await w(300);if(get('rooms/'+code)&&get('rooms/'+code).p&&Object.values(get('rooms/'+code).p).some(p=>p.on))throw Error('방 안 지워짐');ok('나가기 정리 '+JSON.stringify(Object.keys(K.T())));
console.log('화면 오류:',errs);await mk.b.close();srv.close()})().catch(async e=>{console.log('실패',e.message.slice(0,400),errs);process.exit(1)});
