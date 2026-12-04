// ════════════════════════════════════════════════════════════════
//  THE LIVING WATER (V334). The realm's waters are lived in, each after its kind (world.waterKind: 1 sea, 2 river,
//  3 pond, 4 lake):
//   · FISH, in little schools under the surface, seen through the clear water: silver-blue in the sea, brown trout in
//     the rivers (heads into the current), gold and orange carp in the ponds, silver in the lakes; now and then a big
//     one cruising alone in deep water. Come near — wading, swimming, or right at the bank — and they dart away.
//   · BY THE SHORE: crabs scuttling sideways on the beaches (into the water if you come close); frogs sitting on pond
//     and lake banks that plop in when you near them; dragonflies darting over still and running water; ducks paddling
//     on ponds and lakes with their ducklings behind; a pair of swans gliding on a lake.
//   · OUT AT SEA: a pod of dolphins leaping in arcs beyond the swimming water, and now and then a whale's long back
//     rolling out of the sea with a spout.
//  Spawned a little way off as you go and let go when you're far, like the woods' beasts. WATERLIFE.attach(world).
// ════════════════════════════════════════════════════════════════
const WATERLIFE=(function(){
  const rnd=Math.random, pick=a=>a[Math.floor(rnd()*a.length)], TAU=Math.PI*2, SURF=-0.3;
  const mats={}; const mt2=(c,o)=>{ const k=c+':'+(o?JSON.stringify(o):''); return mats[k]||(mats[k]=new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}))); };
  // (every shape is made once and shared — creatures come and go all day, and nothing they leave behind needs freeing)
  const geos={}; const geo=(k,mk)=>geos[k]||(geos[k]=mk());
  const box=(w,h,d,c,x,y,z,p)=>{ const m=new THREE.Mesh(geo('b'+w+','+h+','+d,()=>new THREE.BoxGeometry(w,h,d)),mt2(c)); m.position.set(x,y,z); p.add(m); return m; };
  const ball=(r,c,x,y,z,p,ws,hs)=>{ const m=new THREE.Mesh(geo('s'+r+','+ws+','+hs,()=>new THREE.SphereGeometry(r,ws||7,hs||5)),mt2(c)); m.position.set(x,y,z); p.add(m); return m; };
  const cone=(r,h,c,x,y,z,p,s)=>{ const m=new THREE.Mesh(geo('c'+r+','+h+','+s,()=>new THREE.ConeGeometry(r,h,s||5)),mt2(c)); m.position.set(x,y,z); p.add(m); return m; };

  // ── the models (small, a handful of shapes each; they face +z) ──
  function fish(kind,big){ const g=new THREE.Group(), C={1:[0x9ab8d0,0x4a6a8a],2:[0x9a8462,0x5a4a32],3:[pick([0xf08a2a,0xf2c040,0xe8e0d0]),0x9a4a1a],4:[0xb8c4c8,0x5a6a72]}[kind]||[0xaaaaaa,0x666666];
    const s=big?2.6:1, b=ball(0.05*s,C[0],0,0,0,g,7,5); b.scale.set(0.55,0.7,2.0); const back=ball(0.035*s,C[1],0,0.022*s,0.01*s,g,6,4); back.scale.set(0.5,0.4,2.2);
    const tail=new THREE.Group(); tail.position.z=-0.09*s; g.add(tail); const tf=cone(0.035*s,0.06*s,C[1],0,0,-0.02*s,tail,4); tf.rotation.x=Math.PI/2; tf.scale.set(0.25,1,1.2);
    if(kind===3&&rnd()<0.5) ball(0.018*s,0xffffff,0.006*s,0.02*s,0.03*s,g,5,4);   // a carp's patch
    g.userData.tail=tail; return g; }
  function crab(){ const g=new THREE.Group(), c=pick([0xc8502a,0xb8642a,0xd0783a]); const b=ball(0.05,c,0,0.03,0,g,7,4); b.scale.set(1.4,0.55,1);
    [-1,1].forEach(sd=>{ for(let i=0;i<3;i++){ const l=box(0.006,0.006,0.06,c,sd*0.06,0.02,-0.02+i*0.022,g); l.rotation.y=sd*1.2; l.rotation.z=sd*0.5; }
      const cl=ball(0.02,c,sd*0.05,0.04,0.055,g,5,4); cl.scale.set(1,0.7,1.3); ball(0.008,0x1a1a1a,sd*0.015,0.06,0.03,g,4,3); });
    return g; }
  function frog(){ const g=new THREE.Group(), c=pick([0x5a8a3a,0x6a9a40,0x4a7a3a]); const b=ball(0.045,c,0,0.035,0,g,7,5); b.scale.set(1,0.75,1.25); ball(0.03,0xd8d0a0,0,0.025,0.02,g,6,4).scale.set(1,0.6,1.2);
    [-1,1].forEach(sd=>{ ball(0.014,c,sd*0.025,0.07,0.035,g,5,4); ball(0.007,0x1a1a10,sd*0.028,0.078,0.043,g,4,3); const lg=ball(0.022,c,sd*0.04,0.02,-0.03,g,5,4); lg.scale.set(0.8,0.6,1.6); });
    return g; }
  function dragonfly(){ const g=new THREE.Group(), c=pick([0x2a8ac8,0x3aa878,0xc84a3a]); const b=box(0.008,0.008,0.09,c,0,0,0,g); ball(0.012,c,0,0,0.05,g,5,4);
    const wm=mats.wing||(mats.wing=new THREE.MeshBasicMaterial({color:0xe8f4ff,transparent:true,opacity:0.45,side:THREE.DoubleSide,depthWrite:false})); const wings=[];
    [-1,1].forEach(sd=>[0.02,0.0].forEach(z=>{ const w=new THREE.Mesh(geo('wing',()=>new THREE.PlaneGeometry(0.06,0.014)),wm); w.rotation.x=-Math.PI/2; w.position.set(sd*0.032,0.004,z); g.add(w); wings.push(w); }));
    g.userData.wings=wings; return g; }
  // V336: a proper duck — a boat-shaped body riding high with a white-edged blue patch on the folded wing, a tail tipped up,
  //  a round head on a neck with a flat, wide orange bill and a dark eye; the drake has the green head and white collar,
  //  the hen is mottled brown, the ducklings are yellow fluff with dark caps
  function duck(young){ const g=new THREE.Group(), s=young?0.55:1, drake=!young&&rnd()<0.5;
    const body=young?0xe8d060:drake?0x9a8a7a:0x9a744a, belly=young?0xf2e090:drake?0xd8d0c4:0xc8a878, head=young?0xe8d060:drake?0x1f6a3a:0x8a6440, wing=young?0xd8c050:drake?0x6a5a4a:0x7a5a38;
    const b=ball(0.075*s,body,0,0.05*s,0,g,10,7); b.scale.set(0.95,0.72,1.45); const be=ball(0.07*s,belly,0,0.03*s,0.02*s,g,8,6); be.scale.set(0.9,0.55,1.35);
    if(!young) [-1,1].forEach(sd=>{ const w=ball(0.05*s,wing,sd*0.058*s,0.07*s,-0.015*s,g,7,5); w.scale.set(0.35,0.55,1.6); const sp=box(0.012*s,0.018*s,0.04*s,drake?0x3a5ac8:0x4a6ac0,sd*0.074*s,0.07*s,-0.04*s,g); });   // the speculum
    if(!young&&drake) ball(0.045*s,0x6a3a2a,0,0.075*s,0.075*s,g,7,5).scale.set(1,0.9,0.8);   // the chestnut breast
    const tl=cone(0.035*s,0.075*s,drake?0x2a2a2a:wing,0,0.085*s,-0.115*s,g,5); tl.rotation.x=-1.25; tl.scale.set(1,1,0.45);
    const nk=ball(0.028*s,drake?head:body,0,0.115*s,0.075*s,g,6,5); nk.scale.set(0.9,1.3,0.9);
    if(drake) box(0.05,0.008,0.05,0xf2f0ea,0,0.105,0.078,g);   // the white collar
    const hd=ball(0.038*s,head,0,0.16*s,0.09*s,g,8,6); hd.scale.set(0.9,0.95,1.15);
    const bl=box(0.032*s,0.01*s,0.05*s,young?0x9a7a40:0xe8a030,0,0.15*s,0.14*s,g); bl.rotation.x=0.1;
    [-1,1].forEach(sd=>{ ball(0.007*s,0x101010,sd*0.03*s,0.168*s,0.105*s,g,5,4); if(young) ball(0.02*s,0x6a5a3a,0,0.185*s,0.085*s,g,6,4).scale.set(1,0.5,1); });
    return g; }
  function swan(){ const g=new THREE.Group(), w=0xf6f4ee; const b=ball(0.12,w,0,0.05,0,g,9,6); b.scale.set(0.85,0.6,1.5);
    const n1=new THREE.Mesh(geo('neck',()=>new THREE.CylinderGeometry(0.018,0.026,0.2,6)),mt2(w)); n1.position.set(0,0.16,0.14); n1.rotation.x=0.25; g.add(n1);
    ball(0.035,w,0,0.27,0.17,g,7,5); const bk=box(0.022,0.016,0.06,0xd86a2a,0,0.265,0.21,g); bk.rotation.x=0.4; box(0.01,0.01,0.012,0x1a1a1a,0,0.27,0.185,g);
    [-1,1].forEach(sd=>{ const wg=ball(0.08,0xeeeae0,sd*0.07,0.09,-0.02,g,7,5); wg.scale.set(0.4,0.5,1.4); wg.rotation.x=0.25; }); return g; }
  function dolphin(){ const g=new THREE.Group(), c=0x5a6a7a, u=0xc8d0d8; const b=ball(0.16,c,0,0,0,g,10,7); b.scale.set(0.75,0.75,3.0); const be=ball(0.13,u,0,-0.04,0.05,g,8,6); be.scale.set(0.7,0.55,2.6);
    const sn=cone(0.05,0.16,c,0,-0.01,0.55,g,6); sn.rotation.x=Math.PI/2; const fin=cone(0.06,0.16,c,0,0.14,-0.02,g,4); fin.rotation.x=-0.5; fin.scale.set(0.3,1,1);
    const fl=box(0.3,0.015,0.1,c,0,0,-0.52,g); [-1,1].forEach(sd=>{ const p=box(0.12,0.01,0.06,c,sd*0.12,-0.06,0.15,g); p.rotation.z=sd*0.5; }); return g; }
  function whale(){ const g=new THREE.Group(), c=0x3a4652; const b=ball(0.7,c,0,0,0,g,12,8); b.scale.set(1,0.7,3.4); const fin=cone(0.25,0.4,c,0,0.5,-1.0,g,4); fin.scale.set(0.25,1,1); fin.rotation.x=-0.6;
    const fl=new THREE.Group(); fl.position.z=-2.5; g.add(fl); box(1.6,0.05,0.4,c,0,0,-0.1,fl); return g; }

  function attach(world){
    if(world.id!=='world'||!world.waterKind) return null;
    const scene=world.scene, T=world.T, W=world.W, H=world.H, WKd=(x,y)=>world.waterKind(x,y), P=()=>ENGINE.P;
    const inB=(x,y)=>x>=1&&y>=1&&x<W-1&&y<H-1;
    const water=(x,z)=>{ const a=Math.floor(x), b=Math.floor(z); return inB(a,b)?WKd(a,b):0; };
    const bedY=(x,z)=>{ const a=Math.floor(x), b=Math.floor(z); if(!inB(a,b)) return -1.6; const t=T(a,b); return t===20?-0.45:t===21?-0.55:t===29?-0.5:world.swimAt&&world.swimAt(a,b)?-0.98:-1.4; };
    const night=()=>(typeof DAYNIGHT!=='undefined')?(DAYNIGHT.state().night||0):0;
    const fright=(x,z,r)=>{ const p=P(); return Math.hypot(p.x-x,p.z-z)<r; };
    // find a spot within [r0,r1] of the knight that passes ok(x,y)
    const spot=(r0,r1,ok,tries)=>{ const p=P(); for(let i=0;i<(tries||24);i++){ const a=rnd()*TAU, r=r0+rnd()*(r1-r0), x=p.x+Math.cos(a)*r, z=p.z+Math.sin(a)*r; if(ok(Math.floor(x),Math.floor(z))) return [Math.floor(x)+0.2+rnd()*0.6,Math.floor(z)+0.2+rnd()*0.6]; } return null; };
    const live=[]; const add=(o)=>{ scene.add(o.g); live.push(o); return o; };
    const kill=o=>{ scene.remove(o.g); (o.parts||[]).forEach(q=>scene.remove(q.g)); o.dead=true; };
    const count=k=>live.filter(o=>o.k===k&&!o.dead).length;

    // ── a school of fish ──
    function school(){ const s=spot(5,18,(x,y)=>{ const k=WKd(x,y); return k&&(T(x,y)!==20||k!==1||rnd()<0.5); }); if(!s) return; const kind=water(s[0],s[1]);
      const big=(kind===1||kind===4)&&world.swimAt&&!world.swimAt(Math.floor(s[0]),Math.floor(s[1]))?false:rnd()<0.18, n=big?1:5+Math.floor(rnd()*5);
      const o={k:'school',kind,x:s[0],z:s[1],h:rnd()*TAU,sp:0.4,parts:[],g:new THREE.Group(),flee:0};
      for(let i=0;i<n;i++){ const f=fish(kind,big); f.position.set(0,0,0); o.parts.push({g:f,ox:(rnd()-0.5)*0.6,oz:(rnd()-0.5)*0.6,ph:rnd()*TAU}); scene.add(f); }
      add(o); }
    function tickSchool(o,dt,t){ const p=P(), d=Math.hypot(p.x-o.x,p.z-o.z), near=d<2.6&&(ENGINE.K.swimming||Math.abs(p.y-SURF)<0.6);
      if(near&&o.flee<=0){ o.flee=1.2; o.h=Math.atan2(o.x-p.x,o.z-p.z); }
      if(o.kind===2&&world.flowAt){ const f=world.flowAt(Math.floor(o.x),Math.floor(o.z)); if(f&&o.flee<=0){ const want=Math.atan2(-f[0],-f[1]), df=((want-o.h)%TAU+TAU*1.5)%TAU-Math.PI; o.h+=df*Math.min(1,dt*1.5); } }   // trout hold their heads into the current
      else if(o.flee<=0) o.h+=Math.sin(t*0.3+o.x)*dt*0.8;
      const sp=o.flee>0?2.4:(o.kind===2?0.15:0.35); o.flee-=dt; const nx=o.x+Math.sin(o.h)*sp*dt, nz=o.z+Math.cos(o.h)*sp*dt;
      if(water(nx,nz)&&bedY(nx,nz)<-0.4){ o.x=nx; o.z=nz; } else o.h+=Math.PI*(0.5+rnd()*0.5);
      const by=bedY(o.x,o.z), y0=Math.max(by+0.07,-0.46), y1=-0.36;
      o.parts.forEach((q,i)=>{ const wob=Math.sin(t*2+q.ph), x=o.x+q.ox+Math.sin(t*0.7+q.ph)*0.1, z=o.z+q.oz+Math.cos(t*0.6+q.ph)*0.1;
        q.g.position.set(x,Math.min(y1,y0+(0.5+0.5*Math.sin(t*0.5+q.ph))*(y1-y0)),z); q.g.rotation.y=o.h+wob*0.12; if(q.g.userData.tail) q.g.userData.tail.rotation.y=Math.sin(t*(o.flee>0?22:8)+q.ph)*0.5; }); }
    // ── crabs on the beaches ──
    function crabSpawn(){ const s=spot(4,14,(x,y)=>{ const t=T(x,y); if(t!==19&&!(t===0&&world.desert&&false)) return false; for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[2,0],[0,2],[-2,0],[0,-2]]) if(WKd(x+a,y+b)===1) return true; return false; }); if(!s) return;
      const g=crab(); add({k:'crab',g,x:s[0],z:s[1],h:rnd()*TAU,t:0,go:0}); }
    function tickCrab(o,dt,t){ if(o.flee===undefined) o.flee=0; const p=P(); if(Math.hypot(p.x-o.x,p.z-o.z)<1.8&&!o.flee){ o.flee=1; o.h=Math.atan2(o.x-p.x,o.z-p.z); }
      o.t-=dt; if(o.t<=0&&!o.flee){ o.t=1+rnd()*3; o.go=rnd()<0.5?0:1; o.h=rnd()*TAU; }
      const sp=o.flee?1.4:o.go?0.25:0; const nx=o.x+Math.cos(o.h)*sp*dt, nz=o.z-Math.sin(o.h)*sp*dt;   // sideways
      if(water(nx,nz)===1&&o.flee){ kill(o); return; } if(world.walkTile(Math.floor(nx),Math.floor(nz))||water(nx,nz)){ o.x=nx; o.z=nz; } else o.h+=Math.PI;
      o.g.position.set(o.x,world.ground(o.x,o.z),o.z); o.g.rotation.y=o.h; }
    // ── frogs on the banks of ponds and lakes ──
    function frogSpawn(){ const s=spot(4,14,(x,y)=>{ if(!world.walkTile(x,y)||WKd(x,y)) return false; for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){ const k=WKd(x+a,y+b); if(k===3||k===4) return true; } return false; }); if(!s) return;
      add({k:'frog',g:frog(),x:s[0],z:s[1],h:rnd()*TAU,hop:0}); }
    function tickFrog(o,dt,t){ const p=P(); if(!o.hop&&Math.hypot(p.x-o.x,p.z-o.z)<1.5){ o.hop=0.01; let best=null; for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){ if(water(o.x+a*0.8,o.z+b*0.8)){ best=[a,b]; break; } } o.dir=best||[Math.sin(o.h),Math.cos(o.h)]; o.x0=o.x; o.z0=o.z; }
      if(o.hop){ o.hop+=dt*1.8; const u=Math.min(1,o.hop); o.x=o.x0+o.dir[0]*0.8*u; o.z=o.z0+o.dir[1]*0.8*u; const gy=water(o.x,o.z)?SURF:world.ground(o.x,o.z); o.g.position.set(o.x,gy+Math.sin(u*Math.PI)*0.25,o.z); o.g.rotation.y=Math.atan2(o.dir[0],o.dir[1]);
        if(u>=1){ if(world.ripple) world.ripple(o.x,o.z,0.4); kill(o); } return; }
      o.g.position.set(o.x,world.ground(o.x,o.z),o.z); o.g.rotation.y=o.h; o.g.scale.y=1+Math.sin(t*3+o.x)*0.04; }   // a throat that breathes
    // ── dragonflies over the water ──
    function flySpawn(){ const s=spot(3,12,(x,y)=>{ const k=WKd(x,y); return k===2||k===3||k===4; }); if(!s) return; add({k:'fly',g:dragonfly(),x:s[0],z:s[1],cx:s[0],cz:s[1],tx:s[0],tz:s[1],t:0,y:0.1}); }
    function tickFly(o,dt,t){ o.t-=dt; if(o.t<=0){ o.t=0.4+rnd()*1.4; o.tx=o.cx+(rnd()-0.5)*3; o.tz=o.cz+(rnd()-0.5)*3; if(fright(o.x,o.z,1.2)){ o.tx=o.x+(o.x-P().x)*2; o.tz=o.z+(o.z-P().z)*2; } }
      const k=Math.min(1,dt*4); o.x+=(o.tx-o.x)*k; o.z+=(o.tz-o.z)*k; o.g.position.set(o.x,SURF+0.25+Math.sin(t*2+o.cx)*0.1,o.z); o.g.rotation.y=Math.atan2(o.tx-o.x,o.tz-o.z);
      o.g.userData.wings.forEach((w,i)=>{ w.rotation.z=Math.sin(t*60+i)*0.5; }); }
    // ── ducks (a mother and ducklings) and swans ──
    function duckSpawn(swans){ const s=spot(6,18,(x,y)=>{ const k=WKd(x,y); if(swans?k!==4:!(k===3||k===4)) return false; return world.swimAt&&world.swimAt(x,y)||T(x,y)===3; }); if(!s) return;
      const o={k:swans?'swan':'duck',x:s[0],z:s[1],h:rnd()*TAU,t:0,parts:[],g:new THREE.Group()};
      const n=swans?2:1+Math.floor(rnd()*4); for(let i=0;i<n;i++){ const m=swans?swan():duck(i>0); scene.add(m); o.parts.push({g:m,lag:i*(swans?0.5:0.32)}); } o.trail=[]; add(o); }
    function tickDuck(o,dt,t){ o.t-=dt; if(o.t<=0){ o.t=2+rnd()*4; o.h+=(rnd()-0.5)*1.6; } if(fright(o.x,o.z,2.2)) o.h=Math.atan2(o.x-P().x,o.z-P().z);
      const sp=fright(o.x,o.z,2.2)?0.7:0.22, nx=o.x+Math.sin(o.h)*sp*dt, nz=o.z+Math.cos(o.h)*sp*dt; const k=water(nx,nz);
      if(k&&(world.swimAt&&world.swimAt(Math.floor(nx),Math.floor(nz))||T(Math.floor(nx),Math.floor(nz))===3)){ o.x=nx; o.z=nz; } else o.h+=Math.PI*0.6;
      o.trail.unshift([o.x,o.z,o.h]); if(o.trail.length>120) o.trail.length=120;
      o.parts.forEach((q,i)=>{ const j=Math.min(o.trail.length-1,Math.round(q.lag/Math.max(0.016,dt))), tr=o.trail[j]; q.g.position.set(tr[0],SURF-0.02+Math.sin(t*1.5+i)*0.008,tr[1]); q.g.rotation.y=tr[2]; });
      if(rnd()<dt*1.5&&world.ripple) world.ripple(o.x,o.z,0.35); }
    // ── out at sea: dolphins and the whale ──
    function podSpawn(){ const s=spot(16,32,(x,y)=>WKd(x,y)===1&&!(world.swimAt&&world.swimAt(x,y))&&T(x,y)===3&&WKd(x+3,y)===1&&WKd(x-3,y)===1&&WKd(x,y+3)===1&&WKd(x,y-3)===1,40); if(!s) return;
      const o={k:'pod',x:s[0],z:s[1],h:rnd()*TAU,parts:[],g:new THREE.Group()}; const n=2+Math.floor(rnd()*3); for(let i=0;i<n;i++){ const d=dolphin(); scene.add(d); o.parts.push({g:d,ox:(rnd()-0.5)*2.4,oz:(rnd()-0.5)*2.4,ph:rnd()*TAU,per:2.6+rnd()*1.4}); } add(o); }
    function tickPod(o,dt,t){ const nx=o.x+Math.sin(o.h)*1.3*dt, nz=o.z+Math.cos(o.h)*1.3*dt; if(water(nx,nz)===1&&T(Math.floor(nx),Math.floor(nz))===3){ o.x=nx; o.z=nz; } else o.h+=Math.PI*0.7;
      o.h+=Math.sin(t*0.2)*dt*0.1;
      o.parts.forEach(q=>{ const u=((t+q.ph)%q.per)/q.per, arc=u<0.35?Math.sin(u/0.35*Math.PI):0, x=o.x+q.ox, z=o.z+q.oz;
        q.g.position.set(x+Math.sin(o.h)*(u*1.2),SURF-0.35+arc*0.95,z+Math.cos(o.h)*(u*1.2)); q.g.rotation.set(-Math.cos(u/0.35*Math.PI)*0.9*(u<0.35?1:0),o.h,0); q.g.visible=u<0.38;
        if(u<0.35&&!q.sp){ q.sp=1; if(world.ripple) world.ripple(q.g.position.x,q.g.position.z,0.9); } if(u>0.35&&q.sp){ q.sp=0; if(world.ripple) world.ripple(q.g.position.x,q.g.position.z,1.0); } }); }
    let whaleT=40+rnd()*60;
    function whaleSpawn(){ const s=spot(26,44,(x,y)=>{ for(const [a,b] of [[0,0],[4,0],[-4,0],[0,4],[0,-4]]) if(WKd(x+a,y+b)!==1||T(x+a,y+b)!==3||(world.swimAt&&world.swimAt(x+a,y+b))) return false; return true; },50); if(!s) return;
      const g=whale(), sp=new THREE.Group(); const spm=new THREE.MeshBasicMaterial({color:0xf2f8ff,transparent:true,opacity:0.7,depthWrite:false}); const spg=geo('spout',()=>new THREE.SphereGeometry(0.12,6,4));
      for(let i=0;i<10;i++){ const b=new THREE.Mesh(spg,spm); b.userData.v=[(rnd()-0.5)*0.4,1.6+rnd()*0.8,(rnd()-0.5)*0.4]; sp.add(b); }
      scene.add(sp); add({k:'whale',g,x:s[0],z:s[1],h:rnd()*TAU,u:0,spout:sp,parts:[{g:sp}]}); }
    function tickWhale(o,dt,t){ o.u+=dt/9; const u=o.u; if(u>=1){ kill(o); return; } const rise=Math.sin(Math.min(1,u)*Math.PI);
      o.x+=Math.sin(o.h)*0.6*dt; o.z+=Math.cos(o.h)*0.6*dt; o.g.position.set(o.x,SURF-0.75+rise*0.6,o.z); o.g.rotation.set(-0.12+u*0.24,o.h,0);
      const sp=o.spout; sp.visible=u>0.25&&u<0.45; if(sp.visible){ const v=(u-0.25)/0.2; sp.position.set(o.x+Math.sin(o.h)*1.2,SURF,o.z+Math.cos(o.h)*1.2); sp.children.forEach(b=>{ const w=b.userData.v; b.position.set(w[0]*v*2,w[1]*v*1.5-2*v*v,w[2]*v*2); b.scale.setScalar(1+v*2); }); sp.children[0].material.opacity=0.7*(1-v); } }

    const TICK={school:tickSchool,crab:tickCrab,frog:tickFrog,fly:tickFly,duck:tickDuck,swan:tickDuck,pod:tickPod,whale:tickWhale};
    let lastT=0, every=0;
    world.anim.push(t=>{ if(ENGINE.level!==world){ return; } const tn=performance.now()/1000, dt=lastT?Math.min(0.1,tn-lastT):0.016; lastT=tn; const p=P();
      // let go of anything far away
      for(const o of live){ if(o.dead) continue; const far=o.k==='pod'||o.k==='whale'?60:30; if(Math.hypot(o.x-p.x,o.z-p.z)>far) kill(o); }
      for(let i=live.length-1;i>=0;i--) if(live[i].dead) live.splice(i,1);
      every-=dt; if(every<=0){ every=0.7; const n=night();
        if(count('school')<6) school(); if(count('crab')<4&&n<0.6) crabSpawn(); if(count('frog')<4) frogSpawn(); if(count('fly')<5&&n<0.4) flySpawn();
        if(count('duck')<2&&n<0.5) duckSpawn(false); if(count('swan')<1&&n<0.5&&rnd()<0.3) duckSpawn(true); if(count('pod')<1&&rnd()<0.08) podSpawn();
        whaleT-=0.7; if(whaleT<=0&&count('whale')<1){ whaleT=70+rnd()*80; whaleSpawn(); } }
      for(const o of live){ if(!o.dead) TICK[o.k](o,dt,t); } });
    return { live, _spawn:{school,crabSpawn,frogSpawn,flySpawn,duckSpawn,podSpawn,whaleSpawn} };
  }
  return {attach};
})();
