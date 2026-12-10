// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  DUSTHAVEN (V369) — the desert town rebuilt: houses of one, two and three storeys of mud plaster, terraces stepping back,
//  stairs up the terraces, ladders that climb, wind-catchers, parapets you can lean on; flat roofs you walk, joined by
//  plank bridges and an arch over the road; courtyard houses round a palm and a well; the bazaar a domed hall; cloth
//  over the souk; the camel yard a caravanserai; reeds and tall date palms at the oasis.
//   DUSTHAVEN.draw(b,g,c,kind) — called by world.js for Dusthaven's buildings in place of the old adobe box (true = drawn)
//   DUSTHAVEN.attach(world,WD) — the roofs, bridges, ladders and the town's new ground: wraps ground / canMove
//  The art is drawn square to the world (a counter-turned group inside the building's own turned one), so every roof,
//  stair and bridge is worked out in world tiles.   State: GAME.S.atDh (and atDhY) — the saved spot is up on the roofs.
// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const DUSTHAVEN=(function(){
  const SH=2.0, IN=0.15, SLAB=0.05;
  const COL={wall:0xdcbc8c,wallL:0xe8cc9e,wallD:0xc4a272,turq:0x2a9a9a,turqD:0x1e7a7a,viga:0x6a4a2a,clay:0xb8643a,cream:0xf2e6cc,awn:[0xc8502e,0xe8b84a,0x2a8a8a,0x8a3a6a],
    plank:[0x8a6440,0x7a5634,0x94704a,0x6e4c2e],tile:0x2f8f9a,gold:0xe8c050,stone:0xcbb48a};
  const TINT={dh_inn:0xe2c49a,dh_home1:0xdcbc8c,dh_home2:0xe8d0a8,dh_home3:0xd8b484,dh_home4:0xe0c090,dh_home5:0xe6cca0,dh_home6:0xd4ac7c,dh_home7:0xdec08e,dh_home8:0xe4c89a,dh_bazaar:0xe8d4ae};
  // st: storeys · hi: where the second storey stands (N/S/E/W half, or a quadrant) · h3: the third storey's half of the second
  // wc: a wind-catcher · tent: a canvas on the roof · rugs: rugs on lines · court: a walled yard [x0,y0,x1,y1,gate side]
  // lad: ladders from the street [side, fraction along that wall] · gst: the inn's outdoor stair from the street
  const SPEC={
    dh_inn:{st:2,hi:'E',wc:1,gst:1},
    dh_home1:{st:2,hi:'NE',lad:[['W',0.2]]},
    dh_home2:{st:1,tent:1},
    dh_home3:{st:3,hi:'N',h3:'E',wc:1,court:[275,243,279,247,'W'],lad:[['E',0.8]]},
    dh_home4:{st:2,hi:'E',wc:1,lad:[['N',0.3]]},
    dh_home5:{st:1,rugs:1,court:[301,255,307,258,'W'],lad:[['E',0.5]]},
    dh_home6:{st:3,hi:'N',h3:'W',lad:[['W',0.8]]},
    dh_home7:{st:2,hi:'S',wc:1,lad:[['E',0.3]]},
    dh_home8:{st:1,court:[263,285,268,288,'E'],lad:[['N',0.3]]} };
  const REG={};
  const thetaOf=b=>{ const F=b.face; return !F?0:F.dir==='N'?Math.PI:F.dir==='E'?Math.PI/2:F.dir==='W'?-Math.PI/2:0; };
  const doorSide=b=>{ const F=b.face; return F?F.dir:'S'; };
  // ── the plan of a house, in world tiles: its storeys' rects, its terraces, where its door is ──
  function plan(b){ const sp=SPEC[b.id]; if(!sp) return null; const sw=b._dx!==undefined&&b.face&&(b.face.dir==='E'||b.face.dir==='W'), bw=sw?b.h:b.w, bh=sw?b.w:b.h;   // (world.js hands a house turned east or west over with its w and h swapped)
    const r1=[b.x+IN,b.y+IN,b.x+bw-IN,b.y+bh-IN], W=r1[2]-r1[0], D=r1[3]-r1[1], R=[r1];
    if(sp.st>=2){ const fz=Math.min(0.6,1-1.3/D), fx=Math.min(0.6,1-1.3/W), h=sp.hi; let r=r1.slice();
      if(h.includes('N')) r[3]=r1[1]+D*(h.length>1?0.6:fz); if(h.includes('S')) r[1]=r1[3]-D*(h.length>1?0.6:fz);
      if(h.includes('W')) r[2]=r1[0]+W*(h.length>1?0.6:fx); if(h.includes('E')) r[0]=r1[2]-W*(h.length>1?0.6:fx); R.push(r);
      if(sp.st>=3){ const r2=r, q=r2.slice(), w2=r2[2]-r2[0], d2=r2[3]-r2[1];
        if(sp.h3==='W') q[2]=r2[0]+w2*0.55; else if(sp.h3==='E') q[0]=r2[2]-w2*0.55; else if(sp.h3==='N') q[3]=r2[1]+d2*0.55; else q[1]=r2[3]-d2*0.55; R.push(q); } }
    const ds=doorSide(b), dx=b.door.x+0.5, dz=b.door.y+0.5;
    const door=ds==='S'?{x:dx,z:r1[3],nx:0,nz:1}:ds==='N'?{x:dx,z:r1[1],nx:0,nz:-1}:ds==='E'?{x:r1[2],z:dz,nx:1,nz:0}:{x:r1[0],z:dz,nx:-1,nz:0};
    return {b,sp,R,door,cx:b.x+bw/2,cz:b.y+bh/2}; }
  // ── little builders (all in the counter-turned group q, whose origin is the footprint's centre) ──
  const rr=(g,x0,z0,x1,z1,y0,h,col,P)=>B(x1-x0,h,z1-z0,col,(x0+x1)/2-P.cx,y0,(z0+z1)/2-P.cz,g);
  function block(g,P,r,y0,h,col,foot){ const W=softMat(col); const m=rr(g,r[0],r[1],r[2],r[3],y0,h,col,P); m.material=W;
    if(foot){ const f=rr(g,r[0]-0.08,r[1]-0.08,r[2]+0.08,r[3]+0.08,y0,0.28,COL.wallD,P); f.material=softMat(COL.wallD); }
    [[r[0],r[1]],[r[2],r[1]],[r[0],r[3]],[r[2],r[3]]].forEach(([x,z])=>Cy(0.13,0.16,h,10,softMat(new THREE.Color(col).offsetHSL(0,0,0.04).getHex()),x-P.cx+(x===r[0]?0.05:-0.05),y0,z-P.cz+(z===r[1]?0.05:-0.05),g));
    const s=rr(g,r[0]+0.04,r[1]+0.04,r[2]-0.04,r[3]-0.04,y0+h-0.02,0.07,0xb8986a,P); }
  // a run of parapet along one edge, with gaps [a,b] cut in it (along x for N/S edges, along z for E/W)
  function parapet(g,P,ax,az,bx,bz,y,gaps,col){ const along=Math.abs(bx-ax)>Math.abs(bz-az), s0=along?Math.min(ax,bx):Math.min(az,bz), s1=along?Math.max(ax,bx):Math.max(az,bz);
    const cuts=(gaps||[]).map(q=>[Math.max(s0,q[0]),Math.min(s1,q[1])]).filter(q=>q[1]>q[0]).sort((p,q)=>p[0]-q[0]); let s=s0; const runs=[];
    cuts.forEach(([a,c])=>{ if(a>s) runs.push([s,a]); s=Math.max(s,c); }); if(s<s1) runs.push([s,s1]);
    runs.forEach(([a,c])=>{ if(c-a<0.12) return; const L=c-a, m=(a+c)/2, x=along?m:ax, z=along?az:m;
      const p=B(along?L:0.14,0.34,along?0.14:L,softMat(col),x-P.cx,y,z-P.cz,g); const cap=Cy(0.075,0.075,L,8,softMat(COL.wallL),0,0,0,g); cap.rotation[along?'z':'x']=Math.PI/2; cap.position.set(x-P.cx,y+0.34,z-P.cz); }); }
  function win(g,P,x,y,z,nx,nz){ const ry=nx>0?Math.PI/2:nx<0?-Math.PI/2:nz<0?Math.PI:0; if(typeof _adobeWin==='function') _adobeWin(g,x-P.cx+nx*0.06,y,z-P.cz+nz*0.06,ry); }
  function doorArch(g,P,d){ const ry=d.nx>0?Math.PI/2:d.nx<0?-Math.PI/2:d.nz<0?Math.PI:0, a=group(d.x-P.cx+d.nx*0.07,0,d.z-P.cz+d.nz*0.07,g); a.rotation.y=ry;
    const ar=new THREE.Mesh(new THREE.TorusGeometry(0.46,0.07,6,14,Math.PI),softMat(COL.turq)); ar.position.set(0,1.06,0); a.add(ar); [-0.46,0.46].forEach(q=>B(0.13,1.06,0.1,COL.turq,q,0,0,a));
    const ty=new THREE.Mesh(new THREE.CircleGeometry(0.4,14,0,Math.PI),softMat(COL.turqD)); ty.position.set(0,1.06,-0.01); a.add(ty); B(1.2,0.05,0.5,COL.wallD,0,0,0.25,a); }
  function windCatcher(g,P,x,z,y){ const t=group(x-P.cx,y,z-P.cz,g), W=softMat(COL.wallL); B(0.9,1.7,0.9,COL.wall,0,0,0,t).material=W;
    [[0,0.46,0],[0,-0.46,Math.PI],[0.46,0,Math.PI/2],[-0.46,0,-Math.PI/2]].forEach(([a,c,ry])=>{ for(let i=-1;i<=1;i++){ const s=B(0.16,0.55,0.04,0x2a221a,0,1.0,0,t); s.position.set(a+(c?i*0.24:0)*(a?0:1),1.0+0.27,c+(a?i*0.24:0)); s.rotation.y=ry; } });
    B(1.06,0.1,1.06,COL.wallD,0,1.7,0,t); B(0.7,0.12,0.7,COL.wallL,0,1.8,0,t); return t; }
  function jar(g,x,y,z,s,col){ const j=Sp(0.16*s,softMat(col||COL.clay),x,y+0.16*s,z,g,10,8); j.scale.y=1.15; Cy(0.07*s,0.09*s,0.08*s,8,softMat(col||COL.clay),x,y+0.32*s,z,g); }
  function canopy(g,cx,cz,y,w,d,col){ [-1,1].forEach(a=>[-1,1].forEach(c=>Cy(0.035,0.035,0.95,5,COL.viga,cx+a*(w/2-0.05),y,cz+c*(d/2-0.05),g))); const t=B(w+0.1,0.04,d+0.1,col,cx,y+0.95,cz,g); return t; }
  // ── a Dusthaven house ──
  function drawHouse(b,g,c){ const P=plan(b); if(!P) return false; const q=group(0,0,0,g); q.rotation.y=-thetaOf(b); const sp=P.sp, col=TINT[b.id]||COL.wall, R=P.R;
    REG[b.id]={b,g,P}; P.links=[];   // the roofs' gaps (where ladders, stairs and bridges come on) are cut when attach() knows them; the walls go up now
    R.forEach((r,k)=>block(q,P,r,k*SH,SH,col,k===0));
    // windows on every face of every storey that looks out (not where the door is, not behind the storey above's wall)
    R.forEach((r,k)=>{ const y=k*SH+0.72; [['S',0,1],['N',0,-1],['E',1,0],['W',-1,0]].forEach(([s,nx,nz])=>{ const L=nz?r[2]-r[0]:r[3]-r[1]; const n=Math.max(1,Math.floor(L/1.6));
      for(let i=0;i<n;i++){ const u=(i+0.5)/n, x=nz?r[0]+u*(r[2]-r[0]):(nx>0?r[2]:r[0]), z=nz?(nz>0?r[3]:r[1]):r[1]+u*(r[3]-r[1]);
        if(k===0&&Math.hypot(x-P.door.x,z-P.door.z)<0.9) continue; if(k===0&&s===doorSide(b)&&Math.hypot(x-P.door.x,z-P.door.z)<1.3) continue;
        if(k>0){ const lo=R[k-1]; const out=nz?(nz>0?Math.abs(r[3]-lo[3])<0.01:Math.abs(r[1]-lo[1])<0.01):(nx>0?Math.abs(r[2]-lo[2])<0.01:Math.abs(r[0]-lo[0])<0.01); if(!out&&L<1.2) continue; }
        win(q,P,x,y,z,nx,nz); } }); });
    doorArch(q,P,P.door);
    // vigas: the roof beams poking out under every roof, along its two long sides
    R.forEach((r,k)=>{ const yv=k*SH+SH-0.18, longX=(r[2]-r[0])>=(r[3]-r[1]); if(longX) for(let x=r[0]+0.35;x<r[2]-0.2;x+=0.55) [r[1],r[3]].forEach(z=>{ const v=Cy(0.055,0.055,0.38,7,softMat(COL.viga),x-P.cx,0,z-P.cz+(z===r[1]?-0.12:0.12),q); v.rotation.x=Math.PI/2; v.position.y=yv; });
      else for(let z=r[1]+0.35;z<r[3]-0.2;z+=0.55) [r[0],r[2]].forEach(x=>{ const v=Cy(0.055,0.055,0.38,7,softMat(COL.viga),x-P.cx+(x===r[0]?-0.12:0.12),0,z-P.cz,q); v.rotation.z=Math.PI/2; v.position.y=yv; }); });
    // an awning and jars by the door
    { const d=P.door, ry=d.nx>0?Math.PI/2:d.nx<0?-Math.PI/2:d.nz<0?Math.PI:0; const a=group(d.x-P.cx,0,d.z-P.cz,q); a.rotation.y=ry; if(typeof _awning==='function') _awning(a,0,1.55,0.02,1.3,0.7,(b.x+b.y)%4); jar(a,0.85,0,0.35,1); jar(a,1.08,0,0.25,0.7,0x9a5a34); }
    const top=R[R.length-1], topY=R.length*SH;
    if(sp.wc){ const x=top[0]+0.6, z=top[1]+0.6; windCatcher(q,P,x,z,topY); P.wc={x0:x-0.5,z0:z-0.5,x1:x+0.5,z1:z+0.5,k:R.length}; }
    if(sp.tent){ const x0=top[0]+0.3, z0=top[1]+0.3, x1=x0+2.2, z1=z0+1.5, cx=(x0+x1)/2-P.cx, cz=(z0+z1)/2-P.cz, y=topY;
      [[x0,z0],[x1,z0],[x0,z1],[x1,z1]].forEach(([x,z])=>Cy(0.035,0.035,1.7,5,COL.viga,x-P.cx,y,z-P.cz,q)); Cy(0.045,0.045,2.2,5,COL.viga,cx,y,cz,q);
      [-1,1].forEach(s=>{ const cl=B(2.4,0.04,0.95,s>0?COL.cream:COL.awn[0],cx,0,cz+s*0.42,q); cl.position.y=y+1.95; cl.rotation.x=s*0.5; });
      for(let i=0;i<2;i++){ const rg=B(0.9,0.06,0.6,COL.awn[(i+1)%4],cx-0.5+i*1.0,y+0.01,cz,q); } }
    if(sp.rugs){ const y=topY, z=top[1]+0.9; [top[0]+0.4,top[2]-0.4].forEach(x=>Cy(0.03,0.03,1.6,5,COL.viga,x-P.cx,y,z-P.cz,q)); const L=top[2]-top[0]-0.8;
      for(let i=0;i<3;i++){ const rg=B(L/3-0.12,0.75,0.03,COL.awn[(i+b.x)%4],top[0]+0.4+(i+0.5)*L/3-P.cx,y+0.78,z-P.cz,q); for(let j=0;j<3;j++) B(L/3-0.12,0.05,0.035,COL.cream,top[0]+0.4+(i+0.5)*L/3-P.cx,y+0.9+j*0.2,z-P.cz,q); } }
    // a little life up top: jars, a bench, a pot of herbs
    { const y=topY, x=top[2]-0.5, z=top[3]-0.5; jar(q,x-P.cx,y,z-P.cz,0.8); jar(q,x-0.3-P.cx,y,z-P.cz,0.6,0x9a5a34); }
    if(R.length>1){ const r=R[0], y=SH; const x=r[2]-0.45, z=r[3]-0.45; if(!(x>R[1][0]&&x<R[1][2]&&z>R[1][1]&&z<R[1][3])){ B(0.9,0.36,0.34,COL.viga,x-0.3-P.cx,y,z-P.cz,q); const pot=Cy(0.14,0.11,0.22,8,COL.clay,x-P.cx-0.1,y+0.36,z-P.cz,q); Sp(0.16,0x5a8a3a,x-P.cx-0.1,y+0.66,z-P.cz,q,7,5); } }
    return true; }
  // ── the bazaar: a domed hall — four corner turrets with little domes, a great dome on its drum, an arcade along the front ──
  function drawBazaar(b,g,c){ const q=group(0,0,0,g); q.rotation.y=-thetaOf(b); const P={cx:b.x+b.w/2,cz:b.y+b.h/2}, r=[b.x+IN,b.y+IN,b.x+b.w-IN,b.y+b.h-IN], col=TINT[b.id], H=3.1, W=softMat(col);
    REG[b.id]={b,g,P:{b,R:[r],cx:P.cx,cz:P.cz,bazaar:1}};
    rr(q,r[0],r[1],r[2],r[3],0,H,col,P).material=W; rr(q,r[0]-0.08,r[1]-0.08,r[2]+0.08,r[3]+0.08,0,0.3,COL.wallD,P).material=softMat(COL.wallD);
    rr(q,r[0]-0.02,r[3]-0.02,r[2]+0.02,r[3]+0.02,H-0.5,0.22,COL.tile,P).material=softMat(COL.tile);
    // the turrets
    [[r[0],r[1]],[r[2],r[1]],[r[0],r[3]],[r[2],r[3]]].forEach(([x,z])=>{ const t=Cy(0.42,0.46,H+0.9,12,softMat(COL.wallL),x-P.cx,0,z-P.cz,q); const dm=new THREE.Mesh(new THREE.SphereGeometry(0.44,12,8,0,Math.PI*2,0,Math.PI/2),softMat(COL.tile)); dm.position.set(x-P.cx,H+0.9,z-P.cz); q.add(dm); Sp(0.06,COL.gold,x-P.cx,H+1.38,z-P.cz,q,6,5); });
    // the great dome on its drum, ribbed, with a gilt finial
    const dr=Math.min(r[2]-r[0],r[3]-r[1])*0.42, cy=H; Cy(dr+0.1,dr+0.1,0.55,20,softMat(COL.wallL),0,cy,-0.1,q);
    for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; B(0.16,0.34,0.06,0x2a221a,Math.cos(a)*(dr+0.11),cy+0.1,-0.1+Math.sin(a)*(dr+0.11),q).rotation.y=-a+Math.PI/2; }
    const dm=new THREE.Mesh(new THREE.SphereGeometry(dr+0.06,24,14,0,Math.PI*2,0,Math.PI/2),softMat(0x3a8a92)); dm.scale.y=1.18; dm.position.set(0,cy+0.55,-0.1); q.add(dm);
    for(let i=0;i<12;i++){ const a=i/12*Math.PI*2, rib=new THREE.Mesh(new THREE.TorusGeometry(dr+0.07,0.03,4,16,Math.PI/2),softMat(COL.gold)); rib.position.set(0,cy+0.55,-0.1); rib.rotation.set(0,a,Math.PI/2); rib.scale.y=1.18; q.add(rib); }
    Sp(0.12,COL.gold,0,cy+0.55+(dr+0.06)*1.18+0.08,-0.1,q,8,6); B(0.04,0.42,0.04,COL.gold,0,cy+0.55+(dr+0.06)*1.18,-0.1,q);
    // the arcade along the front (door side): pointed arches on columns, a tiled band over them
    const ds=doorSide(b); if(ds==='S'){ const z=r[3]+0.55, n=4; for(let i=0;i<=n;i++){ const x=r[0]+0.25+i*(r[2]-r[0]-0.5)/n; Cy(0.09,0.11,1.95,8,softMat(COL.cream),x-P.cx,0,z-P.cz,q); Sp(0.13,softMat(COL.cream),x-P.cx,1.95,z-P.cz,q,8,6); }
      rr(q,r[0]+0.1,r[3],r[2]-0.1,z+0.12,2.0,0.32,col,P).material=W; rr(q,r[0]+0.1,z+0.1,r[2]-0.1,z+0.14,2.06,0.16,COL.tile,P).material=softMat(COL.tile);
      for(let i=0;i<n;i++){ const x=r[0]+0.25+(i+0.5)*(r[2]-r[0]-0.5)/n, ar=new THREE.Mesh(new THREE.TorusGeometry((r[2]-r[0]-0.5)/n/2-0.05,0.06,5,12,Math.PI),softMat(COL.cream)); ar.position.set(x-P.cx,1.62,z-P.cz); ar.scale.y=1.3; q.add(ar); } }
    // windows high up, and lanterns
    [['E',1,0],['W',-1,0],['N',0,-1]].forEach(([s,nx,nz])=>{ const n=2; for(let i=0;i<n;i++){ const u=(i+0.5)/n, x=nz?r[0]+u*(r[2]-r[0]):(nx>0?r[2]:r[0]), z=nz?r[1]:r[1]+u*(r[3]-r[1]); win(q,P,x,1.9,z,nx,nz); } });
    return true; }
  function draw(b,g,c,kind){ try{ if(!b||!b.id||!/^dh_/.test(b.id)||b.x<200) return false; if(b.id==='dh_bazaar') return drawBazaar(b,g,c); return drawHouse(b,g,c); }catch(e){ console.warn('dusthaven draw',b&&b.id,e); return false; } }

  // ═══════════════ the town: roofs to walk, and its new ground ═══════════════
  function attach(world,WD){ try{ attach0(world,WD); }catch(e){ console.warn('dusthaven',e); } }
  function attach0(world,WD){ if(!world||!world.scene||world.dusthaven) return;
    // every house's plan from the town's own data (the houses themselves are drawn as you come near; their height is the ground at the door)
    (WD.buildings||[]).forEach(b=>{ if(!/^dh_/.test(b.id)||b.x<200||!(SPEC[b.id]||b.id==='dh_bazaar')) return; const have=REG[b.id];
      const P=have?have.P:b.id==='dh_bazaar'?{b,R:[[b.x+IN,b.y+IN,b.x+b.w-IN,b.y+b.h-IN]],cx:b.x+b.w/2,cz:b.y+b.h/2,bazaar:1}:plan(b); if(!P) return;
      REG[b.id]={b,g:have&&have.g,P,base:have&&have.g?have.g.position.y:world.ground(b.door.x+0.5,b.door.y+0.5)+0.02}; });
    if(!Object.keys(REG).length) return; const scene=world.scene, P=ENGINE.P, G0=world.ground, M0=world.canMove;
    let up=false, climb=null;
    const SURF=[], RAMP=[], OBU=[], OBG=[], LAD=[], ROOFG=group(0,0,0,scene), GROUNDG=group(0,0,0,scene);
    const hy=id=>REG[id]&&REG[id].g?REG[id].g.position.y:0;
    // the roofs: every storey's top is a floor; the storey above it stands on it as a wall
    Object.values(REG).forEach(({b,P:pl,base})=>{ if(pl.bazaar){ OBU.push({x0:pl.R[0][0],z0:pl.R[0][1],x1:pl.R[0][2],z1:pl.R[0][3],y0:-99,y1:99}); return; } pl.base=base; pl.tops=[];
      pl.R.forEach((r,k)=>{ const h=base+(k+1)*SH+SLAB; pl.tops.push(h); SURF.push({x0:r[0],z0:r[1],x1:r[2],z1:r[3],h,id:b.id,k}); if(k>0) OBU.push({x0:r[0],z0:r[1],x1:r[2],z1:r[3],y0:base+k*SH+SLAB-0.05,y1:h-0.3}); });
      if(pl.wc) OBU.push({x0:pl.wc.x0,z0:pl.wc.z0,x1:pl.wc.x1,z1:pl.wc.z1,y0:base+pl.wc.k*SH,y1:base+pl.wc.k*SH+1.8}); });
    const inR=(r,x,z,m)=>x>=r.x0+m&&x<=r.x1-m&&z>=r.z0+m&&z<=r.z1-m;
    const ramp=(a,b,w,ya,yb,kind,extra)=>{ const r=Object.assign({a,b,w,ya,yb,kind,dx:b[0]-a[0],dz:b[1]-a[1]},extra||{}); r.L=Math.hypot(r.dx,r.dz); r.sag=kind==='plank'?Math.min(0.18,r.L*0.03):0; RAMP.push(r); return r; };
    const rY=(r,u)=>r.ya+(r.yb-r.ya)*u-r.sag*Math.sin(Math.PI*u);
    const onR=(r,x,z,m)=>{ const u=((x-r.a[0])*r.dx+(z-r.a[1])*r.dz)/(r.L*r.L); if(u<-0.02||u>1.02) return -1; const px=r.a[0]+r.dx*u, pz=r.a[1]+r.dz*u; return Math.hypot(x-px,z-pz)<=r.w/2-(m||0)?Math.max(0,Math.min(1,u)):-1; };
    const surf=(x,z,y,md,mb)=>{ let best=null, bd=1e9, wb=null, wd=1e9; for(const s of SURF) if(inR(s,x,z,md||0)){ const e=Math.abs(s.h-y); if(e<bd){ bd=e; best={h:s.h,s}; } }
      for(const r of RAMP){ const u=onR(r,x,z,mb||0); if(u<0) continue; const h=rY(r,u), e=Math.abs(h-y); if(e<bd){ bd=e; best={h,r,u}; } if(e<0.7&&e<wd){ wd=e; wb={h,r,u}; } } return wb||best; };
    const tops=id=>REG[id].P.tops, R_=id=>REG[id].P.R;
    // where things come onto a roof: the gaps to cut in its parapet  { id, k, side, a, b }
    const GAPS=[]; const gapAt=(id,k,side,c,half)=>GAPS.push({id,k,side,a:c-half,b:c+half});
    const edgeOf=(r,side)=>side==='N'?r[1]:side==='S'?r[3]:side==='W'?r[0]:r[2];
    // ── the stairs up the terraces: from a storey's roof to the next, against the face of the one above, rising into it ──
    Object.values(REG).forEach(({b,P:pl})=>{ if(pl.bazaar) return; const R=pl.R; for(let k=1;k<R.length;k++){ const lo=R[k-1], hi=R[k];
        if(k===2){ // the top storey: a ladder up its side from the roof below
          const sides=[['W',hi[0]-lo[0]],['E',lo[2]-hi[2]],['N',hi[1]-lo[1]],['S',lo[3]-hi[3]]].filter(s=>s[1]>1.25).sort((p,q)=>q[1]-p[1]); if(!sides.length) continue; const side=sides[0][0];
          const along=side==='N'||side==='S', c=along?(hi[0]+hi[2])/2:(hi[1]+hi[3])/2, e=edgeOf(hi,side), nx=side==='E'?1:side==='W'?-1:0, nz=side==='S'?1:side==='N'?-1:0;
          const L={x:along?c:e,z:along?e:c,nx,nz,lo:tops(b.id)[1],hi:tops(b.id)[2],loUp:true,id:b.id,k:2,side}; LAD.push(L); gapAt(b.id,3,side,c,0.45); continue; }
        // which face of the storey above looks over the most terrace?
        const cand=[['S',lo[3]-hi[3]],['N',hi[1]-lo[1]],['E',lo[2]-hi[2]],['W',hi[0]-lo[0]]].filter(s=>s[1]>1.0).sort((p,q)=>q[1]-p[1]); if(!cand.length) continue; const [side,room]=cand[0];
        const nx=side==='E'?1:side==='W'?-1:0, nz=side==='S'?1:side==='N'?-1:0, along=!nx, run=Math.min(room-0.25,2.3), e=edgeOf(hi,side);
        const span=along?[hi[0],hi[2]]:[hi[1],hi[3]], c=span[0]+(span[1]-span[0])*(pl.sp.stairAt!==undefined?pl.sp.stairAt:0.72);
        const foot=along?[c,e+nz*run]:[e+nx*run,c], topP=along?[c,e-nz*0.35]:[e-nx*0.35,c];
        const r=ramp(foot,topP,0.8,tops(b.id)[k-1],tops(b.id)[k],'stair',{id:b.id,k}); r.adobe=1; gapAt(b.id,k+1,side,c,0.42); } });
    // ── ladders from the street up a wall to the first roof ──
    Object.values(REG).forEach(({b,P:pl})=>{ (pl.sp&&pl.sp.lad||[]).forEach(([side,f])=>{ const r=pl.R[0], along=side==='N'||side==='S', c=along?r[0]+(r[2]-r[0])*f:r[1]+(r[3]-r[1])*f, e=edgeOf(r,side), nx=side==='E'?1:side==='W'?-1:0, nz=side==='S'?1:side==='N'?-1:0;
      const gx=along?c:e+nx*1.0, gz=along?e+nz*1.0:c; LAD.push({x:along?c:e,z:along?e:c,nx,nz,lo:G0(gx,gz),hi:tops(b.id)[0],loUp:false,id:b.id,k:1,side}); gapAt(b.id,1,side,c,0.45); }); });
    // ── the inn's stair from the street: along its north wall, then a step across onto the roof ──
    if(REG.dh_inn){ const pl=REG.dh_inn.P, r=pl.R[0], z=r[1]-0.48, y1=tops('dh_inn')[0], x1=r[0]+0.5, xf=Math.min(r[2]-0.1,x1+Math.max(2.4,(y1-G0(r[2],z))/0.55));
      ramp([xf,z],[x1,z],0.85,G0(xf,z),y1,'stair',{ground:1,adobe:1,id:'dh_inn',outside:1}); ramp([x1,z],[x1,r[1]+0.55],0.85,y1,y1,'stair',{landing:1,adobe:1,id:'dh_inn'}); gapAt('dh_inn',1,'N',x1,0.45);
      // the stair's mass under its upper half stands in the way on the street
      OBG.push({x0:x1-0.45,z0:z-0.45,x1:x1+(xf-x1)*0.55,z1:z+0.45}); }
    // ── bridges between neighbouring roofs at the first storey, and the arch over the south road ──
    const plankLink=(idA,sideA,idB,sideB,c,w)=>{ const ra=R_(idA)[0], rb=R_(idB)[0], along=sideA==='N'||sideA==='S';
      const a=along?[c,edgeOf(ra,sideA)-(sideA==='S'?0.4:-0.4)]:[edgeOf(ra,sideA)-(sideA==='E'?0.4:-0.4),c], bb=along?[c,edgeOf(rb,sideB)-(sideB==='S'?0.4:-0.4)]:[edgeOf(rb,sideB)-(sideB==='E'?0.4:-0.4),c];
      ramp(a,bb,w||1.0,tops(idA)[0],tops(idB)[0],'plank',{ends:[idA,idB]}); gapAt(idA,1,sideA,c,(w||1)/2); gapAt(idB,1,sideB,c,(w||1)/2); };
    if(REG.dh_home6&&REG.dh_home3) plankLink('dh_home6','E','dh_home3','W',250.1,1.0);
    if(REG.dh_home8&&REG.dh_home1) plankLink('dh_home8','E','dh_home1','W',283.75,1.0);
    if(REG.dh_home2&&REG.dh_home7) plankLink('dh_home2','E','dh_home7','W',282.85,1.0);
    let ARCH=null;
    if(REG.dh_home1&&REG.dh_home2){ const zc=284.38, w=0.95, ra=R_('dh_home1')[0], rb=R_('dh_home2')[0], ya=tops('dh_home1')[0], yb=tops('dh_home2')[0];
      const p1=[279.4,280.8], p2=[285.2,286.6], yp1=ya+(yb-ya)*0.25, yp2=ya+(yb-ya)*0.75;
      ramp([ra[2]-0.4,zc],[p1[0]+0.3,zc],w,ya,yp1,'plank',{ends:['dh_home1']}); ramp([p1[0]+0.3,zc],[p2[1]-0.3,zc],w,yp1,yp2,'arch'); ramp([p2[1]-0.3,zc],[rb[0]+0.4,zc],w,yp2,yb,'plank',{ends:['dh_home2']});
      gapAt('dh_home1',1,'E',zc,w/2); gapAt('dh_home2',1,'W',zc,w/2); ARCH={p1,p2,zc,w,yp1,yp2};
      [p1,p2].forEach(p=>OBG.push({x0:p[0],z0:zc-0.7,x1:p[1],z1:zc+0.7})); }
    // ── now the parapets round every roof, with their gaps cut ──
    Object.values(REG).forEach(({b,P:pl})=>{ if(pl.bazaar) return; const q=group(pl.cx,pl.base,pl.cz,ROOFG), PP={cx:0,cz:0}, col=TINT[b.id]||COL.wall;
      pl.R.forEach((r,k)=>{ const y=(k+1)*SH, upper=pl.R[k+1], gp=s=>GAPS.filter(q=>q.id===b.id&&q.k===k+1&&q.side===s).map(q=>[q.a,q.b]);
        const cover=(s)=>{ if(!upper) return []; const e=edgeOf(r,s), ue=edgeOf(upper,s); if(Math.abs(e-ue)>0.01) return []; return [(s==='N'||s==='S')?[upper[0],upper[2]]:[upper[1],upper[3]]]; };
        const L=(x)=>x-pl.cx, Z=(z)=>z-pl.cz;
        parapet(q,PP,L(r[0]),Z(r[1]),L(r[2]),Z(r[1]),y,gp('N').concat(cover('N')).map(([a,c])=>[a-pl.cx,c-pl.cx]),col);
        parapet(q,PP,L(r[0]),Z(r[3]),L(r[2]),Z(r[3]),y,gp('S').concat(cover('S')).map(([a,c])=>[a-pl.cx,c-pl.cx]),col);
        parapet(q,PP,L(r[0]),Z(r[1]),L(r[0]),Z(r[3]),y,gp('W').concat(cover('W')).map(([a,c])=>[a-pl.cz,c-pl.cz]),col);
        parapet(q,PP,L(r[2]),Z(r[1]),L(r[2]),Z(r[3]),y,gp('E').concat(cover('E')).map(([a,c])=>[a-pl.cz,c-pl.cz]),col); }); });
    // ── the stairs and bridges drawn ──
    RAMP.forEach((r,ri)=>{ const g=group(0,0,0,ROOFG), ry=-Math.atan2(r.dz,r.dx), nx=-r.dz/r.L, nz=r.dx/r.L;
      if(r.kind==='stair'){ const rise=Math.abs(r.yb-r.ya), steps=r.landing?1:Math.max(2,Math.round(rise/0.24)), col=r.id?TINT[r.id]:COL.wall;
        for(let i=0;i<steps;i++){ const u=(i+0.5)/steps, x=r.a[0]+r.dx*u, z=r.a[1]+r.dz*u, t=r.ya+(r.yb-r.ya)*(r.landing?0:(i+1)/steps), bot=r.outside?G0(x,z)-0.05:Math.min(r.ya,r.yb)-0.05;
          const m=B(r.L/steps+0.03,Math.max(0.12,t-bot),r.w,col,x,bot,z,g); m.rotation.y=ry; m.material=softMat(col); }
        if(!r.landing){ // a low cheek wall on the open side
          const ox=nx, oz=nz, k=Math.max(2,Math.round(r.L/0.5)); for(let i=0;i<k;i++){ const u=(i+0.5)/k, x=r.a[0]+r.dx*u+ox*(r.w/2-0.06), z=r.a[1]+r.dz*u+oz*(r.w/2-0.06), t=r.ya+(r.yb-r.ya)*u; const m=B(r.L/k+0.02,0.3,0.12,softMat(COL.wallL),x,t,z,g); m.rotation.y=ry; } } }
      else if(r.kind==='plank'){ const n=Math.max(3,Math.round(r.L/0.3));
        for(let i=0;i<n;i++){ const u=(i+0.5)/n, x=r.a[0]+r.dx*u, z=r.a[1]+r.dz*u, y=rY(r,u); const m=B(0.26,0.07,r.w,COL.plank[i%4],x,y-0.07,z,g); m.rotation.y=ry; }
        [-1,1].forEach(sd=>{ const pts=[]; for(let i=0;i<=10;i++){ const u=i/10; pts.push(new THREE.Vector3(r.a[0]+r.dx*u+nx*sd*(r.w/2-0.04),rY(r,u)+0.85,r.a[1]+r.dz*u+nz*sd*(r.w/2-0.04))); } g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),12,0.03,4,false),mt(0xb09868)));
          for(let i=0;i<=4;i++){ const u=i/4, y=rY(r,u); Cy(0.03,0.03,0.85,4,COL.viga,r.a[0]+r.dx*u+nx*sd*(r.w/2-0.04),y-0.05,r.a[1]+r.dz*u+nz*sd*(r.w/2-0.04),g); } }); }
      shade(g); });
    // the arch over the road: two piers, an arched span between them, a walk along its top with a parapet each side
    if(ARCH){ const g=group(0,0,0,ROOFG), A=ARCH, col=0xd8b688;
      [[A.p1,A.yp1],[A.p2,A.yp2]].forEach(([p,y])=>{ const gy=G0((p[0]+p[1])/2,A.zc); B(p[1]-p[0],y-gy+0.02,1.4,softMat(col),(p[0]+p[1])/2,gy-0.1,A.zc,g); B(p[1]-p[0]+0.16,0.28,1.56,softMat(COL.wallD),(p[0]+p[1])/2,gy-0.1,A.zc,g);
        Sp(0.09,glow(0xffcf6a),(p[0]+p[1])/2,y+0.7,A.zc+0.62,g,8,6); B(0.05,0.32,0.05,0x2a2622,(p[0]+p[1])/2,y+0.7,A.zc+0.62,g); });
      const S=A.p2[0]-A.p1[1], gy=Math.min(G0(A.p1[1],A.zc),G0(A.p2[0],A.zc)), topY=Math.min(A.yp1,A.yp2)-gy, sh=new THREE.Shape();
      sh.moveTo(-S/2-0.02,0); sh.lineTo(-S/2-0.02,topY); sh.lineTo(S/2+0.02,topY+(A.yp2-A.yp1)); sh.lineTo(S/2+0.02,0); sh.lineTo(S/2,0);
      const hole=new THREE.Path(); hole.moveTo(-S/2,0); hole.lineTo(-S/2,1.05); hole.absellipse(0,1.05,S/2,Math.max(0.3,topY-1.05-0.32),Math.PI,0,true); hole.lineTo(S/2,0); hole.lineTo(-S/2,0); sh.holes.push(hole);
      const ag=new THREE.ExtrudeGeometry(sh,{depth:A.w+0.2,bevelEnabled:false}); ag.translate(0,0,-(A.w+0.2)/2); const am=new THREE.Mesh(ag,softMat(col)); am.position.set((A.p1[1]+A.p2[0])/2,gy,A.zc); g.add(am);
      const tr=new THREE.Mesh(new THREE.TorusGeometry(S/2,0.07,6,18,Math.PI),softMat(COL.turq)); tr.scale.y=Math.max(0.3,topY-1.05-0.32)/(S/2); tr.position.set((A.p1[1]+A.p2[0])/2,gy+1.05,A.zc+A.w/2+0.11); g.add(tr);
      [-1,1].forEach(sd=>{ const L=A.p2[1]-A.p1[0]; const p=B(L,0.34,0.12,softMat(col),(A.p1[0]+A.p2[1])/2,(A.yp1+A.yp2)/2,A.zc+sd*(A.w/2+0.04),g); p.rotation.z=Math.atan2(A.yp2-A.yp1,A.p2[1]-A.p1[0]); });
      shade(g); }
    mergeStatic(ROOFG);
    // ═══ the town's ground ═══
    const gpos=(x,z)=>G0(x,z);
    // courtyards: a wall round a yard behind or beside the house, a gate in it, a palm, a well, a bench and pots
    const palm=(g,x,z,s,tall)=>{ const y=gpos(x,z), H=(tall?5.2:3.4)*s, n=7, bend=0.35*s; let px=x, pz=z, py=y; const a=hsh(x,z)*6.28;
      for(let i=0;i<n;i++){ const u=(i+0.5)/n, nx2=x+Math.cos(a)*bend*u*u, nz2=z+Math.sin(a)*bend*u*u, ny=y+H*(i+1)/n; const seg=Cy(0.13*s*(1-u*0.3),0.15*s*(1-u*0.3),H/n+0.02,7,softMat(i%2?0x8a6a44:0x7a5a38),0,0,0,g);
        seg.position.set((px+nx2)/2,(py+ny)/2,(pz+nz2)/2); seg.lookAt(nx2,ny,nz2); seg.rotateX(Math.PI/2); px=nx2; pz=nz2; py=ny; }
      for(let i=0;i<8;i++){ const fa=i/8*6.28+a, fr=new THREE.Mesh(new THREE.ConeGeometry(0.22*s,1.9*s,4),softMat(i%2?0x4f8a3a:0x5e9a44)); fr.scale.z=0.18; fr.position.set(px+Math.cos(fa)*0.8*s,py-0.15*s,pz+Math.sin(fa)*0.8*s); fr.rotation.set(0,-fa,0); fr.rotateZ(-Math.PI/2-0.45); g.add(fr); }
      for(let i=0;i<5;i++){ const fa=i/5*6.28; Sp(0.13*s,softMat(0xc8782a),px+Math.cos(fa)*0.2*s,py-0.25*s,pz+Math.sin(fa)*0.2*s,g,6,5); }
      OBG.push({x0:x-0.2,z0:z-0.2,x1:x+0.2,z1:z+0.2}); };
    const well=(g,x,z)=>{ const y=gpos(x,z); Cy(0.55,0.6,0.6,14,softMat(COL.stone),x,y,z,g); Cy(0.45,0.45,0.62,14,0x2a4a5a,x,y+0.02,z,g); [-1,1].forEach(s=>Cy(0.05,0.05,1.3,5,COL.viga,x+s*0.5,y+0.5,z,g)); const bar=Cy(0.04,0.04,1.1,5,COL.viga,x,y+1.7,z,g); bar.rotation.z=Math.PI/2; Cy(0.12,0.1,0.18,8,COL.clay,x,y+1.0,z,g);
      OBG.push({x0:x-0.62,z0:z-0.62,x1:x+0.62,z1:z+0.62}); };
    Object.values(REG).forEach(({b,P:pl})=>{ const C=pl.sp&&pl.sp.court; if(!C) return; const [x0,z0,x1,z1,gate]=C, g=group(0,0,0,GROUNDG), col=TINT[b.id]||COL.wall, H=1.45, T=0.22;
      const fp=[b.x,b.y,b.x+b.w,b.y+b.h], touches=s=>s==='N'?Math.abs(z0-fp[3])<0.01:s==='S'?Math.abs(z1-fp[1])<0.01:s==='W'?Math.abs(x0-fp[2])<0.01:Math.abs(x1-fp[0])<0.01;
      const wall=(ax,az,bx,bz,side)=>{ if(touches(side)) return; const along=Math.abs(bx-ax)>0.01, L=along?bx-ax:bz-az, segs=[]; let s=0;
        if(side===gate){ const m=L/2; segs.push([0,m-0.65],[m+0.65,L]); } else segs.push([0,L]);
        segs.forEach(([a,c])=>{ if(c-a<0.05) return; const mx=along?ax+(a+c)/2:ax, mz=along?az:az+(a+c)/2, y=gpos(mx,mz)-0.05; const m=B(along?c-a:T,H,along?T:c-a,softMat(col),mx,y,mz,g);
          const cap=Cy(0.12,0.12,c-a,8,softMat(COL.wallL),0,0,0,g); cap.rotation[along?'z':'x']=Math.PI/2; cap.position.set(mx,y+H,mz);
          OBG.push({x0:mx-(along?(c-a)/2:T/2+0.02),z0:mz-(along?T/2+0.02:(c-a)/2),x1:mx+(along?(c-a)/2:T/2+0.02),z1:mz+(along?T/2+0.02:(c-a)/2)}); });
        if(side===gate){ const m=L/2, gx=along?ax+m:ax, gz=along?az:az+m, y=gpos(gx,gz); const ar=new THREE.Mesh(new THREE.TorusGeometry(0.66,0.1,6,14,Math.PI),softMat(col)); ar.position.set(gx,y+H,gz); if(!along) ar.rotation.y=Math.PI/2; g.add(ar);
          [-1,1].forEach(sd=>Cy(0.14,0.16,H+0.25,8,softMat(COL.wallL),gx+(along?sd*0.66:0),y-0.05,gz+(along?0:sd*0.66),g)); } };
      wall(x0+0.11,z0+0.11,x1-0.11,z0+0.11,'N'); wall(x0+0.11,z1-0.11,x1-0.11,z1-0.11,'S'); wall(x0+0.11,z0+0.11,x0+0.11,z1-0.11,'W'); wall(x1-0.11,z0+0.11,x1-0.11,z1-0.11,'E');
      const cx=(x0+x1)/2, cz=(z0+z1)/2; palm(g,x0+0.9,z0+0.9,0.75,false); well(g,cx+0.4,cz); B(1.0,0.34,0.36,COL.viga,x1-0.9,gpos(x1-0.9,z1-0.6),z1-0.6,g);
      [0,1,2].forEach(i=>{ const px=x1-0.5-i*0.4, pz=z0+0.5, y=gpos(px,pz); Cy(0.13,0.1,0.26,8,COL.clay,px,y,pz,g); Sp(0.16,i%2?0xc84a5a:0x5a8a3a,px,y+0.36,pz,g,7,5); });
      for(let i=0;i<3;i++){ const tx=x0+0.6+i*0.9, tz=z1-0.5; B(0.6,0.02,0.6,0xa87a4a,tx,gpos(tx,tz)+0.01,tz,g); } shade(g); });
    // the souk: cloth stretched over the main road between the stalls, lanterns strung between, an arch at each end
    { const g=group(0,0,0,GROUNDG), z0=276.08, z1=278.92, zc=(z0+z1)/2; let i=0;
      for(let x=262.2;x<305;x+=3.1,i++){ if(Math.abs(x-283.2)<1.2) continue; const y=Math.max(gpos(x,z0),gpos(x,z1));
        [z0,z1].forEach(z=>{ Cy(0.045,0.055,2.75,5,COL.viga,x,gpos(x,z)-0.05,z,g); Sp(0.06,COL.gold,x,gpos(x,z)+2.72,z,g,6,5); });
        for(let k=0;k<6;k++){ const u=(k+0.5)/6, z=z0+(z1-z0)*u, sag=Math.sin(Math.PI*u)*0.28; const cl=B(2.3,0.03,(z1-z0)/6+0.02,k%2?COL.cream:COL.awn[i%4],x,y+2.68-sag,z,g); cl.rotation.x=(u<0.5?1:-1)*0.17; }
        if(i%2===0){ const lx=x+1.55; for(let k=1;k<5;k++){ const u=k/5, z=z0+(z1-z0)*u; Sp(0.07,glow(0xffc86a),lx,y+2.45-Math.sin(Math.PI*u)*0.22,z,g,6,5); } } }
      [258.6,306.4].forEach(x=>{ const y=gpos(x,zc); [[z0-0.55,z0-0.05],[z1+0.05,z1+0.55]].forEach(([a,c])=>{ B(0.7,3.0,c-a+0.2,softMat(0xdcb888),x,y-0.05,(a+c)/2,g); Co(0.36,0.5,4,softMat(COL.wallL),x,y+2.95,(a+c)/2,g).rotation.y=Math.PI/4; OBG.push({x0:x-0.36,z0:a-0.1,x1:x+0.36,z1:c+0.1}); });
        const span=z1-z0+0.6, sh=new THREE.Shape(); sh.moveTo(-span/2,0); sh.lineTo(-span/2,0.9); sh.lineTo(span/2,0.9); sh.lineTo(span/2,0); const hp=new THREE.Path(); hp.moveTo(-span/2,0); hp.absellipse(0,0,span/2,0.62,Math.PI,0,true); hp.lineTo(-span/2,0); sh.holes.push(hp);
        const ag=new THREE.ExtrudeGeometry(sh,{depth:0.7,bevelEnabled:false}); ag.translate(0,0,-0.35); const am=new THREE.Mesh(ag,softMat(0xdcb888)); am.position.set(x,y+2.15,zc); am.rotation.y=Math.PI/2; g.add(am);
        const tr=new THREE.Mesh(new THREE.TorusGeometry(span/2-0.05,0.06,5,16,Math.PI),softMat(COL.turq)); tr.scale.y=0.62/(span/2); tr.position.set(x+0.36,y+2.15,zc); tr.rotation.y=Math.PI/2; g.add(tr); });
      shade(g); }
    // the caravanserai: the camel yard walled in adobe, a gate arch on the west, a shaded gallery along the north wall, a trough
    { const g=group(0,0,0,GROUNDG), X0=300, X1=315, Z0=286, Z1=297, col=0xd6b282, H=2.3, T=world.T||(()=>-1);
      const isW=(x,z)=>T(x,z)===14; let n=0;
      for(let z=Z0;z<=Z1;z++) for(let x=X0;x<=X1;x++){ if(!(x===X0||x===X1||z===Z0||z===Z1)) continue; if(T(x,z)!==-1&&!isW(x,z)) continue; const y=gpos(x+0.5,z+0.5)-0.1; const m=B(1.02,H,1.02,softMat(col),x+0.5,y,z+0.5,g); n++;
        if((x+z)%2===0) B(1.04,0.12,1.04,softMat(COL.wallL),x+0.5,y+H,z+0.5,g); }
      // the gate: two towers and an arch over the opening (290–292 on the west wall)
      const gy=gpos(X0+0.5,291.5); [289.5,293.5].forEach(z=>{ B(1.3,3.2,1.3,softMat(COL.wallL),X0+0.5,gy-0.1,z,g); B(1.42,0.16,1.42,softMat(COL.wallD),X0+0.5,gy+3.1,z,g); });
      { const span=3.0, sh=new THREE.Shape(); sh.moveTo(-span/2,0); sh.lineTo(-span/2,1.2); sh.lineTo(span/2,1.2); sh.lineTo(span/2,0); const hp=new THREE.Path(); hp.moveTo(-span/2,0); hp.absellipse(0,0,span/2,0.85,Math.PI,0,true); hp.lineTo(-span/2,0); sh.holes.push(hp);
        const ag=new THREE.ExtrudeGeometry(sh,{depth:1.0,bevelEnabled:false}); ag.translate(0,0,-0.5); const am=new THREE.Mesh(ag,softMat(COL.wallL)); am.position.set(X0+0.5,gy+2.0,291.5); am.rotation.y=Math.PI/2; g.add(am);
        const tr=new THREE.Mesh(new THREE.TorusGeometry(span/2-0.04,0.07,5,16,Math.PI),softMat(COL.turq)); tr.scale.y=0.85/(span/2); tr.position.set(X0-0.02,gy+2.0,291.5); tr.rotation.y=Math.PI/2; g.add(tr); }
      // the gallery: a roof on posts along the inside of the north wall, tall enough for a camel
      const zg0=Z0+1, zg1=Z0+3.0, yg=gpos(308,zg1), PX=[301.2,305.5,309.8,311.8,314.6];
      B(X1-X0-1,0.2,zg1-zg0+0.25,softMat(COL.wallL),(X0+X1+1)/2,yg+2.95,(zg0+zg1)/2,g); B(X1-X0-1,0.62,0.24,softMat(col),(X0+X1+1)/2,yg+2.45,zg1,g); B(X1-X0-0.9,0.1,0.3,softMat(COL.turq),(X0+X1+1)/2,yg+2.42,zg1,g);
      for(let x=X0+1.4;x<X1;x+=0.6){ const v=Cy(0.05,0.05,0.34,6,softMat(COL.viga),x,0,zg1+0.2,g); v.rotation.x=Math.PI/2; v.position.y=yg+2.85; }
      PX.forEach(x=>{ Cy(0.12,0.14,2.45,8,softMat(COL.cream),x,gpos(x,zg1),zg1,g); B(0.34,0.14,0.34,softMat(COL.wallD),x,gpos(x,zg1),zg1,g); OBG.push({x0:x-0.16,z0:zg1-0.16,x1:x+0.16,z1:zg1+0.16}); });
      for(let i=0;i<PX.length-1;i++){ const a=PX[i], c=PX[i+1], sp=(c-a)/2-0.12, ar=new THREE.Mesh(new THREE.TorusGeometry(sp,0.09,5,14,Math.PI),softMat(COL.cream)); ar.position.set((a+c)/2,yg+2.45-Math.min(0.55,sp*0.4),zg1); ar.scale.y=Math.min(0.55,sp*0.4)/sp; g.add(ar); }
      // packs and saddles under the gallery, a trough of water, hay
      [[302.0,287.6],[305.9,287.5],[310.5,287.6],[312.2,287.4]].forEach(([x,z],i)=>{ const y=gpos(x,z); B(0.6,0.4,0.45,COL.awn[i%4],x,y,z,g); B(0.5,0.3,0.4,0x8a6a44,x+0.1,y+0.4,z,g); });
      { const x=308.5, z=292.2, y=gpos(x,z); B(2.2,0.5,0.7,softMat(COL.stone),x,y,z,g); B(2.0,0.04,0.5,0x3a7a8a,x,y+0.45,z,g); OBG.push({x0:x-1.15,z0:z-0.4,x1:x+1.15,z1:z+0.4}); }
      [[312.8,295.2],[303.0,296.0]].forEach(([x,z],i)=>{ const y=gpos(x,z); [[0,0,0],[0.62,0,0.05],[0.3,0.42,0.02]].forEach(([dx,dy,r])=>{ const h=B(0.6,0.42,0.9,softMat(0xd8b860),x+dx-0.3,y+dy,z,g); h.rotation.y=r+i*0.3; B(0.62,0.04,0.04,0x8a6a3a,x+dx-0.3,y+dy+0.2,z-0.2,g).rotation.y=r+i*0.3; }); OBG.push({x0:x-0.5,z0:z-0.5,x1:x+0.6,z1:z+0.5}); });
      shade(g); }
    // the oasis: reeds where the sand meets the water, tall date palms leaning over it
    { const g=group(0,0,0,GROUNDG), T=world.T||(()=>-1), WKf=world.WK||(()=>true); let n=0;
      for(let z=258;z<=269;z++) for(let x=268;x<=283;x++){ if(T(x,z)===3) continue; const wet=[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,c])=>T(x+a,z+c)===3); if(!wet.length) continue;
        wet.forEach(([a,c],j)=>{ for(let i=0;i<4;i++){ const r=hsh(x*7+i+j,z*5+i); if(r<0.3) continue; const sd=(r-0.5)*0.85, px=x+0.5+a*0.42+(c?sd:0), pz=z+0.5+c*0.42+(a?sd:0), y=gpos(px,pz);
          const rd=Cy(0.012,0.02,0.8+r*0.7,4,softMat(r>0.7?0x8a9a50:0x6a8a42),px,y-0.05,pz,g); rd.rotation.set((r-0.5)*0.4,0,(hsh(z,x+i)-0.5)*0.4); if(r>0.8) Cy(0.035,0.035,0.16,5,0x6a4a2a,px,y+0.7+r*0.7,pz,g); n++; } }); }
      [[270.2,263.4],[281.6,261.2],[276.0,268.6],[282.2,266.0],[273.0,259.4]].forEach(([x,z])=>{ if(T(Math.floor(x),Math.floor(z))===3) return; palm(g,x,z,1.0,true); });
      shade(g); }
    mergeStatic(GROUNDG);
    // ── people on the roofs ──
    const ROOFFOLK=[['dh_home1',1,'A woman beating a rug','merchant',['Every morning the sand gets into everything. Every morning I beat it out again.','“Except the LORD build the house, they labour in vain that build it.” — Psalm 127:1']],
      ['dh_home6',2,'An old man on his terrace','elder',['From up here you can see the caravans coming a day before they arrive.','At night the stars are so thick you could walk on them. “He telleth the number of the stars; he calleth them all by their names.” — Psalm 147:4']],
      ['dh_inn',1,'A traveller taking the air','traveller',['The innkeeper lets us sleep on the roof when it’s hot. The best bed in Dusthaven.','Mind the bridges — they sway a little.']]];
    if(typeof addPerson==='function') ROOFFOLK.forEach(([id,k,who,look,lines])=>{ const pl=REG[id]&&REG[id].P; if(!pl||!pl.tops) return; const r=pl.R[k-1], up2=pl.R[k], y=pl.tops[k-1];
      let x=(r[0]+r[2])/2, z=(r[1]+r[3])/2; if(up2){ if(up2[1]>r[1]+1) z=(r[1]+up2[1])/2; else if(up2[3]<r[3]-1) z=(up2[3]+r[3])/2; else if(up2[0]>r[0]+1) x=(r[0]+up2[0])/2; else x=(up2[2]+r[2])/2; }
      try{ const f=addPerson(world,scene,look,x,z,y,who,lines); if(f){ f.still=true; f.y=y; f.dhUp=true; if(f.g) f.g.position.y=y; } }catch(e){} });
    // ── ladders: drawn, and climbed ──
    LAD.forEach(L=>{ const ex=L.x+L.nx*0.12, ez=L.z+L.nz*0.12, gy=L.lo, Hh=L.hi-gy, g=group(ex,gy,ez,ROOFG.parent||scene); g.rotation.y=Math.atan2(L.nx,L.nz);
      [-0.27,0.27].forEach(o=>{ const r=Cy(0.04,0.045,Hh+0.95,6,COL.viga,o,0,0,g); }); for(let i=0;i<Math.floor((Hh+0.6)/0.34);i++){ const rg=Cy(0.025,0.025,0.56,5,0x7a5a32,0,0.3+i*0.34,0,g); rg.rotation.z=Math.PI/2; } shade(g);
      L.foot={x:L.x+L.nx*0.95,z:L.z+L.nz*0.95}; L.top={x:L.x-L.nx*0.6,z:L.z-L.nz*0.6}; L.line={x:L.x+L.nx*0.4,z:L.z+L.nz*0.4}; });
    const go=(L,goUp)=>{ if(climb||ENGINE.busy) return; if(world.mounted&&world.mounted()){ UI.toast('🐴 Leave your mount below — it won’t climb a ladder.',2000); return; }
      if(ENGINE.K.sheathe) ENGINE.K.sheathe(); const dur=0.45+(L.hi-L.lo)*0.26; P.x=L.line.x; P.z=L.line.z; P.face=Math.atan2(-L.nx,-L.nz);
      climb={L,u:0,dur,up:goUp,y:goUp?L.lo:L.hi}; ENGINE.hold(dur+0.05,'climb'); if(typeof SFX!=='undefined') try{ SFX.play('stairStep'); }catch(e){} };
    LAD.forEach(L=>{ world.spots.push({x:L.foot.x,z:L.foot.z,r:1.0,label:'Climb',who:'A ladder up to the roof',hide:()=>!!climb||(L.loUp?!(up&&Math.abs(P.y-L.lo)<0.6):(up||Math.abs(P.y-L.lo)>1.0)),action:()=>go(L,true)});
      world.spots.push({x:L.top.x,z:L.top.z,r:0.9,label:'Climb down',who:'The ladder',hide:()=>!!climb||!up||Math.abs(P.y-L.hi)>0.6,action:()=>go(L,false)}); });
    // ── the world, wrapped ──
    const hitG=(x,z,m)=>{ for(const o of OBG) if(x>o.x0-(m||0)&&x<o.x1+(m||0)&&z>o.z0-(m||0)&&z<o.z1+(m||0)) return true; return false; };
    const blockedUp=(x,z,y)=>{ for(const o of OBU) if(x>o.x0-0.2&&x<o.x1+0.2&&z>o.z0-0.2&&z<o.z1+0.2&&o.y0<=y+0.45&&o.y1>y+0.45) return true; return false; };
    const box=[255,240,318,299], inBox=(x,z)=>x>=box[0]&&x<=box[2]&&z>=box[1]&&z<=box[3];
    world.ground=(x,z)=>{ if(!inBox(x,z)) return G0(x,z); const dP=Math.hypot(x-P.x,z-P.z); if(climb&&dP<0.8) return climb.y; const me=x===P.x&&z===P.z;
      if(up){ if(me){ const s=surf(x,z,P.y); if(s&&Math.abs(s.h-P.y)<1.5) return s.h; if(!climb){ const g=G0(x,z); if(Math.abs(g-P.y)<0.9) up=false; return g; } }
        else if(dP<1.6){ const s=surf(x,z,P.y); if(s&&Math.abs(s.h-P.y)<0.8) return s.h; } return G0(x,z); }
      if(me){ const s=surf(x,z,P.y,0,0); if(s&&s.r&&s.r.ground&&Math.abs(s.h-P.y)<0.9){ up=true; return s.h; } }
      return G0(x,z); };
    // a step that crosses a wall (traced along its length, so a thin courtyard wall between two tile centres still counts)
    const segHit=(fx,fz,tx,tz)=>{ if(hitG(fx,fz,0.05)) return false; const d=Math.hypot(tx-fx,tz-fz), n=Math.max(1,Math.ceil(d/0.12)); for(let i=1;i<=n;i++){ const x=fx+(tx-fx)*i/n, z=fz+(tz-fz)*i/n; if(hitG(x,z,0.12)) return true; } return false; };
    world.canMove=(fx,fz,tx,tz)=>{ if(!inBox(tx,tz)&&!inBox(fx,fz)) return M0(fx,fz,tx,tz);
      // V369b: the townsfolk (and anyone who isn't the knight) go by the ground — whatever the knight is doing up on the roofs — and walk round the new walls
      if(!(fx===P.x&&fz===P.z)){ if(segHit(fx,fz,tx,tz)) return false; return M0(fx,fz,tx,tz); }
      if(climb) return false;
      if(up){ const s=surf(tx,tz,P.y,0.22,0.18); if(!s||Math.abs(s.h-P.y)>0.75){ const q=surf(fx,fz,P.y,0,0); return !!(q&&q.r&&q.r.ground&&Math.abs(G0(tx,tz)-q.h)<0.7&&!hitG(tx,tz)); }
        if(s.r) return true; if(blockedUp(tx,tz,P.y)&&!blockedUp(fx,fz,P.y)) return false; return true; }
      { const q=surf(tx,tz,G0(fx,fz),0,0.18); if(q&&q.r&&q.r.ground&&Math.abs(q.h-G0(fx,fz))<0.7) return true; }
      if((hitG(tx,tz,0.18)&&!hitG(fx,fz,0.18))||segHit(fx,fz,tx,tz)) return false;
      return M0(fx,fz,tx,tz); };
    const OE=world.onEnter; world.onEnter=sp=>{ climb=null; const S0=GAME.S; up=false;
      if(sp&&S0&&S0.atDh&&inBox(sp.x,sp.z)){ const s=surf(sp.x,sp.z,S0.atDhY||0); if(s){ up=true; P.y=s.h; } }
      if(OE) OE(sp); if(up){ P.y=world.ground(P.x,P.z); } };
    world.anim.push((t,dt)=>{ dt=dt||0.016; const S0=GAME.S;
      if(climb){ const c=climb, L=c.L; c.u=Math.min(1,c.u+dt/c.dur); c.y=c.up?L.lo+(L.hi-L.lo)*c.u:L.hi+(L.lo-L.hi)*c.u; P.x=L.line.x; P.z=L.line.z;
        if(c.u>=1){ climb=null; if(c.up){ up=true; P.x=L.top.x; P.z=L.top.z; P.y=L.hi; } else { up=L.loUp; P.x=L.foot.x; P.z=L.foot.z; P.y=L.lo; } P.face=Math.atan2(c.up?-L.nx:L.nx,c.up?-L.nz:L.nz); } }
      if(up&&!climb&&P.y<G0(P.x,P.z)-0.5) up=false;
      if(S0){ S0.atDh=up; if(up) S0.atDhY=P.y; } });
    world.dusthaven={get up(){ return up; },set up(v){ up=!!v; },surf,SURF,RAMP,LAD,OBG,OBU,REG,go}; }
  // ═══ V369b: the town's older pieces in the souk's dress — stalls, tents and street lamps — drawn in their old places ═══
  const inTown=d=>d&&d.x>=250&&d.x<=320&&d.y>=236&&d.y<=300;
  const PAL=[[0xc8502e,0xf2e6cc],[0x2a8a8a,0xf2e6cc],[0xe8b84a,0x8a3a2a],[0x8a3a6a,0xf2e6cc]];
  function soukStall(d,g){ g.position.x+=0.5; g.position.z+=0.5; const h=hsh(d.x,d.y), C=PAL[Math.floor(h*4)], s=g;
    if(d.y>277) s.rotation.y=Math.PI;   // the stalls south of the road face north, onto it
    // the frame: tall at the back, lower at the front, the cloth slanting down to a scalloped edge
    [[-0.85,-0.72,2.35],[0.85,-0.72,2.35],[-0.85,0.72,1.95],[0.85,0.72,1.95]].forEach(([x,z,hh])=>Cy(0.04,0.05,hh,6,COL.viga,x,0,z,s));
    for(let i=0;i<6;i++){ const st=B(1.85/6,0.03,1.62,i%2?C[1]:C[0],-0.925+1.85/6*(i+0.5),2.1,0,s); st.rotation.x=0.26; }
    for(let i=0;i<9;i++) Co(0.1,0.2,3,i%2?C[1]:C[0],-0.82+i*0.205,1.68,0.82,s).rotation.x=Math.PI;
    // a hanging rug across the back, and a brass lamp under the cloth
    B(1.5,1.1,0.03,COL.awn[(Math.floor(h*7))%4],0,0.75,-0.72,s); for(let j=0;j<4;j++) B(1.5,0.05,0.035,C[1],0,0.86+j*0.24,-0.71,s);
    Cy(0.008,0.008,0.3,4,0x3a2a1a,0.5,1.62,0.1,s); Sp(0.09,glow(0xffc86a),0.5,1.52,0.1,s,8,6); Co(0.1,0.12,8,COL.gold,0.5,1.58,0.1,s);
    // the counter, a rug draped over its front
    B(1.55,0.72,0.5,0x8a5a32,0,0,0.3,s); B(1.6,0.05,0.56,0x6a4426,0,0.72,0.3,s); B(1.4,0.5,0.03,C[0],0,0.18,0.56,s); for(let j=0;j<3;j++) B(1.4,0.04,0.035,C[1],0,0.26+j*0.14,0.565,s);
    // what it sells
    const kind=Math.floor(hsh(d.y,d.x)*5), y=0.77;
    if(kind===0) [0xc8402e,0xe8b84a,0xd88a3a,0x6a8a3a,0x8a3a2a,0xe0c070].forEach((col,j)=>{ const x=-0.62+j*0.25; Cy(0.1,0.08,0.07,10,0x9a6a3a,x,y,0.3,s); Co(0.09,0.15,10,col,x,y+0.07,0.3,s); });   // spices
    else if(kind===1) for(let j=0;j<5;j++){ const sc=0.55+hsh(j,d.x)*0.35; jar(s,-0.6+j*0.3,y,0.3,sc,j%2?0x9a5a34:COL.clay); }   // pots
    else if(kind===2) for(let j=0;j<3;j++){ const r=Cy(0.1,0.1,0.48,10,COL.awn[(j+1)%4],0,0,0,s); r.rotation.x=Math.PI/2; r.position.set(-0.45+j*0.45,y+0.1,0.3); }   // rolled rugs
    else if(kind===3) for(let j=0;j<4;j++){ const x=-0.55+j*0.36; Sp(0.08,COL.gold,x,y+0.06,0.3,s,8,6); Co(0.04,0.14,6,COL.gold,x+0.08,y+0.05,0.3,s).rotation.z=-1.1; }   // brass lamps
    else { [[-0.45,0x6a3a2a],[0.05,0x4a2a3a],[0.5,0x8a6a2a]].forEach(([x,col])=>{ Cy(0.2,0.15,0.14,10,0xa87a44,x,y,0.3,s); for(let k=0;k<5;k++) Sp(0.05,col,x+Math.cos(k*1.3)*0.09,y+0.16,0.3+Math.sin(k*1.3)*0.09,s,5,4); }); }   // dates and figs
  }
  function bedouinTent(d,g){ g.position.x+=0.5; g.position.z+=0.5; const ST=[0x3a2a22,0x6a4a32];
    [[-0.9,-0.8],[0.9,-0.8],[-0.9,0.8],[0.9,0.8]].forEach(([x,z])=>Cy(0.035,0.04,1.0,5,COL.viga,x,0,z,g)); [-0.3,0.3].forEach(x=>Cy(0.045,0.05,1.55,5,COL.viga,x,0,0,g));
    [-1,1].forEach(sd=>{ for(let i=0;i<5;i++){ const st=B(2.0,0.03,0.23,ST[i%2],0,0,0,g); const z=sd*(0.1+i*0.18), y=1.55-(0.1+i*0.18)*0.62; st.position.set(0,y,z); st.rotation.x=sd*0.55; } });
    B(1.9,0.5,0.03,ST[0],0,0.5,-0.82,g); B(1.6,0.03,1.3,COL.awn[Math.floor(hsh(d.x,d.y)*4)],0,0.01,0.1,g); for(let k=0;k<3;k++) B(0.36,0.14,0.36,COL.awn[(k+2)%4],-0.5+k*0.5,0.03,-0.35,g);
    Cy(0.06,0.08,0.18,8,COL.gold,0.55,0.04,0.45,g); Co(0.05,0.1,8,COL.gold,0.55,0.22,0.45,g); }
  function brassLamp(d,g){ Cy(0.05,0.07,1.9,8,0x3a2e24,0,0,0,g); Cy(0.14,0.17,0.14,8,0x3a2e24,0,0,0,g); const a=B(0.04,0.04,0.34,0x3a2e24,0,1.86,0.12,g);
    Cy(0.12,0.09,0.26,8,COL.gold,0,1.5,0.28,g); Sp(0.09,glow(0xffc86a),0,1.63,0.28,g,8,6); const dm=Co(0.13,0.2,8,COL.gold,0,1.76,0.28,g); Sp(0.025,COL.gold,0,1.98,0.28,g,5,4); Cy(0.01,0.01,0.12,4,0x3a2e24,0,1.88,0.28,g); }
  const DECOR={awning:soukStall,marketStall:soukStall,tent:bedouinTent,lantern:brassLamp};
  function decor(d){ return inTown(d)&&DECOR[d.kind]||null; }
  return {draw,attach,decor,REG,SPEC};
})();
