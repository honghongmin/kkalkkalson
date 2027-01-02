'use strict';
const N={deb:'아무말대잔치',vote:'지목투표',liar:'라이어게임',race:'흔들기경마',bomb:'폭탄돌리기',chain:'끝말잇기'},MAX={deb:26,vote:26,liar:8,bomb:14};
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const S={u:undefined,ok:null,tab:'now',k:'deb',q:'',cat:'',rooms:null,topics:{},stats:{},notice:'',edit:null};
let tt;const toast=m=>{$('#t').textContent=m;$('#t').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('#t').classList.remove('on'),2400)};
const save=(v,m)=>API.upd(v).then(()=>toast(m||'저장했어요')).catch(e=>{console.warn(e);toast('저장이 안 됐어요. 다시 해주세요')});
const two=k=>k==='deb'||k==='liar';
const cats=k=>[...new Set(rows(k).map(x=>x.c))].filter(Boolean);
function rows(k){const d=S.topics[k]||{},off=d.off||{};
 return Object.entries(d.add||{}).map(([id,x])=>({id,t:x.t,c:x.c||'',add:true})).reverse().concat(TOPICS[k].map(x=>{const t=two(k)?x[1]:x;return{id:TID(t),t,c:two(k)?x[0]:'',off:!!off[TID(t)]}}))}
const day=n=>new Date(Date.now()+324e5-n*864e5).toISOString().slice(0,10);
const sum=(a,k)=>a.reduce((s,d)=>s+((S.stats[d]||{})[k]||0),0);
const on=r=>Object.values(r.p||{}).filter(x=>x.on).length;
const V={
now(){const w=[...Array(7)].map((_,i)=>day(i)),R=Object.values(S.rooms||{}).filter(on),G=Object.keys(N);
 return`<h2>지금</h2><div class="g"><div class="c"><b>${R.length}</b>열린 방</div><div class="c"><b>${R.reduce((s,r)=>s+on(r),0)}</b>접속한 사람</div><div class="c"><b>${sum([day(0)],'room')}</b>오늘 만든 방</div><div class="c"><b>${G.reduce((s,k)=>s+sum([day(0)],k),0)}</b>오늘 한 게임</div></div>
 <h2>최근 7일</h2><div class="c ov"><table><tr><th>날짜</th><th>방</th>${G.map(k=>`<th>${N[k]}</th>`).join('')}</tr>${w.map(d=>`<tr><td>${d.slice(5).replace('-','/')}</td><td>${sum([d],'room')}</td>${G.map(k=>`<td>${sum([d],k)}</td>`).join('')}</tr>`).join('')}<tr><th>합계</th><th>${sum(w,'room')}</th>${G.map(k=>`<th>${sum(w,k)}</th>`).join('')}</tr></table></div>`},
topic(){const k=S.k,all=rows(k),L=all.filter(x=>(!S.cat||x.c===S.cat)&&(!S.q||x.t.includes(S.q))),live=all.filter(x=>!x.off).length;
 return`<div class="tabs">${['deb','vote','liar','bomb'].map(x=>`<button class="b ${x===k?'on':''}" data-a="k" data-v="${x}">${N[x]}</button>`).join('')}</div>
 <div class="c"><b>${N[k]}에 새 주제 넣기</b>${two(k)?`<label for="nc">분야</label><input class="i" id="nc" list="cl" maxlength="12" placeholder="고르거나 새로 쓰기"><datalist id="cl">${cats(k).map(c=>`<option value="${esc(c)}">`).join('')}</datalist>`:''}<label for="nt">주제 (한 줄에 하나씩, ${MAX[k]}글자까지)</label><textarea class="i" id="nt"></textarea><button class="b k" data-a="add" style="width:100%;margin-top:10px">넣기</button></div>
 <h2>지금 나오는 주제 ${live}개${all.length-live?`, 숨긴 것 ${all.length-live}개`:''}</h2><input class="i" id="q" type="search" aria-label="주제 검색" placeholder="검색" value="${esc(S.q)}">
 ${two(k)?`<div class="tabs"><button class="b ${S.cat?'':'on'}" data-a="cat" data-v="">전체</button>${cats(k).map(c=>`<button class="b ${S.cat===c?'on':''}" data-a="cat" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div>`:''}
 <ul>${L.map(x=>S.edit===x.id?`<li><input class="i" id="et" aria-label="주제 고치기" maxlength="${MAX[k]}" value="${esc(x.t)}"><button class="b k" data-a="esave" data-v="${x.id}">저장</button><button class="b" data-a="edit" data-v="">취소</button></li>`:`<li class="${x.off?'off':''}"><span>${x.c?`<small>${esc(x.c)}</small>`:''}${esc(x.t)}${x.add?'<i class="new" style="font-style:normal">추가</i>':''}</span>${x.off?'':`<button class="b" data-a="edit" data-v="${x.id}">고치기</button>`}<button class="b" data-a="${x.add?'del':x.off?'show':'hide'}" data-v="${x.id}">${x.add?'삭제':x.off?'되살리기':'숨기기'}</button></li>`).join('')||'<li><span>찾는 주제가 없어요</span></li>'}</ul>`},
room(){const L=Object.entries(S.rooms||{}).sort((a,b)=>on(b[1])-on(a[1])||b[1].at-a[1].at),E=L.filter(([,r])=>!on(r));
 return`<h2>열린 방 ${L.length-E.length}개</h2><ul>${L.filter(([,r])=>on(r)).map(([c,r])=>`<li><span><b>${esc(r.name)}</b> <small>${c}, ${r.pub?'공개':'비공개'}</small><br>${on(r)}명: ${Object.values(r.p||{}).filter(x=>x.on).map(x=>esc(x.nick)).join(', ')}<br>${r.g?N[r.g.k]+' 하는 중':'대기 중'}</span><button class="b" data-a="kill" data-v="${c}">방 닫기</button></li>`).join('')||'<li><span>지금 열린 방이 없어요</span></li>'}</ul>${E.length?`<div class="c r"><span>아무도 없는 빈 방 ${E.length}개</span><button class="b" data-a="sweep">모두 지우기</button></div>`:''}`},
notice:()=>`<h2>공지</h2><p>방 목록 화면 위에 까만 상자로 보여요. 비우고 저장하면 사라져요.</p><textarea class="i" id="no" maxlength="80" aria-label="공지 내용" placeholder="예: 새 주제 50개가 들어왔어요!">${esc(S.notice)}</textarea><button class="b k" data-a="nsave" style="width:100%;margin-top:10px">저장</button>`
};
function draw(){const f=document.activeElement,id=f&&f.id,keep={};document.querySelectorAll('#app input[id],#app textarea[id]').forEach(e=>keep[e.id]=e.value);const y=scrollY;let h;
 if(S.u===undefined)h='<div class="w m">불러오는 중</div>';
 else if(!S.u)h='<div class="w m"><h1>깔깔슨 관리자</h1><p>관리자 구글 계정으로 로그인하세요.</p><button class="b k" data-a="login">구글로 로그인</button></div>';
 else if(S.ok===false)h=`<div class="w m"><h1>들어갈 수 없어요</h1><p>${esc(S.u)}은 관리자 계정이 아니에요.</p><button class="b k" data-a="out">다른 계정으로 로그인</button></div>`;
 else if(!S.ok)h='<div class="w m">확인하는 중</div>';
 else h=`<header><div class="w"><div class="r"><h1>깔깔슨 관리자</h1><button class="b" data-a="out">로그아웃</button></div><nav>${[['now','현황'],['topic','주제'],['room','방'],['notice','공지']].map(([k,t])=>`<button class="${S.tab===k?'on':''}" data-a="tab" data-v="${k}">${t}</button>`).join('')}</nav></div></header><main class="w">${V[S.tab]()}</main>`;
 $('#app').innerHTML=h;for(const k in keep){const e=$('#'+k);if(e&&!S.fresh)e.value=keep[k]}S.fresh=false;if(id&&$('#'+id)){const e=$('#'+id);e.focus({preventScroll:true});try{e.setSelectionRange(e.value.length,e.value.length)}catch{}}scrollTo(0,y)}
const offs=[];
function open_(){while(offs.length)offs.pop()();S.ok=null;
 offs.push(API.sub('rooms',v=>{S.rooms=v;S.ok=true;if(!S.sw){S.sw=1;const E=Object.entries(v||{}).filter(([,r])=>!on(r)&&!(r.at>Date.now()-36e5));if(E.length)API.upd(Object.assign({},...E.map(([c])=>drop(c)))).catch(()=>{})}if(offs.length<2){offs.push(API.sub('topics',v=>{S.topics=v||{};draw()},()=>{}),API.sub('stats',v=>{S.stats=v||{};draw()},()=>{}),API.sub('notice',v=>{S.notice=v||'';S.fresh=S.tab==='notice';draw()},()=>{}))}draw()},()=>{S.ok=false;draw()}))}
const drop=c=>({['secrets/'+c]:null,['votes/'+c]:null,['list/'+c]:null,['rooms/'+c]:null});
const A={
 login:()=>API.login().catch(e=>{console.warn(e);toast(/closed|cancelled/.test(e.code||'')?'로그인을 취소했어요':'로그인이 안 돼요. '+(e.code||''))}),out:()=>API.logout(),
 tab(v){S.tab=v;S.fresh=true;draw();scrollTo(0,0)},k(v){Object.assign(S,{k:v,q:'',cat:'',edit:null,fresh:true});draw()},cat(v){S.cat=v;draw()},edit(v){S.edit=v||null;draw();const e=$('#et');if(e)e.focus()},
 add(){const k=S.k,c=two(k)?$('#nc').value.trim():'';if(two(k)&&!c)return toast('분야를 넣어주세요');
  const have=new Set(rows(k).map(x=>x.t)),L=[...new Set($('#nt').value.split('\n').map(x=>x.trim().replace(/\s+/g,' ')).filter(Boolean))];if(!L.length)return toast('주제를 넣어주세요');
  const long=L.find(x=>x.length>MAX[k]);if(long)return toast(`${MAX[k]}글자를 넘어요: ${long}`);const n=L.filter(x=>!have.has(x));if(!n.length)return toast('이미 있는 주제예요');
  const u={};n.forEach(t=>u[`topics/${k}/add/${API.key()}`]=c?{t,c}:{t});save(u,`${n.length}개 넣었어요`+(n.length<L.length?`, ${L.length-n.length}개는 이미 있어요`:'')).then(()=>{if($('#nt'))$('#nt').value=''})},
 hide(id){const k=S.k;if(rows(k).filter(x=>!x.off).length<=5)return toast('주제는 5개 이상 남겨야 해요');save({[`topics/${k}/off/${id}`]:true},'숨겼어요. 게임에 안 나와요')},show(id){save({[`topics/${S.k}/off/${id}`]:null},'되살렸어요')},
 del(id){if(confirm('이 주제를 지울까요?'))save({[`topics/${S.k}/add/${id}`]:null},'지웠어요')},
 esave(id){const k=S.k,x=rows(k).find(x=>x.id===id),t=$('#et').value.trim();if(!t||!x)return;if(t===x.t)return A.edit('');if(rows(k).some(y=>y.t===t))return toast('이미 있는 주제예요');const v=x.c?{t,c:x.c}:{t};
  S.edit=null;save(x.add?{[`topics/${k}/add/${id}`]:v}:{[`topics/${k}/off/${id}`]:true,[`topics/${k}/add/${API.key()}`]:v},'고쳤어요')},
 kill(c){if(confirm(`${S.rooms[c].name} 방을 닫을까요? 안에 있는 사람은 모두 나가요.`))save(drop(c),'방을 닫았어요')},
 sweep(){save(Object.assign({},...Object.entries(S.rooms).filter(([,r])=>!on(r)).map(([c])=>drop(c))),'빈 방을 지웠어요')},
 nsave(){const v=$('#no').value.trim().replace(/\s+/g,' ');save({notice:v||null},v?'공지를 올렸어요':'공지를 내렸어요')}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset.v)});
document.addEventListener('input',e=>{if(e.target.id==='q'){S.q=e.target.value.trim();draw()}});
draw();API.init(u=>{S.u=u;if(u===null)while(offs.length)offs.pop()();S.ok=null;if(u!==null){S.u=u||'이 계정';open_()}draw()}).catch(e=>{$('#app').innerHTML='<div class="w m">'+esc(e.message)+'</div>'});
