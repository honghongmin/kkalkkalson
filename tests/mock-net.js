(function(){const subs=[];let uid;const get=p=>__op('get',p);
window.__poke=async p=>{for(const s of subs)if(s.on&&(p.startsWith(s.p+'/')||s.p.startsWith(p+'/')||s.p===p||p==='')){const v=await get(s.p);const j=JSON.stringify(v);if(j!==s.j&&s.on){s.j=j;s.f(v)}}};
window.NET={TS:{'.sv':'timestamp'},init:async()=>uid||(uid=await __op('uid')),now:()=>Date.now()*(window.__spd||1),
sub(p,f){const s={p,f,on:true};subs.push(s);get(p).then(v=>{if(s.on){s.j=JSON.stringify(v);f(v)}});return()=>{s.on=false}},
get,set:(p,v)=>__op('set',p,v),upd:(p,v)=>__op('upd',p,v),del:p=>__op('set',p,null),
async tx(p,f){for(let i=0;i<20;i++){const o=await get(p),n=f(o?structuredClone(o):null);if(n===undefined)return false;if(await __op('cas',p,n,JSON.stringify(o)))return true}return false},
disc:(p,v)=>__op('disc',p,v),undisc:p=>__op('undisc',p),conn(f){setTimeout(()=>f(true),0);return()=>{}}}})();
