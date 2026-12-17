// ═════════════════════════════════════════════════════════════════════════════════════════════════════════
//  HSMEADOW (V397) — the Homestead made a hidden meadow in the old wood. Zak: "in the overworld it's a covered woods; once
//  you pass through the entrance you see the secret open meadows, a beautiful forest oasis". He chose: push the forest back,
//  patchwork fields, an orchard and a vineyard, a pasture with animals, the pond and the layout cleaned up, and a waterfall
//  off the eastern rocks with a secret cave behind it — "a sweet base where his father used to go away to train and study in
//  peace; a little shrine where one could sit and ponder the mysteries of God", a still pool to rest by, a keepsake from his
//  father, and a scripture stone.
//  It stays in the realm, seamless (like Breath of the Wild's villages): the wood rings it, the lane comes in under an arch of
//  the old trees, and the meadow's new things are drawn only while you are near.
//   · HSMEADOW.patch(WD) — before the realm is built: the wood cleared back, the pond reshaped, the falls' pool and its rill,
//     the lanes, the hedgerows, the orchard and vine rows, the pasture's dry-stone wall (all on the tiles, so they block)
//   · HSMEADOW.attach(world, forest) — the crops, trees, vines, walls, animals, folk, the falls and the cave mouth
//   · ?meadow=0 — the old Homestead, as it was
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════
const HSMEADOW=(function(){
  const on=()=>!/[?&]meadow=0\b/.test(location.search);
  // the meadow: a rounded rectangle in the old wood (x 65–140, z 447–519), its edge wandering a little; the lane's own wood to
  // the south-west stays (it comes in through the gate)
  const CX=102.5, CZ=483, RX=37.5, RZ=36.5, RC=8;
  const nz=(x,y)=>Math.sin(x*0.31+y*0.17)*0.8+Math.sin(y*0.23-x*0.11)*0.7;
  const md=(x,y)=>{ const dx=Math.max(0,Math.abs(x+0.5-CX)-(RX-RC)), dz=Math.max(0,Math.abs(y+0.5-CZ)-(RZ-RC)); return Math.hypot(dx,dz)-(RC+nz(x,y)*0.9); };   // < 0 inside
  const inM=(x,y)=>x>=65&&!(x<91&&y>509)&&md(x,y)<0;
  const POND={cx:99.5,cz:509.5,rx:7,rz:5}, POOL={cx:118.5,cz:491.5,rx:4.3,rz:3.7};
  const blob=(x,y,b)=>((x+0.5-b.cx)/b.rx)**2+((y+0.5-b.cz)/b.rz)**2+0.1*nz(x*2.3,y*1.7)<=1;
  const RILL=[[115.5,494.6],[112.6,497.4],[109.6,500.4],[106.4,503.6]];
  const nearRill=(x,y)=>{ const px=x+0.5, pz=y+0.5; for(let i=0;i<RILL.length-1;i++){ const [ax,az]=RILL[i], [bx,bz]=RILL[i+1], vx=bx-ax, vz=bz-az, t=Math.max(0,Math.min(1,((px-ax)*vx+(pz-az)*vz)/(vx*vx+vz*vz))); if(Math.hypot(px-ax-vx*t,pz-az-vz*t)<0.72) return true; } return false; };
  const FIELDS=[{k:'wheat',x0:101,x1:112,z0:473,z1:479},{k:'barley',x0:114,x1:121,z0:473,z1:479},{k:'flax',x0:101,x1:112,z0:481,z1:486},{k:'mustard',x0:114,x1:121,z0:481,z1:486}];
  const HEDGE=[];   // [x,y] tiles
  { const run=(x0,x1,y,gaps)=>{ for(let x=x0;x<=x1;x++) if(!gaps.includes(x)) HEDGE.push([x,y]); }, col=(x,y0,y1,gaps)=>{ for(let y=y0;y<=y1;y++) if(!gaps.includes(y)) HEDGE.push([x,y]); };
    run(101,112,472,[106]); run(114,121,472,[117]); run(101,112,480,[106]); run(114,121,480,[117]); run(101,112,487,[106]);
    col(100,472,487,[476,477,478,483]); col(122,472,486,[476,483]); }
  const TREES=[]; for(let x=102;x<=120;x+=3) for(let z=451;z<=466;z+=3) TREES.push([x,z]);
  const VINES=[]; [125,127,129,131,133].forEach(x=>{ for(let z=452;z<=466;z++) VINES.push([x,z]); });
  const PAST={x0:110,x1:135,z0:504,z1:516,gate:[117,118]};
  const WIND={x:126,z:477};
  const FALLS={x:122.75,z:491.5,top:6.6}, MOUTH={x:122.4,z:494.6}, EXIT={x:121.6,z:495.4,face:-Math.PI*0.6};
  let ok=false;
  // ── the tiles ──
  function patch(WD){ if(!on()||!WD||!WD.raw||WD._hsmeadow) return; WD._hsmeadow=1; ok=true;
    const W=WD.W, H=WD.H, N=W*H, bin=atob(WD.raw), A=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) A[i]=bin.charCodeAt(i);
    const T=(x,y)=>A[y*W+x], put=(x,y,t,walk)=>{ const k=y*W+x; A[k]=t; A[N+k]=(A[N+k]&15)|((walk?1:0)<<4); }, solid=(x,y)=>{ A[N+y*W+x]&=15; };
    const FS=(typeof PASTIME_DATA!=='undefined'&&PASTIME_DATA.fishSpots)||null;
    const LAND=new Set([0,1,4,7]);
    // the wood pushed back: forest → meadow grass; a ragged edge of trees left standing in the last two tiles
    for(let y=440;y<=526;y++) for(let x=62;x<=146;x++){ if(!inM(x,y)) continue; const t=T(x,y); if(t!==1) continue; const d=md(x,y); if(d>-2.2&&hsh(x*7,y*3)<0.55) continue; put(x,y,0,true); }
    // the old square pond (and its sand) → meadow; then a pond with a natural edge in its place, a little larger
    for(let y=503;y<=517;y++) for(let x=90;x<=108;x++){ const t=T(x,y); if(t===3||t===19){ put(x,y,0,true); if(FS) delete FS[x+','+y]; } }
    const water=(b,yr,xr)=>{ for(let y=yr[0];y<=yr[1];y++) for(let x=xr[0];x<=xr[1];x++) if(blob(x,y,b)&&T(x,y)!==33){ put(x,y,3,false); if(FS) FS[x+','+y]='pond'; } };
    water(POND,[503,516],[91,108]); water(POOL,[486,497],[113,123]);
    // the rill from the falls' pool down to the pond, and a ford where the pasture lane crosses it
    for(let y=493;y<=505;y++) for(let x=104;x<=117;x++) if(nearRill(x,y)&&T(x,y)!==3&&T(x,y)!==33){ put(x,y,20,false); if(FS) FS[x+','+y]='pond'; }
    // sandy banks, here and there
    const bank=(b,yr,xr)=>{ for(let y=yr[0];y<=yr[1];y++) for(let x=xr[0];x<=xr[1];x++){ if(T(x,y)===3||T(x,y)===33||T(x,y)===20) continue; if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,c])=>T(x+a,y+c)===3)&&hsh(x*5,y*11)<0.5) put(x,y,19,true); } };
    bank(POND,[502,517],[90,109]); bank(POOL,[485,498],[112,124]);
    // the lanes: on east from the farm lane to the orchard and the vineyard; down between the fields to the falls; and on along
    //  the pond lane to the pasture gate
    const lane=(x,y)=>{ const t=T(x,y); if(t===20) put(x,y,12,true); else if(LAND.has(t)||t===19) put(x,y,2,true); };
    for(let x=96;x<=134;x++) lane(x,470);
    for(let y=471;y<=488;y++) lane(113,y);
    for(let x=99;x<=117;x++) lane(x,500);
    for(let y=501;y<=503;y++) lane(117,y);
    // the hedgerows, the orchard's trees, the vine rows: solid
    HEDGE.forEach(([x,y])=>{ if(LAND.has(T(x,y))){ put(x,y,0,false); } });
    TREES.forEach(([x,y])=>{ if(inM(x,y)&&LAND.has(T(x,y))) put(x,y,0,false); });
    VINES.forEach(([x,y])=>{ if(inM(x,y)&&LAND.has(T(x,y))) put(x,y,0,false); });
    // the pasture's dry-stone wall, its gate on the lane
    for(let x=PAST.x0;x<=PAST.x1;x++) for(const y of [PAST.z0,PAST.z1]){ if(y===PAST.z0&&PAST.gate.includes(x)) continue; const t=T(x,y); if(LAND.has(t)||t===19) put(x,y,0,false); }
    for(let y=PAST.z0;y<=PAST.z1;y++) for(const x of [PAST.x0,PAST.x1]){ const t=T(x,y); if(LAND.has(t)||t===19) put(x,y,0,false); }
    // the windmill's foot
    for(let y=WIND.z;y<=WIND.z+1;y++) for(let x=WIND.x;x<=WIND.x+1;x++) put(x,y,0,false);
    // decor the realm already knows how to draw (and the rigged animals dress themselves)
    const D=WD.decor, dec=(x,y,kind,extra,sol)=>{ D.push(Object.assign({x,y,kind,w:1},extra||{})); if(sol!==false) solid(x,y); };
    dec(106,476,'scarecrow'); dec(118,476,'scarecrow'); dec(109,484,'haystack'); dec(119,484,'haystack'); dec(103,477,'haystack');
    [[99,454],[99,456],[99,458],[99,460]].forEach(([x,y])=>dec(x,y,'hsSkep'));
    [[113,508],[115,511],[120,507],[123,513],[127,509],[131,512],[125,506],[129,514]].forEach(([x,y],i)=>dec(x,y,'mt_sheep',i===5?{v:'black'}:null));
    dec(128,515,'horse',{c:'#7a4a2a',m:'#2a1a10'}); dec(133,507,'horse',{c:'#d8d0c0',m:'#e8e0d0'}); dec(121,515,'bucket'); dec(111,505,'crate');
    dec(123,470,'crate',null,false);
    // signs
    const SG=WD.signs=WD.signs||{};
    SG['100,469']='THE ORCHARD\nApples, pears and plums,\nplanted by your grandfather. 🍎';
    SG['123,469']='THE VINEYARD\n“I am the vine, ye are the branches.”\n— John 15:5';
    SG['116,503']='THE PASTURE\nShut the gate behind you —\nthe ewes are clever.';
    SG['112,489']='THE FALLS\nThe old spring comes down off the rocks.\nYour father loved it here.';
    let s=''; const CH=0x8000; for(let i=0;i<A.length;i+=CH) s+=String.fromCharCode.apply(null,A.subarray(i,i+CH)); WD.raw=btoa(s); }

  // ── what is drawn ──
  const M={}; const mat=c=>M[c]||(M[c]=new THREE.MeshLambertMaterial({color:c}));
  let seed=0x51ed27; const rnd=()=>{ seed=(seed+0x6D2B79F5)|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };
  function attach(world,forest){ if(!ok||!world) return; const G=(x,z)=>world.ground?world.ground(x,z):0, sc=world.scene;
    const root=new THREE.Group(); root.name='hsMeadow'; sc.add(root); const an=[];
    // drawn only while you're near: the meadow is hidden in its wood anyway
    world.anim.push((t,dt)=>{ const P=ENGINE.P, near=Math.hypot(P.x-CX,P.z-CZ)<95&&ENGINE.level===world; if(root.visible!==near) root.visible=near; if(near) for(const f of an) f(t,dt); });
    const dummy=new THREE.Object3D(), col=new THREE.Color();
    const IM=(geo,material,n,each)=>{ const im=new THREE.InstancedMesh(geo,material,Math.max(1,n)); im.count=n; for(let i=0;i<n;i++){ col.__set=0; dummy.rotation.set(0,0,0); dummy.scale.set(1,1,1); each(i,dummy,col); dummy.updateMatrix(); im.setMatrixAt(i,dummy.matrix); if(col.__set) im.setColorAt(i,col); } im.instanceMatrix.needsUpdate=true; if(im.instanceColor) im.instanceColor.needsUpdate=true; im.frustumCulled=false; im.castShadow=false; im.receiveShadow=true; root.add(im); return im; };
    // ── the patchwork: each field its own crop ──
    const CROP={wheat:{bed:0xc9a24a,c:[0xd9b24c,0xe6c25e],h:0.44,r:0.045,dot:0xc8302a,dp:0.025},
                barley:{bed:0xb9a464,c:[0xd8cc8a,0xc8bc78],h:0.38,r:0.05,dot:null},
                flax:{bed:0x6a8a4a,c:[0x7a9a58,0x86a664],h:0.4,r:0.035,dot:0x7a9ae8,dp:0.35},
                mustard:{bed:0x8a9a3a,c:[0xd8d040,0xe8e060],h:0.36,r:0.05,dot:0xf0e050,dp:0.3}};
    FIELDS.forEach(F=>{ const C=CROP[F.k], x0=F.x0+0.15, x1=F.x1+0.85, z0=F.z0+0.15, z1=F.z1+0.85;
      const nx=Math.ceil((x1-x0)*2), nzn=Math.ceil((z1-z0)*2), gf=new THREE.PlaneGeometry(x1-x0,z1-z0,nx,nzn); gf.rotateX(-Math.PI/2); const pa=gf.attributes.position;
      for(let i=0;i<pa.count;i++){ const x=pa.getX(i)+(x0+x1)/2, z=pa.getZ(i)+(z0+z1)/2; pa.setY(i,G(x,z)+0.03); } gf.translate((x0+x1)/2,0,(z0+z1)/2); gf.computeVertexNormals();
      const fl=new THREE.Mesh(gf,mat(C.bed)); fl.receiveShadow=true; root.add(fl);
      // furrows of stalks, in rows
      const rows=[]; for(let z=z0+0.2;z<z1-0.1;z+=0.42) for(let x=x0+0.1;x<x1-0.05;x+=0.16) rows.push([x+(rnd()-0.5)*0.08,z+(rnd()-0.5)*0.12]);
      const geo=new THREE.ConeGeometry(C.r,C.h,4); geo.translate(0,C.h/2,0);
      IM(geo,new THREE.MeshLambertMaterial({color:0xffffff}),rows.length,(i,d,c)=>{ const [x,z]=rows[i]; d.position.set(x,G(x,z)+0.02,z); d.rotation.set((rnd()-0.5)*0.3,rnd()*6,(rnd()-0.5)*0.3); const s=0.8+rnd()*0.45; d.scale.set(s,s,s); c.setHex(C.c[rnd()<0.5?0:1]); c.__set=1; });
      if(C.dot){ const dots=rows.filter(()=>rnd()<C.dp), dg=new THREE.SphereGeometry(0.05,5,4);
        IM(dg,new THREE.MeshLambertMaterial({color:0xffffff}),dots.length,(i,d,c)=>{ const [x,z]=dots[i]; d.position.set(x,G(x,z)+C.h*0.9,z); d.rotation.set(0,0,0); d.scale.setScalar(0.8+rnd()*0.5); c.setHex(C.dot); c.__set=1; }); } });
    // the stooks at the wheat's corner
    [[102.5,478.6],[104.2,478.4],[110.6,478.5]].forEach(([x,z])=>{ const g=G(x,z); for(let k=0;k<5;k++){ const a=k/5*Math.PI*2, b=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.7,0.14),mat(0xe0bc58)); b.position.set(x+Math.cos(a)*0.14,g+0.35,z+Math.sin(a)*0.14); b.rotation.set(Math.sin(a)*0.25,0,-Math.cos(a)*0.25); root.add(b); } });
    // ── the hedgerows: thick, low, leafy, a few may-flowers in them ──
    { const hg=new THREE.IcosahedronGeometry(0.62,1), pts=[]; HEDGE.forEach(([x,y])=>{ for(let k=0;k<3;k++) pts.push([x+0.2+k*0.3+(rnd()-0.5)*0.12,y+0.5+(rnd()-0.5)*0.2]); });
      IM(hg,new THREE.MeshLambertMaterial({color:0xffffff}),pts.length,(i,d,c)=>{ const [x,z]=pts[i]; d.position.set(x,G(x,z)+0.42,z); d.rotation.set(rnd()*3,rnd()*3,0); d.scale.set(0.75+rnd()*0.3,0.8+rnd()*0.35,0.75+rnd()*0.3); c.setHex(rnd()<0.5?0x3f7a3a:0x4a8a40).offsetHSL(0,0,(rnd()-0.5)*0.05); c.__set=1; });
      const fl=pts.filter(()=>rnd()<0.35), fg=new THREE.SphereGeometry(0.05,5,4);
      IM(fg,new THREE.MeshLambertMaterial({color:0xffffff}),fl.length,(i,d,c)=>{ const [x,z]=fl[i]; d.position.set(x+(rnd()-0.5)*0.6,G(x,z)+0.5+rnd()*0.45,z+(rnd()-0.5)*0.5); d.scale.setScalar(1); c.setHex(rnd()<0.7?0xf6f0e8:0xf0b8c8); c.__set=1; }); }
    // ── the orchard: round-headed fruit trees, apples among the leaves, a few fallen in the grass ──
    { const trees=TREES.filter(([x,y])=>inM(x,y)), trunk=new THREE.CylinderGeometry(0.09,0.13,1.2,6); trunk.translate(0,0.6,0);
      IM(trunk,mat(0x6a4a2e),trees.length,(i,d)=>{ const [x,y]=trees[i]; d.position.set(x+0.5,G(x+0.5,y+0.5),y+0.5); d.rotation.set((rnd()-0.5)*0.12,rnd()*6,(rnd()-0.5)*0.12); d.scale.setScalar(1); });
      const crown=new THREE.IcosahedronGeometry(0.85,1), cr=[]; trees.forEach(([x,y],i)=>{ cr.push([x+0.5,y+0.5,1.55,1]); cr.push([x+0.5+(rnd()-0.5)*0.5,y+0.5+(rnd()-0.5)*0.5,1.95,0.72]); });
      IM(crown,new THREE.MeshLambertMaterial({color:0xffffff}),cr.length,(i,d,c)=>{ const [x,z,h,s]=cr[i]; d.position.set(x,G(x,z)+h,z); d.rotation.set(rnd()*3,rnd()*3,0); d.scale.set(s*(1+rnd()*0.15),s*0.85,s*(1+rnd()*0.15)); c.setHex(rnd()<0.5?0x4f8a3e:0x5a9a46); c.__set=1; });
      const fr=[]; trees.forEach(([x,y],i)=>{ const kind=i%5===2?0xd8c048:i%7===3?0x7a3a6a:0xc8302a; for(let k=0;k<9;k++){ const a=rnd()*6.28, r=0.55+rnd()*0.35; fr.push([x+0.5+Math.cos(a)*r,y+0.5+Math.sin(a)*r,1.3+rnd()*0.7,kind]); } if(i%2===0) for(let k=0;k<2;k++) fr.push([x+0.5+(rnd()-0.5)*1.6,y+0.5+(rnd()-0.5)*1.6,0.05,kind]); });
      IM(new THREE.SphereGeometry(0.075,6,5),new THREE.MeshLambertMaterial({color:0xffffff}),fr.length,(i,d,c)=>{ const [x,z,h,k]=fr[i]; d.position.set(x,G(x,z)+h,z); d.scale.setScalar(1); c.setHex(k); c.__set=1; });
      // a ladder against one tree, and the baskets
      { const x=108.5, z=460.5, g=G(x,z), lg=new THREE.Group(); lg.position.set(x+0.45,g,z); lg.rotation.z=0.28; root.add(lg); [-0.18,0.18].forEach(dz=>{ const r=new THREE.Mesh(new THREE.BoxGeometry(0.05,1.9,0.05),mat(0x8a6a42)); r.position.set(0,0.95,dz); lg.add(r); }); for(let k=0;k<6;k++){ const r=new THREE.Mesh(new THREE.BoxGeometry(0.04,0.04,0.36),mat(0x8a6a42)); r.position.set(0,0.2+k*0.3,0); lg.add(r); } }
      [[106.2,457.6],[111.8,463.4],[117.2,454.6]].forEach(([x,z])=>{ const g=G(x,z), b=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.17,0.24,10,1,true),new THREE.MeshLambertMaterial({color:0xa8804a,side:THREE.DoubleSide})); b.position.set(x,g+0.12,z); root.add(b); for(let k=0;k<6;k++){ const a=new THREE.Mesh(new THREE.SphereGeometry(0.07,6,5),mat(0xc8302a)); a.position.set(x+(rnd()-0.5)*0.24,g+0.24,z+(rnd()-0.5)*0.24); root.add(a); } }); }
    // ── the vineyard: posts, wires and leafy rows, purple clusters hanging ──
    { const rows=[125,127,129,131,133];
      rows.forEach(x=>{ const zs=VINES.filter(v=>v[0]===x&&inM(v[0],v[1])).map(v=>v[1]); if(!zs.length) return; const z0=Math.min(...zs), z1=Math.max(...zs)+1;
        for(let z=z0;z<=z1;z+=2.5){ const p=new THREE.Mesh(new THREE.BoxGeometry(0.08,1.3,0.08),mat(0x6a4a2e)); p.position.set(x+0.5,G(x+0.5,z)+0.65,z); root.add(p); }
        const L=z1-z0, segs=Math.ceil(L*2); for(let i=0;i<segs;i++){ const z=z0+(i+0.5)*L/segs, g=G(x+0.5,z), leaf=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.62,L/segs+0.04),mat(i%3?0x5e9a42:0x6aa64c)); leaf.position.set(x+0.5,g+0.78,z); leaf.rotation.y=(rnd()-0.5)*0.06; root.add(leaf); }
        for(let z=z0+0.3;z<z1-0.2;z+=0.55){ if(rnd()<0.3) continue; const side=rnd()<0.5?-1:1, g=G(x+0.5,z); for(let k=0;k<5;k++){ const s=new THREE.Mesh(new THREE.SphereGeometry(0.05,5,4),mat(0x5a2a6a)); s.position.set(x+0.5+side*0.25,g+0.56-k*0.04+(k%2)*0.02,z+(k%2?0.04:-0.03)); root.add(s); } } });
      // the press-house tub
      { const x=134.5, z=468.3, g=G(x,z), t=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.5,0.6,14),mat(0x7a5a3a)); t.position.set(x,g+0.3,z); root.add(t); const j=new THREE.Mesh(new THREE.CircleGeometry(0.5,14),mat(0x4a1a3a)); j.rotation.x=-Math.PI/2; j.position.set(x,g+0.58,z); root.add(j); } }
    // ── the pasture's dry-stone wall ──
    { const st=[]; const add=(x,y)=>{ for(let k=0;k<3;k++) st.push([x+0.18+k*0.32+(rnd()-0.5)*0.08,y+0.5+(rnd()-0.5)*0.18,0]); for(let k=0;k<2;k++) st.push([x+0.33+k*0.34,y+0.5+(rnd()-0.5)*0.12,1]); };
      const vert=(x,y)=>{ for(let k=0;k<3;k++) st.push([x+0.5+(rnd()-0.5)*0.18,y+0.18+k*0.32,0]); for(let k=0;k<2;k++) st.push([x+0.5+(rnd()-0.5)*0.12,y+0.33+k*0.34,1]); };
      const isW=(x,y)=>{ const t=world.T(x,y); return t!==33&&t!==3&&t!==20; };
      for(let x=PAST.x0;x<=PAST.x1;x++){ if(!PAST.gate.includes(x)&&isW(x,PAST.z0)) add(x,PAST.z0); if(isW(x,PAST.z1)) add(x,PAST.z1); }
      for(let y=PAST.z0+1;y<PAST.z1;y++){ if(isW(PAST.x0,y)) vert(PAST.x0,y); if(isW(PAST.x1,y)) vert(PAST.x1,y); }
      IM(new THREE.DodecahedronGeometry(0.22,0),new THREE.MeshLambertMaterial({color:0xffffff}),st.length,(i,d,c)=>{ const [x,z,lay]=st[i]; d.position.set(x,G(x,z)+0.16+lay*0.3,z); d.rotation.set(rnd()*3,rnd()*3,rnd()*3); d.scale.set(1.1+rnd()*0.3,0.75+rnd()*0.2,0.95+rnd()*0.3); c.setHex([0x9a958a,0x8a857a,0xa8a296][i%3]).offsetHSL(0,0,(rnd()-0.5)*0.05); c.__set=1; });
      // the gate: two posts and a five-bar gate swung open against the wall
      const gx=PAST.gate[0], g0=G(gx,PAST.z0+0.5); [gx-0.05,gx+2.05].forEach(x=>{ const p=new THREE.Mesh(new THREE.BoxGeometry(0.16,1.1,0.16),mat(0x6a4a2e)); p.position.set(x,G(x,PAST.z0+0.5)+0.55,PAST.z0+0.5); root.add(p); });
      const gate=new THREE.Group(); gate.position.set(gx-0.05,g0,PAST.z0+0.5); gate.rotation.y=-1.35; root.add(gate); for(let k=0;k<5;k++){ const b=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.06,0.05),mat(0x8a6a42)); b.position.set(0.52,0.2+k*0.18,0); gate.add(b); } const br=new THREE.Mesh(new THREE.BoxGeometry(1.15,0.06,0.05),mat(0x8a6a42)); br.position.set(0.52,0.55,0.01); br.rotation.z=0.62; gate.add(br);
      // a stone trough
      { const x=121.5, z=508.6, g=G(x,z), t=new THREE.Mesh(new THREE.BoxGeometry(1.4,0.36,0.5),mat(0x8a857a)); t.position.set(x,g+0.18,z); root.add(t); const w=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.02,0.32),new THREE.MeshLambertMaterial({color:0x5a9ac0})); w.position.set(x,g+0.34,z); root.add(w); } }
    // the cows, rigged and grazing
    [[124.5,511.5,0.6],[118.5,513.2,-1.2],[130.5,509.8,2.4]].forEach(([x,z,f],i)=>{ const g=new THREE.Group(); g.position.set(x,G(x,z),z); g.rotation.y=f; root.add(g); const b=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.6,1.1),mat(i===1?0x5a3a2a:0xf0ece4)); b.position.y=0.75; g.add(b);
      if(typeof ANIM3!=='undefined') try{ ANIM3.dress(g,'cow',{}); }catch(e){} });
    // ── the windmill on its rise ──
    { const mx=WIND.x+1, mz=WIND.z+1, mg=new THREE.Group(); mg.position.set(mx,G(mx,mz),mz); mg.scale.setScalar(1.6); root.add(mg); try{ DECOR_KINDS.mt_windmill({x:WIND.x,y:WIND.z,w:1},mg,an); }catch(e){} }
    // ── the falls: a crag of old grey rock, the spring pouring off its lip into the pool, spray and mist; the cave mouth
    //    dark behind the falling water ──
    { const fx=FALLS.x, fz=FALLS.z, base=-0.05, top=FALLS.top, rk=[0x7a766c,0x6e6a62,0x858076], moss=0x557a3e;
      const rock=(r,x,y,z,sx,sy,sz,c)=>{ const o=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),mat(c||rk[Math.floor(rnd()*3)])); o.position.set(x,y,z); o.scale.set(sx||1,sy||1,sz||1); o.rotation.set(rnd()*3,rnd()*3,0); o.castShadow=o.receiveShadow=true; root.add(o); return o; };
      // the crag: shoulders either side of the fall, the lip over it, the bulk behind
      [[-1.9,1.6],[-1.6,3.4],[-1.4,5.2],[1.9,1.5],[1.7,3.3],[1.5,5.0]].forEach(([dz,y],i)=>rock(1.3+rnd()*0.3,fx+1.25+rnd()*0.3,base+y,fz+dz,1.0,1.05,0.9));
      rock(1.4,fx+1.6,base+top-0.2,fz,1.15,0.55,1.25); rock(2.2,fx+3.0,base+2.4,fz,1,1.5,1.6); rock(2.0,fx+3.2,base+5.4,fz-0.6,1.1,1.1,1.4); rock(1.6,fx+2.6,base+6.8,fz+0.8,1.3,0.7,1.3);
      [[-0.8,top+0.15],[0.9,top+0.1],[0,top+0.35]].forEach(([dz,y])=>rock(0.6,fx+1.5,base+y,fz+dz,1.3,0.45,1.1,moss));
      // the water: a sheet that falls and keeps falling (a striped texture running down it), a thinner veil, the foam, the spray
      const c=document.createElement('canvas'); c.width=64; c.height=256; const x2=c.getContext('2d'); x2.fillStyle='rgba(210,236,248,0.78)'; x2.fillRect(0,0,64,256);
      for(let i=0;i<70;i++){ const x=Math.random()*64, y=Math.random()*256, h=20+Math.random()*60; x2.fillStyle=`rgba(255,255,255,${0.25+Math.random()*0.5})`; x2.fillRect(x,y,1+Math.random()*2.5,h); }
      for(let i=0;i<40;i++){ const x=Math.random()*64, y=Math.random()*256; x2.fillStyle=`rgba(120,180,210,${0.2+Math.random()*0.3})`; x2.fillRect(x,y,1+Math.random()*2,10+Math.random()*30); }
      const tx=new THREE.CanvasTexture(c); tx.wrapS=tx.wrapT=THREE.RepeatWrapping; tx.repeat.set(1,2);
      const wm=new THREE.MeshBasicMaterial({map:tx,transparent:true,opacity:0.92,side:THREE.DoubleSide,depthWrite:false});
      const sheetG=new THREE.PlaneGeometry(1.9,top,6,10); { const p=sheetG.attributes.position; for(let i=0;i<p.count;i++){ const y=p.getY(i), u=(y+top/2)/top; p.setZ(i,(1-u)*(1-u)*0.55+Math.sin(p.getX(i)*3)*0.05); } }   // it leaves the lip and falls away from the rock
      const sheet=new THREE.Mesh(sheetG,wm); sheet.rotation.y=-Math.PI/2; sheet.position.set(fx+0.45,base+top/2,fz); root.add(sheet);
      const tx2=tx.clone(); tx2.needsUpdate=true; tx2.repeat.set(1.3,1.6); const vm=new THREE.MeshBasicMaterial({map:tx2,transparent:true,opacity:0.5,side:THREE.DoubleSide,depthWrite:false});
      const veil=new THREE.Mesh(new THREE.PlaneGeometry(2.5,top*0.92,1,1),vm); veil.rotation.y=-Math.PI/2; veil.position.set(fx+0.2,base+top*0.46,fz); root.add(veil);
      an.push((t)=>{ tx.offset.y=(t*1.6)%1; tx2.offset.y=(t*1.15)%1; });
      // foam on the pool, and rings going out
      const foamM=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.7,depthWrite:false});
      for(let k=0;k<6;k++){ const f=new THREE.Mesh(new THREE.CircleGeometry(0.35+rnd()*0.3,10),foamM.clone()); f.rotation.x=-Math.PI/2; f.position.set(fx-0.3-rnd()*0.9,base+0.08,fz+(rnd()-0.5)*1.6); root.add(f); const ph=rnd()*6; an.push(t=>{ const s=0.85+0.25*Math.sin(t*3+ph); f.scale.set(s,s,s); f.material.opacity=0.45+0.25*Math.sin(t*2.3+ph); }); }
      for(let k=0;k<3;k++){ const r=new THREE.Mesh(new THREE.RingGeometry(0.3,0.38,20),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.4,depthWrite:false})); r.rotation.x=-Math.PI/2; r.position.set(fx-0.6,base+0.07,fz); root.add(r); an.push(t=>{ const u=((t*0.45)+k/3)%1; r.scale.setScalar(1+u*5); r.material.opacity=0.45*(1-u); }); }
      // the spray: soft white puffs rising and fading
      const puffM=[]; for(let k=0;k<10;k++){ const m=new THREE.MeshBasicMaterial({color:0xf4fbff,transparent:true,opacity:0.3,depthWrite:false}); const p=new THREE.Mesh(new THREE.SphereGeometry(0.4,8,6),m); root.add(p); const ph=rnd(), dz=(rnd()-0.5)*1.8;
        an.push(t=>{ const u=((t*0.35)+ph)%1; p.position.set(fx-0.4-u*1.2,base+0.2+u*1.8,fz+dz); p.scale.setScalar(0.7+u*1.8); m.opacity=0.32*(1-u); }); }
      // the cave mouth, dark behind the water, a ledge of wet stones along to it
      const mouth=new THREE.Mesh(new THREE.CircleGeometry(0.85,18,0,Math.PI),new THREE.MeshBasicMaterial({color:0x07080a})); mouth.scale.set(1,1.6,1); mouth.rotation.y=-Math.PI/2; mouth.position.set(fx+0.55,base+0.02,fz+0.9); root.add(mouth);
      [[0.25,2.3],[0.05,2.0],[0.35,1.7],[0.15,1.35]].forEach(([dx,dz])=>{ const s=new THREE.Mesh(new THREE.DodecahedronGeometry(0.26,0),mat(0x5e5a54)); s.scale.set(1.2,0.35,1); s.position.set(fx+dx-0.15,base+0.08,fz+dz); root.add(s); });
      // light: the spray catches it
      const L=new THREE.PointLight(0xdff4ff,0.6,7,1.6); L.position.set(fx-1.2,base+1.2,fz); root.add(L);
      world.spots.push({x:MOUTH.x,z:MOUTH.z,r:1.5,label:'Enter',who:'A dark way behind the water',action:()=>{ if(ENGINE.get('aldriccave')) ENGINE.go('aldriccave'); }});
      world.spots.push({x:fx-2.2,z:fz+3.4,r:1.6,label:'Look',who:'The falls',action:()=>ENGINE.speak('The falls',['The old spring comes down off the rocks in a white rope, roaring softly, and the pool takes it and goes still again a few paces off.','Behind the falling water the rock is dark — darker than rock should be. There is a way in.','“Deep calleth unto deep at the noise of thy waterspouts.” — Psalm 42:7'])}); }
    // ── the folk of the meadow ──
    const person=(look,x,z,who,lines,f)=>{ try{ return addPerson(world,sc,look,x,z,G(x,z),who,lines,{rest:f||0}); }catch(e){ return null; } };
    person('farmer',108.5,475.6,'Ploughman Gareth',['Four fields now, where there was one. Wheat, barley, the flax for your mother’s linen, and the mustard — a little seed, and look at it.','“The kingdom of heaven is like to a grain of mustard seed… which indeed is the least of all seeds: but when it is grown, it is the greatest among herbs.” — Matthew 13:31–32'],0.5);
    person('peasantF',111.5,459.2,'Old Nell in the orchard',['Your grandfather planted these the year he married. Every spring they come back.','Take an apple, love. There are more than we can eat — that is how it should be.'],-0.6);
    person('farmer',128.5,460.2,'Vintner Tobit',['Every branch that beareth not fruit, He taketh away; and every branch that beareth fruit, He purgeth it, that it may bring forth more fruit.','I cut the vines back hard each winter. It looks cruel. Then the grapes come.'],1.4);
    person('peasant',119.5,509.6,'Shepherd Micah',['Eight ewes, three cows and two old horses — and every one of them knows my voice.','“My sheep hear my voice, and I know them, and they follow me.” — John 10:27'],2.2);
    person('child',96.5,503.6,'Little Ruth by the pond',['I saw a fish as long as my arm! Well — as long as my hand. It was very fast.'],-2.4);
    // ── the lane comes in under an arch in the old wood ──
    if(forest&&forest.gate) try{ forest.gate(world,73.5,541.6,0,'THE HOMESTEAD','through the old wood',0x3a5a2a); }catch(e){}
    // the meadow is the Homestead, all of it, on the HUD and the map
    { const z0=world.zone; if(z0) world.zone=p=>{ const x=Math.floor(p.x), y=Math.floor(p.z); return inM(x,y)?'Homestead':z0(p); }; }
    // keepsake: Sir Aldric's boyhood sword, from the cave (a Homestead decoration)
    if(typeof PASTIME_DATA!=='undefined'&&PASTIME_DATA.trade&&PASTIME_DATA.trade.decor) PASTIME_DATA.trade.decor.aldricSword={name:'Sir Aldric’s Wooden Sword',emoji:'🗡️',kind:'keepWoodSword',w:1};
  }
  if(typeof DECOR_KINDS!=='undefined') DECOR_KINDS.keepWoodSword=(d,g)=>{ B(0.5,0.1,0.3,0x6a4a2e,0,0,0,g); B(0.08,0.7,0.08,0x6a4a2e,-0.18,0.1,0,g); B(0.08,0.7,0.08,0x6a4a2e,0.18,0.1,0,g); B(0.46,0.06,0.1,0x6a4a2e,0,0.72,0,g);
    const s=group(0,0.78,0,g); s.rotation.z=0.12; B(0.07,0.7,0.025,0xb89a68,0,0.12,0,s); B(0.26,0.05,0.05,0x8a6a42,0,0.08,0,s); B(0.045,0.16,0.045,0x6a4a2e,0,-0.08,0,s); };
  // ── the cave behind the falls: built by forest.js's gridLevel (HSMEADOW.cave) ──
  const CAVE=['#####################','#########...#########','######....T....######','####.....www......###','###....wwwwww..Q...##','##X...wwwwwww......##','##....L.www....D..S##','###...............###','####..R.......K..####','######.........######','########.....########','#########...#########','#########...#########','##########.##########','##########E##########','#####################'];
  return {on,patch,attach,inM,CAVE,EXIT,get ok(){ return ok; }};
})();
