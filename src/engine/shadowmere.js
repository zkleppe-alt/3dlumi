// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  SHADOWMERE (V390) — the marsh town on the black mere. Zak's choices, all four:
//   · THE BOARDWALKS: a raised walk on posts all the way round the mere (the Lamp Walk), a rope bridge where it crosses the
//     channel out to the sea, and the Heron Deck — a high deck on stilts in the middle of the water, up a ladder from the
//     town's own boardwalk.
//   · LAMPS AND MIST: lamps along the Lamp Walk, lit at dusk by Lamplighter Hosea as he walks his round and put out at dawn;
//     drifting fog over the water, thicker at night, and will-o'-wisps wandering low over the mere after dark.
//   · FISHING LIFE: eel traps on their stakes in the shallows, a smoke hut and drying racks on the north shore, a fisher
//     poling his punt round the west basin, and an eel-catcher at the traps.
//   · THE KNIGHTS' HALL: a stone watchtower beside the hall, joined to it by a battlemented wall; a stair round its outside
//     to the top, and a lookout over the mere.
//  SHADOWMERE.attach(world,WD) (cities/luminar.js)
// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const SHADOWMERE=(function(){
  const M={}; const mat=c=>M[c]||(M[c]=(typeof PKIT!=='undefined'&&PKIT.mat)?PKIT.mat(c):new THREE.MeshLambertMaterial({color:c}));
  function box(par,w,h,d,c,x,y,z,ry){ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c)); m.position.set(x,y+h/2,z); if(ry) m.rotation.y=ry; m.castShadow=m.receiveShadow=true; par.add(m); return m; }
  function cyl(par,r1,r2,h,c,x,y,z,s){ const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,s||8),mat(c)); m.position.set(x,y+h/2,z); m.castShadow=m.receiveShadow=true; par.add(m); return m; }
  const PLANK=[0x5a4a3a,0x4e4034,0x655242], POST=0x3a3028, STONE=[0x6c6678,0x605a6c,0x787184], DARK=[0x4c475a,0x443f52,0x544e61];
  const fdx=()=>{ try{ return (GAME.S.dayFrac||0)%1; }catch(e){ return 0.4; } };
  const nightK=()=>{ const f=fdx(); return f>0.8||f<0.22?1:f>0.74?(f-0.74)/0.06:f<0.27?(0.27-f)/0.05:0; };
  function attach(world,WD){ if(!world||!world.scene||world.shadowmere||world.id!=='world') return; if(!(WD.buildings||[]).some(b=>b.id==='sh_hall')) return;
    const scene=world.scene, G0=world.ground, root=new THREE.Group(); root.name='shadowmere'; scene.add(root); const SM=world.shadowmere={};
    const SURF=[], RAMP=[], OBU=[], OBG=[], LAD=[], anim=[], folk=[];
    const ramp=(a,b,w,ya,yb,extra)=>{ const r=Object.assign({a,b,w,ya,yb},extra||{}); ROOFWALK.prep(r); RAMP.push(r); return r; };
    const person=(look,x,z,y,who,lines,o)=>{ try{ const f=addPerson(world,scene,look,x,z,y,who,lines,Object.assign({lazy:typeof folkWake==='function'},o||{})); folk.push(f); return f; }catch(e){ console.warn('[shadowmere]',e); return null; } };
    // the water's surface: the mere's middle is open water; the deck stands a little above whichever is higher, the bank or the water
    const WY=(()=>{ let y=-1e9; [[670,494],[662,494],[678,494],[670,492]].forEach(([x,z])=>{ y=Math.max(y,G0(x,z)); }); return y; })();
    const deckY=(x,z)=>Math.max(G0(x,z),WY)+0.42;
    // ════ THE LAMP WALK: round the mere on posts ════
    const CX=670, CZ=494, RX=23.5, RZ=13.5, N=56, pts=[];
    for(let i=0;i<N;i++){ const a=i/N*Math.PI*2, x=CX+Math.cos(a)*RX, z=CZ+Math.sin(a)*RZ; pts.push([x,z,deckY(x,z)]); }
    for(let p=0;p<3;p++) for(let i=0;i<N;i++){ const a=pts[(i+N-1)%N], b=pts[(i+1)%N]; pts[i][2]=Math.max(deckY(pts[i][0],pts[i][1]),(a[2]+b[2]+pts[i][2]*2)/4); }   // eased, never under its own bank
    const WW=1.25, walk=new THREE.Group(); root.add(walk);
    // where the walk crosses the channel to the sea (x 686..693, z 492..497) it is a rope bridge that sags
    const inChannel=(x,z)=>x>685.5&&x<694.5&&z>491&&z<497.6;
    for(let i=0;i<N;i++){ const a=pts[i], b=pts[(i+1)%N], dx=b[0]-a[0], dz=b[1]-a[1], L=Math.hypot(dx,dz), ry=Math.atan2(dx,dz), mid=[(a[0]+b[0])/2,(a[1]+b[1])/2], bridge=inChannel(mid[0],mid[1]);
      const r=ramp([a[0]-dx/L*0.12,a[1]-dz/L*0.12],[b[0]+dx/L*0.12,b[1]+dz/L*0.12],WW,a[2],b[2],{ground:true,sag:bridge?0.16:0});
      const n=Math.max(2,Math.round(L/0.3));
      for(let k=0;k<n;k++){ const u=(k+0.5)/n, x=a[0]+dx*u, z=a[1]+dz*u, y=a[2]+(b[2]-a[2])*u-(bridge?0.16*Math.sin(Math.PI*u):0); const pl=box(walk,WW,0.08,L/n-0.03,PLANK[(i+k)%3],x,y-0.08,z,ry); }
      if(!bridge){ [-1,1].forEach(s=>{ const px=a[0]+Math.cos(ry)*s*WW*0.45, pz=a[1]-Math.sin(ry)*s*WW*0.45, gy=Math.min(G0(px,pz),WY)-0.4; cyl(walk,0.06,0.07,a[2]-gy,POST,px,gy,pz,5); }); }
      // a rail of rope on the water side on the bridge; low plank rails elsewhere at every other span
      if(bridge){ [-1,1].forEach(s=>{ const off=[Math.cos(ry)*s*WW*0.5,-Math.sin(ry)*s*WW*0.5], P=[]; for(let k=0;k<=8;k++){ const u=k/8; P.push(new THREE.Vector3(a[0]+dx*u+off[0],a[2]+(b[2]-a[2])*u-0.16*Math.sin(Math.PI*u)+0.75,a[1]+dz*u+off[1])); }
          walk.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(P),new THREE.LineBasicMaterial({color:0x8a7a5a}))); }); } }
    // ════ the lamps along it, lit by the lamplighter's round ════
    const LAMPS=[]; const lampMat=()=>new THREE.MeshBasicMaterial({color:0xffd27a});
    for(let i=0;i<N;i+=4){ const p=pts[i], q=pts[(i+1)%N], ry=Math.atan2(q[0]-p[0],q[1]-p[1]), ox=Math.cos(ry)*WW*0.55, oz=-Math.sin(ry)*WW*0.55, x=p[0]+ox, z=p[1]+oz;
      const g=new THREE.Group(); g.position.set(x,p[2],z); walk.add(g); cyl(g,0.04,0.05,1.55,POST,0,0,0,5); box(g,0.36,0.05,0.05,POST,0.14,1.5,0);
      const glass=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.24,0.18),lampMat()); glass.position.set(0.28,1.28,0); g.add(glass); box(g,0.22,0.05,0.22,0x2a2420,0.28,1.4,0);
      const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:haloTex(),color:0xffd27a,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0})); halo.scale.set(1.6,1.6,1); halo.position.set(0.28,1.28,0); g.add(halo);
      LAMPS.push({i,glass,halo,lit:0}); }
    function haloTex(){ if(haloTex.t) return haloTex.t; const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'), gr=x.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(0.3,'rgba(255,255,255,0.35)'); gr.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=gr; x.fillRect(0,0,64,64); return haloTex.t=new THREE.CanvasTexture(c); }
    // the lamplighter walks his round from dusk (0.74) for a while, lighting each lamp as he reaches it; at dawn he puts them out the same way
    const ROUND=0.055;   // of the day: about four minutes of real time
    const hos=person('watcher',pts[0][0],pts[0][1],pts[0][2],'Lamplighter Hosea',['One lamp, then the next, then the next. Fifteen years, and not a night missed.','“Thy word is a lamp unto my feet, and a light unto my path.” — Psalm 119:105'],{rest:0});
    if(hos){ hos.still=true; hos.idle=true; hos.lookAbout=0.4; }
    const along=(u)=>{ const t=((u%1)+1)%1*N, i=Math.floor(t), k=t-i, a=pts[i], b=pts[(i+1)%N]; return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k,Math.atan2(b[0]-a[0],b[1]-a[1])]; };
    anim.push(()=>{ const f=fdx(), dusk=(f-0.74)/ROUND, dawn=(f-0.22)/ROUND, nk=nightK();
      const prog=dusk>=0&&dusk<=1?dusk:dawn>=0&&dawn<=1?dawn:-1, lighting=dusk>=0&&dusk<=1;
      LAMPS.forEach(L=>{ const u=L.i/N; let on; if(prog<0) on=(f>0.74||f<0.22)?1:0; else on=lighting?(u<=prog?1:0):(u<=prog?0:1); L.lit+=(on-L.lit)*0.08; L.glass.material.color.setHex(L.lit>0.5?0xffd27a:0x5a5040); L.halo.material.opacity=L.lit*0.55; });
      if(hos&&hos.g){ let u=prog>=0?prog:(f>0.74||f<0.22?0.0:0.0); const [x,z,y,ry]=along(prog>=0?prog:0); if(prog>=0){ hos.x=x; hos.z=z; hos.g.position.set(x,y,z); hos.g.rotation.y=ry; hos.rest=ry; }
        else { hos.x=pts[0][0]; hos.z=pts[0][1]; hos.g.position.set(pts[0][0],pts[0][2],pts[0][1]); } } });
    // ════ THE HERON DECK: a high deck on stilts in the middle of the mere, up a ladder from the north–south boardwalk ════
    const HX0=669.2, HZ0=492.6, HX1=672.2, HZ1=495.6, HY=WY+2.9, hd=new THREE.Group(); root.add(hd);
    for(let i=0;i<9;i++){ const x=HX0+0.15+(i%3)*1.35, z=HZ0+0.15+Math.floor(i/3)*1.35; cyl(hd,0.08,0.1,HY-WY+0.6,POST,x,WY-0.6,z,6); }
    for(let i=0;i<8;i++) box(hd,HX1-HX0,0.1,(HZ1-HZ0)/8-0.03,PLANK[i%3],(HX0+HX1)/2,HY-0.1,HZ0+(i+0.5)*(HZ1-HZ0)/8);
    [[HX0,HZ0,HX1,HZ0],[HX1,HZ0,HX1,HZ1],[HX0,HZ1,HX1,HZ1]].forEach(([a,b,c,d])=>{ const L=Math.hypot(c-a,d-b), ry=Math.atan2(c-a,d-b); box(hd,0.08,0.08,L,POST,(a+c)/2,HY+0.85,(b+d)/2,ry); for(let k=0;k<=4;k++) cyl(hd,0.035,0.035,0.85,POST,a+(c-a)*k/4,HY,b+(d-b)*k/4,4); });
    SURF.push({x0:HX0,z0:HZ0,x1:HX1,z1:HZ1,h:HY});
    OBU.push({x0:HX0,z0:HZ0-0.05,x1:HX1,z1:HZ0+0.08,y0:HY-0.3,y1:HY+1.2},{x0:HX1-0.08,z0:HZ0,x1:HX1+0.05,z1:HZ1,y0:HY-0.3,y1:HY+1.2},{x0:HX0,z0:HZ1-0.08,x1:HX1,z1:HZ1+0.05,y0:HY-0.3,y1:HY+1.2});
    const lz=(HZ0+HZ1)/2; LAD.push({x:HX0+0.05,z:lz,nx:-1,nz:0,lo:G0(HX0-0.7,lz),hi:HY,who:'The Heron Deck ladder'});
    { const lg=new THREE.Group(); lg.position.set(HX0-0.02,0,lz); hd.add(lg); [-0.22,0.22].forEach(o=>cyl(lg,0.035,0.035,HY-G0(HX0-0.7,lz)+0.9,POST,0,G0(HX0-0.7,lz),o,4)); for(let y=G0(HX0-0.7,lz)+0.3;y<HY+0.6;y+=0.3) box(lg,0.05,0.04,0.44,POST,0,y,0); }
    const HLOOK={x:(HX0+HX1)/2+0.3,z:(HZ0+HZ1)/2,y:HY,face:Math.PI*0.5,name:'The Heron Deck',view:'The black mere all round you, still as glass: the houses standing on their stilts, the lamps on the walk, the mist lying on the water — and out past the channel, the knights’ isle.'};
    world.spots.push({x:HLOOK.x,z:HLOOK.z,r:1.0,label:'Look out',who:HLOOK.name,hide:()=>Math.abs(ENGINE.P.y-HY)>0.7,action:()=>{ if(typeof IMMERSE!=='undefined'&&IMMERSE.sitLook) IMMERSE.sitLook(HLOOK); }});
    // ════ THE KNIGHTS' HALL: a watchtower to its east (682..685 × 466..469), joined to the hall by a battlemented wall ════
    const TX0=682, TZ0=466, TX1=685, TZ1=469, tg=Math.min(G0(TX0,TZ0),G0(TX1,TZ0),G0(TX0,TZ1),G0(TX1,TZ1))-0.05, TT=7.0, tw=new THREE.Group(), T=0.45; root.add(tw);
    const course=(x0,z0,x1,z1,t,h,y0,cols)=>{ const L=Math.hypot(x1-x0,z1-z0), n=Math.max(2,Math.round(L/0.5)), ry=Math.atan2(x1-x0,z1-z0)+Math.PI/2; for(let i=0;i<n;i++){ const u=(i+0.5)/n; for(let c=0,y=0;y<h-0.01;c++){ const ch=Math.min(0.45,h-y); box(tw,L/n+0.02,ch,t,(cols||STONE)[(i+c)%3],x0+(x1-x0)*u,y0+y,z0+(z1-z0)*u,ry); y+=ch; } } };
    course(TX0,TZ0+T/2,TX1,TZ0+T/2,T,TT,tg); course(TX1-T/2,TZ0,TX1-T/2,TZ1,T,TT,tg); course(TX0,TZ1-T/2,TX1,TZ1-T/2,T,TT,tg); course(TX0+T/2,TZ0,TX0+T/2,TZ1,T,TT,tg);
    // the battlements: merlons round the top, a gap on the north-west where the stair comes up
    for(let k=0;k<6;k++){ const u=(k+0.5)/6; [[TX0+u*(TX1-TX0),TZ1-T/2],[TX1-T/2,TZ0+u*(TZ1-TZ0)],[TX0+T/2,TZ0+u*(TZ1-TZ0)]].forEach(([x,z])=>{ if(k%2===0) box(tw,0.42,0.6,0.42,STONE[k%3],x,tg+TT,z); }); if(k%2===0&&u>0.5) box(tw,0.42,0.6,0.42,STONE[k%3],TX0+u*(TX1-TX0),tg+TT,TZ0+T/2); }
    box(tw,TX1-TX0-2*T,0.14,TZ1-TZ0-2*T,0x5a4a3a,(TX0+TX1)/2,tg+TT-0.14,(TZ0+TZ1)/2);
    for(let k=0;k<3;k++) box(tw,0.12,0.55,T+0.04,0x1a1a1a,TX0+0.8+k*0.7,tg+2.4+k*1.6,TZ1-T/2);   // arrow slits
    { const pole=cyl(tw,0.03,0.03,1.6,0x5a4a3a,TX1-0.5,tg+TT,TZ1-0.5,5); const fl=box(tw,0.7,0.42,0.02,0x5e2d7e,TX1-0.15,tg+TT+1.05,TZ1-0.5); }
    // the stair round its outside: up the south face west to east, the east face south to north, the north face east to west
    const SW=0.95, stp=(a,b,ya,yb)=>{ const L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(4,Math.round(L/0.32)), alongX=Math.abs(b[0]-a[0])>0.1; for(let i=0;i<n;i++){ const u=(i+0.5)/n, y=ya+(yb-ya)*(i+1)/n; box(tw,alongX?L/n+0.02:SW,y-tg+0.02,alongX?SW:L/n+0.02,DARK[i%3],a[0]+(b[0]-a[0])*u,tg-0.02,a[1]+(b[1]-a[1])*u); } };
    const y1=tg+2.3, y2=tg+4.6, y3=tg+TT-0.1;
    const A1=[TX0-0.2,TZ1+SW/2], B1=[TX1+0.1,TZ1+SW/2]; stp(A1,B1,G0(A1[0],A1[1]),y1); ramp(A1,[TX1+0.3,B1[1]],SW,G0(A1[0],A1[1]),y1,{ground:true});
    box(tw,SW,y1-tg,SW+0.1,DARK[0],TX1+SW/2,tg,TZ1+SW/2); SURF.push({x0:TX1-0.3,z0:TZ1-0.1,x1:TX1+SW,z1:TZ1+SW,h:y1});
    stp([TX1+SW/2,TZ1+0.05],[TX1+SW/2,TZ0-0.05],y1,y2); ramp([TX1+SW/2,TZ1+0.3],[TX1+SW/2,TZ0-0.3],SW,y1,y2);
    box(tw,SW,y2-tg,SW+0.1,DARK[1],TX1+SW/2,tg,TZ0-SW/2); SURF.push({x0:TX1,z0:TZ0-SW,x1:TX1+SW,z1:TZ0+0.1,h:y2});
    stp([TX1+0.05,TZ0-SW/2],[TX0+1.5,TZ0-SW/2],y2,y3); ramp([TX1+0.4,TZ0-SW/2],[TX0+1.2,TZ0-SW/2],SW,y2,y3);
    box(tw,1.9,y3-tg,SW+0.1,DARK[2],TX0+0.55,tg,TZ0-SW/2); SURF.push({x0:TX0-0.4,z0:TZ0-SW,x1:TX0+1.5,z1:TZ0+0.45,h:y3});
    SURF.push({x0:TX0+0.1,z0:TZ0-0.45,x1:TX1-T,z1:TZ1-T,h:tg+TT});
    // the north wall's top is cut down at its west end, where the stair comes in
    OBU.push({x0:TX0+1.5,z0:TZ0-0.05,x1:TX1,z1:TZ0+T,y0:tg+TT-0.3,y1:tg+TT+1.6},{x0:TX1-T,z0:TZ0,x1:TX1,z1:TZ1,y0:tg+TT-0.3,y1:tg+TT+1.6},{x0:TX0,z0:TZ1-T,x1:TX1,z1:TZ1,y0:tg+TT-0.3,y1:tg+TT+1.6},{x0:TX0,z0:TZ0+0.9,x1:TX0+T,z1:TZ1,y0:tg+TT-0.3,y1:tg+TT+1.6});
    OBG.push({x0:TX0,z0:TZ0,x1:TX1,z1:TZ1});
    const TLOOK={x:(TX0+TX1)/2+0.1,z:(TZ0+TZ1)/2+0.2,y:tg+TT,face:Math.PI,name:'The Knights’ watchtower, Shadowmere',view:'The whole mere below you: the town on its stilts, the Lamp Walk round the water, the Heron Deck in the middle — and east, past the channel, the isle where the old knights lie.'};
    world.spots.push({x:TLOOK.x,z:TLOOK.z,r:1.0,label:'Look out',who:TLOOK.name,hide:()=>Math.abs(ENGINE.P.y-TLOOK.y)>0.7,action:()=>{ if(typeof IMMERSE!=='undefined'&&IMMERSE.sitLook) IMMERSE.sitLook(TLOOK); }});
    // the battlemented wall from the hall's east end (x 678) to the tower, with a gate in it
    { const z=468.4, x0=678.0, x1=TX0, gx=680.0, wh=2.4, wg=new THREE.Group(); root.add(wg);
      const piece=(a,b)=>{ const L=b-a, n=Math.max(1,Math.round(L/0.5)); for(let i=0;i<n;i++){ const x=a+(i+0.5)*L/n, g=G0(x,z)-0.05; for(let c=0,y=0;y<wh;c++){ const ch=Math.min(0.45,wh-y); box(wg,L/n+0.02,ch,0.6,STONE[(i+c)%3],x,g+y,z); y+=ch; } if(i%2===0) box(wg,L/n*0.8,0.45,0.6,STONE[i%3],x,g+wh,z); } };
      piece(x0,gx-0.6); piece(gx+0.6,x1); box(wg,1.5,0.4,0.7,STONE[1],gx,G0(gx,z)+2.0,z); [-0.6,0.6].forEach(o=>box(wg,0.1,2.0,0.1,POST,gx+o,G0(gx,z),z+0.3));
      OBG.push({x0:x0,z0:z-0.3,x1:gx-0.6,z1:z+0.3},{x0:gx+0.6,z0:z-0.3,x1:x1,z1:z+0.3}); }
    // ════ FISHING LIFE ════
    // eel traps: wicker cones on stakes in the shallows, by the walk
    [[0.06],[0.18],[0.31],[0.56],[0.69],[0.83]].forEach(([u],k)=>{ const [x,z,y]=along(u), dx=x-CX, dz=z-CZ, d=Math.hypot(dx,dz), ix=x-dx/d*1.4, iz=z-dz/d*1.4, g=new THREE.Group(); g.position.set(ix,WY,iz); g.rotation.y=Math.atan2(dx,dz); root.add(g);
      const c=new THREE.Mesh(new THREE.ConeGeometry(0.22,0.9,8,1,true),mat(0x8a6a3a)); c.material=c.material.clone(); c.material.side=THREE.DoubleSide; c.rotation.x=Math.PI/2; c.position.set(0,0.05,0); g.add(c);
      cyl(g,0.03,0.03,1.2,POST,0,-0.5,0.55,4); const rope=box(g,0.02,0.02,1.2,0x8a7a5a,0,0.25,1.1); rope.rotation.x=-0.3; });
    // the smoke hut and drying racks on the north shore (660..662 × 478..480)
    { const hx=661, hz=479, hg=G0(hx,hz), h=new THREE.Group(); h.position.set(hx,hg,hz); root.add(h);
      box(h,2.0,1.4,1.8,0x4a3e34,0,0,0); const r1=box(h,2.3,0.12,1.2,0x6a6a4a,0,1.65,-0.45); r1.rotation.x=-0.6; const r2=box(h,2.3,0.12,1.2,0x6a6a4a,0,1.65,0.45); r2.rotation.x=0.6;
      box(h,0.6,1.0,0.06,0x2a2420,0,0,0.92); const sm=[]; for(let i=0;i<5;i++){ const s=new THREE.Mesh(new THREE.SphereGeometry(0.25,8,6),new THREE.MeshBasicMaterial({color:0xb0aaa0,transparent:true,opacity:0.4,depthWrite:false})); h.add(s); sm.push(s); }
      anim.push(t=>{ sm.forEach((s,i)=>{ const k=((t*0.18+i/5)%1); s.position.set(0.3+k*0.6,1.9+k*2.2,Math.sin(t+i)*0.2); s.scale.setScalar(0.6+k*1.8); s.material.opacity=0.42*(1-k); }); });
      for(let r=0;r<2;r++){ const x0=-2.6-r*1.4; [-0.9,0.9].forEach(z=>cyl(h,0.04,0.04,1.4,POST,x0,0,z,4)); box(h,0.06,0.06,1.9,POST,x0,1.35,0); for(let k=0;k<6;k++) box(h,0.08,0.42,0.12,0x8a7a5a,x0,0.9,-0.75+k*0.3); }
      OBG.push({x0:hx-1.05,z0:hz-0.95,x1:hx+1.05,z1:hz+0.95}); }
    // a fisher poling his punt round the west basin
    { const pg=new THREE.Group(); root.add(pg); box(pg,0.8,0.18,2.2,0x5a4636,0,0,0); box(pg,0.7,0.06,2.0,0x6a5444,0,0.16,0); const pole=cyl(pg,0.03,0.03,3.4,0x8a6a42,0.3,-1.4,-0.4,5); pole.rotation.x=0.35;
      let pf=null; try{ pf=addPerson(world,pg,'fisher',0,0.2,0.2,'A fisher in his punt',['Eels in the traps, pike in the reeds. The mere feeds us still.','Mind the mist after dark, knight. The lights out there aren’t lamps.'],{rest:0}); }catch(e){}
      if(pf){ pf.still=true; pf.idle=true; if(pf.g){ pf.g.position.set(0,0.18,-0.3); } }
      anim.push(t=>{ const a=t*0.035, x=659+Math.cos(a)*5.2, z=494+Math.sin(a)*1.6, x2=659+Math.cos(a+0.02)*5.2, z2=494+Math.sin(a+0.02)*1.6; pg.position.set(x,WY+0.05+Math.sin(t*1.3)*0.02,z); pg.rotation.y=Math.atan2(x2-x,z2-z); pole.rotation.x=0.35+Math.sin(t*0.9)*0.18; if(pf){ pf.x=x; pf.z=z; } }); }
    // an eel-catcher at the traps on the walk
    { const [x,z,y,ry]=along(0.31); const f=person('fisher',x,z,y,'An eel-catcher',['Up comes the trap, out come the eels, back goes the trap. All day long, and I sing while I do it.','My father set these same stakes. His father too.'],{rest:ry+Math.PI/2}); if(f){ f.still=true; f.idle=true; } }
    // ════ MIST AND WISPS ════
    const mistTex=(()=>{ const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'), gr=x.createRadialGradient(64,64,4,64,64,64); gr.addColorStop(0,'rgba(220,226,232,0.55)'); gr.addColorStop(1,'rgba(220,226,232,0)'); x.fillStyle=gr; x.fillRect(0,0,128,128); return new THREE.CanvasTexture(c); })();
    const MIST=[]; for(let i=0;i<22;i++){ const m=new THREE.Sprite(new THREE.SpriteMaterial({map:mistTex,transparent:true,depthWrite:false,opacity:0.0,color:0xd8dee6})); const s=5+((i*37)%7); m.scale.set(s*1.6,s*0.45,1); root.add(m); MIST.push({m,a:i/22*Math.PI*2,r:0.25+((i*53)%10)/14,sp:0.006+((i*17)%5)*0.002}); }
    const WISP=[]; for(let i=0;i<6;i++){ const w=new THREE.Sprite(new THREE.SpriteMaterial({map:haloTex(),color:0x9fe8d8,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0})); w.scale.set(0.55,0.55,1); root.add(w); WISP.push({w,k:i*1.7}); }
    anim.push(t=>{ const nk=nightK(), f=fdx(), morn=f>0.2&&f<0.34?1-Math.abs(f-0.27)/0.07:0, dens=0.18+0.5*nk+0.35*morn;
      MIST.forEach(o=>{ o.a+=o.sp*0.016; const x=CX+Math.cos(o.a)*RX*o.r, z=CZ+Math.sin(o.a)*RZ*o.r; o.m.position.set(x,WY+0.45,z); o.m.material.opacity=dens*0.55; });
      WISP.forEach(o=>{ const a=t*0.07+o.k, x=CX-4+Math.cos(a)*12+Math.sin(t*0.31+o.k)*3, z=CZ+Math.sin(a*1.3)*5; o.w.position.set(x,WY+0.6+Math.sin(t*1.7+o.k)*0.25,z); o.w.material.opacity=nk*(0.55+0.35*Math.sin(t*3.1+o.k)); }); });
    // ════ walking it all ════
    const RW_=ROOFWALK.attach(world,{box:[CX-RX-2,CZ-RZ-16.5,CX+RX+3,CZ+RZ+2],SURF,RAMP,OBU,OBG,LAD,key:'smUp',ladWho:'A ladder'});
    SM.walk=RW_; SM.pts=pts; SM.WY=WY; SM.heron={x0:HX0,z0:HZ0,x1:HX1,z1:HZ1,y:HY}; SM.tower={x0:TX0,z0:TZ0,x1:TX1,z1:TZ1,top:tg+TT}; SM.lamps=LAMPS; SM.folk=folk;
    if(world.anim) anim.forEach(f=>world.anim.push(f));
  }
  return {attach};
})();
