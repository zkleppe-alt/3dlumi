// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  IRONHOLD (V371) — the forge-town made a real mining town under a real keep:
//   • a curtain wall round the whole town (the pond for a moat on the north, the cliff for a wall on the east), its wall-walk
//     walkable all round, round towers (conical roofs on the corners), two gatehouses with portcullises (west, from the
//     highway; south, to the forest road) and a postern, stone stairs up inside, ballistae and watch-braziers on the towers,
//     a row of sharpened stakes before the south wall
//   • the keep rebuilt: a tall square keep of three storeys, battlements with corner turrets and the banner; stairs up its
//     east and north faces to the top
//   • the mine: an adit in the east cliff with the rails run into it, a headframe and winch over a shaft (the wheel turns),
//     a smelting furnace with a waterwheel fed by a flume from a spring in the cliff, an ore-sorting shed, ore bins, spoil
//   • the miners' houses: the Miners' Row a terrace of three stone cottages; Collier Dov's and Zillah & Enoch's to match
//   IRONHOLD.draw(b,g,c) — world.js hands over ih_keep and the miners' houses (true = drawn)
//   IRONHOLD.attach(world,WD) — the walls, the mine, and the walking (via ROOFWALK; save key atIh)
// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const IRONHOLD=(function(){
  const H=4.2, T=1.6, KH=7.2, IN=0.15;
  const C={st:[0x8c8e94,0x7e8086,0x989aa0,0x74767c],cap:0xa6a8ae,dark:0x55575e,mortar:0x6a6c72,iron:0x2e3034,rust:0x7a4a2e,wood:0x6a4a2e,woodD:0x4a3420,slate:0x464a54,
    red:0xb8402e,gold:0xe0b84a,ore:0x6a5a4e,coal:0x2a2a2e,cottage:[0x6e6860,0x7a736a,0x655e56],glow:0xffb060};
  const REG={};
  const thetaOf=b=>{ const F=b.face; return !F?0:F.dir==='N'?Math.PI:F.dir==='E'?Math.PI/2:F.dir==='W'?-Math.PI/2:0; };
  const sm=c=>softMat(c);
  // ── a box in a world-square group, given by its corners ──
  const rr=(g,x0,z0,x1,z1,y0,h,col,O)=>{ const m=B(x1-x0,h,z1-z0,col,(x0+x1)/2-O.cx,y0,(z0+z1)/2-O.cz,g); m.material=sm(col); return m; };
  function merlons(g,x0,z0,x1,z1,y,O,gaps){ // a crenellated parapet round a rect, gaps [{side,a,b}]
    const sides=[['N',x0,z0,x1,z0],['S',x0,z1,x1,z1],['W',x0,z0,x0,z1],['E',x1,z0,x1,z1]];
    sides.forEach(([s,ax,az,bx,bz])=>{ const along=s==='N'||s==='S', L=along?bx-ax:bz-az, n=Math.max(2,Math.round(L/0.9));
      for(let i=0;i<n;i++){ const u0=i/n, u1=(i+1)/n, m0=along?ax+L*u0:az+L*u0, m1=along?ax+L*u1:az+L*u1, mid=(m0+m1)/2;
        if((gaps||[]).some(q=>q.side===s&&mid>q.a-0.1&&mid<q.b+0.1)) continue;
        const x=along?mid:ax, z=along?az:mid; B(along?m1-m0+0.01:0.3,0.5,along?0.3:m1-m0+0.01,sm(C.st[1]),x-O.cx,y,z-O.cz,g);
        if(i%2===0) B(along?(m1-m0)*0.9:0.32,0.6,along?0.32:(m1-m0)*0.9,sm(C.st[0]),x-O.cx,y+0.5,z-O.cz,g); } }); }
  // ═══ the keep ═══
  function drawKeep(b,g){ const q=group(0,0,0,g); q.rotation.y=-thetaOf(b); const O={cx:b.x+b.w/2,cz:b.y+b.h/2}, r=[b.x+IN,b.y+IN,b.x+b.w-IN,b.y+b.h-IN];
    REG[b.id]={b,g,O,r};
    rr(q,r[0]-0.35,r[1]-0.35,r[2]+0.35,r[3]+0.35,0,0.9,C.st[3],O); rr(q,r[0]-0.18,r[1]-0.18,r[2]+0.18,r[3]+0.18,0.9,0.35,C.st[1],O);   // the battered plinth
    rr(q,r[0],r[1],r[2],r[3],0,KH,C.st[0],O);
    for(let k=1;k<3;k++) rr(q,r[0]-0.04,r[1]-0.04,r[2]+0.04,r[3]+0.04,k*2.4-0.08,0.14,C.cap,O);   // string courses at each floor
    // pilaster buttresses at the corners and mid-faces
    [[r[0],r[1]],[r[2],r[1]],[r[0],r[3]],[r[2],r[3]]].forEach(([x,z])=>rr(q,x-0.3,z-0.3,x+0.3,z+0.3,0,KH+0.1,C.st[2],O));
    [[(r[0]+r[2])/2,r[1],0,-1],[(r[0]+r[2])/2,r[3],0,1],[r[0],(r[1]+r[3])/2,-1,0],[r[2],(r[1]+r[3])/2,1,0]].forEach(([x,z,nx,nz])=>{ if(nz===1) return; rr(q,x-(nz?0.35:0.12)+nx*0.06,z-(nx?0.35:0.12)+nz*0.06,x+(nz?0.35:0.12)+nx*0.06,z+(nx?0.35:0.12)+nz*0.06,0,KH-0.3,C.st[2],O); });
    // arrow slits low, lit windows high
    const slit=(x,y,z,nx,nz,lit)=>{ const m=B(nz?0.12:0.04,lit?0.55:0.75,nz?0.04:0.12,lit?glow(0xffc878):0x1a1a1e,x-O.cx+nx*0.02,y,z-O.cz+nz*0.02,q); if(lit) B(nz?0.34:0.05,0.08,nz?0.05:0.34,C.cap,x-O.cx+nx*0.03,y+0.55,z-O.cz+nz*0.03,q); };
    for(let k=0;k<3;k++){ const y=k*2.4+0.9; [[r[1],0,-1],[r[3],0,1]].forEach(([z,nx,nz])=>{ for(let i=1;i<4;i++){ const x=r[0]+(r[2]-r[0])*i/4; if(k===0&&nz>0&&Math.abs(x-(b.door.x+0.5))<0.8) continue; slit(x,y,z,nx,nz,k===2); } });
      [[r[0],-1],[r[2],1]].forEach(([x,nx])=>{ for(let i=1;i<3;i++) slit(x,y,r[1]+(r[3]-r[1])*i/3,nx,0,k===2); }); }
    // the door: a round arch in a deep surround, studded, a shield over it
    { const dx=b.door.x+0.5-O.cx, z=r[3]-O.cz; B(1.5,2.0,0.2,sm(C.st[2]),dx,0,z+0.1,q); const ar=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.13,6,14,Math.PI),sm(C.cap)); ar.position.set(dx,1.45,z+0.2); q.add(ar);
      const sh=Cy(0.32,0.32,0.06,12,sm(C.red),dx,0,z+0.23,q); sh.rotation.x=Math.PI/2; sh.position.y=2.6; B(0.26,0.08,0.03,C.gold,dx,2.58,z+0.27,q); B(0.08,0.22,0.03,C.gold,dx,2.46,z+0.27,q);
      for(let i=0;i<3;i++) B(1.6-i*0.15,0.14,0.35,sm(C.st[1]),dx,-0.04+i*0.0,z+0.38+i*0.0,q).position.y=-0.02; }
    // the battlements, the corner turrets, the banner
    merlons(q,r[0],r[1],r[2],r[3],KH,O,[{side:'N',a:b.x+0.4,b:b.x+1.6}]);
    rr(q,r[0]+0.05,r[1]+0.05,r[2]-0.05,r[3]-0.05,KH-0.04,0.1,C.st[3],O);
    [[r[0],r[1]],[r[2],r[1]],[r[0],r[3]],[r[2],r[3]]].forEach(([x,z])=>{ const t=Cy(0.62,0.5,2.2,12,sm(C.st[2]),x-O.cx,KH-0.6,z-O.cz,q); Cy(0.7,0.7,0.2,12,sm(C.cap),x-O.cx,KH+1.6,z-O.cz,q);
      Co(0.78,1.5,12,sm(C.slate),x-O.cx,KH+1.8,z-O.cz,q); Sp(0.07,C.gold,x-O.cx,KH+3.32,z-O.cz,q,6,5); B(0.05,0.4,0.05,0x1a1a1e,x-O.cx+(x<O.cx?-0.6:0.6),KH+0.6,z-O.cz,q); });
    const px=(r[0]+r[2])/2-O.cx+1.2, pz=(r[1]+r[3])/2-O.cz-0.4; Cy(0.07,0.09,4.2,6,0x3a3a3e,px,KH,pz,q); const fl=B(1.6,1.0,0.04,C.red,px+0.82,KH+3.0,pz,q); fl.userData.flag=1;
    Cy(0.2,0.2,0.05,10,sm(C.gold),px+0.82,0,pz+0.03,q).rotation.x=Math.PI/2; q.children[q.children.length-1].position.y=KH+3.5;
    return true; }
  // ═══ the miners' houses: grey stone, slate, chimneys, a little coal-house — the Row a terrace of three ═══
  function gable(g,O,x0,z0,x1,z1,y,rh,col,alongX){ const w=x1-x0, d=z1-z0, cx=(x0+x1)/2-O.cx, cz=(z0+z1)/2-O.cz;
    if(alongX){ const half=d/2+0.25, sl=Math.hypot(half,rh), a=Math.atan2(rh,half); [-1,1].forEach(s=>{ const p=B(w+0.4,0.1,sl,col,cx,0,cz+s*half/2,g); p.position.y=y+rh/2-0.05; p.rotation.x=s*a; p.material=sm(col); });
      [x0,x1].forEach(x=>{ const sh=new THREE.Shape(); sh.moveTo(-d/2,0); sh.lineTo(d/2,0); sh.lineTo(0,rh); sh.lineTo(-d/2,0); const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),sm(C.cottage[0])); m.position.set(x-O.cx+(x===x0?-0.001:0.001),y,cz); m.rotation.y=x===x0?-Math.PI/2:Math.PI/2; g.add(m); }); }
    else { const half=w/2+0.25, sl=Math.hypot(half,rh), a=Math.atan2(rh,half); [-1,1].forEach(s=>{ const p=B(sl,0.1,d+0.4,col,cx+s*half/2,0,cz,g); p.position.y=y+rh/2-0.05; p.rotation.z=-s*a; p.material=sm(col); });
      [z0,z1].forEach(z=>{ const sh=new THREE.Shape(); sh.moveTo(-w/2,0); sh.lineTo(w/2,0); sh.lineTo(0,rh); sh.lineTo(-w/2,0); const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),sm(C.cottage[0])); m.position.set(cx,y,z-O.cz+(z===z0?-0.001:0.001)); m.rotation.y=z===z0?Math.PI:0; g.add(m); }); } }
  function drawCottages(b,g){ const q=group(0,0,0,g); q.rotation.y=-thetaOf(b); const sw=b._dx!==undefined&&b.face&&(b.face.dir==='E'||b.face.dir==='W'), bw=sw?b.h:b.w, bh=sw?b.w:b.h;
    const O={cx:b.x+bw/2,cz:b.y+bh/2}, r=[b.x+IN,b.y+IN,b.x+bw-IN,b.y+bh-IN], ds=b.face?b.face.dir:'S', alongX=ds==='N'||ds==='S', n=b.id==='ih_home7'?3:1, Hh=2.3;
    REG[b.id]={b,g,O,r};
    const L=alongX?r[2]-r[0]:r[3]-r[1];
    for(let i=0;i<n;i++){ const a=i/n, c2=(i+1)/n, col=C.cottage[i%3];
      const ux0=alongX?r[0]+L*a:r[0], ux1=alongX?r[0]+L*c2:r[2], uz0=alongX?r[1]:r[1]+L*a, uz1=alongX?r[3]:r[1]+L*c2;
      rr(q,ux0,uz0,ux1,uz1,0,Hh,col,O); rr(q,ux0-0.05,uz0-0.05,ux1+0.05,uz1+0.05,0,0.35,C.st[3],O);
      // quoins
      [[ux0,uz0],[ux1,uz0],[ux0,uz1],[ux1,uz1]].forEach(([x,z])=>{ for(let k=0;k<4;k++) rr(q,x-0.09-(k%2)*0.04,z-0.09-(k%2)*0.04,x+0.09+(k%2)*0.04,z+0.09+(k%2)*0.04,0.4+k*0.48,0.22,0x8a857c,O); });
      // door (the real one is drawn by world.js at the house's door; the others are painted on) and a window either side
      const fx=alongX?(ux0+ux1)/2:(ds==='E'?r[2]:r[0]), fz=alongX?(ds==='S'?r[3]:r[1]):(uz0+uz1)/2, nx=ds==='E'?1:ds==='W'?-1:0, nz=ds==='S'?1:ds==='N'?-1:0;
      const real=Math.hypot(fx-(b.door.x+0.5),fz-(b.door.y+0.5))<1.3;
      if(!real){ rr(q,fx-(nz?0.42:0.05)+nx*0.02,fz-(nx?0.42:0.05)+nz*0.02,fx+(nz?0.42:0.05)+nx*0.02,fz+(nx?0.42:0.05)+nz*0.02,0,1.6,0x4a4038,O); rr(q,fx-(nz?0.34:0.04)+nx*0.04,fz-(nx?0.34:0.04)+nz*0.04,fx+(nz?0.34:0.04)+nx*0.04,fz+(nx?0.34:0.04)+nz*0.04,0.02,1.48,[0x3a5a7a,0x7a3a2e,0x4a6a3a][i%3],O);
        Sp(0.035,C.gold,fx-O.cx+nx*0.09+(nz?0.2:0),0.78,fz-O.cz+nz*0.09+(nx?0.2:0),q,5,4); rr(q,fx-(nz?0.5:0.3)+nx*0.15,fz-(nx?0.5:0.3)+nz*0.15,fx+(nz?0.5:0.3)+nx*0.15,fz+(nx?0.5:0.3)+nz*0.15,0,0.12,0x8a857c,O); }
      rr(q,fx-(nz?0.5:0.06)+nx*0.04,fz-(nx?0.5:0.06)+nz*0.04,fx+(nz?0.5:0.06)+nx*0.04,fz+(nx?0.5:0.06)+nz*0.04,1.55,0.14,C.cap,O);
      const wo=alongX?(ux1-ux0)*0.3:(uz1-uz0)*0.3; [-1,1].forEach(s=>{ if(n===1&&s<0&&real) return; const wx=fx+(nz?s*wo:0)+nx*0.03, wz=fz+(nx?s*wo:0)+nz*0.03; const lit=(i+s)%2===0;
        rr(q,wx-(nz?0.28:0.03),wz-(nx?0.28:0.03),wx+(nz?0.28:0.03),wz+(nx?0.28:0.03),0.9,0.55,lit?0xffd890:0x2a3038,O); rr(q,wx-(nz?0.34:0.05),wz-(nx?0.34:0.05),wx+(nz?0.34:0.05),wz+(nx?0.34:0.05),0.84,0.07,C.cap,O); });
      // chimney on the party wall
      const cx2=alongX?ux1-0.3:r[0]+0.6, cz2=alongX?(r[1]+r[3])/2:uz1-0.3; rr(q,cx2-0.25,cz2-0.3,cx2+0.25,cz2+0.3,Hh,1.5,C.st[1],O); rr(q,cx2-0.3,cz2-0.35,cx2+0.3,cz2+0.35,Hh+1.5,0.1,C.cap,O); Cy(0.08,0.08,0.25,6,C.clay||0x9a5a3a,cx2-O.cx,Hh+1.6,cz2-O.cz,q); }
    gable(q,O,r[0],r[1],r[2],r[3],Hh,1.05,C.slate,alongX);
    // a coal-house and a washing line at the back
    { const bx=alongX?r[0]+0.6:(ds==='E'?r[0]-0.55:r[2]+0.55), bz=alongX?(ds==='S'?r[1]-0.55:r[3]+0.55):r[1]+0.6; rr(q,bx-0.45,bz-0.4,bx+0.45,bz+0.4,0,0.75,C.st[2],O); rr(q,bx-0.5,bz-0.45,bx+0.5,bz+0.45,0.75,0.06,C.slate,O);
      for(let k=0;k<5;k++) Sp(0.1,C.coal,bx-O.cx-0.2+k*0.1,0.78,bz-O.cz,q,5,4); }
    return true; }
  function draw(b,g,c){ try{ if(!b||!b.id||!/^ih_/.test(b.id)) return false; if(b.id==='ih_keep') return drawKeep(b,g); if(['ih_home7','ih_home3','ih_home4'].includes(b.id)) return drawCottages(b,g); return false; }catch(e){ console.warn('ironhold draw',b&&b.id,e); return false; } }

  // ═══════════════════════════════════ the walls, the mine, the walking ═══════════════════════════════════
  function attach(world,WD){ try{ attach0(world,WD); }catch(e){ console.warn('ironhold',e); } }
  function attach0(world,WD){ if(!world||!world.scene||world.ironhold) return; const scene=world.scene, G0=world.ground; if(!(WD.buildings||[]).some(b=>b.id==='ih_keep')) return;
    const SURF=[], RAMP=[], OBU=[], OBG=[], LAD=[], WG=group(0,0,0,scene), MG=group(0,0,0,scene), O0={cx:0,cz:0}, ANIM=[];
    const gy=(x,z)=>G0(x,z), box=(x0,z0,x1,z1)=>OBG.push({x0:Math.min(x0,x1),z0:Math.min(z0,z1),x1:Math.max(x0,x1),z1:Math.max(z0,z1)});
    const ramp=(a,b,w,ya,yb,kind,extra)=>{ const r=Object.assign({a,b,w,ya,yb,kind},extra||{}); ROOFWALK.prep(r); RAMP.push(r); return r; };
    // ── the circuit, as nodes: every tower, gate and the postern has its own height above its own ground (the land rolls);
    //    the walk slopes gently from node to node, the wall's body follows the ground beneath it in short pieces ──
    const ND={}; const nd=(id,x,z,kind,R,cone)=>ND[id]={id,x,z,kind,R,cone,y:gy(x,z)-0.1+H+0.22};
    nd('NW',74.6,228.8,'t',1.6,1); nd('N1',86,228.8,'t',1.3,0); nd('N2',98.5,228.8,'t',1.3,0); nd('N3',110.5,228.8,'t',1.3,0); nd('NE',122.5,228.8,'t',1.6,1);
    nd('E1',126,232.3,'t',1.3,0); nd('E2',126,243.5,'t',1.3,0); nd('E3',126,249.6,'t',1.5,1); nd('E4',126,263.6,'t',1.5,1); nd('E5',126,272,'t',1.3,0); nd('SE',126,280.5,'t',1.6,1);
    nd('S3',116,280.5,'t',1.3,0); nd('S2',108.5,280.5,'t',1.3,0); nd('GS',93.5,280.5,'g'); nd('S1',84,280.5,'t',1.3,0); nd('SW',74.6,280.5,'t',1.6,1);
    nd('PO',74.6,277.6,'p'); nd('W2',74.6,271.6,'t',1.3,0); nd('GW',74.6,258.65,'g'); nd('W1',74.6,244,'t',1.3,0);
    const LOOPS=[['NW','N1','N2','N3','NE','E1','E2','E3'],['E4','E5','SE','S3','S2','GS','S1','SW','PO','W2','GW','W1','NW']];
    const GATES=[ {x:74.6,z:258.65,w:5.3,axis:'z',out:[-1,0],name:'west',id:'GW'}, {x:93.5,z:280.5,w:4.2,axis:'x',out:[0,1],name:'south',id:'GS'} ], TW=2.7;
    const POSTERN={x:74.6,z:277.6,w:2.8};
    const TOWERS=Object.values(ND).filter(n=>n.kind==='t').map(n=>[n.x,n.z,n.R,n.cone,n.y]);
    const WALLS=[];
    LOOPS.forEach(lp=>{ for(let k=0;k<lp.length-1;k++){ const A=ND[lp[k]], Bn=ND[lp[k+1]]; WALLS.push({A,B:Bn,a:[A.x,A.z],b:[Bn.x,Bn.z]}); } });
    // the wall runs: stone, battered, crenellated outside, a low wall inside, arrow loops — in pieces that follow the ground
    WALLS.forEach(Wr=>{ const {A,B:Bn}=Wr, dx=Bn.x-A.x, dz=Bn.z-A.z, L=Math.hypot(dx,dz), th=-Math.atan2(dz,dx), ux=dx/L, uz=dz/L;
      const mx=(A.x+Bn.x)/2, mz=(A.z+Bn.z)/2, ox=mx-100, oz=mz-255, s=Math.sign((-uz)*ox+(ux)*oz)||1;   // which side of the run is outside the town
      const skip=t=>{ for(const n of [A,Bn]){ const d=Math.abs(t-(n===A?0:L)); if(n.kind==='g'){ const G=GATES.find(q=>q.id===n.id); if(d<G.w/2+TW-0.05) return true; } if(n.kind==='p'&&d<POSTERN.w/2) return true; } return false; };
      const n=Math.max(1,Math.ceil(L/1.2)), pl=L/n;
      for(let i=0;i<n;i++){ const t=(i+0.5)*pl; if(skip(t)) continue; const cx=A.x+ux*t, cz=A.z+uz*t, wy=A.y+(Bn.y-A.y)*(t/L), base=gy(cx,cz)-0.35, g=group(cx,0,cz,WG); g.rotation.y=th;
        B(pl+0.02,0.7,T+0.5,sm(C.st[3]),0,base,0,g); B(pl+0.02,wy-0.1-base,T,sm(C.st[0]),0,base,0,g);
        for(let y=base+1.1;y<wy-0.3;y+=1.05) B(pl+0.04,0.05,T+0.02,sm(C.mortar),0,y,0,g);
        B(pl+0.02,0.1,T-0.2,sm(C.st[2]),0,wy-0.1,0,g);
        B(pl+0.02,0.55,0.3,sm(C.st[1]),0,wy-0.05,s*(T/2-0.15),g); B(0.56,0.62,0.32,sm(C.st[0]),0,wy+0.5,s*(T/2-0.15),g);
        B(pl+0.02,0.45,0.22,sm(C.st[1]),0,wy-0.05,-s*(T/2-0.11),g);
        if(i%3===1) B(0.1,0.85,0.03,0x18181c,0,base+2.1,s*(T/2+0.01),g);
        shade(g);
        if(Math.abs(ux)>0.99||Math.abs(uz)>0.99) box(cx-(Math.abs(ux)>0.5?pl/2:T/2),cz-(Math.abs(uz)>0.5?pl/2:T/2),cx+(Math.abs(ux)>0.5?pl/2:T/2),cz+(Math.abs(uz)>0.5?pl/2:T/2)); else box(cx-0.8,cz-0.8,cx+0.8,cz+0.8); }
      ramp([A.x,A.z],[Bn.x,Bn.z],T-0.5,A.y,Bn.y,'walk'); });
    // the height of the walk at a point on it
    const walkAt=(x,z)=>{ for(const r of RAMP){ if(r.kind!=='walk') continue; const u=ROOFWALK.onR(r,x,z,0); if(u>=0) return ROOFWALK.rY(r,u); } return gy(x,z)+H; };
    const WALKY=walkAt(84,228.8);
    // towers: round, a battered foot, a crenellated top you walk round; the corners have tall conical roofs on posts, the rest a brazier or a ballista
    const ballista=(g,x,y,z,ang)=>{ const b=group(x,y,z,g); b.rotation.y=ang; Cy(0.08,0.12,0.7,6,C.wood,0,0,0,b); const st=B(0.18,0.12,1.5,sm(C.wood),0,0.7,0,b); const bow=new THREE.Mesh(new THREE.TorusGeometry(0.75,0.05,5,12,Math.PI),sm(C.woodD)); bow.position.set(0,0.8,-0.55); bow.rotation.x=-Math.PI/2; b.add(bow);
      const bolt=Cy(0.025,0.025,1.4,5,0x8a6a44,0,0,0,b); bolt.rotation.x=Math.PI/2; bolt.position.set(0,0.86,-0.1); Co(0.05,0.18,5,C.iron,0,0.86,-0.88,b).rotation.x=-Math.PI/2; return b; };
    const brazier=(g,x,y,z)=>{ Cy(0.05,0.08,0.7,6,C.iron,x,y,z,g); Cy(0.3,0.18,0.25,10,C.iron,x,y+0.7,z,g); Sp(0.22,glow(0xff9a40),x,y+0.95,z,g,8,6); Sp(0.13,glow(0xffe08a),x,y+1.12,z,g,6,5); };
    TOWERS.forEach(([x,z,R,cone,ny],i)=>{ const base=ny-H-0.22, g=group(x,base,z,WG), y=H+0.22;
      Cy(R+0.3,R+0.55,0.9,18,sm(C.st[3]),0,0,0,g); Cy(R,R+0.08,H+0.22,18,sm(C.st[0]),0,0,0,g); for(let yy=1.1;yy<H;yy+=1.05) Cy(R+0.012,R+0.012,0.05,18,sm(C.mortar),0,yy,0,g);
      Cy(R+0.12,R+0.12,0.16,18,sm(C.cap),0,y-0.16,0,g); Cy(R-0.06,R-0.06,0.06,16,sm(C.st[2]),0,y-0.02,0,g);
      // which way the walks come in — leave those open in the crenels
      const open=WALLS.flatMap(Wr=>[[Wr.a,Wr.b],[Wr.b,Wr.a]]).filter(([p])=>Math.hypot(p[0]-x,p[1]-z)<0.2).map(([p,o])=>Math.atan2(o[1]-z,o[0]-x));
      const NM=Math.round(R*7); for(let k=0;k<NM;k++){ const a=k/NM*Math.PI*2; if(open.some(o=>Math.abs(Math.atan2(Math.sin(a-o),Math.cos(a-o)))<0.55)) continue; const mx=Math.cos(a)*(R-0.12), mz=Math.sin(a)*(R-0.12);
        const m=B(0.5,0.5,0.3,sm(C.st[1]),mx,y,mz,g); m.rotation.y=-a+Math.PI/2; if(k%2===0){ const t=B(0.42,0.6,0.32,sm(C.st[0]),mx,y+0.5,mz,g); t.rotation.y=-a+Math.PI/2; } }
      for(let k=0;k<3;k++){ const a=k/3*Math.PI*2+0.4; B(0.1,0.8,0.04,0x18181c,Math.cos(a)*(R+0.02),1.7,Math.sin(a)*(R+0.02),g).rotation.y=-a+Math.PI/2; }
      if(cone){ for(let k=0;k<6;k++){ const a=k/6*Math.PI*2+0.26; Cy(0.07,0.08,2.45,6,C.woodD,Math.cos(a)*(R-0.28),y,Math.sin(a)*(R-0.28),g); }
        Cy(R+0.1,R+0.1,0.14,18,sm(C.woodD),0,y+2.4,0,g); Co(R+0.38,2.7,18,sm(C.slate),0,y+2.52,0,g); Sp(0.08,C.gold,0,y+5.25,0,g,6,5); Cy(0.03,0.03,1.0,5,0x2a2a2e,0,y+5.2,0,g); B(0.7,0.4,0.03,C.red,0.36,y+5.85,0,g);
        const out=Math.atan2(z-262,x-100); ballista(g,Math.cos(out)*0.5,y,Math.sin(out)*0.5,-out+Math.PI/2); OBU.push({x0:x+Math.cos(out)*0.5-0.45,z0:z+Math.sin(out)*0.5-0.45,x1:x+Math.cos(out)*0.5+0.45,z1:z+Math.sin(out)*0.5+0.45,y0:base+y-0.2,y1:base+y+1.2}); }
      else { const out=Math.atan2(z-262,x-100); brazier(g,Math.cos(out)*(R-0.55),y,Math.sin(out)*(R-0.55)); OBU.push({x0:x+Math.cos(out)*(R-0.55)-0.32,z0:z+Math.sin(out)*(R-0.55)-0.32,x1:x+Math.cos(out)*(R-0.55)+0.32,z1:z+Math.sin(out)*(R-0.55)+0.32,y0:base+y-0.2,y1:base+y+1.2}); }
      shade(g); const s=R-0.32; SURF.push({x0:x-s,z0:z-s,x1:x+s,z1:z+s,h:base+y}); box(x-R*0.92,z-R*0.92,x+R*0.92,z+R*0.92); });
    // gatehouses: twin square towers standing proud of the wall, the arch between, the portcullis up in its slot, the walk across the top
    const arch=(g,span,top,depth,col)=>{ const sh=new THREE.Shape(); sh.moveTo(-span/2-0.01,0); sh.lineTo(-span/2-0.01,top); sh.lineTo(span/2+0.01,top); sh.lineTo(span/2+0.01,0); const hp=new THREE.Path(); hp.moveTo(-span/2,0); hp.lineTo(-span/2,2.2); hp.absellipse(0,2.2,span/2,Math.min(span/2,top-2.2-0.45),Math.PI,0,true); hp.lineTo(span/2,0); hp.lineTo(-span/2,0); sh.holes.push(hp);
      const ag=new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:false}); ag.translate(0,0,-depth/2); const m=new THREE.Mesh(ag,sm(col)); g.add(m); return m; };
    GATES.forEach(G=>{ const alongX=G.axis==='x', base=ND[G.id].y-H-0.22, g=group(G.x,base,G.z,WG); if(!alongX) g.rotation.y=Math.PI/2; // local x runs along the wall
      const s=alongX?G.out[1]:-G.out[0]; // local +z is outward when s>0
      const tw=2.7, TD=T+1.4, th=H+1.25;
      [-1,1].forEach(sd=>{ const cx=sd*(G.w/2+tw/2); B(tw+0.3,0.8,TD+0.3,sm(C.st[3]),cx,0,s*0.5,g); B(tw,th,TD,sm(C.st[2]),cx,0,s*0.5,g); for(let yy=1.1;yy<th;yy+=1.05) B(tw+0.02,0.05,TD+0.02,sm(C.mortar),cx,yy,s*0.5,g);
        // crenels round each tower's top, and a slit
        const n=4; for(let k=0;k<n;k++){ const u=(k+0.5)/n; B(tw/n*0.9,0.62,0.32,sm(C.st[0]),cx-tw/2+u*tw,th,s*0.5+s*(TD/2-0.16),g); }
        [-1,1].forEach(e=>B(0.32,0.62,TD*0.4,sm(C.st[0]),cx+e*(tw/2-0.16),th,s*0.5+s*TD*0.22,g));
        B(0.1,0.9,0.03,0x18181c,cx,1.9,s*0.5+s*(TD/2+0.01),g); brazier(g,cx,th,s*0.5+s*(TD/2-0.6)); B(tw+0.04,0.16,TD+0.04,sm(C.cap),cx,th-0.16,s*0.5,g); });
      arch(g,G.w,H+0.1,T+0.6,C.st[1]).position.z=s*0.1;
      const ring=new THREE.Mesh(new THREE.TorusGeometry(G.w/2+0.05,0.12,6,20,Math.PI),sm(C.cap)); ring.scale.y=Math.min(G.w/2,H+0.1-2.2-0.45)/(G.w/2); ring.position.set(0,2.2,s*(T/2+0.42)); g.add(ring);
      // the portcullis, raised: its teeth just showing under the arch
      const pz=s*(T/2+0.05); for(let x=-G.w/2+0.25;x<G.w/2-0.1;x+=0.32){ Cy(0.035,0.035,1.6,5,C.iron,x,H-1.45,pz,g); Co(0.05,0.16,4,C.iron,x,H-1.6,pz,g).rotation.x=Math.PI; }
      for(let y=H-1.4;y<H;y+=0.4) B(G.w-0.3,0.05,0.05,sm(C.iron),0,y,pz,g);
      // the gates themselves, swung open against the passage walls
      [-1,1].forEach(sd=>{ const dg=B(0.12,2.6,G.w/2-0.1,sm(C.woodD),sd*(G.w/2-0.1),0,-s*0.2-(G.w/4),g); for(let k=0;k<3;k++) B(0.14,0.08,G.w/2-0.1,sm(C.iron),sd*(G.w/2-0.1),0.4+k*0.9,-s*0.2-(G.w/4),g); });
      // the arms over the gate, and banners
      const sh=Cy(0.45,0.45,0.08,14,sm(C.red),0,0,0,g); sh.rotation.x=Math.PI/2; sh.position.set(0,H-0.2,s*(T/2+0.32)); B(0.36,0.1,0.04,C.gold,0,H-0.22,s*(T/2+0.38),g); B(0.12,0.3,0.04,C.gold,0,H-0.38,s*(T/2+0.38),g);
      [-1,1].forEach(sd=>{ const bx=sd*(G.w/2+tw/2); B(0.7,1.6,0.03,C.red,bx,th-2.2,s*0.5+s*(TD/2+0.03),g); B(0.7,0.12,0.04,C.gold,bx,th-0.66,s*0.5+s*(TD/2+0.04),g); });
      B(G.w+0.2,0.1,T-0.3,sm(C.st[2]),0,H+0.12,0,g); [-1,1].forEach(e=>B(G.w+0.2,0.5,0.3,sm(C.st[1]),0,H+0.12,e*(T/2-0.15),g));
      shade(g);
      // the top: one floor over both towers and the arch
      const ext=G.w/2+tw, y=base+H+0.22; if(alongX){ SURF.push({x0:G.x-ext+0.2,z0:G.z-T/2+0.2,x1:G.x+ext-0.2,z1:G.z+T/2-0.2,h:base+H+0.22}); [-1,1].forEach(sd=>SURF.push({x0:G.x+sd*(G.w/2+tw/2)-tw/2+0.25,z0:G.z+0.5*s-TD/2+0.25,x1:G.x+sd*(G.w/2+tw/2)+tw/2-0.25,z1:G.z+0.5*s+TD/2-0.25,h:base+th})); }
      else { SURF.push({x0:G.x-T/2+0.2,z0:G.z-ext+0.2,x1:G.x+T/2-0.2,z1:G.z+ext-0.2,h:base+H+0.22}); }
      [-1,1].forEach(sd=>{ const cx=sd*(G.w/2+tw/2); if(alongX) box(G.x+cx-tw/2,G.z+s*0.5-TD/2,G.x+cx+tw/2,G.z+s*0.5+TD/2); else box(G.x+s*0.5*(-1)-TD/2,G.z+cx-tw/2,G.x-s*0.5+TD/2,G.z+cx+tw/2); });
      G.top=base+H+0.22; });
    // the postern: a small round-headed door through the west wall, a short tower each side
    { const Pn=POSTERN, base=ND.PO.y-H-0.22, g=group(Pn.x,base,Pn.z,WG); g.rotation.y=Math.PI/2; arch(g,Pn.w,H+0.1,T,C.st[1]); B(Pn.w+0.2,0.1,T-0.3,sm(C.st[2]),0,H+0.12,0,g); [-1,1].forEach(e=>B(Pn.w+0.2,0.5,0.3,sm(C.st[1]),0,H+0.12,e*(T/2-0.15),g));
      const ring=new THREE.Mesh(new THREE.TorusGeometry(Pn.w/2+0.04,0.1,6,16,Math.PI),sm(C.cap)); ring.scale.y=Math.min(Pn.w/2,H-2.2-0.35)/(Pn.w/2); ring.position.set(0,2.2,T/2+0.06); g.add(ring); shade(g);
      box(Pn.x-T/2,Pn.z-Pn.w/2-0.6,Pn.x+T/2,Pn.z-Pn.w/2); box(Pn.x-T/2,Pn.z+Pn.w/2,Pn.x+T/2,Pn.z+Pn.w/2+0.3); }
    // ── stone stairs up the inside of the walls, and up the keep ──
    const stairs=[]; const stair=(foot,top,land,w,ya,yb,extra)=>{ const r=ramp(foot,top,w,ya,yb,'stair',Object.assign({ground:ya<yb-1,stone:1},extra||{})); stairs.push(r); if(land){ const l=ramp(top,land,w,yb,yb,'stair',{landing:1,stone:1}); stairs.push(l); } return r; };
    stair([75.85,270.15],[75.85,264.4],[74.6,264.4],0.85,gy(75.85,270.15),walkAt(74.6,264.4));
    stair([105.0,279.25],[99.0,279.25],[99.0,280.5],0.85,gy(105.0,279.25),walkAt(99.0,280.5));
    stair([124.75,240.8],[124.75,234.4],[126,234.4],0.85,gy(124.75,240.8),walkAt(126,234.4));
    stair([83.6,230.05],[77.2,230.05],[77.2,228.8],0.85,gy(83.6,230.05),walkAt(77.2,228.8));
    // the keep's stairs: up the east face to a landing at the north-east corner, then along the north face to the top
    let KEEP=null; const kb=(WD.buildings||[]).find(b=>b.id==='ih_keep');
    if(kb){ const r=[kb.x+IN,kb.y+IN,kb.x+kb.w-IN,kb.y+kb.h-IN], base=(REG.ih_keep&&REG.ih_keep.g?REG.ih_keep.g.position.y:gy(kb.door.x+0.5,kb.door.y+0.5)+0.02), mid=base+KH/2, top=base+KH+0.06;
      const ex=r[2]+0.45, nz=r[1]-0.45; stair([ex,r[3]+0.45],[ex,nz+0.4],null,0.85,gy(ex,r[3]+0.45),mid); ramp([ex,nz+0.4],[ex,nz],0.85,mid,mid,'stair',{landing:1,stone:1,keep:1}); stairs.push(RAMP[RAMP.length-1]);
      stair([ex,nz],[r[0]+1.05,nz],[r[0]+1.05,r[1]+0.7],0.85,mid,top,{ground:0});
      SURF.push({x0:r[0]+0.35,z0:r[1]+0.35,x1:r[2]-0.35,z1:r[3]-0.35,h:top});
      [[r[0],r[1]],[r[2],r[1]],[r[0],r[3]],[r[2],r[3]]].forEach(([x,z])=>OBU.push({x0:x-0.7,z0:z-0.7,x1:x+0.7,z1:z+0.7,y0:top-0.5,y1:top+2}));
      OBU.push({x0:(r[0]+r[2])/2+1.0,z0:(r[1]+r[3])/2-0.6,x1:(r[0]+r[2])/2+1.4,z1:(r[1]+r[3])/2-0.2,y0:top-0.5,y1:top+4});
      KEEP={r,top}; }
    // the stairs drawn: solid stone steps, a low cheek wall on the open side; their high halves stand in the way on the ground
    stairs.forEach(r=>{ const g=group(0,0,0,WG), ry=-Math.atan2(r.dz,r.dx), nx=-r.dz/r.L, nz=r.dx/r.L, rise=Math.abs(r.yb-r.ya), steps=r.landing?1:Math.max(2,Math.round(rise/0.26));
      for(let i=0;i<steps;i++){ const u=(i+0.5)/steps, x=r.a[0]+r.dx*u, z=r.a[1]+r.dz*u, t=r.ya+(r.yb-r.ya)*(r.landing?0:(i+1)/steps), bot=gy(x,z)-0.1; const m=B(r.L/steps+0.03,Math.max(0.12,t-bot),r.w,sm(C.st[(i%2)?1:2]),x,bot,z,g); m.rotation.y=ry; }
      if(!r.landing){ const k=Math.max(2,Math.round(r.L/0.5)); for(let i=0;i<k;i++){ const u=(i+0.5)/k, x=r.a[0]+r.dx*u+nx*(r.w/2-0.06), z=r.a[1]+r.dz*u+nz*(r.w/2-0.06), t=r.ya+(r.yb-r.ya)*u; const m=B(r.L/k+0.02,0.4,0.12,sm(C.cap),x,t,z,g); m.rotation.y=ry; } }
      shade(g);
      if(r.ground){ const u0=0.3, x0=r.a[0]+r.dx*u0, z0=r.a[1]+r.dz*u0; box(Math.min(x0,r.b[0])-(Math.abs(r.dz)>0.1?r.w/2:0)-0.02,Math.min(z0,r.b[1])-(Math.abs(r.dx)>0.1?r.w/2:0)-0.02,Math.max(x0,r.b[0])+(Math.abs(r.dz)>0.1?r.w/2:0)+0.02,Math.max(z0,r.b[1])+(Math.abs(r.dx)>0.1?r.w/2:0)+0.02); }
      else if(r.keep||(!r.landing&&r.ya>0.5)){ box(Math.min(r.a[0],r.b[0])-(Math.abs(r.dz)>0.1?r.w/2:0),Math.min(r.a[1],r.b[1])-(Math.abs(r.dx)>0.1?r.w/2:0),Math.max(r.a[0],r.b[0])+(Math.abs(r.dz)>0.1?r.w/2:0),Math.max(r.a[1],r.b[1])+(Math.abs(r.dx)>0.1?r.w/2:0)); } });
    // the keep's own walls as an obstacle (the world already stops you at its tiles; this keeps the stairs' gap honest)
    // stakes before the south wall: rows of sharpened logs crossed in an X, the road left clear
    { const g=group(0,0,0,WG), z=283.2; [[77,90.6],[96.6,104.4]].forEach(([x0,x1])=>{ for(let x=x0;x<x1;x+=0.75){ const y=gy(x,z); [-1,1].forEach(sd=>{ const st=Cy(0.06,0.06,1.6,5,sm(C.wood),0,0,0,g); st.position.set(x,y+0.5,z); st.rotation.set(sd*0.7,0,0.15*sd); const tp=Co(0.06,0.2,5,0xb89868,0,0,0,g); tp.position.set(x+0.12*sd,y+0.5+Math.cos(0.7)*0.8,z-sd*Math.sin(0.7)*0.8); tp.rotation.set(sd*0.7,0,0.15*sd); }); }
        const L=x1-x0; const rail=Cy(0.07,0.07,L,6,sm(C.woodD),0,0,0,g); rail.rotation.z=Math.PI/2; rail.position.set((x0+x1)/2,gy((x0+x1)/2,z)+0.55,z); box(x0-0.2,z-0.55,x1+0.2,z+0.55); }); shade(g); }
    mergeStatic(WG);
    // ═══ the mine ═══
    const M=group(0,0,0,MG);
    // rails: from the forge yard to the cliff, and a spur to the headframe
    const rails=(pts)=>{ for(let i=0;i<pts.length-1;i++){ const [ax,az]=pts[i], [bx,bz]=pts[i+1], dx=bx-ax, dz=bz-az, L=Math.hypot(dx,dz), th=-Math.atan2(dz,dx), g=group((ax+bx)/2,gy((ax+bx)/2,(az+bz)/2)+0.02,(az+bz)/2,M); g.rotation.y=th;
        for(let s=-L/2+0.2;s<L/2;s+=0.45) B(0.18,0.06,0.95,sm(0x5a4030),s,0,0,g); [-0.3,0.3].forEach(o=>B(L,0.07,0.06,sm(0x5e6066),0,0.06,o,g)); } };
    rails([[108,257.5],[118,257.5],[123.0,257.5]]); rails([[117.5,257.5],[120.5,253.5],[121.5,249.6]]); rails([[118.6,257.5],[121.6,254.3],[126.9,254.3]]);   // the old line runs on to the Deepcut; the working seam has its own spur
    // the adit: a timbered mouth in the cliff, dark inside, a lamp, a sign, a cart waiting
    { const x=126.9, z=254.3, y=gy(x-0.6,z), g=group(x,y,z,M); g.rotation.y=Math.PI/2;   // the working adit, north of the old Deepcut
      for(let k=0;k<9;k++){ const a=k/9*Math.PI, rk=new THREE.Mesh(new THREE.DodecahedronGeometry(0.75+hsh(k,3)*0.45,0),sm(k%2?0x6e6862:0x5e5852)); rk.position.set(Math.cos(a)*1.55,Math.sin(a)*2.0+0.1,-0.5-hsh(k,7)*0.3); rk.rotation.set(k,k*2,k*3); g.add(rk); }
      const kn=new THREE.Mesh(new THREE.SphereGeometry(1.9,9,6,0,Math.PI*2,0,Math.PI/2),sm(0x625c55)); kn.scale.set(1.0,0.85,0.8); kn.position.set(0,1.2,-1.1); g.add(kn); B(2.0,2.3,0.6,0x0c0c0e,0,0,-0.05,g);
      [-1,1].forEach(s=>{ Cy(0.13,0.15,2.4,7,sm(C.wood),s*1.0,0,0.3,g); }); B(2.5,0.3,0.32,sm(C.wood),0,2.35,0.3,g); B(2.2,0.2,0.28,sm(C.woodD),0,2.65,0.3,g);
      for(let k=0;k<3;k++) Cy(0.12,0.13,2.3,7,sm(C.woodD),0,0,0,g).position.set(-0.6+k*0.6,0.02,-0.5-k*0.25);
      Sp(0.1,glow(0xffc070),0.75,1.9,0.5,g,8,6); B(0.05,0.3,0.05,C.iron,0.75,2.0,0.45,g);
      const sg=B(1.3,0.42,0.06,sm(0x8a6a44),0,2.95,0.48,g); shade(g);
      // a cart on the rails at the mouth, heaped with ore
      const cg=group(125.4,gy(125.4,254.3)+0.1,254.3,M); B(1.0,0.55,0.75,sm(C.rust),0,0.18,0,cg); for(let k=0;k<6;k++) Sp(0.14,C.ore,-0.3+(k%3)*0.3,0.78,-0.15+Math.floor(k/3)*0.3,cg,5,4); [-0.35,0.35].forEach(a=>[-0.36,0.36].forEach(c=>{ const w=Cy(0.13,0.13,0.06,8,C.iron,0,0,0,cg); w.rotation.x=Math.PI/2; w.position.set(a,0.13,c); }));
      box(126.0,253.0,128.5,255.6); }
    // the headframe: two legs and two back-stays of timber, the sheave wheel at the top, the shaft collar and cage below, the winch-house
    let SHEAVE=null, DRUM=null;
    { const x=121.5, z=248.0, y=gy(x,z), g=group(x,y,z,M), Hf=7.0;
      B(2.4,0.35,2.4,sm(C.woodD),0,0,0,g); B(1.6,0.05,1.6,0x0a0a0c,0,0.33,0,g); [-1,1].forEach(s=>B(1.9,0.25,0.22,sm(C.wood),0,0.35,s*0.9,g));
      // the cage in the shaft head, and its rope up to the wheel
      B(0.9,1.3,0.9,sm(C.iron),0,0.4,0,g); B(0.8,1.2,0.82,0x1a1a1e,0,0.45,0,g); Cy(0.02,0.02,Hf-1.6,4,0x2a2a2e,0,1.7,0.18,g);
      const leg=(ax,az,bx,bz,h)=>{ const L=Math.hypot(bx-ax,h,bz-az), m=Cy(0.13,0.16,L,6,sm(C.wood),0,0,0,g); m.position.set((ax+bx)/2,h/2,(az+bz)/2); m.lookAt(bx+x,h+y,bz+z); m.rotateX(Math.PI/2); return m; };
      [-0.7,0.7].forEach(o=>{ leg(o-0.3,-1.1,o,0.0,Hf); leg(o-0.3,1.1,o,0.0,Hf); leg(o,3.4,o,0.1,Hf-0.3); });
      for(let k=1;k<4;k++){ const yy=k*Hf/4; const cb=B(1.6,0.14,0.14,sm(C.woodD),0,yy,0,g); }
      B(1.7,0.25,0.5,sm(C.woodD),0,Hf-0.1,0,g);
      SHEAVE=group(x,y+Hf+0.7,z,MG); const wh=new THREE.Mesh(new THREE.TorusGeometry(0.8,0.07,6,20),sm(C.iron)); wh.rotation.y=Math.PI/2; SHEAVE.add(wh);
      for(let k=0;k<6;k++){ const sp=B(0.05,1.56,0.05,sm(C.iron),0,-0.78,0,SHEAVE); sp.rotation.x=k/6*Math.PI; sp.position.set(0,0,0); sp.geometry.translate(0,0,0); }
      Cy(0.14,0.14,0.3,8,C.iron,0,-0.15,0,SHEAVE).rotation.z=Math.PI/2; ANIM.push(dt=>{ SHEAVE.rotation.x+=dt*0.9; });
      // the winch-house: a stone shed with a drum, the rope running from it up to the wheel
      const wx=x, wz=z+4.2, wy=gy(wx,wz), wg=group(wx,wy,wz,M); B(2.6,2.2,2.2,sm(C.st[1]),0,0,0,wg); gable(wg,{cx:0,cz:0},-1.3,-1.1,1.3,1.1,2.2,0.8,C.slate,true);
      B(0.7,1.4,0.05,0x2a2018,0,0,-1.12,wg); B(0.5,0.5,0.05,glow(0xffc070),0.8,1.1,-1.12,wg); const rope=Cy(0.025,0.025,Math.hypot(4.2,Hf-1.6),4,0x2a2a2e,0,0,0,M); rope.position.set(x,y+(Hf+1.6)/2+0.2,z+2.1); rope.rotation.x=Math.atan2(4.2,Hf-1.6);
      DRUM=group(wx,wy+1.4,wz-1.4,MG); const dr=Cy(0.35,0.35,1.1,12,sm(C.woodD),0,0,0,DRUM); dr.rotation.z=Math.PI/2; dr.position.set(0,0,0); ANIM.push(dt=>{ DRUM.rotation.x-=dt*0.9; });
      box(x-1.25,z-1.3,x+1.25,z+1.3); box(wx-1.35,wz-1.15,wx+1.35,wz+1.15); [-0.7,0.7].forEach(o=>box(x+o-0.2,z+3.2,x+o+0.2,z+3.6)); }
    // the smelter: a tapering stone furnace, its mouth glowing, slag beside it; the waterwheel on its east side driving the bellows,
    // fed by a timber flume on trestles from a spring in the cliff
    let WHEEL=null, SMOKE=[];
    { const x=113.5, z=251.4, y=gy(x,z), g=group(x,y,z,M);
      for(let k=0;k<6;k++){ const s=3.0-k*0.28; B(s,1.05,s,sm(C.st[k%2?1:3]),0,k*1.05,0,g); }
      B(1.1,1.6,0.5,sm(C.st[2]),0,6.3,0,g); B(0.9,0.12,0.6,sm(C.cap),0,7.9,0,g);
      const mo=new THREE.Mesh(new THREE.TorusGeometry(0.45,0.12,6,12,Math.PI),sm(C.cap)); mo.position.set(0,0.75,1.52); g.add(mo); B(0.9,0.75,0.05,glow(0xff7a2a),0,0,1.51,g); Sp(0.42,glow(0xffa040),0,0.6,1.55,g,10,6).scale.set(1,0.6,0.3);
      B(1.2,0.12,0.5,sm(0x3a3a3e),0,0.02,1.9,g); B(0.12,0.04,0.9,glow(0xff8a30),0,0.1,2.2,g);
      // the bellows-house on the east, and the wheel
      B(1.8,2.0,2.2,sm(C.wood),2.3,0,0,g); gable(g,{cx:0,cz:0},1.4,-1.1,3.2,1.1,2.0,0.6,C.slate,false);
      WHEEL=group(x+3.6,y+1.95,z,MG); const R=1.75; const rim=new THREE.Mesh(new THREE.TorusGeometry(R,0.09,6,22),sm(C.woodD)); rim.rotation.y=Math.PI/2; WHEEL.add(rim);
      for(let k=0;k<12;k++){ const a=k/12*Math.PI*2; const pd=B(0.6,0.08,0.34,sm(C.wood),0,0,0,WHEEL); pd.position.set(0,Math.sin(a)*R,Math.cos(a)*R); pd.rotation.x=-a; }
      for(let k=0;k<4;k++){ const sp=B(0.08,2*R,0.08,sm(C.woodD),0,-R,0,WHEEL); sp.rotation.x=k/4*Math.PI; } Cy(0.16,0.16,0.9,8,C.iron,0,0,0,WHEEL).rotation.z=Math.PI/2;
      ANIM.push(dt=>{ WHEEL.rotation.x-=dt*0.7; });
      // the flume, from the spring in the cliff to over the wheel, on trestles
      const fz=z, fx0=x+3.6, fx1=126.9, fy=y+1.95+R+0.35; const fg=group(0,0,0,M);
      B(fx1-fx0+0.3,0.12,0.6,sm(C.wood),(fx0+fx1)/2,fy,fz,fg); [-1,1].forEach(s=>B(fx1-fx0+0.3,0.3,0.08,sm(C.woodD),(fx0+fx1)/2,fy+0.1,fz+s*0.27,fg)); B(fx1-fx0,0.03,0.42,0x5a8ab0,(fx0+fx1)/2,fy+0.2,fz,fg);
      for(let tx=fx0+1.4;tx<fx1-0.4;tx+=2.4){ const ty=gy(tx,fz); [-0.3,0.3].forEach(o=>Cy(0.06,0.07,fy-ty,5,sm(C.woodD),tx,ty,fz+o,fg)); B(0.1,0.1,0.8,sm(C.woodD),tx,ty+(fy-ty)*0.5,fz,fg); box(tx-0.15,fz-0.45,tx+0.15,fz+0.45); }
      // the water falling onto the wheel, and the spring pouring out of the rock
      const fall=B(0.5,0.9,0.06,0x8ac0e0,0,0,0,MG); fall.position.set(fx0+0.1,fy-0.2,fz+0.2); fall.material.transparent=true; fall.material.opacity=0.55;
      Sp(0.35,0x6a9ac0,fx1,fy+0.3,fz,fg,8,6); B(0.8,0.5,1.2,sm(0x6e6862),fx1+0.2,fy-0.2,fz,fg);
      // smoke from the furnace top
      for(let k=0;k<5;k++){ const pf=Sp(0.4,0x6a6a6e,x,y+8,z,MG,7,5); pf.material=pf.material.clone(); pf.material.transparent=true; pf.material.depthWrite=false; SMOKE.push({m:pf,t:k/5}); }
      ANIM.push(dt=>{ SMOKE.forEach(s=>{ s.t=(s.t+dt*0.12)%1; s.m.position.set(x+s.t*1.4,y+8+s.t*4,z-s.t*0.6); s.m.scale.setScalar(0.6+s.t*1.8); s.m.material.opacity=0.45*(1-s.t); }); });
      box(x-1.55,z-1.55,x+1.55,z+1.55); box(x+1.35,z-1.15,x+3.25,z+1.15); box(x+3.3,z-1.9,x+3.9,z+1.9); }
    // the sorting shed: an open roof on posts over the picking tables; ore bins and spoil heaps
    { const x0=120.8, z0=260.4, x1=125.4, z1=263.6, g=group(0,0,0,M), y=gy((x0+x1)/2,(z0+z1)/2);
      [[x0,z0],[x1,z0],[x0,z1],[x1,z1],[(x0+x1)/2,z0],[(x0+x1)/2,z1]].forEach(([x,z])=>{ Cy(0.1,0.12,2.5,6,sm(C.wood),x,y,z,g); box(x-0.14,z-0.14,x+0.14,z+0.14); });
      gable(g,{cx:0,cz:0},x0,z0,x1,z1,2.5,0.7,C.slate,true);
      [z0+0.9,z1-0.9].forEach(z=>{ B(x1-x0-0.8,0.1,0.7,sm(C.wood),(x0+x1)/2,y+0.85,z,g); [x0+0.6,x1-0.6].forEach(x=>B(0.1,0.85,0.6,sm(C.woodD),x,y,z,g)); for(let k=0;k<8;k++) Sp(0.11,k%3?C.ore:0x9a8a5a,x0+0.7+k*0.45,y+1.0,z+(k%2?0.1:-0.1),g,5,4); });
      // bins of sorted ore: copper-green, iron-red, galena-grey
      [[0x4a7a5a,x0-1.2],[0x8a4a3a,x0-2.4],[0x7a7a82,x0-3.6]].forEach(([col,bx])=>{ const bz=z1-0.6, by=gy(bx,bz); B(1.0,0.7,1.0,sm(C.woodD),bx,by,bz,g); for(let k=0;k<5;k++) Sp(0.16,col,bx-0.25+(k%3)*0.25,by+0.72,bz-0.2+Math.floor(k/3)*0.35,g,5,4); box(bx-0.55,bz-0.55,bx+0.55,bz+0.55); });
      // spoil heaps below the sorting shed
      [[124.2,265.6,1.2],[122.4,266.4,0.85]].forEach(([x,z,s])=>{ const c=Co(1.3*s,1.5*s,9,sm(0x6e665e),x,gy(x,z),z,g); box(x-1.0*s,z-1.0*s,x+1.0*s,z+1.0*s); });
      shade(g); }
    shade(M); mergeStatic(M);
    world.anim.push((t,dt)=>{ dt=Math.min(0.1,dt||0.016); const P=ENGINE.P; if(Math.abs(P.x-100)>70||Math.abs(P.z-255)>70) return; ANIM.forEach(f=>f(dt)); });
    // a soldier on the wall-walk and one atop the keep
    if(typeof addPerson==='function') [[84,228.8,WALKY,'A sentry on the wall',['All quiet on the north wall. The pond’s a better moat than any we could dig.','“Except the LORD keep the city, the watchman waketh but in vain.” — Psalm 127:1']],
      [KEEP?(KEEP.r[0]+KEEP.r[2])/2-1:92,KEEP?(KEEP.r[1]+KEEP.r[3])/2:237,KEEP?KEEP.top:KH,'The watch captain',['From the keep you can see the whole valley — the forest road, the highway, the smoke of the smelter.','The miners dig the iron; we keep the gate. Each to his calling.']]].forEach(([x,z,y,who,lines])=>{ try{ const f=addPerson(world,scene,'guard',x,z,y,who,lines); if(f){ f.still=true; f.y=y; if(f.g) f.g.position.y=y; } }catch(e){} });
    const W=ROOFWALK.attach(world,{box:[70,224,131,287],SURF,RAMP,OBU,OBG,LAD,key:'atIh',ladWho:'A ladder'});
    world.ironhold={get up(){ return W.up; },set up(v){ W.up=v; },surf:W.surf,SURF,RAMP,OBG,OBU,GATES,TOWERS,WALLS,KEEP,WALKY}; }
  return {draw,attach,REG};
})();
