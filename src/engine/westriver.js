// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  WESTRIVER (V375) — the West River, from the north coast down past Dusthaven to Thornwood, made a river you have to
//  cross (tools/westriver.py lays the water and the north road's great bridge; WORLD_DATA.westriver carries the plan):
//   • its banks by reach: gentle meadow banks with willows and reeds at the estuary and the lower reach; steep earth banks
//     (a shoulder you can't climb out over, except at the landings — gravel beaches every so often and at the bridge);
//     a gorge of grey rock cliffs with white water, a ledge fall and a stream spilling in from the west rim; a rocky
//     reach of rapids lower down with its own ledge fall; a quiet wadeable stretch past Dusthaven
//   • crossings: the great bridge on the north road (world.js builds it from the tiles), a rope bridge over the gorge
//     between its rims, a fallen oak across the rapids
//   • the current: strong (it carries a swimmer downstream twice as fast as other rivers), fiercer in the gorge and the
//     rapids — you can swim it, slowly
//   WESTRIVER.shape(o) — from world.js's land-builder (after HEARTHVALE.shape): raises the banks and the gorge's walls
//   WESTRIVER.attach(world,WD) — the rest. Walking via ROOFWALK (save key atWr).
// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  V376: the kit is shared — RIVERKIT(key, opts) makes one river from WORLD_DATA[key]; the West River and the Crystal River
//  (tools/crystalriver.py) are both made with it, each with its own banks, rocks, crossings and current.
function RIVERKIT(KEY,O){
  const sm=u=>{ u=Math.max(0,Math.min(1,u)); return u*u*(3-2*u); };
  const PLAN=(typeof WORLD_DATA!=='undefined'&&WORLD_DATA[KEY])||null;
  // the course, densified, and a coarse grid of nearest points for quick distance
  let PTS=[], GRID=null; const GX0=226, GY0=40, GW=72, GH=470;
  if(PLAN){ const C=PLAN.course; for(let i=0;i<C.length-1;i++){ const [ax,ay]=C[i], [bx,by]=C[i+1], n=Math.max(1,Math.round(Math.hypot(bx-ax,by-ay)/0.5)); for(let k=0;k<n;k++){ const u=k/n; PTS.push([ax+(bx-ax)*u,ay+(by-ay)*u]); } } PTS.push(C[C.length-1]); }
  const near=(x,y)=>{ let bd=1e9, by=0, bx=0, bi=0; const i0=Math.max(0,LAST-60), i1=Math.min(PTS.length-1,LAST+60);
    const scan=(a,b)=>{ for(let i=a;i<=b;i++){ const p=PTS[i], d=(p[0]-x)*(p[0]-x)+(p[1]-y)*(p[1]-y); if(d<bd){ bd=d; bx=p[0]; by=p[1]; bi=i; } } };
    scan(i0,i1); if(bi===i0||bi===i1||Math.sqrt(bd)>12) scan(0,PTS.length-1); LAST=bi; return {d:Math.sqrt(bd),cx:bx,cy:by,i:bi}; };
  let LAST=0;
  const REACH=y=>{ if(!PLAN) return null; for(const r of PLAN.reaches) if(y>=r[0]&&y<r[1]) return {y0:r[0],y1:r[1],kind:r[2],hw:r[3]}; return null; };
  const hwAt=y=>{ const R=PLAN.reaches; for(let k=0;k<R.length;k++){ const [a,b,,h]=R[k]; if(y>=a&&y<b){ if(k>0&&y<a+3) return h+(R[k-1][3]-h)*(1-(y-a+3)/6); if(k<R.length-1&&y>b-3) return h+(R[k+1][3]-h)*((y-b+3)/6); return h; } } return 0; };
  // the banks' height above the land by reach; eased into each reach over 6 tiles
  const BANK=O.bank;
  const bankH=y=>{ let v=0; for(const r of PLAN.reaches){ const B=BANK[r[2]]; if(!B) continue; v=Math.max(v,B*sm((y-r[0])/6)*sm((r[1]-y)/6)); } return v; };
  // the landings: in the earth reaches a gravel beach every ~24 tiles (and one just below the gorge, one above the bridge)
  const LANDS=[]; if(PLAN){ PLAN.reaches.forEach(r=>{ if(O.landKinds.indexOf(r[2])<0) return; for(let y=r[0]+7;y<r[1]-4;y+=24) LANDS.push(y); }); (O.lands||[]).forEach(y=>LANDS.push(y)); }
  const landW=y=>{ let w=0; for(const ly of LANDS) w=Math.max(w,sm(1-Math.abs(y-ly)/5)); return w; };
  const steepAt=(y,d,hw)=>{ const r=REACH(y); if(!r) return 0; const k=O.steep[r.kind]||0; if(!k) return 0; return d<hw+2.2&&landW(y)<0.3?k:0; };
  function shape(o){ if(!PLAN) return; const {U,GR,R1,T}=o, [bx0,by0,bx1,by1]=PLAN.box, X0=bx0-16, X1=bx1+12, Y0=by0, Y1=by1, w=X1-X0+1, h=Y1-Y0+1, ST=new Float32Array(w*h);
    const isW=t=>t===3||t===20||t===21||t===29;
    for(let y=Y0;y<=Y1;y++) for(let x=X0;x<=X1;x++){ const n=near(x,y), hw=hwAt(n.cy); if(hw<=0) continue; const B=bankH(n.cy); if(B<=0) continue;
      const t=T(x,y), t2=T(x-1,y-1); if(isW(t)||isW(t2)||t===5||t===12||t2===12) continue;
      const lw=landW(n.cy), rise=sm((n.d-hw+0.1)/(B>3?1.6:1.0)), fall=1-sm((n.d-hw-(B>3?9:3.5))/(B>3?6:3));
      const lift=B*rise*fall*(1-lw*0.92)*(0.9+0.1*Math.sin(x*0.7+y*0.37));
      if(lift>0.01) U[y*R1+x]+=lift; ST[(y-Y0)*w+(x-X0)]=steepAt(n.cy,n.d,hw); }
    // walkable everywhere but at the bank's face (there the cap is the face's own steepness, so a cut bank or a cliff stands)
    for(let pass=0;pass<2;pass++){
      for(let y=Y0;y<=Y1;y++) for(let x=X0;x<=X1;x++){ const v=y*R1+x, G=Math.max(GR[v],ST[(y-Y0)*w+(x-X0)]||0.52); U[v]=Math.min(U[v],U[v-1]+G,U[v-R1]+G,U[v-R1-1]+G*1.41,U[v-R1+1]+G*1.41); }
      for(let y=Y1;y>=Y0;y--) for(let x=X1;x>=X0;x--){ const v=y*R1+x, G=Math.max(GR[v],ST[(y-Y0)*w+(x-X0)]||0.52); U[v]=Math.min(U[v],U[v+1]+G,U[v+R1]+G,U[v+R1+1]+G*1.41,U[v+R1-1]+G*1.41); } }
    // a level shelf at each end of the rope bridge and the fallen oak, so you step on and off them from even ground
    const FX=new Uint8Array(w*h), ENDS=[]; ['rope','log'].forEach(k=>{ const c=PLAN[k]; if(c) ENDS.push(c.a,c.b); });
    ENDS.forEach(([ex,ey])=>{ const fx=Math.floor(ex), fy=Math.floor(ey), ux=ex-fx, uy=ey-fy, hgt=U[fy*R1+fx]*(1-ux)*(1-uy)+U[fy*R1+fx+1]*ux*(1-uy)+U[(fy+1)*R1+fx]*(1-ux)*uy+U[(fy+1)*R1+fx+1]*ux*uy; for(let y=Math.floor(ey-2);y<=Math.ceil(ey+2);y++) for(let x=Math.floor(ex-2);x<=Math.ceil(ex+2);x++){ if(Math.hypot(x-ex,y-ey)>1.3) continue; const t=T(x,y); if(isW(t)) continue; U[y*R1+x]=hgt; FX[(y-Y0)*w+(x-X0)]=1; } });
    if(ENDS.length) for(let pass=0;pass<2;pass++){
      for(let y=Y0;y<=Y1;y++) for(let x=X0;x<=X1;x++){ if(FX[(y-Y0)*w+(x-X0)]) continue; const v=y*R1+x, G=Math.max(GR[v],ST[(y-Y0)*w+(x-X0)]||0.52); U[v]=Math.min(U[v],U[v-1]+G,U[v-R1]+G,U[v-R1-1]+G*1.41,U[v-R1+1]+G*1.41); }
      for(let y=Y1;y>=Y0;y--) for(let x=X1;x>=X0;x--){ if(FX[(y-Y0)*w+(x-X0)]) continue; const v=y*R1+x, G=Math.max(GR[v],ST[(y-Y0)*w+(x-X0)]||0.52); U[v]=Math.min(U[v],U[v+1]+G,U[v+R1]+G,U[v+R1+1]+G*1.41,U[v+R1-1]+G*1.41); } } }

  // ═══ the colours ═══
  const C={granite:[0x9aa0a8,0x8a9098,0xb0b6bc,0x7a8088,0xa4aab0],basalt:[0x2e2e34,0x3a3a42,0x26262c,0x44444c],snow:0xf2f6fa,sand:[0xc8a878,0xb8946a,0xd4b68a,0xa8845c,0xc09c70],earth:[0x7a5a3a,0x6a4a2e,0x8a6a44],rock:[0x8a8680,0x7a766e,0x96928a,0x6e6a62,0x84807a],rockD:0x5a5650,moss:0x5a7a3a,foam:0xf4f8fa,wood:0x7a5a3a,woodD:0x4e3826,woodL:0xa88a5e,
    plank:[0x9a7650,0x8a6a44,0xa48056,0x7e6040],rope:0xb89a6a,bark:0x5e4632,barkL:0x7a5e44,cut:0xc8a070,willow:[0x7aa04a,0x6a9440,0x8aae58],reed:[0x7a9a4a,0x8aa858,0x6a8a3e],gravel:0x9a9284};
  const S_=c=>softMat(c);

  function attach(world,WD){ try{ attach0(world,WD); }catch(e){ console.warn(KEY,e); } }
  function attach0(world,WD){ if(!world||!world.scene||!PLAN||world[KEY]) return; const scene=world.scene, G0=world.ground, gy=(x,z)=>G0(x,z), WL=-0.3;
    if(!world.T||world.T(Math.round(PLAN.course[6][0]),Math.round(PLAN.course[6][1]))===undefined) return;
    const SURF=[], RAMP=[], OBU=[], OBG=[], LAD=[], ANIM=[], SG=group(0,0,0,scene), MOV=group(0,0,0,scene);
    const ramp=(a,b,w,ya,yb,kind,extra)=>{ const r=Object.assign({a,b,w,ya,yb,kind},extra||{}); ROOFWALK.prep(r); RAMP.push(r); return r; };
    const isW=(x,z)=>{ const t=world.T(Math.floor(x),Math.floor(z)); return t===3||t===20||t===21||t===29; };
    const rnd=(()=>{ let s=1234567; return ()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; })();
    const post=(g,x,y0,y1,z,r,c)=>Cy(r||0.09,(r||0.09)*1.1,Math.max(0.05,y1-y0),6,S_(c||C.woodD),x,y0,z,g);
    const side=(n,s)=>{ // a point at distance d to one side of the course at its point n (s=-1 west, +1 east)
      const i=n.i, a=PTS[Math.max(0,i-2)], b=PTS[Math.min(PTS.length-1,i+2)], tx=b[0]-a[0], tz=b[1]-a[1], l=Math.hypot(tx,tz)||1; return [-tz/l*s*-1,tx/l*s*-1]; };
    // walk the course: for every point, what reach, how wide, which way is across
    const along=[]; for(let i=0;i<PTS.length;i+=2){ const p=PTS[i], a=PTS[Math.max(0,i-2)], b=PTS[Math.min(PTS.length-1,i+2)], tx=b[0]-a[0], tz=b[1]-a[1], l=Math.hypot(tx,tz)||1;
      along.push({x:p[0],z:p[1],tx:tx/l,tz:tz/l,nx:tz/l,nz:-tx/l,hw:hwAt(p[1]),r:REACH(p[1]),i}); }
    // ── rock: the gorge's walls and the rapids' — sandstone crags piled up the cliff faces, in tiers, boulders in the stream ──
    const ROCKG=new THREE.IcosahedronGeometry(1,0), rockM={}; const rk=(c)=>rockM[c]||(rockM[c]=S_(c));
    const crag=(x,y,z,sx,sy,sz,c,ry,g)=>{ const m=new THREE.Mesh(ROCKG,rk(c)); m.position.set(x,y,z); m.scale.set(sx,sy,sz); m.rotation.set((rnd()-0.5)*0.5,ry,(rnd()-0.5)*0.5); (g||SG).add(m); return m; };
    along.forEach((q,k)=>{ if(!q.r) return; const K=q.r.kind; const pal=O.crag[K]; if(!pal) return; if(k%2) return;
      [-1,1].forEach(s=>{ const gt=gy(q.x+q.nx*s*(q.hw+3.0),q.z+q.nz*s*(q.hw+3.0)), H=Math.max(1,gt-WL), tiers=Math.max(1,Math.round(H/1.6));
        for(let t=0;t<tiers;t++){ const u=(t+0.5)/tiers, d=q.hw+0.35+u*1.9+(rnd()-0.5)*0.4, x=q.x+q.nx*s*d+q.tx*(rnd()-0.5)*0.8, z=q.z+q.nz*s*d+q.tz*(rnd()-0.5)*0.8, y=WL-0.2+u*H;
          crag(x,y,z,1.0+rnd()*0.8,0.8+rnd()*0.7,0.7+rnd()*0.5,C[pal][(k+t+(s>0?2:0))%5],Math.atan2(q.tx,q.tz)+(rnd()-0.5)); }
        if(rnd()<0.35) crag(q.x+q.nx*s*(q.hw+2.6),gt-0.15,q.z+q.nz*s*(q.hw+2.6),0.7,0.35,0.6,C[pal][(k+3)%5],rnd()*3); if(O.snow&&rnd()<0.4) crag(q.x+q.nx*s*(q.hw+2.2),gt-0.05,q.z+q.nz*s*(q.hw+2.2),0.9,0.12,0.7,C.snow,rnd()*3); });
      if(k%4===0){ const o=(rnd()-0.5)*q.hw*1.2, bx=q.x+q.nx*o, bz=q.z+q.nz*o, r=0.35+rnd()*0.4; crag(bx,WL-0.05,bz,r*1.3,r*0.8,r,C[pal][k%5],rnd()*3); } });
    // ── the earth banks: their cut faces, bare earth with roots hanging, except at the landings ──
    along.forEach((q,k)=>{ if(!q.r||q.r.kind!=='earth'||landW(q.z)>0.3) return;
      [-1,1].forEach(s=>{ const d=q.hw+0.75, x=q.x+q.nx*s*d, z=q.z+q.nz*s*d, top=gy(q.x+q.nx*s*(q.hw+1.4),q.z+q.nz*s*(q.hw+1.4)); if(top<0.4) return;
        const f=B(0.45,top-WL+0.15,1.35,S_(C.earth[k%3]),0,0,0,SG); f.position.set(x,WL-0.3,z); f.rotation.order='YZX'; f.rotation.y=Math.atan2(q.tx,q.tz); f.rotation.z=-s*0.28;
        const tilt=group(x,top,z,SG); tilt.rotation.y=Math.atan2(q.tx,q.tz); if(k%3===0) for(let r=0;r<2;r++){ const L=0.3+rnd()*0.5; B(0.02,L,0.02,S_(C.bark),-s*0.45,-L,(rnd()-0.5)*1.1,tilt); } }); });
    // ── basalt banks: dark hexagonal columns stood in ranks up the bank faces, their tops stepped like a stair ──
    if(O.basalt){ const HEX=new THREE.CylinderGeometry(1,1,1,6), bm={}; const bmat=c=>bm[c]||(bm[c]=S_(c));
      along.forEach((q,k)=>{ if(!q.r||O.basalt.indexOf(q.r.kind)<0||landW(q.z)>0.3) return;
        [-1,1].forEach(s=>{ const top=gy(q.x+q.nx*s*(q.hw+1.8),q.z+q.nz*s*(q.hw+1.8)); if(top<0.3) return;
          for(let j=0;j<3;j++){ const d=q.hw+0.15+j*0.5+rnd()*0.15, x=q.x+q.nx*s*d+q.tx*(rnd()-0.5)*0.8, z=q.z+q.nz*s*d+q.tz*(rnd()-0.5)*0.8, h=Math.max(0.4,(top-WL)*(0.55+0.22*j)+(rnd()-0.5)*0.4), r=0.24+rnd()*0.08;
            const m=new THREE.Mesh(HEX,bmat(C.basalt[(k+j)%4])); m.scale.set(r,h,r); m.position.set(x,WL-0.4+h/2,z); m.rotation.y=rnd(); SG.add(m); } }); }); }
    // ── the meadow reaches: willows leaning over the water, reeds along the shallows; gravel at the landings ──
    const willow=(x,z,lean)=>{ const y=gy(x,z), g=group(x,y,z,SG); g.rotation.y=lean; const tr=Cy(0.2,0.3,2.6,7,S_(C.bark),0,0,0,g); tr.rotation.z=0.25; const top=group(0.65,2.5,0,g);
      for(let k=0;k<5;k++) Sp(0.9+rnd()*0.4,S_(C.willow[k%3]),(rnd()-0.5)*1.4,0.2+rnd()*0.4,(rnd()-0.5)*1.4,top,7,5).scale.y=0.55;
      for(let k=0;k<22;k++){ const a=k/22*Math.PI*2, r=0.9+rnd()*0.7, L=1.3+rnd()*1.3; B(0.06,L,0.14,S_(C.willow[k%3]),Math.cos(a)*r,-L+0.3,Math.sin(a)*r,top); } };
    const reeds=(x,z)=>{ const y=gy(x,z); for(let k=0;k<7;k++){ const h=0.6+rnd()*0.7, a=rnd()*6.28, r=rnd()*0.35; const m=Cy(0.012,0.02,h,3,S_(C.reed[k%3]),x+Math.cos(a)*r,Math.min(y,WL)-0.05,z+Math.sin(a)*r,SG); m.rotation.z=(rnd()-0.5)*0.3; if(k%3===0) Cy(0.035,0.035,0.16,5,S_(0x6a4a2a),x+Math.cos(a)*r,Math.min(y,WL)-0.05+h-0.1,z+Math.sin(a)*r,SG); } };
    const okLand=(x,z)=>{ const t=world.T(Math.floor(x),Math.floor(z)); return t===0||t===1||t===4||t===7; };
    along.forEach((q,k)=>{ if(!q.r) return; const K=q.r.kind;
      if((K==='meadow'||K==='mouth'||K==='pool')&&k%5===0){ const s=k%10===0?-1:1, d=q.hw+1.4+rnd()*1.2, x=q.x+q.nx*s*d, z=q.z+q.nz*s*d; if(okLand(x,z)) willow(x,z,Math.atan2(-q.nx*s,-q.nz*s)+Math.PI/2); }
      if((K==='meadow'||K==='mouth'||K==='pool'||K==='earth'||K==='town')&&k%2===0) [-1,1].forEach(s=>{ if(rnd()<0.45){ const d=q.hw-0.4+rnd()*0.5, x=q.x+q.nx*s*d, z=q.z+q.nz*s*d; reeds(x,z); } });
      if(K==='earth'&&landW(q.z)>0.85&&k%2===0) [-1,1].forEach(s=>{ for(let j=0;j<3;j++){ const d=q.hw+0.2+j*0.7, x=q.x+q.nx*s*d+q.tx*(rnd()-0.5), z=q.z+q.nz*s*d+q.tz*(rnd()-0.5); const p=Sp(0.4,S_(C.gravel),x,gy(x,z)-0.12,z,SG,6,4); p.scale.set(1.2,0.25,1.2); } }); });
    // ── white water: foam drifting down the gorge and the rapids ──
    const FOAM=[], fmat=new THREE.MeshBasicMaterial({color:C.foam,transparent:true,opacity:0.75,depthWrite:false});
    const wild=along.filter(q=>q.r&&O.wild.indexOf(q.r.kind)>=0);
    if(wild.length){ for(let k=0;k<110;k++){ const m=new THREE.Mesh(new THREE.CircleGeometry(0.28,7),fmat); m.rotation.x=-Math.PI/2; MOV.add(m); FOAM.push({m,j:Math.floor(rnd()*wild.length),u:rnd(),o:(rnd()-0.5),sp:0.9+rnd()*0.8,s:0.6+rnd()*1.2}); } }
    ANIM.push(dt=>FOAM.forEach(f=>{ f.u+=dt*f.sp*1.6; while(f.u>=1){ f.u-=1; f.j++; if(f.j>=wild.length-1||Math.abs(wild[f.j+1].z-wild[f.j].z)>3){ f.j=Math.floor(rnd()*(wild.length-1)); f.o=(rnd()-0.5); } }
      const a=wild[f.j], b=wild[Math.min(wild.length-1,f.j+1)], x=a.x+(b.x-a.x)*f.u+a.nx*f.o*a.hw*1.5, z=a.z+(b.z-a.z)*f.u+a.nz*f.o*a.hw*1.5; f.m.position.set(x,WL+0.03,z); f.m.scale.set(f.s*(1.6),f.s*0.6,1); f.m.rotation.z=Math.atan2(a.tx,a.tz); }));
    // ── the falls: ledges of rock across the stream with white water spilling over; a stream leaping in from the west rim ──
    const SPRAY=[];
    (PLAN.falls||[]).forEach(F=>{ const n=near(F.at[0],F.at[1]), q=along.reduce((b,a)=>Math.abs(a.z-F.at[1])<Math.abs(b.z-F.at[1])?a:b,along[0]);
      if(F.kind==='ledge'){ const L=q.hw*2+0.6; for(let k=0;k<9;k++){ const u=(k+0.5)/9-0.5, x=q.x+q.nx*u*L, z=q.z+q.nz*u*L; const r=Sp(0.32+rnd()*0.2,S_(C.rock[k%5]),x,WL-0.02,z,SG,7,5); r.scale.set(1.3,0.6,1); }
        const band=B(L,0.06,0.9,C.foam,0,0,0,SG); band.position.set(q.x,WL,q.z); band.rotation.y=Math.atan2(q.tx,q.tz)+Math.PI/2;
        for(let k=0;k<14;k++){ const s=Sp(0.12,0xffffff,q.x,WL+0.2,q.z,MOV,5,4); s.material=s.material.clone(); s.material.transparent=true; s.material.depthWrite=false; SPRAY.push({m:s,x:q.x,z:q.z,nx:q.nx,nz:q.nz,tx:q.tx,tz:q.tz,L,t:rnd(),y0:WL}); } }
      else { // the side fall: a brook off the west rim, over the cliff into the gorge
        const s=F.side||-1, d0=q.hw+0.4, rimD=q.hw+3.4, rx=q.x+q.nx*s*rimD, rz=q.z+q.nz*s*rimD, top=gy(rx,rz)+0.05, fx=q.x+q.nx*s*d0, fz=q.z+q.nz*s*d0;
        for(let k=0;k<8;k++){ const x=rx+q.nx*s*k*0.8, z=rz+q.nz*s*k*0.8; const st=B(0.8,0.05,0.9,0x6aa8d8,0,0,0,SG); st.position.set(x,gy(x,z)+0.02,z); st.rotation.y=Math.atan2(q.nx,q.nz); }
        const fall=group(fx,0,fz,MOV); fall.rotation.y=Math.atan2(q.nx,q.nz); const fm=new THREE.MeshBasicMaterial({color:0xe8f4fa,transparent:true,opacity:0.6,depthWrite:false});
        const strips=[]; for(let k=0;k<10;k++){ const m=new THREE.Mesh(new THREE.BoxGeometry(0.9,1.4,0.06),fm); m.position.set((rnd()-0.5)*0.3,0,s*0.05); fall.add(m); strips.push({m,t:k/10}); }
        const H=top-WL; ANIM.push(dt=>strips.forEach(p=>{ p.t=(p.t+dt*0.9)%1; p.m.position.y=top-p.t*H; p.m.scale.y=0.6+p.t*0.6; }));
        for(let k=0;k<18;k++){ const sp=Sp(0.18,0xffffff,fx,WL+0.2,fz,MOV,5,4); sp.material=sp.material.clone(); sp.material.transparent=true; sp.material.depthWrite=false; SPRAY.push({m:sp,x:fx,z:fz,nx:q.nx,nz:q.nz,tx:q.tx,tz:q.tz,L:1.2,t:rnd(),y0:WL}); }
        const pool=new THREE.Mesh(new THREE.CircleGeometry(1.1,10),fmat); pool.rotation.x=-Math.PI/2; pool.position.set(fx+q.nx*0.6,WL+0.02,fz+q.nz*0.6); MOV.add(pool); } });
    ANIM.push(dt=>SPRAY.forEach(p=>{ p.t+=dt*0.8; if(p.t>1){ p.t-=1; p.o=(rnd()-0.5)*p.L; p.v=rnd(); } const o=p.o||0; p.m.position.set(p.x+p.nx*o+p.tx*p.t*0.8,p.y0+0.1+Math.sin(p.t*Math.PI)*(0.5+(p.v||0.5)*0.6),p.z+p.nz*o+p.tz*p.t*0.8); p.m.scale.setScalar(0.6+p.t*1.6); p.m.material.opacity=0.55*(1-p.t); }));
    // ── the rope bridge over the gorge: posts on each rim, planks on a sagging pair of ropes, hand-ropes ──
    if(PLAN.rope){ const a=PLAN.rope.a, b=PLAN.rope.b, ya=gy(a[0],a[1]), yb=gy(b[0],b[1]), L=Math.hypot(b[0]-a[0],b[1]-a[1]), sag=0.9, g=group(0,0,0,SG), tx=(b[0]-a[0])/L, tz=(b[1]-a[1])/L, nx=-tz, nz=tx;
      ramp(a,b,1.0,ya+0.05,yb+0.05,'walk',{ground:1,sag,rope:1});
      const yAt=u=>ya+0.05+(yb-ya)*u-sag*Math.sin(Math.PI*u), n=Math.round(L/0.3);
      for(let i=0;i<n;i++){ const u=(i+0.5)/n, x=a[0]+tx*L*u, z=a[1]+tz*L*u, y=yAt(u); const p=B(1.0,0.05,0.2,S_(C.plank[i%4]),0,0,0,g); p.position.set(x,y-0.05,z); p.rotation.y=Math.atan2(tx,tz); }
      [-0.55,0.55].forEach(o=>{ for(const hgt of [-0.06,0.95]){ for(let i=0;i<n;i++){ const u0=i/n, u1=(i+1)/n, y0=yAt(u0)+hgt-(hgt>0?0.15*Math.sin(Math.PI*u0):0), y1=yAt(u1)+hgt-(hgt>0?0.15*Math.sin(Math.PI*u1):0);
          const r=Cy(0.02,0.02,Math.hypot(L/n,y1-y0)+0.01,4,S_(C.rope),0,0,0,g); r.position.set(a[0]+tx*L*(u0+u1)/2+nx*o,(y0+y1)/2,a[1]+tz*L*(u0+u1)/2+nz*o); r.rotation.order='YXZ'; r.rotation.y=Math.atan2(tx,tz); r.rotation.x=Math.PI/2-Math.atan2(y1-y0,L/n); }
        for(let i=1;i<n;i+=2){ const u=i/n, x=a[0]+tx*L*u+nx*o, z=a[1]+tz*L*u+nz*o; Cy(0.008,0.008,0.95-0.15*Math.sin(Math.PI*u),3,S_(C.rope),x,yAt(u)-0.05,z,g); } } });
      [[a,ya],[b,yb]].forEach(([p,y])=>[-0.6,0.6].forEach(o=>{ post(g,p[0]+nx*o,y-0.3,y+1.4,p[1]+nz*o,0.1,C.wood); OBG.push({x0:p[0]+nx*o-0.15,z0:p[1]+nz*o-0.15,x1:p[0]+nx*o+0.15,z1:p[1]+nz*o+0.15}); }));
      shade(g); }
    // ── the fallen oak across the rapids: a great trunk with its root plate up on the west bank, the crown's stubs on the east ──
    if(PLAN.log){ const a=PLAN.log.a, b=PLAN.log.b, ya=gy(a[0],a[1])+0.3, yb=gy(b[0],b[1])+0.3, L=Math.hypot(b[0]-a[0],b[1]-a[1]), g=group(0,0,0,SG), tx=(b[0]-a[0])/L, tz=(b[1]-a[1])/L;
      ramp([a[0]-tx*0.6,a[1]-tz*0.6],[b[0]+tx*0.6,b[1]+tz*0.6],0.7,ya-0.05,yb-0.05,'walk',{ground:1,log:1});
      const tr=Cy(0.42,0.5,L+2.2,9,S_(C.bark),0,0,0,g); tr.position.set((a[0]+b[0])/2,(ya+yb)/2-0.35,(a[1]+b[1])/2); tr.rotation.order='YXZ'; tr.rotation.y=Math.atan2(tx,tz); tr.rotation.x=Math.PI/2-Math.atan2(yb-ya,L);
      const flat=B(0.42,0.04,L+1.6,S_(C.barkL),0,0,0,g); flat.position.set((a[0]+b[0])/2,(ya+yb)/2+0.12,(a[1]+b[1])/2); flat.rotation.y=Math.atan2(tx,tz); flat.rotation.x=-Math.atan2(yb-ya,L);
      const rp=group(a[0]-tx*1.6,ya-0.4,a[1]-tz*1.6,g); const disc=Cy(1.3,1.1,0.5,10,S_(0x5a4430),0,0,0,rp); disc.rotation.x=Math.PI/2; disc.rotation.order='YXZ'; disc.rotation.y=Math.atan2(tx,tz);
      for(let k=0;k<9;k++){ const an=k/9*Math.PI*2, r=Cy(0.05,0.1,1.0,4,S_(C.bark),0,0,0,rp); r.position.set(Math.cos(an)*0.9*tz,Math.sin(an)*0.9+0.2,-Math.cos(an)*0.9*tx); r.rotation.z=an; }
      for(let k=0;k<4;k++){ const u=0.25+k*0.2, br=Cy(0.07,0.12,1.1,5,S_(C.bark),0,0,0,g); br.position.set(a[0]+tx*L*u,(ya+(yb-ya)*u)+0.1,a[1]+tz*L*u); br.rotation.set((k%2?1:-1)*0.9,0,(k%2?-1:1)*0.4); }
      Sp(0.5,S_(C.moss),(a[0]+b[0])/2,(ya+yb)/2+0.0,(a[1]+b[1])/2,g,6,4).scale.set(1.4,0.35,1.4); Cy(0.44,0.44,0.03,9,S_(C.cut),b[0]+tx*1.1,yb-0.38,b[1]+tz*1.1,g).rotation.x=Math.PI/2;
      shade(g); }
    mergeStatic(SG);
    // ── the current: strong here, fiercer in the gorge and the rapids ──
    const inRiver=(x,z)=>{ if(x<PLAN.box[0]-2||x>PLAN.box[2]+2||z<PLAN.box[1]||z>PLAN.box[3]) return 0; const n=near(x,z), hw=hwAt(n.cy); if(n.d>hw+0.6) return 0; const r=REACH(n.cy); return r&&O.wild.indexOf(r.kind)>=0?3.4:r&&r.kind==='pinch'?1.4:2.2; };
    const pf=world.flowK; world.flowK=(x,z)=>inRiver(x,z)||(pf?pf(x,z):1);
    let told=false;
    world.anim.push((t,dt)=>{ dt=Math.min(0.1,dt||0.016); const P=ENGINE.P; if(P.x<PLAN.box[0]-30||P.x>PLAN.box[2]+30||P.z<PLAN.box[1]-30||P.z>PLAN.box[3]+30) return;
      ANIM.forEach(f=>f(dt));
      if(!told&&ENGINE.K&&ENGINE.K.swimming&&inRiver(P.x,P.z)){ told=true; if(!GAME.S[O.flag]){ GAME.S[O.flag]=1; UI.toast(O.toast,3200); } } });
    const Wk=ROOFWALK.attach(world,{box:[PLAN.box[0]-6,PLAN.box[1],PLAN.box[2]+6,PLAN.box[3]],SURF,RAMP,OBU,OBG,LAD,key:O.walkKey,ladWho:'A ladder'});
    world[KEY]={get up(){ return Wk.up; },set up(v){ Wk.up=v; },cm:Wk.cm,RAMP,LANDS,inRiver,near,hwAt,REACH,along}; }
  return {attach,shape,near:(x,y)=>near(x,y),hwAt,REACH};
}

const WESTRIVER=RIVERKIT('westriver',{bank:{earth:1.35,gorge:6.6,rapids:3.6},steep:{gorge:2.8,rapids:2.2,earth:1.7},landKinds:['earth'],lands:[190,336,382],
  crag:{gorge:'sand',rapids:'sand'},wild:['gorge','rapids'],walkKey:'atWr',flag:'westSwim',toast:'🌊 The West River runs strong — it carries you downstream. Swim for a landing, or find a bridge.'});
// V376: the Crystal River, from the Crystalpeak foothills past Ashfield to the sea at Stormgate (tools/crystalriver.py):
//  a granite ravine of snowmelt rapids up top (a rope bridge, a fall off the east rim), black basalt banks through the ash
//  country (a fallen pine; the old stepping-stones and the Tide Bell ford kept, the river pinched narrow at both), then a
//  wide slow meadow river with willows down to Stormgate's great bridge.
const CRYSTALRIVER=RIVERKIT('crystalriver',{bank:{ravine:5.6,basalt:2.2},steep:{ravine:2.8,basalt:2.0},landKinds:['basalt'],lands:[],
  crag:{ravine:'granite'},snow:true,basalt:['basalt'],wild:['ravine'],walkKey:'atCr',flag:'crystalSwim',toast:'🌊 The Crystal River runs cold and fast — it carries you downstream. Swim for a landing, or find a crossing.'});
