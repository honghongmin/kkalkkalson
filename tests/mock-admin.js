(function(){const subs=[];const get=p=>__op('get',p);let n=0,cb;
window.__poke=async p=>{for(const s of subs)if(s.on&&(p.startsWith(s.p+'/')||s.p.startsWith(p+'/')||s.p===p)){const v=await get(s.p),j=JSON.stringify(v);if(j!==s.j){s.j=j;s.f(v)}}};
window.API={async init(f){cb=f;f(null)},async login(){cb('admin@test')},async logout(){cb(null)},
sub(p,f){const s={p,f,on:true};subs.push(s);get(p).then(v=>{s.j=JSON.stringify(v);if(s.on)f(v)});return()=>{s.on=false}},
async upd(v){for(const k in v)await __op('set',k,v[k])},key:()=>'k'+Date.now()+n++}})();
