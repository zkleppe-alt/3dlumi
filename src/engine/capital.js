// ════════════════════════════════════════════════════════════════
//  CAPITAL (V358): Stormgate's ramparts, towers, gatehouses and bunting, drawn over what tools/capital.py laid down
//  (WD.capital). The wall-walk itself is ground (its stone faces are the terrain's); this adds the battlements along its
//  outer edge and a low parapet on its inner one, the round towers standing out from the wall with their conical blue
//  roofs and banners, a great gatehouse at each gate (twin drum towers, an arch over the way with a portcullis, the
//  King's banners) and over the harbour stair, and strings of pennants across the market avenue and the royal way.
//  CAPITAL.attach(world, WD.capital)
// ════════════════════════════════════════════════════════════════
const CAPITAL=(function(){
  const MC={}; const mat=(c,o)=>{ const k=c+(o?JSON.stringify(o):''); return MC[k]||(MC[k]=new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}))); };
  const STONE=0xb3b4b8, DARK=0x8a8c94, LIGHT=0xd0d2d6, ROOF=0x2c4c9e, GOLD=0xf2c14e, WOOD=0x4a3426, IRON=0x3a3a40;
  function attach(world,C){ if(!C||world.id!=='world') return null; const scene=world.scene, G=(x,z)=>world.ground(x,z), g=new THREE.Group(); g.name='capital';
    const M4=new THREE.Matrix4(), Q=new THREE.Quaternion(), V=new THREE.Vector3(), S=new THREE.Vector3(), Eu=new THREE.Euler();
    const inst=(geo,m,list)=>{ if(!list.length) return; const im=new THREE.InstancedMesh(geo,m,list.length); list.forEach((a,i)=>{ V.set(a[0],a[1],a[2]); Q.setFromEuler(Eu.set(0,a[3]||0,0)); S.set(a[4]||1,a[5]||1,a[6]||1); im.setMatrixAt(i,M4.compose(V,Q,S)); });
      im.instanceMatrix.needsUpdate=true; im.castShadow=true; im.receiveShadow=true; g.add(im); };
    const mesh=(geo,c,x,y,z,ry,par)=>{ const m=new THREE.Mesh(geo,mat(c)); m.position.set(x,y,z); if(ry) m.rotation.y=ry; m.castShadow=true; m.receiveShadow=true; (par||g).add(m); return m; };
    const ringSet=new Set(C.ring.map(r=>r[0]+','+r[1]));
    // ── battlements: merlons along the outer edge, a low parapet inside, a walk-lip ──
    const mer=[], par=[], lip=[];
    for(const [x,y,ox,oy] of C.ring){ const top=G(x+0.5,y+0.5), cx=x+0.5, cz=y+0.5, ry=ox?Math.PI/2:0;
      // the outer edge: a breastwork with two merlons on it
      par.push([cx+ox*0.44,top+0.16,cz+oy*0.44,ry,1.04,0.32,0.12]);
      const al=ox?[0,1]:[1,0]; for(const t of [-0.25,0.25]) mer.push([cx+ox*0.44+al[0]*t,top+0.5,cz+oy*0.44+al[1]*t,ry,0.3,0.36,0.14]);
      // the inner edge: a low wall, except where a stair comes up
      const ix=x-ox, iy=y-oy; if(!C.stairs.some(s=>s[0]===x&&s[1]===y)&&!ringSet.has(ix+','+iy)) par.push([cx-ox*0.46,top+0.12,cz-oy*0.46,ry,1.04,0.24,0.08]);
      lip.push([cx+ox*0.5,top-0.08,cz+oy*0.5,ry,1.04,0.16,0.14]); }
    // the bailey's front corners: the side walls' outer faces carry on round the corner
    if(C.bailey){ const [bx0,,bx1,by1]=C.bailey; for(const [x,ox] of [[bx0,-1],[bx1,1]]){ const top=G(x+0.5,by1+0.5), cx=x+0.5, cz=by1+0.5;
      par.push([cx+ox*0.44,top+0.16,cz,Math.PI/2,1.04,0.32,0.12]); for(const t of [-0.25,0.25]) mer.push([cx+ox*0.44,top+0.5,cz+t,Math.PI/2,0.3,0.36,0.14]); lip.push([cx+ox*0.5,top-0.08,cz,Math.PI/2,1.04,0.16,0.14]); } }
    const box=new THREE.BoxGeometry(1,1,1);
    inst(box,mat(STONE),par); inst(box,mat(LIGHT),mer); inst(box,mat(DARK),lip);
    // ── towers: round drums in ashlar courses, a corbelled walk, a crenellated crown, a blue cone, a banner ──
    const CB=[]; const tower=(tx,tz,r,top,base,banner)=>{ const h=top-base, t=new THREE.Group(); CB.push([tx,tz,r*1.1,top+r*2]); t.position.set(tx,base,tz); g.add(t);
      mesh(new THREE.CylinderGeometry(r,r*1.08,h,16),STONE,0,h/2,0,0,t);
      for(let y=0.6;y<h-0.4;y+=0.9) mesh(new THREE.CylinderGeometry(r*1.01,r*1.01,0.06,16),DARK,0,y,0,0,t);
      mesh(new THREE.CylinderGeometry(r*1.16,r,0.3,16),DARK,0,h+0.15,0,0,t);
      const n=Math.round(r*7); for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; mesh(new THREE.BoxGeometry(0.28,0.38,0.2),LIGHT,Math.cos(a)*r*1.12,h+0.49,Math.sin(a)*r*1.12,-a,t); }
      mesh(new THREE.ConeGeometry(r*1.05,r*2.0,16),ROOF,0,h+0.3+r,0,0,t);
      if(banner){ mesh(new THREE.CylinderGeometry(0.025,0.025,0.9,5),IRON,0,h+0.3+r*2+0.4,0,0,t); const f=mesh(new THREE.BoxGeometry(0.5,0.3,0.02),GOLD,0.27,h+0.3+r*2+0.7,0,0,t); f.userData.flag=true; }
      // arrow slits
      for(let i=0;i<4;i++){ const a=i/4*Math.PI*2+0.4; mesh(new THREE.BoxGeometry(0.08,0.55,0.05),0x1a1a20,Math.cos(a)*r*1.0,h*0.55,Math.sin(a)*r*1.0,-a+Math.PI/2,t); } return t; };
    const we=(C.we||5);
    for(const [tx,tz,r] of C.towers){ const near=C.ring.reduce((b,q)=>{ const d=Math.hypot(q[0]+0.5-tx,q[1]+0.5-tz); return d<b[0]?[d,q]:b; },[1e9,null])[1], wt=near?G(near[0]+0.5,near[1]+0.5):G(tx,tz)+8;
      tower(tx,tz,r,wt+2.4,Math.min(G(tx,tz),wt-1)-0.6,r>1.3); }
    // ── gatehouses: twin drums outside, an arch over the way at the wall's height, a portcullis, banners ──
    for(const gh of C.gates){ const n=gh.n, side=gh.side, along=side==='W'||side==='E'; const a=along?[gh.x+0.5,gh.y]:[gh.x,gh.y+0.5], b=along?[gh.x+0.5,gh.y+n]:[gh.x+n,gh.y+0.5];
      const wt=G(along?gh.x+0.5:gh.x-0.5,along?gh.y-0.5:gh.y+0.5), mx=(a[0]+b[0])/2, mz=(a[1]+b[1])/2, ry=along?Math.PI/2:0, out=side==='W'?[-1,0]:side==='E'?[1,0]:(side==='S'||side==='K')?[0,1]:[0,-1];
      for(const [tx,tz] of gh.towers) tower(tx+0.5,tz+0.5,1.25,wt+3.4,Math.min(G(tx+0.5,tz+0.5),wt-1)-0.6,true);
      if(side==='S') continue;   // the harbour stair: the drums alone
      const gg=new THREE.Group(); gg.position.set(mx+out[0]*0.2,0,mz+out[1]*0.2); gg.rotation.y=ry; g.add(gg); const gy=G(mx,mz), span=n+0.2;
      // the arch: two jambs and a lintel band up to the walk, an arched soffit, the portcullis drawn up
      const lh=Math.max(0.3,wt-gy-2.6); mesh(new THREE.BoxGeometry(span+1.8,lh,1.3),STONE,0,wt-lh/2,0,0,gg);
      const ar=new THREE.Mesh(new THREE.TorusGeometry(span/2,0.16,6,14,Math.PI),mat(LIGHT)); ar.position.set(0,gy+2.0,0.66); gg.add(ar);
      for(let i=0;i<=n*3;i++) mesh(new THREE.BoxGeometry(0.06,0.9,0.06),IRON,-span/2+0.1+i*(span-0.2)/(n*3),gy+2.2,0.55,0,gg);
      mesh(new THREE.BoxGeometry(span,0.06,0.06),IRON,0,gy+1.8,0.55,0,gg);
      // the King's banners either side
      for(const s2 of [-1,1]){ mesh(new THREE.BoxGeometry(0.55,1.5,0.03),ROOF,s2*(span/2+0.55),wt-1.2,0.68,0,gg); mesh(new THREE.BoxGeometry(0.2,0.2,0.04),GOLD,s2*(span/2+0.55),wt-1.0,0.7,0,gg); } }
    // ── bunting: strings of pennants over the market avenue and the royal way ──
    const pen=[], cols=[0x2c4c9e,0xf2c14e,0xf4eede,0xb8402e];
    for(const [x0,z0,x1,z1] of C.bunting){ const L=Math.hypot(x1-x0,z1-z0), n=Math.floor(L/0.45), y0=Math.max(G(x0,z0),G(x1,z1))+3.0, ry=-Math.atan2(z1-z0,x1-x0);
      for(let i=0;i<n;i++){ const u=(i+0.5)/n, sag=Math.sin(u*Math.PI)*0.5; pen.push([x0+(x1-x0)*u,y0-sag,z0+(z1-z0)*u,ry,cols[i%4]]); } }
    if(pen.length){ const tri=new THREE.BufferGeometry(); tri.setAttribute('position',new THREE.Float32BufferAttribute([-0.13,0,0, 0.13,0,0, 0,-0.3,0],3)); tri.computeVertexNormals();
      const im=new THREE.InstancedMesh(tri,new THREE.MeshLambertMaterial({side:THREE.DoubleSide}),pen.length), col=new THREE.Color();
      pen.forEach((p,i)=>{ V.set(p[0],p[1],p[2]); Q.setFromEuler(Eu.set(0,p[3],0)); S.set(1,1,1); im.setMatrixAt(i,M4.compose(V,Q,S)); im.setColorAt(i,col.setHex(p[4])); }); im.instanceMatrix.needsUpdate=true; if(im.instanceColor) im.instanceColor.needsUpdate=true; g.add(im); }
    g.traverse(o=>{ if(o.isMesh) o.frustumCulled=false; });
    scene.add(g);
    // the flags stir
    const flags=[]; g.traverse(o=>{ if(o.userData&&o.userData.flag) flags.push(o); });
    if(world.anim) world.anim.push(t=>{ flags.forEach((f,i)=>{ f.rotation.y=Math.sin(t*2+i)*0.4; }); });
    // the camera knows the towers: it pulls in rather than looking out through the stone
    const cb0=world.camBlock; world.camBlock=(fx,fz,y)=>{ for(const c of CB){ if(Math.abs(fx-c[0])<c[2]&&Math.abs(fz-c[1])<c[2]&&Math.hypot(fx-c[0],fz-c[1])<c[2]&&y<c[3]) return true; } return cb0?cb0(fx,fz,y):false; };
    return {group:g}; }
  return {attach};
})();
