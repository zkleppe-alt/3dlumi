// ════════════════════════════════════════════════════════════════
//  SHOPS2 (V300) — the special shops in the painted style, like the inns and the general stores (TAVERN, PKIT): the smithy
//  (furnace and hood, bellows, anvil on its stump, quench tub, trough, weapon rack, armour stands, blades on a bench, grindstone,
//  coal heap, tools on the wall), the fish market (stalls of crushed ice and the catch, lobster pots, buckets, floats on a line,
//  nets and a mounted swordfish), the bazaar (low stalls of brass and cloth, spice baskets heaped in cones, carpets rolled and
//  hung, floor cushions, pierced brass lanterns, great jars, a patterned rug, a low tray table with tea glasses) and the fine
//  shop (a gilded counter, bolts of silk, a cabinet of scent bottles, glass cases of jewels, palms in glazed pots, a bordered
//  carpet, a gilt chandelier, banners and a tapestry). Each piece goes where the old one stood (the same footprint and walls);
//  it is added to TAVERN.O / TAVERN.WALL, so any shop TAVERN builds takes it.
// ════════════════════════════════════════════════════════════════
(function(){ if(typeof TAVERN==='undefined'||!TAVERN.KIT) return;
  const {G,MAT,M,T,box,beam,barrel,cask,crate,sack,counter,plant,hex,mute}=TAVERN.KIT, O=TAVERN.O, WALL=TAVERN.WALL;
  const iron=()=>M(0x3a3634), steel=()=>M(0x9aa2ae), gold=()=>M(0xe8c060), dark=()=>M(0x2a2420);
  const glowM=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o===undefined?1:o,blending:THREE.AdditiveBlending,depthWrite:false});
  const mesh=(geo,m,x,y,z,par)=>{ const o=new THREE.Mesh(geo,m); o.position.set(x,y,z); par.add(o); return o; };
  const tex=(key,w,h,paint)=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; paint(c.getContext('2d'),w,h); const t=new THREE.CanvasTexture(c); t.anisotropy=4; return t; };
  const TX={}; const once=(k,f)=>TX[k]||(TX[k]=f());
  // ── painted cloth: a Persian rug (medallion and border), a hanging carpet, a tapestry, a fishing net ──
  const rugTex=(a,b,c)=>once('rug'+a+b+c,()=>tex('rug',256,160,(x,w,h)=>{ x.fillStyle=a; x.fillRect(0,0,w,h); x.fillStyle=b; x.fillRect(10,10,w-20,h-20); x.fillStyle=a; x.fillRect(22,22,w-44,h-44);
    x.strokeStyle=c; x.lineWidth=3; for(let i=0;i<w;i+=16){ x.beginPath(); x.moveTo(i,14); x.lineTo(i+8,6); x.lineTo(i+16,14); x.stroke(); x.beginPath(); x.moveTo(i,h-14); x.lineTo(i+8,h-6); x.lineTo(i+16,h-14); x.stroke(); }
    x.fillStyle=b; x.beginPath(); x.moveTo(w/2,h/2-44); x.lineTo(w/2+70,h/2); x.lineTo(w/2,h/2+44); x.lineTo(w/2-70,h/2); x.closePath(); x.fill(); x.fillStyle=c; x.beginPath(); x.moveTo(w/2,h/2-24); x.lineTo(w/2+38,h/2); x.lineTo(w/2,h/2+24); x.lineTo(w/2-38,h/2); x.closePath(); x.fill();
    x.fillStyle=a; x.beginPath(); x.arc(w/2,h/2,9,0,7); x.fill(); [[40,40],[w-40,40],[40,h-40],[w-40,h-40]].forEach(([px,py])=>{ x.fillStyle=c; x.beginPath(); x.moveTo(px,py-12); x.lineTo(px+12,py); x.lineTo(px,py+12); x.lineTo(px-12,py); x.fill(); }); }));
  const tapTex=(a,b)=>once('tap'+a+b,()=>tex('tap',192,256,(x,w,h)=>{ x.fillStyle=a; x.fillRect(0,0,w,h); x.strokeStyle=b; x.lineWidth=6; x.strokeRect(10,10,w-20,h-20);
    x.fillStyle='#3a6a3a'; for(let i=0;i<14;i++){ const px=30+((i*53)%(w-60)), py=150+((i*37)%70); x.beginPath(); x.arc(px,py,10+(i%3)*4,0,7); x.fill(); }   // a garden
    x.fillStyle='#f0e8d0'; x.beginPath(); x.ellipse(w/2,110,26,34,0,0,7); x.fill(); x.fillStyle=b; x.beginPath(); x.arc(w/2,70,14,0,7); x.fill();      // a figure, haloed
    x.fillStyle='#e8c060'; for(let i=0;i<8;i++){ x.fillRect(24+i*20,h-30,8,8); } }));
  const netTex=()=>once('net',()=>tex('net',128,128,(x,w,h)=>{ x.clearRect(0,0,w,h); x.strokeStyle='rgba(200,180,140,0.95)'; x.lineWidth=2; for(let i=-w;i<w*2;i+=12){ x.beginPath(); x.moveTo(i,0); x.lineTo(i+h,h); x.stroke(); x.beginPath(); x.moveTo(i,h); x.lineTo(i+h,0); x.stroke(); } }));
  const cloth=(t,opts)=>new THREE.MeshLambertMaterial(Object.assign({map:t,side:THREE.DoubleSide},opts||{}));
  const fish=(par,x,y,z,ry,col,L)=>{ L=L||0.34; const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=ry; par.add(g); const b=mesh(new THREE.SphereGeometry(L/2,10,7),M(col),0,0,0,g); b.scale.set(1,0.32,0.42);
    const t=mesh(new THREE.ConeGeometry(L*0.18,L*0.24,4),M(col),-L*0.56,0,0,g); t.rotation.z=Math.PI/2; t.scale.z=0.3; mesh(new THREE.SphereGeometry(0.012,5,4),dark(),L*0.38,0.02,0.05,g); return g; };

  // ═════ THE SMITHY ═════
  O.furnace=(p,o)=>{ const g=G(p,o.cx,o.y+1.2,0), w=o.w, st=M(0x9a8e84,T.field()), an=o.lv.anim;
    box(w,1.5,1.2,st,0,0,0,g,0.9); box(w+0.1,0.12,1.28,M(0x7a6e64,T.field()),0,1.5,0,g,0.9);                       // the hearth-stack, its lip
    box(w-0.9,0.7,0.12,M(0x14100c),0,0.35,0.56,g); const coals=box(w-1.1,0.22,0.1,glowM(0xff6a20),0,0.4,0.58,g);     // the mouth, the coals
    for(let i=0;i<10;i++) mesh(new THREE.SphereGeometry(0.05,6,4),glowM(i%3?0xff5a18:0xffb040),-w/2+0.7+((i*37)%10)/10*(w-1.4),0.52+((i*13)%5)/40,0.6,g);
    const tg=[]; for(let i=0;i<4;i++){ const f=mesh(new THREE.ConeGeometry(0.09,0.4,8,1,true),glowM(i%2?0xff8a30:0xffc060,0.7),-0.45+i*0.3,0.72,0.6,g); tg.push(f); }
    // the hood, tapering to the flue
    const hood=mesh(new THREE.CylinderGeometry(0.42,w*0.62,1.0,4,1),M(0x7a5a48,T.field()),0,2.0,0,g); hood.rotation.y=Math.PI/4; hood.scale.z=0.62;
    box(0.7,1.2,0.6,M(0x7a5a48,T.field()),0,2.5,0,g,0.9); beam(w+0.3,0.12,0.16,M(0x3a3634),0,1.55,0.66,g,1);
    const L=new THREE.PointLight(0xff8a3a,1.0,8,1.5); L.position.set(0,0.8,1.3); g.add(L); an.push(t=>{ L.intensity=0.85+Math.sin(t*8)*0.15+Math.sin(t*13)*0.06; coals.material.opacity=0.8+Math.sin(t*6)*0.2; tg.forEach((f,i)=>{ f.scale.y=1+Math.sin(t*(9+i*2)+i)*0.25; }); }); return g; };
  O.bellows=(p,o)=>{ const g=G(p,o.cx,o.cz,0), oak=MAT.oak(); const top=box(0.55,0.05,0.8,oak,0,0.5,0,g,1); top.rotation.x=0.12; box(0.55,0.05,0.8,oak,0,0.3,0,g,1);
    const lth=mesh(new THREE.CylinderGeometry(0.26,0.26,0.6,12,1),M(0x6a3a22),0,0.4,0.02,g); lth.rotation.x=Math.PI/2; lth.scale.set(1,1,0.6); mesh(new THREE.ConeGeometry(0.05,0.3,8),iron(),0,0.38,-0.52,g).rotation.x=-Math.PI/2;
    beam(0.08,0.3,0.08,MAT.oakD(),0,0,0.2,g,1); beam(0.05,0.05,0.9,MAT.oakD(),0,0.75,0.3,g,1).rotation.x=0.4; return g; };
  O.anvil=(p,o)=>{ const g=G(p,o.cx,o.cz,0), ir=M(0x4a4a54); const s=mesh(new THREE.CylinderGeometry(0.3,0.36,0.45,12),MAT.oak(),0,0.225,0,g); mesh(new THREE.CircleGeometry(0.3,12),M(0xc8a070),0,0.452,0,g).rotation.x=-Math.PI/2;
    box(0.26,0.2,0.22,ir,0,0.45,0,g); box(0.66,0.16,0.3,ir,0,0.62,0,g); const h=mesh(new THREE.ConeGeometry(0.14,0.34,8),ir,0.48,0.71,0,g); h.rotation.z=-Math.PI/2; box(0.18,0.06,0.2,ir,-0.36,0.68,0,g);
    // the hammer on it, and tongs leaning
    const hm=new THREE.Group(); hm.position.set(-0.05,0.8,0.06); hm.rotation.y=0.5; g.add(hm); beam(0.035,0.035,0.42,M(0x8a6440),0,0,0,hm,1).rotation.x=Math.PI/2; box(0.08,0.09,0.16,ir,0,-0.02,0.21,hm);
    [-0.03,0.03].forEach(a=>{ const t=beam(0.025,0.7,0.025,iron(),0.32+a,0,0.22,g,1); t.rotation.z=0.25; }); return g; };
  O.trough=(p,o)=>{ const g=G(p,o.cx,o.cz,0), w=o.w-0.1; box(w,0.5,0.62,MAT.oakD(),0,0,0,g,1); [-w/2+0.15,w/2-0.15].forEach(x=>box(0.04,0.52,0.64,iron(),x,0,0,g));
    const wt=box(w-0.16,0.02,0.48,new THREE.MeshPhongMaterial({color:0x2f5f7c,shininess:80,specular:0x6a8aa0}),0,0.44,0,g); return g; };
  O.quench=(p,o)=>{ const g=barrel(p,o); mesh(new THREE.CircleGeometry(0.26,14),new THREE.MeshPhongMaterial({color:0x2f5f7c,shininess:90}),0,0.81,0,g).rotation.x=-Math.PI/2; const t=beam(0.025,0.6,0.025,iron(),0.12,0.55,0,g,1); t.rotation.z=0.35; return g; };
  O.rack=(p,o)=>{ const g=G(p,o.cx,o.cz,Math.PI/2), L=o.h-0.1, oak=MAT.oakD(); beam(L,0.1,0.12,oak,0,1.1,-0.25,g,1); beam(L,0.1,0.12,oak,0,0.15,-0.25,g,1); [-L/2+0.05,L/2-0.05].forEach(x=>beam(0.1,1.3,0.12,oak,x,0,-0.25,g,1));
    for(let i=0;i<Math.floor(L/0.42);i++){ const x=-L/2+0.3+i*0.42, s=new THREE.Group(); s.position.set(x,0.2,-0.16); s.rotation.x=-0.08; g.add(s); box(0.06,1.05,0.02,steel(),0,0.25,0,s); box(0.24,0.04,0.06,gold(),0,0.2,0,s); box(0.05,0.2,0.05,M(0x5a3a22),0,0,0,s); mesh(new THREE.SphereGeometry(0.04,6,4),gold(),0,-0.02,0,s); }
    return g; };
  O.plate=(p,o)=>{ const g=G(p,o.cx,o.cz,o.x>7?-Math.PI/2:Math.PI/2), st=steel(); beam(0.05,1.3,0.05,MAT.oakD(),0,0,0,g,1); box(0.5,0.05,0.5,MAT.oakD(),0,0,0,g,1); beam(0.5,0.05,0.05,MAT.oakD(),0,1.22,0,g,1);
    const c=mesh(new THREE.SphereGeometry(0.24,12,10,0,Math.PI*2,0,Math.PI*0.62),st,0,1.08,0,g); c.scale.set(1.05,1.3,0.75); c.rotation.x=Math.PI; box(0.4,0.12,0.26,st,0,0.68,0,g);
    [-1,1].forEach(s=>{ const pl=mesh(new THREE.SphereGeometry(0.13,10,8,0,Math.PI*2,0,Math.PI/2),st,s*0.26,1.22,0,g); pl.scale.set(1.1,0.8,1); mesh(new THREE.TorusGeometry(0.12,0.012,4,14),gold(),s*0.26,1.2,0,g).rotation.x=Math.PI/2; });
    const hm=mesh(new THREE.SphereGeometry(0.15,12,10),st,0,1.46,0,g); hm.scale.set(1,1.15,1.05); box(0.2,0.025,0.02,dark(),0,1.46,0.155,g); box(0.02,0.16,0.02,gold(),0,1.5,0.16,g); return g; };
  O.blades=(p,o)=>{ const g=G(p,o.cx,o.cz,0), w=o.w-0.1; box(w,0.06,0.62,MAT.oak(),0,0.68,0,g,1); [-w/2+0.2,w/2-0.2].forEach(x=>box(0.08,0.68,0.5,MAT.oakD(),x,0,0,g,1)); box(w*0.8,0.01,0.5,M(0x6a2a2a),0,0.74,0,g);
    for(let i=0;i<o.w;i++){ const s=new THREE.Group(); s.position.set(-w/2+0.5+i*(w-1)/Math.max(1,o.w-1),0.76,0); s.rotation.y=0.3+(i%2)*0.2; g.add(s); box(0.07,0.015,0.62,steel(),0,0,-0.05,s); box(0.2,0.03,0.04,gold(),0,0,0.28,s); box(0.04,0.03,0.14,M(0x5a3a22),0,0,0.37,s); } return g; };
  O.grind=(p,o)=>{ const g=G(p,o.cx,o.cz,0); [-0.2,0.2].forEach(x=>{ beam(0.07,0.75,0.07,MAT.oakD(),x,0,0,g,1); }); beam(0.47,0.07,0.07,MAT.oakD(),0,0.2,0,g,1);
    const w=mesh(new THREE.CylinderGeometry(0.32,0.32,0.11,18),M(0xa8a29a,T.field()),0,0.78,0,g); w.rotation.z=Math.PI/2; mesh(new THREE.CylinderGeometry(0.02,0.02,0.5,6),iron(),0,0.78,0,g).rotation.z=Math.PI/2;
    const tr=box(0.4,0.03,0.12,MAT.oakD(),0,0.06,0.3,g,1); tr.rotation.x=0.2; const wh=w; o.lv.anim.push(t=>{ wh.rotation.x=t*1.5; }); return g; };
  O.coal=(p,o)=>{ const g=G(p,o.cx,o.cz,0); for(let i=0;i<o.w*9;i++){ const a=i*2.4, r=(i%5)*0.09; const s=mesh(new THREE.DodecahedronGeometry(0.1+(i%3)*0.03,0),M(i%4?0x22222a:0x34343e),Math.sin(a)*r*o.w*0.5,0.08+(4-(i%5))*0.06,Math.cos(a)*r*0.6,g); s.rotation.set(i,i*2,i*3); }
    const sh=new THREE.Group(); sh.position.set(o.w*0.35,0,0.25); sh.rotation.z=0.4; g.add(sh); beam(0.04,0.8,0.04,M(0x8a6440),0,0.1,0,sh,1); box(0.18,0.02,0.22,iron(),0,0.05,0.05,sh); return g; };
  WALL.tools=(p,o)=>{ const g=G(p,o.x+1,1.0,0,false); box(2.0,1.0,0.05,MAT.oakD(),0,0.95,0.04,g,1); beam(2.0,0.06,0.08,MAT.frame(),0,1.95,0.07,g,1);
    [-0.7,-0.35,0,0.35,0.7].forEach((x,i)=>{ mesh(new THREE.CylinderGeometry(0.015,0.015,0.08,5),M(0x3a3634),x,1.75,0.1,g).rotation.x=Math.PI/2;
      if(i%2===0){ beam(0.035,0.55,0.035,M(0x8a6440),x,1.2,0.1,g,1); box(0.18,0.1,0.08,M(0x4a4a54),x,1.7,0.1,g); } else { [-0.03,0.03].forEach(a=>{ const t=beam(0.02,0.6,0.02,iron(),x+a,1.15,0.1,g,1); t.rotation.z=a*4; }); } }); return g; };

  // ═════ THE FISH MARKET ═════
  const iceStall=(p,o)=>{ const g=G(p,o.cx,o.cz,0), w=o.w-0.05, h=o.h-0.05; box(w,0.72,h,MAT.oakD(),0,0,0,g,1); beam(w+0.06,0.08,h+0.06,MAT.oak(),0,0.72,0,g,1);
    const ice=box(w-0.12,0.06,h-0.12,M(0xe8f4fa),0,0.8,0,g); for(let i=0;i<Math.round(w*h*6);i++) mesh(new THREE.DodecahedronGeometry(0.05,0),M(0xf4fbff),-w/2+0.15+((i*37)%100)/100*(w-0.3),0.86,-h/2+0.15+((i*61)%100)/100*(h-0.3),g);
    const cols=[0x9ab0c0,0xc89a8a,0x8aa0b8,0xb8b0a0,0x6a8aa8], n=Math.max(2,Math.round(w*h*2.2)); for(let i=0;i<n;i++){ const fx=-w/2+0.3+((i*0.618)%1)*(w-0.6), fz=-h/2+0.2+((i*0.37)%1)*(h-0.4); fish(g,fx,0.9,fz,i*1.3,cols[i%5],0.28+(i%3)*0.06); }
    for(let i=0;i<Math.max(1,Math.floor(w/2));i++){ const sl=new THREE.Group(); sl.position.set(-w/2+0.6+i*2,0.9,h/2-0.05); sl.rotation.x=-0.6; g.add(sl); box(0.26,0.18,0.02,M(0x2a2a2e),0,0.09,0,sl); beam(0.3,0.03,0.025,MAT.oak(),0,0.18,0,sl,1); } return g; };
  O.ice=iceStall; O.icetable=iceStall;
  O.trap=(p,o)=>{ const g=G(p,o.cx,o.cz,(o.x*1.3)%1), rush=MAT.rush(); box(0.62,0.04,0.46,MAT.oakD(),0,0,0,g,1);
    for(let i=0;i<4;i++){ const r=mesh(new THREE.TorusGeometry(0.22,0.015,4,14,Math.PI),rush,-0.24+i*0.16,0.04,0,g); r.rotation.y=Math.PI/2; } beam(0.62,0.02,0.02,rush,0,0.26,0,g,1);
    const net=mesh(new THREE.CylinderGeometry(0.22,0.22,0.6,12,1,true,0,Math.PI),cloth(netTex(),{transparent:true,alphaTest:0.3}),0,0.04,0,g); net.rotation.z=Math.PI/2; net.rotation.y=Math.PI/2; return g; };
  O.buckets=(p,o)=>{ const g=G(p,o.cx,o.cz,0); [[0,0],[0.42,0.12]].forEach(([x,z],i)=>{ mesh(new THREE.CylinderGeometry(0.2,0.16,0.34,12),MAT.oak(),x,0.17,z,g); [0.05,0.29].forEach(y=>{ const r=mesh(new THREE.TorusGeometry(i?0.18:0.19,0.012,4,14),iron(),x,y,z,g); r.rotation.x=Math.PI/2; });
      mesh(new THREE.CircleGeometry(0.18,12),new THREE.MeshPhongMaterial({color:0x2f5f7c,shininess:80}),x,0.31,z,g).rotation.x=-Math.PI/2; const f=fish(g,x+0.02,0.4,z,0.6,0x9ab0c0,0.26); f.rotation.z=1.2; }); return g; };
  O.floats=(p,o)=>{ const g=G(p,0,0,0,false), y=WALL_H-0.5; const rope=mesh(new THREE.CylinderGeometry(0.01,0.01,o.w,4),M(0x8a7a5a),o.x+o.w/2,y,o.cz,g); rope.rotation.z=Math.PI/2;
    for(let i=0;i<o.w;i+=1){ const c=i%3===0?new THREE.MeshPhongMaterial({color:0x6ab0a8,transparent:true,opacity:0.8,shininess:120}):M(i%2?0xc8402e:0xf4eee0); mesh(new THREE.SphereGeometry(0.1,10,8),c,o.x+i+0.5,y-0.12,o.cz,g); mesh(new THREE.CylinderGeometry(0.005,0.005,0.12,3),M(0x8a7a5a),o.x+i+0.5,y-0.05,o.cz,g); } return g; };
  WALL.nets=(p,o)=>{ const g=G(p,o.x+1.2,1.0,0,false); const n=mesh(new THREE.PlaneGeometry(2.4,1.3,8,4),cloth(netTex(),{transparent:true,alphaTest:0.3}),0,1.55,0.06,g);
    const pa=n.geometry.attributes.position; for(let i=0;i<pa.count;i++){ const x=pa.getX(i), y=pa.getY(i); pa.setY(i,y-Math.cos(x*1.3)*0.08*(0.65-y)); pa.setZ(i,Math.sin(x*3+y*2)*0.03); } n.geometry.computeVertexNormals();
    beam(2.5,0.05,0.05,MAT.oakD(),0,2.2,0.08,g,1); [-0.9,-0.3,0.3,0.9].forEach((x,i)=>mesh(new THREE.SphereGeometry(0.07,8,6),M(i%2?0xc8402e:0xe8d8a8),x,1.0+(i%2)*0.08,0.1,g)); return g; };
  WALL.swordfish=(p,o)=>{ const g=G(p,o.x+1.5,1.0,0,false); const pl=mesh(new THREE.CylinderGeometry(0.42,0.42,0.05,6),MAT.oakD(),0,1.75,0.04,g); pl.rotation.x=Math.PI/2; pl.scale.x=2.1;
    const f=new THREE.Group(); f.position.set(0,1.75,0.12); g.add(f); const b=mesh(new THREE.SphereGeometry(0.3,14,10),M(0x3a6a9a),0,0,0,f); b.scale.set(2.0,0.5,0.28); mesh(new THREE.SphereGeometry(0.29,14,10),M(0xd8dce8),0,-0.05,0.005,f).scale.set(1.9,0.35,0.27);
    const bill=mesh(new THREE.ConeGeometry(0.035,0.75,6),M(0x2a3a4a),-0.92,0.03,0,f); bill.rotation.z=Math.PI/2; const sail=mesh(new THREE.ConeGeometry(0.2,0.42,3),M(0x2a4a7a),-0.05,0.28,0,f); sail.scale.z=0.15;
    const tl=mesh(new THREE.ConeGeometry(0.22,0.3,3),M(0x2a4a7a),0.68,0,0,f); tl.rotation.z=-Math.PI/2; tl.scale.z=0.15; mesh(new THREE.SphereGeometry(0.025,6,4),dark(),-0.42,0.05,0.08,f); return g; };

  // ═════ THE BAZAAR ═════
  O.low=(p,o)=>{ const g=G(p,o.cx,o.cz,0), w=o.w; box(w,0.42,0.72,MAT.oakD(),0,0,0,g,1); const cl=box(w+0.06,0.05,0.8,M(0xb8402e),0,0.42,0,g); box(w+0.06,0.22,0.02,M(0xe8b040),0,0.25,0.41,g);
    for(let i=0;i<w;i++){ const x=-w/2+0.5+i, k=i%4;
      if(k===0){ const pot=mesh(new THREE.SphereGeometry(0.13,12,9),gold(),x,0.58,0,g); pot.scale.y=0.8; mesh(new THREE.CylinderGeometry(0.04,0.07,0.12,10),gold(),x,0.72,0,g); const sp=mesh(new THREE.ConeGeometry(0.03,0.2,6),gold(),x+0.14,0.62,0,g); sp.rotation.z=-1.1; }
      else if(k===1){ for(let j=0;j<3;j++){ const b=mesh(new THREE.CylinderGeometry(0.07,0.07,0.6,10),M([0x8a2a5a,0x2f6a8a,0xe8c766][j]),x,0.52+j*0.1,-0.15+j*0.12,g); b.rotation.z=Math.PI/2; } }
      else if(k===2){ for(let j=0;j<3;j++) mesh(new THREE.CylinderGeometry(0.06,0.08,0.06,12),M(0xd8b060),x-0.2+j*0.2,0.47,0.12,g); mesh(new THREE.TorusGeometry(0.1,0.02,6,14),gold(),x,0.52,-0.12,g).rotation.x=Math.PI/2; }
      else { const lamp=mesh(new THREE.SphereGeometry(0.1,10,7),gold(),x,0.55,0,g); lamp.scale.set(1.6,0.6,0.8); const sp=mesh(new THREE.ConeGeometry(0.025,0.14,6),gold(),x+0.18,0.56,0,g); sp.rotation.z=-1.3; } } return g; };
  O.spice=(p,o)=>{ const g=G(p,o.cx,o.cz,0), w=o.w; box(w,0.42,0.72,MAT.oakD(),0,0,0,g,1); const cols=[0xd8742a,0xc8402e,0xe8c040,0x6a8a3a,0x8a4a2a,0xd8a050,0x9a3a6a];
    const n=Math.max(4,Math.round(w*2)); for(let i=0;i<n;i++){ const x=-w/2+0.3+i*(w-0.6)/(n-1), z=(i%2)*0.2-0.1; mesh(new THREE.CylinderGeometry(0.15,0.12,0.14,12),MAT.rush(),x,0.49,z,g); mesh(new THREE.ConeGeometry(0.14,0.16,12),M(cols[i%cols.length]),x,0.64,z,g); }
    sack(p,o.x-0.1,o.cz+0.6,0xe8c040); return g; };
  O.rolls=(p,o)=>{ const g=G(p,o.cx,o.cz,0), L=o.h-0.1; for(let i=0;i<5;i++){ const r=mesh(new THREE.CylinderGeometry(0.13,0.13,L,12),new THREE.MeshLambertMaterial({map:rugTex(['#8a2a3a','#2f4a7a','#6a3a1a','#3a5a3a','#7a2a5a'][i],'#e8c060','#f0e8d0')}),(i%2)*0.12-0.06,0.13+Math.floor(i/1.8)*0.24,0,g); r.rotation.x=Math.PI/2; r.rotation.z=(i%2)*0.04; } return g; };
  O.cushions=(p,o)=>{ const g=G(p,0,0,0,false); [[0,0,0xc8402e],[1,1,0x2f6a8a],[2,0,0xe8c766],[0,2,0x8a5ab8],[2,2,0x3a8a6a]].forEach(([a,b,c],i)=>{ const cu=new THREE.Group(); cu.position.set(o.x+a+0.5,0,o.y+b+0.5); cu.rotation.y=i*0.4; cu.scale.setScalar(TAVERN.KIT.K()); g.add(cu);
      const m=mesh(new THREE.SphereGeometry(0.34,12,8),M(c),0,0.12,0,cu); m.scale.set(1,0.34,1); mesh(new THREE.TorusGeometry(0.3,0.03,6,16),M(0xe8c060),0,0.12,0,cu).rotation.x=Math.PI/2;
      [[0.3,0.3],[-0.3,0.3],[0.3,-0.3],[-0.3,-0.3]].forEach(([x,z])=>mesh(new THREE.ConeGeometry(0.03,0.08,6),M(0xe8c060),x,0.1,z,cu)); }); return g; };
  O.brass=(p,o)=>{ const g=G(p,0,0,0,false), an=o.lv.anim; for(let i=0;i<o.w;i+=2){ const l=new THREE.Group(); l.position.set(o.x+i+0.5,WALL_H,o.cz); g.add(l); mesh(new THREE.CylinderGeometry(0.006,0.006,0.6,4),M(0x3a2a1a),0,-0.3,0,l);
      const body=mesh(new THREE.SphereGeometry(0.13,10,8),gold(),0,-0.72,0,l); body.scale.y=1.3; mesh(new THREE.ConeGeometry(0.1,0.16,8),gold(),0,-0.52,0,l); mesh(new THREE.SphereGeometry(0.09,8,6),glowM(0xffc86a,0.9),0,-0.72,0,l);
      for(let k=0;k<6;k++){ const a=k/6*Math.PI*2; mesh(new THREE.SphereGeometry(0.02,4,3),glowM(0xffe0a0),Math.cos(a)*0.135,-0.72,Math.sin(a)*0.135,l); }
      const ph=i; an.push(t=>{ l.rotation.z=Math.sin(t*0.9+ph)*0.03; }); } return g; };
  O.pot=(p,o)=>{ const g=G(p,o.cx,o.cz,0), c=M(0xc0703a); const b=mesh(new THREE.SphereGeometry(0.3,14,10),c,0,0.42,0,g); b.scale.y=1.25; mesh(new THREE.CylinderGeometry(0.12,0.2,0.24,12),c,0,0.86,0,g); mesh(new THREE.TorusGeometry(0.13,0.03,6,14),c,0,0.98,0,g).rotation.x=Math.PI/2;
    mesh(new THREE.TorusGeometry(0.3,0.02,4,18),M(0x2a4a7a),0,0.5,0,g).rotation.x=Math.PI/2; mesh(new THREE.TorusGeometry(0.28,0.02,4,18),M(0xe8c060),0,0.62,0,g).rotation.x=Math.PI/2; return g; };
  O.lowtable=(p,o)=>{ const g=G(p,o.cx,o.cz,0); mesh(new THREE.CylinderGeometry(0.42,0.42,0.03,20),gold(),0,0.36,0,g); mesh(new THREE.TorusGeometry(0.42,0.02,4,20),gold(),0,0.37,0,g).rotation.x=Math.PI/2;
    for(let k=0;k<6;k++){ const a=k/6*Math.PI*2, l=beam(0.03,0.36,0.03,MAT.oakD(),Math.cos(a)*0.3,0,Math.sin(a)*0.3,g,1); l.rotation.z=Math.cos(a)*0.15; }
    const tp=mesh(new THREE.SphereGeometry(0.09,10,8),gold(),0,0.46,0,g); tp.scale.y=0.9; const sp=mesh(new THREE.ConeGeometry(0.02,0.12,6),gold(),0.1,0.48,0,g); sp.rotation.z=-1.1;
    for(let k=0;k<4;k++){ const a=k/4*Math.PI*2+0.4; mesh(new THREE.CylinderGeometry(0.03,0.025,0.07,8),new THREE.MeshPhongMaterial({color:0xb85a2a,transparent:true,opacity:0.8,shininess:100}),Math.cos(a)*0.26,0.41,Math.sin(a)*0.26,g); } return g; };
  O.rugs=(p,o)=>{ const g=G(p,o.cx,o.cz,o.w<o.h?Math.PI/2:0,false); const m=mesh(new THREE.PlaneGeometry(Math.max(o.w,o.h)-0.2,Math.min(o.w,o.h)-0.2),new THREE.MeshLambertMaterial({map:rugTex('#8a2a2e','#2a3a6a','#e8c060')}),0,0.012,0,g); m.rotation.x=-Math.PI/2; m.receiveShadow=true; return g; };
  WALL.carpetw=(p,o)=>{ const g=G(p,o.x+1.5,1.0,0,false); const m=mesh(new THREE.PlaneGeometry(1.6,2.4),cloth(rugTex(['#7a2030','#2a3a6a','#5a3a1a'][Math.floor(o.x/4)%3],'#d8a040','#f0e0c0')),0,1.1,0.06,g); m.rotation.z=Math.PI/2;
    beam(2.6,0.05,0.05,gold(),0,1.92,0.08,g,1); for(let i=0;i<9;i++) mesh(new THREE.CylinderGeometry(0.008,0.008,0.1,3),M(0xe8c060),-1.1+i*0.275,0.25,0.07,g); return g; };

  // ═════ THE FINE SHOP ═════
  O.gilt=(p,o)=>{ const g=counter(p,o), w=o.w-0.05; beam(w+0.2,0.05,0.74,gold(),0,0.99,0,g,1); box(w+0.02,0.06,0.02,gold(),0,0.5,0.29,g); for(let i=0;i<Math.round(w);i++) box(0.08,0.5,0.02,gold(),-w/2+0.5+i,0.25,0.29,g);
    for(let i=0;i<w;i+=2){ const b=mesh(new THREE.SphereGeometry(0.07,10,8),new THREE.MeshPhongMaterial({color:[0xe8c766,0x8a5ab8,0xc8402e][(i/2)%3],shininess:120}),-w/2+0.5+i,1.12,0.05,g); } return g; };
  const shelfCase=(p,o,side,fill)=>{ const L=o.h-0.1, g=G(p,o.cx,o.cz,side*Math.PI/2), oak=MAT.oakD(); box(L,2.0,0.06,oak,0,0,-0.24,g,1); [-1,1].forEach(s=>box(0.06,2.0,0.5,oak,s*L/2,0,0,g,1)); beam(L+0.12,0.08,0.56,gold(),0,2.0,0,g,1);
    [0.1,0.55,1.0,1.45].forEach((y,j)=>{ box(L,0.04,0.48,MAT.oak(),0,y,0,g,1); fill(g,L,y,j); }); return g; };
  O.silk=(p,o)=>shelfCase(p,o,1,(g,L,y,j)=>{ const cols=[0x8a2a5a,0x2f4a8f,0xe8c766,0x3a8a6a,0xc8402e,0xf0e8f8,0x6a3a8a]; for(let i=0;i<Math.floor(L/0.3);i++){ const c=cols[(i+j*2)%7]; box(0.26,0.09,0.38,M(c),-L/2+0.2+i*0.3,y+0.04,0,g); box(0.26,0.09,0.38,M(c),-L/2+0.2+i*0.3,y+0.13,0.02,g); box(0.27,0.012,0.39,gold(),-L/2+0.2+i*0.3,y+0.13,0.02,g); } });
  O.perfume=(p,o)=>shelfCase(p,o,-1,(g,L,y,j)=>{ const cols=[0xc8a0e8,0xf0b0c8,0xa0d8e8,0xe8d080,0xb0e8c0]; for(let i=0;i<Math.floor(L/0.16);i++){ const x=-L/2+0.12+i*0.16, c=cols[(i+j)%5], gm=new THREE.MeshPhongMaterial({color:c,transparent:true,opacity:0.75,shininess:140,specular:0xffffff});
      const b=(i+j)%3; if(b===0) mesh(new THREE.SphereGeometry(0.05,10,8),gm,x,y+0.09,0.05,g); else mesh(new THREE.CylinderGeometry(0.035,0.045,0.12,8),gm,x,y+0.1,0.05,g); mesh(new THREE.SphereGeometry(0.018,6,4),gold(),x,y+(b===0?0.16:0.18),0.05,g); } });
  O.vitrine=(p,o)=>{ const g=G(p,o.cx,o.cz,0), w=o.w-0.12, d=o.h-0.25; box(w,0.75,d,MAT.oakD(),0,0,0,g,1); beam(w+0.06,0.05,d+0.06,gold(),0,0.75,0,g,1); box(w-0.1,0.02,d-0.1,M(0x4a1a3a),0,0.79,0,g);
    const gl=new THREE.MeshPhongMaterial({color:0xe8f4ff,transparent:true,opacity:0.22,shininess:150,specular:0xffffff,depthWrite:false}); box(w,0.42,d,gl,0,0.8,0,g); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>beam(0.03,0.42,0.03,gold(),a*w/2,0.8,b*d/2,g,1)); beam(w+0.04,0.03,d+0.04,gold(),0,1.22,0,g,1);
    const gem=c=>new THREE.MeshPhongMaterial({color:c,shininess:160,specular:0xffffff,emissive:c,emissiveIntensity:0.15});
    for(let i=0;i<Math.round(w*3);i++){ const x=-w/2+0.18+i*(w-0.36)/Math.max(1,Math.round(w*3)-1), k=i%3;
      if(k===0){ mesh(new THREE.TorusGeometry(0.05,0.012,6,12),gold(),x,0.82,-0.05,g).rotation.x=Math.PI/2; mesh(new THREE.OctahedronGeometry(0.025),gem([0xc8302a,0x3a6ad8,0x3aa860][i%3]),x,0.83,-0.1,g); }
      else if(k===1) mesh(new THREE.OctahedronGeometry(0.045),gem([0x8a5ab8,0xe8c766,0x4ac8d8][i%3]),x,0.84,0.06,g);
      else { const n=mesh(new THREE.TorusGeometry(0.09,0.008,4,16,Math.PI),gold(),x,0.81,0,g); n.rotation.x=-Math.PI/2; } } return g; };
  O.palm=(p,o)=>{ const g=G(p,o.cx,o.cz,0); mesh(new THREE.CylinderGeometry(0.24,0.17,0.4,14),M(0x2a5a8a),0,0.2,0,g); mesh(new THREE.TorusGeometry(0.24,0.025,4,16),gold(),0,0.4,0,g).rotation.x=Math.PI/2;
    beam(0.07,1.0,0.07,M(0x8a6a3a),0,0.4,0,g,1); for(let i=0;i<8;i++){ const a=i/8*Math.PI*2, f=new THREE.Group(); f.position.set(0,1.38,0); f.rotation.y=a; g.add(f); const l=mesh(new THREE.ConeGeometry(0.08,0.75,4),MAT.leaf(),0,0,0.32,f); l.rotation.x=Math.PI/2+0.55; l.scale.x=2.2; } return g; };
  O.carpet=(p,o)=>{ const g=G(p,o.cx,o.cz,o.w<o.h?Math.PI/2:0,false); const m=mesh(new THREE.PlaneGeometry(Math.max(o.w,o.h)-0.1,Math.min(o.w,o.h)-0.1),new THREE.MeshLambertMaterial({map:rugTex(hex(o.pal.accent||0x2f4a8f),hex(o.pal.trim||0xe8c766),'#f4ecd8')}),0,0.012,0,g); m.rotation.x=-Math.PI/2; m.receiveShadow=true; return g; };
  O.chandelier=(p,o)=>{ const g=G(p,o.cx,o.cz,0,false), r=Math.min(o.w,2)*0.42, y=WALL_H-0.8, an=o.lv.anim, gd=gold();
    [r,r*0.55].forEach((rr,k)=>{ const ring=mesh(new THREE.TorusGeometry(rr,0.03,6,24),gd,0,y+k*0.28,0,g); ring.rotation.x=Math.PI/2; const n=k?5:8; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2, cx=Math.cos(a)*rr, cz=Math.sin(a)*rr;
        mesh(new THREE.CylinderGeometry(0.035,0.02,0.05,8),gd,cx,y+k*0.28+0.03,cz,g); mesh(new THREE.CylinderGeometry(0.02,0.02,0.1,6),MAT.cream(),cx,y+k*0.28+0.1,cz,g); flame(cx,y+k*0.28+0.2,cz,g,an,0.5);
        if(!k&&i%2===0) mesh(new THREE.OctahedronGeometry(0.03),new THREE.MeshPhongMaterial({color:0xf0f8ff,transparent:true,opacity:0.7,shininess:150}),cx,y-0.12,cz,g); } });
    mesh(new THREE.CylinderGeometry(0.008,0.008,WALL_H-y,4),gd,0,(WALL_H+y)/2,0,g); mesh(new THREE.SphereGeometry(0.08,10,8),gd,0,y-0.06,0,g);
    const l=new THREE.PointLight(0xffe0b0,0.7,9,1.5); l.position.y=y-0.2; g.add(l); return g; };
  WALL.banner=(p,o)=>{ const g=G(p,o.cx,1.0,0,false), ac=o.pal.accent||0x2f4a8f, tr=o.pal.trim||0xe8c766; beam(0.8,0.05,0.05,gold(),0,2.25,0.08,g,1); [-0.4,0.4].forEach(x=>mesh(new THREE.SphereGeometry(0.04,6,5),gold(),x,2.25,0.08,g));
    const b=mesh(new THREE.PlaneGeometry(0.62,1.3,1,6),M(ac),0,1.55,0.06,g); const pa=b.geometry.attributes.position; for(let i=0;i<pa.count;i++){ const y=pa.getY(i); if(y<-0.6) pa.setY(i,y+(Math.abs(pa.getX(i))<0.01?-0.12:0)); } b.geometry.computeVertexNormals(); b.material.side=THREE.DoubleSide;
    box(0.62,0.04,0.012,M(tr),0,2.12,0.065,g); [-0.29,0.29].forEach(x=>box(0.02,1.25,0.012,M(tr),x,0.92,0.065,g));
    if(typeof signRelief==='function'){ const r=signRelief(o.spec&&o.spec.sign||'crown',tr,tr,g); r.position.set(0,1.62,0.08); } return g; };
  WALL.tapestry=(p,o)=>{ const g=G(p,o.x+o.w/2,1.0,0,false), w=o.w-0.3; beam(w+0.3,0.06,0.06,M(0x5a3a22),0,2.2,0.08,g,1);
    const m=mesh(new THREE.PlaneGeometry(w,1.6,6,4),cloth(tapTex(hex(mute(o.pal.accent||0x7a2a3a,0.25)),hex(o.pal.trim||0xe8c766))),0,1.38,0.06,g); const pa=m.geometry.attributes.position; for(let i=0;i<pa.count;i++) pa.setZ(i,Math.sin(pa.getX(i)*4)*0.02); m.geometry.computeVertexNormals();
    for(let i=0;i<Math.round(w*6);i++) mesh(new THREE.CylinderGeometry(0.006,0.006,0.08,3),M(o.pal.trim||0xe8c766),-w/2+0.05+i*(w-0.1)/Math.max(1,Math.round(w*6)-1),0.54,0.065,g); return g; };
})();
