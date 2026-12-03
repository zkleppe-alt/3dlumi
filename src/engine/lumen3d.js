// ════════════════════════════════════════════════════════════════
//  LUMEN3D (V308) — Zak's board game Lumenfire, played at a board in every inn. His rules and computer players (lumenfire_rules.js,
//  the "v0.2 Knights of Luminar" preset) on a real board on the table: the oxblood-leather box board with its gold cord, the
//  parchment realm and its roads painted on it, stone tiles set in it, a little carved castle at each house's gate, and the
//  armies as carved, painted figurines on round bases in the house colours — Torchbearer (his torch alight), Valor Knight
//  (sword up, charging), Guard Knight (the great kite shield), Faith Knight (staff and halo), the Templar (the champion, in a
//  great helm), and the Rangers (hooded, with bows). A piece is lifted and set down space by space as it moves; it lunges or
//  looses an arrow at the one it attacks, the dice are thrown, and a fallen piece topples and is set aside by the board.
//  Zak's choices: a board in every inn; one against one or four houses (last one standing); carved figurines.
//    LUMEN3D.attach(lv, tableXZ, y)   — innlife.js: the board on a table in the common room, and its "Play" spot
//    LUMEN3D.play(lv, who)            — the choice of game (one opponent, or four houses), then the table
// ════════════════════════════════════════════════════════════════
const LUMEN3D=(()=>{
  const PRE={lastStanding:true,torchFall:'home',faith:'bless',rangerPin:true,roster:'klk',engage:true,flank:true,tbSurround:2,rangerMelee:true,turnMode:'single',ignite:'anyCarrier',ownGoalBlock:false,heal:'literal',tbDef:2,tbMove:2,rangerRange:3,hitOn:5,rings:5,flex:'Ranger',maxRounds:150};
  const PAL=[{b:0xa3221c,h:0xd4524a,r:0x3e0a08,css:'#a3221c',nm:'Red'},{b:0x1f4f9e,h:0x5a8ad8,r:0x0b1f42,css:'#1f4f9e',nm:'Blue'},{b:0x2f6e34,h:0x67a862,r:0x10300f,css:'#2f6e34',nm:'Green'},{b:0x5e2d7e,h:0x9866bb,r:0x240e33,css:'#5e2d7e',nm:'Purple'}];
  const OR=0xe8c060;
  const NAME={Torchbearer:'Torchbearer',Valor:'Valor Knight',Guard:'Guard Knight',Faith:'Faith Knight',Templar:'Templar',Ranger:'Ranger'};
  const SPECIAL={Torchbearer:'Carries the flame; cannot attack; lights an enemy castle',Ranger:'Shoots 2–3 spaces along an empty path, or strikes next to it; can shoot a Torchbearer another piece is pinning',
    Valor:'Charge: may move, then attack',Guard:'Shield: friends next to it roll +1 defense die',Faith:'Blessing: it and friends next to it reroll one failed die in every fight',Templar:'The champion. Zeal: never has to stop next to an enemy'};
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const LF=()=>window.Lumenfire, AI=()=>window.LumenAI;
  const M=(c,o)=>PKIT.mat(c,null,o);
  const BT=-0.0, TABLE=-0.2;                         // the board's face, and the table top beneath it
  let S=null;                                        // the game at the table, while one is open

  // ── the board's layout (the prototype's 1000×1000 drawing, a hundredth of it to a unit) ──
  const tokR=G=>G.cfg.spokes>16?21:26;
  function xy(G,n){ const nd=G.B.nodes[n]; if(nd.r===0) return [500,500]; const R=G.cfg.rings, r0=Math.max(95,2.2*tokR(G)*G.cfg.spokes/(2*Math.PI)), r1=345, rad=R===1?r1:r0+(nd.r-1)*(r1-r0)/(R-1), a=nd.p/G.cfg.spokes*2*Math.PI; return [500+rad*Math.sin(a),500-rad*Math.cos(a)]; }
  const W=(G,n)=>{ const [x,y]=xy(G,n); return {x:(x-500)/100,z:(y-500)/100}; };

  // ── the painted face of the board ──
  function paintBoard(G){ const N=2048, c=document.createElement('canvas'); c.width=c.height=N; const x=c.getContext('2d'); x.scale(N/1000,N/1000);
    const R=G.cfg.rings, sp=G.cfg.spokes, rnd=PKIT.rnd(31);
    // oxblood leather frame
    let g=x.createLinearGradient(0,0,1000,1000); g.addColorStop(0,'#6e1d14'); g.addColorStop(0.5,'#4c1009'); g.addColorStop(1,'#2f0905'); x.fillStyle=g; x.fillRect(0,0,1000,1000);
    for(let i=0;i<900;i++){ x.fillStyle=`rgba(${rnd()<0.5?'20,4,2':'120,40,30'},${0.05+rnd()*0.06})`; const r=2+rnd()*10; x.beginPath(); x.arc(rnd()*1000,rnd()*1000,r,0,7); x.fill(); }
    x.strokeStyle='#c99a40'; x.lineWidth=2; x.strokeRect(14,14,972,972);
    // parchment
    g=x.createRadialGradient(500,480,20,500,480,620); g.addColorStop(0,'#f1e2bd'); g.addColorStop(0.72,'#e2c992'); g.addColorStop(1,'#b98d4f'); x.fillStyle=g; x.fillRect(62,62,876,876);
    x.save(); x.beginPath(); x.rect(62,62,876,876); x.clip();
    for(let i=0;i<160;i++){ const cx=62+rnd()*876, cy=62+rnd()*876, r=20+rnd()*90, q=x.createRadialGradient(cx,cy,0,cx,cy,r); q.addColorStop(0,`rgba(140,90,40,${0.04+rnd()*0.06})`); q.addColorStop(1,'rgba(140,90,40,0)'); x.fillStyle=q; x.fillRect(cx-r,cy-r,r*2,r*2); }
    for(let i=0;i<2600;i++){ x.fillStyle=`rgba(90,60,25,${rnd()*0.12})`; x.fillRect(62+rnd()*876,62+rnd()*876,1+rnd()*1.5,1+rnd()*1.5); }
    x.restore();
    x.strokeStyle='#c99a40'; x.lineWidth=3; x.strokeRect(62,62,876,876); x.strokeStyle='rgba(107,61,23,0.6)'; x.lineWidth=1.5; x.strokeRect(70,70,860,860);
    // the gold cord, two strands twisting round the frame
    const cord=(x0,y0,x1,y1)=>{ const L=Math.hypot(x1-x0,y1-y0), n=Math.round(L/24), ux=(x1-x0)/L, uy=(y1-y0)/L, nx=-uy, ny=ux;
      [1,-1].forEach(sg=>{ x.beginPath(); for(let k=0;k<=n*8;k++){ const t=k/(n*8), d=t*L, w=Math.sin(t*n*2*Math.PI)*7*sg, X=x0+ux*d+nx*w, Y=y0+uy*d+ny*w; k?x.lineTo(X,Y):x.moveTo(X,Y); }
        x.strokeStyle='#3a1608'; x.lineWidth=5; x.stroke(); x.strokeStyle='#e2b85a'; x.lineWidth=2.6; x.stroke(); }); };
    cord(70,38,930,38); cord(70,962,930,962); cord(38,70,38,930); cord(962,70,962,930);
    const QF=new Path2D('M0-13a6.5 6.5 0 0 1 0 13a6.5 6.5 0 0 1 13 0a6.5 6.5 0 0 1-13 0a6.5 6.5 0 0 1 0 13a6.5 6.5 0 0 1 0-13a6.5 6.5 0 0 1-13 0a6.5 6.5 0 0 1 13 0a6.5 6.5 0 0 1 0-13z');
    [[38,38],[962,38],[38,962],[962,962]].forEach(([X,Y])=>{ x.save(); x.translate(X,Y); const q=x.createRadialGradient(-6,-7,2,0,0,22); q.addColorStop(0,'#fbe3a0'); q.addColorStop(0.55,'#d2a246'); q.addColorStop(1,'#7a5416');
      x.fillStyle=q; x.beginPath(); x.arc(0,0,21,0,7); x.fill(); x.strokeStyle='#3a1608'; x.lineWidth=2; x.stroke(); x.scale(0.9,0.9); x.fillStyle='#7a1c12'; x.fill(QF); x.fillStyle='#fbe3a0'; x.beginPath(); x.arc(0,0,3,0,7); x.fill(); x.restore(); });
    // the circle of the realm, compass points in the corners
    x.strokeStyle='#6b3d17'; x.lineWidth=3; x.beginPath(); x.arc(500,500,426,0,7); x.stroke(); x.lineWidth=1.2; x.beginPath(); x.arc(500,500,418,0,7); x.stroke();
    const CP1=new Path2D('M0-30L6-6L30 0L6 6L0 30L-6 6L-30 0L-6-6z'), CP2=new Path2D('M0-30L6-6L0 0zM30 0L6 6L0 0zM0 30L-6 6L0 0zM-30 0L-6-6L0 0z');
    [[118,118],[882,118],[118,882],[882,882]].forEach(([X,Y])=>{ x.save(); x.translate(X,Y); x.globalAlpha=0.55; x.fillStyle='#8a5a22'; x.fill(CP1); x.fillStyle='#5a3412'; x.fill(CP2); x.restore(); });
    // a watercolour wash over each house's lands
    const ringR=r=>500-xy(G,G.B.id(r,0))[1];
    x.save(); x.beginPath(); x.arc(500,500,418,0,7); x.clip();
    G.players.forEach(pl=>{ const w=Math.min(2.5,sp/5.5)*0.8, a0=(pl.home-w)/sp*2*Math.PI-Math.PI/2, a1=(pl.home+w)/sp*2*Math.PI-Math.PI/2, ri=ringR(Math.max(1,R-1))-28;
      x.fillStyle=PAL[pl.i].css; x.globalAlpha=0.2; x.beginPath(); x.arc(500,500,418,a0,a1); x.arc(500,500,ri,a1,a0,true); x.closePath(); x.fill(); });
    x.restore(); x.globalAlpha=1;
    // the roads: ruled in ink, a pale line down the middle
    const roads=(w,col,al)=>{ x.save(); x.strokeStyle=col; x.lineWidth=w; x.globalAlpha=al; x.lineCap='round';
      for(let r=1;r<=R;r++){ x.beginPath(); x.arc(500,500,ringR(r),0,7); x.stroke(); }
      for(let p=0;p<sp;p++){ const [a,b]=xy(G,G.B.id(1,p)), [c2,d]=xy(G,G.B.id(R,p)); x.beginPath(); x.moveTo(500,500); x.lineTo(c2,d); x.stroke(); }
      x.restore(); };
    roads(9,'#4a2a10',0.85); roads(3.5,'#d9bb82',1);
    // the sun at the centre, holding the flame
    x.save(); x.translate(500,500); for(let k=0;k<16;k++){ x.save(); x.rotate(k*Math.PI/8); x.fillStyle=k%2?'#b07a2a':'#e0b14e'; x.strokeStyle='#4a2a10'; x.lineWidth=0.8; x.beginPath(); x.moveTo(0,-40); x.lineTo(5,-24); x.lineTo(-5,-24); x.closePath(); x.fill(); x.stroke(); x.restore(); }
    x.restore();
    // the title, turned to read from the red house's seat
    x.save(); x.translate(500,38); x.rotate(Math.PI); x.fillStyle='#2f0905'; x.strokeStyle='#c99a40'; x.lineWidth=1.5; x.beginPath(); x.rect(-120,-16,240,32); x.fill(); x.stroke();
    x.fillStyle='#f2cf6e'; x.font='italic bold 26px Georgia, serif'; x.textAlign='center'; x.textBaseline='middle'; x.fillText('Lumenfire',0,1); x.restore();
    const t=new THREE.CanvasTexture(c); t.anisotropy=8; if(ENGINE.renderer&&ENGINE.renderer.outputEncoding===THREE.sRGBEncoding) t.encoding=THREE.sRGBEncoding; return t; }

  // ── small helpers for carving ──
  const V2=(a,b)=>new THREE.Vector2(a,b);
  function mk(geo,mat,x,y,z,par,rx,ry,rz){ const m=new THREE.Mesh(geo,mat); m.position.set(x||0,y||0,z||0); if(rx||ry||rz) m.rotation.set(rx||0,ry||0,rz||0); m.castShadow=true; m.receiveShadow=true; if(par) par.add(m); return m; }
  const lathe=(pts,seg)=>new THREE.LatheGeometry(pts.map(([a,b])=>V2(a,b)),seg||18);
  const cyl=(r1,r2,h,s)=>new THREE.CylinderGeometry(r1,r2,h,s||14);
  const sph=(r,s)=>new THREE.SphereGeometry(r,s||14,Math.max(8,(s||14)*0.7|0));
  const bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
  // a dark line round the carving, as the rest of the realm is drawn
  const OUTM=(()=>{ const m=new THREE.MeshBasicMaterial({color:0x22140a,side:THREE.BackSide}); m.onBeforeCompile=sh=>{ sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed = vec3(position) + normal*0.055;'); }; m.customProgramCacheKey=()=>'lfout'; return m; })();
  function outline(g){ const L=[]; g.traverse(o=>{ if(o.isMesh&&!o.userData.noOut&&o.visible) L.push(o); }); L.forEach(o=>{ const q=new THREE.Mesh(o.geometry,OUTM); q.userData.noOut=true; q.userData.out=true; o.add(q); }); }
  const FL1=new THREE.MeshBasicMaterial({color:0xff8a2a}), FL2=new THREE.MeshBasicMaterial({color:0xffe08a});
  function flame(par,x,y,z,s){ const f=new THREE.Group(); f.position.set(x,y,z); f.scale.setScalar(s||1); par.add(f); const a=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.5,9),FL1); a.position.y=0.22; const b=new THREE.Mesh(new THREE.ConeGeometry(0.08,0.28,8),FL2); b.position.y=0.16; f.add(a); f.add(b); a.userData.noOut=b.userData.noOut=true; f.userData.flame=true; return f; }

  // ── the figurines (built at a base of radius 1, facing +z) ──
  function figure(cls,pi){
    const P=PAL[pi%4], g=new THREE.Group(), body=new THREE.Group(); g.add(body);
    const cloth=M(P.b), clothD=M(P.r), clothH=M(P.h), gold=M(OR), steel=M(0xb4bac4), steelD=M(0x6c727c), wood=M(0x7a4e2a), skin=M(0xe0bc8e), cream=M(0xf0e4c6), dark=M(0x2a1c12);
    // the round base, painted in the house colour with a gilt edge
    mk(cyl(1,1.06,0.24,30),clothD,0,0.12,0,g); mk(new THREE.TorusGeometry(0.97,0.055,6,30),gold,0,0.24,0,g,Math.PI/2);
    const knight=(helm,tabard,lean)=>{ body.rotation.x=lean||0;
      mk(lathe([[0,0.24],[0.5,0.24],[0.5,0.55],[0.42,1.05],[0.36,1.18],[0,1.18]]),tabard,0,0,0,body);             // skirts
      mk(lathe([[0,1.12],[0.37,1.12],[0.42,1.42],[0.4,1.66],[0.22,1.82],[0,1.84]]),tabard,0,0,0,body);            // chest
      mk(new THREE.TorusGeometry(0.38,0.045,6,20),gold,0,1.15,0,body,Math.PI/2);                                  // belt
      [-1,1].forEach(s=>mk(sph(0.17,10),steel,s*0.41,1.68,0,body));                                               // pauldrons
      if(helm==='great'){ mk(cyl(0.25,0.27,0.44,16),steel,0,2.06,0,body); mk(bx(0.36,0.035,0.05),dark,0,2.1,0.24,body); mk(bx(0.035,0.18,0.05),dark,0,2.02,0.25,body); }
      else { mk(sph(0.26,14),steel,0,2.04,0,body); mk(bx(0.3,0.05,0.06),dark,0,2.03,0.22,body); mk(cyl(0.27,0.27,0.06,16),steelD,0,1.94,0,body); } };
    const arm=(s,rx,rz,len)=>{ const a=new THREE.Group(); a.position.set(s*0.43,1.62,0); a.rotation.set(rx||0,0,rz||0); body.add(a); mk(cyl(0.09,0.08,len||0.55,8),steel,0,-(len||0.55)/2,0,a); return a; };
    const sword=(par,y,big)=>{ const w=new THREE.Group(); w.position.y=y; par.add(w); mk(bx(0.07,big?0.95:0.75,0.025),steel,0,(big?0.95:0.75)/2+0.08,0,w); mk(bx(0.32,0.05,0.06),gold,0,0.08,0,w); mk(cyl(0.035,0.035,0.16,6),wood,0,-0.02,0,w); mk(sph(0.05,8),gold,0,-0.11,0,w); return w; };
    if(cls==='Valor'){ knight('helm',cloth,0.14); mk(new THREE.ConeGeometry(0.11,0.4,8),clothH,0,2.42,-0.06,body,-0.5);
      const R=arm(1,-2.3,0.15,0.5); sword(R,-0.5).rotation.x=Math.PI; const L=arm(-1,-0.6,-0.1,0.5); mk(cyl(0.3,0.3,0.06,16),cloth,0,-0.45,0.08,L,Math.PI/2); mk(cyl(0.08,0.08,0.08,10),gold,0,-0.45,0.13,L,Math.PI/2); }
    else if(cls==='Guard'){ knight('helm',cloth,0);
      const sh=new THREE.Shape(); sh.moveTo(-0.42,0.55); sh.lineTo(0.42,0.55); sh.quadraticCurveTo(0.44,-0.2,0,-0.75); sh.quadraticCurveTo(-0.44,-0.2,-0.42,0.55);
      const sg=new THREE.ExtrudeGeometry(sh,{depth:0.07,bevelEnabled:false}); mk(sg,cloth,-0.12,1.2,0.46,body); mk(bx(0.1,1.05,0.03),gold,-0.12,1.07,0.545,body); mk(bx(0.62,0.1,0.03),gold,-0.12,1.43,0.545,body);
      const R=arm(1,-0.25,0.1,0.5); const sp=new THREE.Group(); sp.position.set(0,-0.5,0.05); R.add(sp); mk(cyl(0.035,0.035,2.3,6),wood,0,0.55,0,sp); mk(new THREE.ConeGeometry(0.08,0.26,6),steel,0,1.82,0,sp); arm(-1,-0.9,-0.2,0.45); }
    else if(cls==='Templar'){ knight('great',cream,0); mk(bx(0.14,0.62,0.04),cloth,0,1.4,0.41,body); mk(bx(0.44,0.13,0.04),cloth,0,1.52,0.41,body); mk(bx(0.12,0.4,0.03),cloth,0,0.75,0.49,body,-0.15);
      mk(new THREE.TorusGeometry(0.26,0.03,6,16),gold,0,2.29,0,body,Math.PI/2);
      const R=arm(1,-0.45,0.45,0.5), L=arm(-1,-0.45,-0.45,0.5); const w=sword(body,0); w.position.set(0,1.3,0.55); w.rotation.x=Math.PI+0.05; mk(lathe([[0,0],[0.12,0.04],[0.1,0.1],[0,0.12]],10),gold,0,2.28,-0.05,body); g.scale.setScalar(1.1); }
    else if(cls==='Faith'){ mk(lathe([[0,0.24],[0.55,0.24],[0.5,0.7],[0.4,1.3],[0.36,1.62],[0.2,1.8],[0,1.82]]),cream,0,0,0,body);
      [-1,1].forEach(s=>mk(bx(0.1,1.2,0.04),cloth,s*0.14,1.05,0.42-0.0,body,-0.1)); mk(new THREE.TorusGeometry(0.36,0.05,6,20),cloth,0,1.62,0,body,Math.PI/2);
      mk(sph(0.22,14),skin,0,2.02,0,body); mk(lathe([[0,2.3],[0.27,2.12],[0.27,1.9],[0.24,1.88],[0.21,2.1],[0,2.2]],14),cloth,0,0,-0.02,body);
      const halo=mk(new THREE.TorusGeometry(0.25,0.03,6,22),gold,0,2.45,-0.06,body,1.35); halo.userData.noOut=true;
      const st=new THREE.Group(); st.position.set(0.48,0.25,0.12); body.add(st); mk(cyl(0.035,0.035,2.35,6),wood,0,1.17,0,st); mk(bx(0.06,0.42,0.06),gold,0,2.45,0,st); mk(bx(0.3,0.06,0.06),gold,0,2.5,0,st);
      [-1,1].forEach(s=>{ const a=new THREE.Group(); a.position.set(s*0.36,1.62,0); a.rotation.set(-0.5,0,s*0.35); body.add(a); mk(cyl(0.1,0.12,0.55,8),cream,0,-0.27,0,a); }); }
    else if(cls==='Ranger'){ mk(lathe([[0,0.24],[0.52,0.24],[0.46,0.8],[0.38,1.4],[0.34,1.66],[0.18,1.82],[0,1.84]]),M(0x5a4a2e),0,0,0,body);
      mk(lathe([[0,0.4],[0.56,0.4],[0.5,1.0],[0.44,1.62],[0.3,1.84],[0,1.9]]),cloth,0,0,-0.06,body);                  // the cloak
      mk(sph(0.21,12),skin,0,2.02,0.03,body); mk(new THREE.ConeGeometry(0.3,0.6,12,1,true),clothD,0,2.18,-0.03,body,-0.15);
      const L=new THREE.Group(); L.position.set(-0.42,1.6,0.1); L.rotation.set(-1.3,0,-0.25); body.add(L); mk(cyl(0.09,0.08,0.55,8),M(0x5a4a2e),0,-0.27,0,L);
      const bow=new THREE.Group(); bow.position.set(-0.55,1.32,0.62); body.add(bow); mk(new THREE.TorusGeometry(0.6,0.035,6,18,Math.PI),wood,0,0,0,bow,0,Math.PI/2,Math.PI/2); mk(cyl(0.008,0.008,1.2,4),cream,0,0,-0.0,bow).userData.noOut=true;
      const R=new THREE.Group(); R.position.set(0.42,1.6,0); R.rotation.set(-1.0,0,0.35); body.add(R); mk(cyl(0.09,0.08,0.5,8),M(0x5a4a2e),0,-0.25,0,R);
      mk(cyl(0.1,0.09,0.6,8),M(0x6a3a1a),0.18,1.5,-0.38,body,0.35,0,-0.3); [0,1,2].forEach(k=>mk(bx(0.02,0.16,0.06),cream,0.12+k*0.06,1.86,-0.5,body,0.35,0,-0.3)); }
    else { // Torchbearer: a robed youth holding the torch high
      mk(lathe([[0,0.24],[0.5,0.24],[0.46,0.7],[0.36,1.3],[0.34,1.62],[0.18,1.8],[0,1.82]]),cloth,0,0,0,body); mk(new THREE.TorusGeometry(0.35,0.045,6,18),gold,0,1.2,0,body,Math.PI/2);
      mk(sph(0.22,14),skin,0,2.02,0,body); mk(lathe([[0,2.26],[0.24,2.12],[0.25,1.98],[0,2.0]],14),M(0x5a3a1e),0,0,-0.03,body);
      const R=new THREE.Group(); R.position.set(0.38,1.62,0); R.rotation.set(0,0,2.6); body.add(R); mk(cyl(0.09,0.08,0.5,8),cloth,0,-0.25,0,R);
      const T=new THREE.Group(); T.position.set(0.56,2.05,0.05); body.add(T); mk(cyl(0.04,0.05,0.75,6),wood,0,0,0,T,0,0,-0.12); mk(cyl(0.09,0.06,0.14,8),M(0x3a2a1c),0.04,0.38,0,T);
      g.userData.torch=flame(T,0.05,0.42,0,1.25);
      const L=new THREE.Group(); L.position.set(-0.38,1.62,0); L.rotation.set(-0.3,0,-0.25); body.add(L); mk(cyl(0.09,0.08,0.5,8),cloth,0,-0.25,0,L); }
    outline(g);
    // another's torch carried: a little flame over the head (made when needed)
    const pick=new THREE.Mesh(cyl(1.15,1.15,3.4,10),new THREE.MeshBasicMaterial()); pick.position.y=1.6; pick.visible=false; pick.userData.noOut=true; g.add(pick); g.userData.pick=pick;
    return g; }

  // ── a carved castle at each house's gate ──
  function castle(P){ const g=new THREE.Group(), st=M(0xb8ae98), stD=M(0x8a8272), dark=M(0x1b120a), roof=M(P.b), gold=M(OR);
    const tower=(x)=>{ mk(cyl(0.15,0.17,0.62,12),st,x,0.31,0,g); for(let k=0;k<6;k++){ const a=k/6*Math.PI*2; mk(bx(0.07,0.08,0.07),st,x+Math.sin(a)*0.14,0.66,Math.cos(a)*0.14,g); } mk(new THREE.ConeGeometry(0.19,0.34,12),roof,x,0.87,0,g); mk(bx(0.05,0.09,0.02),dark,x,0.42,0.16,g); };
    tower(-0.42); tower(0.42);
    mk(bx(0.7,0.42,0.3),st,0,0.21,0,g); for(let k=0;k<5;k++) mk(bx(0.08,0.08,0.3),st,-0.28+k*0.14,0.46,0,g);
    mk(bx(0.38,0.5,0.28),stD,0,0.25,-0.12,g); for(let k=0;k<3;k++) mk(bx(0.08,0.08,0.28),stD,-0.13+k*0.13,0.54,-0.12,g);
    const gate=new THREE.Shape(); gate.moveTo(-0.1,0); gate.lineTo(-0.1,0.17); gate.absarc(0,0.17,0.1,Math.PI,0,true); gate.lineTo(0.1,0); mk(new THREE.ShapeGeometry(gate),dark,0,0.001,0.152,g).userData.noOut=true;
    mk(cyl(0.012,0.012,0.4,5),M(0x3a2a1c),0,0.72,-0.12,g); const fl=new THREE.Shape(); fl.moveTo(0,0); fl.lineTo(0.22,0); fl.lineTo(0.17,-0.06); fl.lineTo(0.22,-0.12); fl.lineTo(0,-0.12);
    const flag=mk(new THREE.ShapeGeometry(fl),new THREE.MeshBasicMaterial({color:P.b,side:THREE.DoubleSide}),0,0.92,-0.12,g); flag.userData.noOut=true; g.userData.flag=flag;
    outline(g); g.userData.fire=null; return g; }

  // ── a label floating over a piece (the chance to bring it down) ──
  const LAB={}; function label(txt,col){ const k=txt+col; if(!LAB[k]){ const c=document.createElement('canvas'); c.width=128; c.height=64; const x=c.getContext('2d'); x.fillStyle=col; x.strokeStyle='#fff'; x.lineWidth=4;
      x.beginPath(); x.roundRect?x.roundRect(6,8,116,48,12):x.rect(6,8,116,48); x.fill(); x.stroke(); x.fillStyle='#fff'; x.font='bold 34px Georgia, serif'; x.textAlign='center'; x.textBaseline='middle'; x.fillText(txt,64,33); LAB[k]=new THREE.CanvasTexture(c); }
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:LAB[k],depthTest:false,transparent:true})); s.renderOrder=10; s.scale.set(0.5,0.25,1); return s; }

  // ── the room round the board ──
  function buildScene(G){
    const scene=new THREE.Scene(); scene.background=new THREE.Color(0x140d08); scene.fog=new THREE.Fog(0x140d08,16,30);
    scene.add(new THREE.HemisphereLight(0xffe2b8,0x3a2414,0.42)); const sun=new THREE.DirectionalLight(0xfff0d8,0.6); sun.position.set(-4,10,-3); scene.add(sun); scene.add(sun.target);
    const shadows=!!(ENGINE.renderer&&ENGINE.renderer.shadowMap&&ENGINE.renderer.shadowMap.enabled);
    if(shadows){ sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); const c=sun.shadow.camera; c.left=c.bottom=-7.5; c.right=c.top=7.5; c.near=1; c.far=30; sun.shadow.bias=-0.0006; }
    const candle=new THREE.PointLight(0xffb060,0.9,14,1.6); candle.position.set(6.2,1.4,-5.6); scene.add(candle);
    // the table, the board in its box
    const tb=PKIT.box(26,0.6,20,PKIT.mat(0x8a6040,PKIT.tex.planks()),0,TABLE-0.6,0,scene,2.2); tb.castShadow=false;
    const tex=paintBoard(G), face=PKIT.mat('#ffffff',tex), side=M(0x3a0c07);
    const board=new THREE.Mesh(new THREE.BoxGeometry(10,-TABLE,10),[side,side,face,side,side,side]); board.position.y=TABLE/2; board.receiveShadow=true; scene.add(board);
    // the stone tiles, set in the board, and the gilt sun at the middle
    const tileM=[M(0xbab2a0),M(0xa8a090),M(0xc4bca8)], T=(G.cfg.spokes>16?9:11)/100, tg=cyl(T*1.15,T*1.25,0.04,16);
    const nodes=[];
    for(let n=0;n<G.B.n;n++){ const p=W(G,n); let m; if(n===0){ m=mk(cyl(0.25,0.27,0.05,24),M(0xd8a848),p.x,0.02,p.z,scene); mk(cyl(0.18,0.18,0.012,24),M(0x7a1c12),p.x,0.05,p.z,scene); flame(scene,p.x,0.04,p.z,0.32); }
      else m=mk(tg,tileM[(n*7)%3],p.x,0.02,p.z,scene); m.castShadow=false;
      const hit=new THREE.Mesh(cyl(0.27,0.27,0.1,10),new THREE.MeshBasicMaterial()); hit.position.set(p.x,0.05,p.z); hit.visible=false; hit.userData.node=n; scene.add(hit); nodes.push(hit); }
    // the castles, and a ring in the house colour round each gate space
    const castles=G.players.map(pl=>{ const a=pl.home/G.cfg.spokes*2*Math.PI, c=castle(PAL[pl.i]); c.position.set(3.95*Math.sin(a),0,-3.95*Math.cos(a)); c.rotation.y=Math.atan2(-c.position.x,-c.position.z); c.scale.setScalar(G.cfg.spokes>16?0.9:1.05); scene.add(c);
      const p=W(G,pl.goal), r=new THREE.Mesh(new THREE.RingGeometry(T*1.5,T*1.85,28),new THREE.MeshBasicMaterial({color:PAL[pl.i].b,transparent:true,opacity:0.9})); r.rotation.x=-Math.PI/2; r.position.set(p.x,0.045,p.z); scene.add(r); c.userData.ring=r; return c; });
    // a candle, a tankard and the dice cup about the table
    const cg=new THREE.Group(); cg.position.set(6.2,TABLE,-5.6); scene.add(cg); mk(cyl(0.32,0.38,0.08,16),M(0xb08a3a),0,0.04,0,cg); mk(cyl(0.12,0.12,0.9,12),M(0xf2e8d0),0,0.5,0,cg); const cf=flame(cg,0,0.95,0,0.5);
    const tk=new THREE.Group(); tk.position.set(-6.4,TABLE,-4.8); scene.add(tk); mk(cyl(0.3,0.34,0.75,14),M(0x8a8e94),0,0.38,0,tk); mk(new THREE.TorusGeometry(0.2,0.05,6,12),M(0x8a8e94),0.36,0.4,0,tk,0,0,Math.PI/2); mk(cyl(0.27,0.27,0.04,14),M(0xf0e0b0),0,0.74,0,tk);
    const dc=new THREE.Group(); dc.position.set(6.0,TABLE,4.6); scene.add(dc); mk(cyl(0.34,0.28,0.6,14),M(0x6a3a1a),0,0.3,0,dc);
    outline(cg); outline(tk); outline(dc);
    const hl=new THREE.Group(); scene.add(hl);
    return {scene,sun,candle,cf,nodes,castles,hl,board,tex}; }

  // ── a little tweening, for pieces lifted and set down ──
  let SPD=(()=>{ try{ return localStorage.getItem('klk_lf_fast')==='1'?2.2:1; }catch(e){ return 1; } })();
  const TW=[]; function tween(dur,fn){ return new Promise(res=>TW.push({t:0,dur,fn,res})); }
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const ease=t=>t<0.5?2*t*t:1-Math.pow(-2*t+2,2)/2;

  // ═══ THE TABLE ═══
  function start(lv,who,n,opp){
    const G=LF().newGame(Object.assign({players:n,spokes:n===4?20:12},PRE),(Math.random()*1e9)|0);
    const POOL=['the patron','a regular','an old soldier','the miller','the cooper'], seen=new Set(), others=[];
    (opp||[]).slice(0,n-1).forEach(w=>{ let nm=/^(Patron|Traveller|Pilgrim|a regular)$/i.test(w||'')?null:w; if(nm&&!seen.has(nm)){ seen.add(nm); others.push(nm); return; } const q=POOL.find(x=>!seen.has(x)); seen.add(q); others.push(q); });
    while(others.length<n-1){ const q=POOL.find(x=>!seen.has(x)); seen.add(q); others.push(q); }
    const sc=buildScene(G);
    const cam=new THREE.PerspectiveCamera(38,innerWidth/innerHeight,0.1,80);
    S={lv,who,G,n,styles:n===4?['', 'turtle','balanced','rush']:['','balanced'],names:['You'].concat(others),...sc,cam,pieces:new Map(),sel:null,pend:null,busy:false,alive:true,
       yaw:Math.PI,pitch:0.9,dist:n===4?12.6:10.6,hover:null,last:null,dice:null,captured:[0,0,0,0],won:false,t0:performance.now(),endShown:false};
    G.units.forEach(u=>{ const f=figure(u.cls,u.owner), rb=tokR(G)*0.0088; f.userData.rb=rb; f.scale.multiplyScalar(rb); f.userData.uid=u.id; f.userData.pick.userData.uid=u.id;
      const p=W(G,u.node); f.position.set(p.x,0.04,p.z); f.rotation.y=Math.atan2(-p.x,-p.z); f.userData.at=u.node; S.scene.add(f); S.pieces.set(u.id,f); });
    ui(); hideHud(true); window.BOARD_UP=true; try{ ENGINE.hold&&ENGINE.hold(1); }catch(e){}
    S.raf=requestAnimationFrame(loop); sync(true); hud(); next(); }

  function loop(now){ if(!S||!S.alive) return; const dt=Math.min(0.05,((now-(S.tl||now))/1000)); S.tl=now;
    for(let i=TW.length-1;i>=0;i--){ const w=TW[i]; w.t+=dt*SPD; const k=Math.min(1,w.t/w.dur); w.fn(k); if(k>=1){ TW.splice(i,1); w.res(); } }
    const t=now/1000; S.scene.traverse(o=>{ if(o.userData.flame){ const k=1+Math.sin(t*13+o.id)*0.07+Math.sin(t*7.3+o.id*2)*0.05; o.scale.y=(o.userData.s0||(o.userData.s0=o.scale.x))*k; } });
    S.candle.intensity=0.85+Math.sin(t*9)*0.05+Math.sin(t*23)*0.03;
    S.hl.children.forEach(o=>{ if(o.userData.pulse) o.material.opacity=0.78+Math.sin(t*5)*0.2; if(o.userData.bob!==undefined){ o.position.y=0.2+Math.sin(t*3+o.userData.bob)*0.04; o.rotation.y=t*1.5; } });
    const R=ENGINE.renderer, c=S.cam, cp=Math.cos(S.pitch); c.position.set(Math.sin(S.yaw)*cp*S.dist,Math.sin(S.pitch)*S.dist,Math.cos(S.yaw)*cp*S.dist); c.lookAt(Math.sin(S.yaw)*0.7,-0.4,Math.cos(S.yaw)*0.7);
    const w=R.domElement.clientWidth||innerWidth, h=R.domElement.clientHeight||innerHeight; if(Math.abs(c.aspect-w/h)>0.001){ c.aspect=w/h; c.updateProjectionMatrix(); }
    try{ R.setRenderTarget(null); R.render(S.scene,c); }catch(e){ console.warn('[lumen3d]',e); }
    S.raf=requestAnimationFrame(loop); }

  // ── the pieces brought in line with the game (after any move, at once or with a short slide) ──
  function capturedSpot(owner){ const k=S.captured[owner]++, side=owner%2?1:-1, col=Math.floor(k/7), row=k%7;   // laid on the table beside the board: red and green to the left, blue and purple to the right
    return {x:side*(5.35+col*0.45+(owner>=2?0.95:0)), z:0.4+row*0.52, ry:Math.PI/2*side}; }   // V311: on the far half of the table, where the seat can see them
  function setAside(f,owner,instant){ if(f.userData.aside) return Promise.resolve(); f.userData.aside=true; const sp=capturedSpot(owner), rb=f.userData.rb, x0=f.position.x, z0=f.position.z, y0=f.position.y, r0=f.rotation.y;
    if(instant){ f.position.set(sp.x,TABLE+rb*1.05,sp.z); f.rotation.set(0,sp.ry,Math.PI/2); return Promise.resolve(); }
    return tween(0.45,k=>{ f.rotation.z=ease(k)*Math.PI/2*0.95; f.position.y=y0+Math.sin(k*Math.PI)*0.05; }).then(()=>wait(250)).then(()=>tween(0.6,k=>{ const e=ease(k); f.position.x=x0+(sp.x-x0)*e; f.position.z=z0+(sp.z-z0)*e; f.position.y=y0+(TABLE+rb*1.05-y0)*e+Math.sin(k*Math.PI)*0.8; f.rotation.y=r0+(sp.ry-r0)*e; f.rotation.z=Math.PI/2*(0.95+0.05*e); })); }
  function torchFlames(){ const G=S.G; G.units.forEach(u=>{ const f=S.pieces.get(u.id); if(!f) return; const lit=u.alive&&u.torch!==null;
      if(f.userData.torch) f.userData.torch.visible=lit;
      if(u.cls!=='Torchbearer'){ if(lit&&!f.userData.carry){ const c=flame(f,0,3.1,0,1.6); const tm=new THREE.Mesh(new THREE.TorusGeometry(0.35,0.05,6,16),FL2); tm.rotation.x=Math.PI/2; tm.position.y=0; c.add(tm); f.userData.carry=c; }
        if(f.userData.carry) f.userData.carry.visible=lit; } }); }
  function sync(instant){ const G=S.G; const jobs=[];
    G.units.forEach(u=>{ const f=S.pieces.get(u.id); if(!f) return;
      if(!u.alive){ if(!f.userData.aside) jobs.push(setAside(f,u.owner,instant)); return; }
      f.rotation.x=u.downed?0.6:0;
      if(f.userData.at!==u.node){ const p=W(G,u.node), x0=f.position.x, z0=f.position.z; f.userData.at=u.node; if(instant) f.position.set(p.x,0.04,p.z); else jobs.push(tween(0.35,k=>{ const e=ease(k); f.position.x=x0+(p.x-x0)*e; f.position.z=z0+(p.z-z0)*e; f.position.y=0.04+Math.sin(k*Math.PI)*0.4; })); } });
    G.players.forEach((pl,i)=>{ const c=S.castles[i]; if(pl.out&&!c.userData.fire){ c.userData.fire=[flame(c,0,0.5,-0.1,1.1),flame(c,-0.42,0.72,0,0.8),flame(c,0.42,0.72,0,0.8)]; c.traverse(o=>{ if(o.isMesh&&!o.userData.out&&!o.userData.flame&&o.material!==FL1&&o.material!==FL2&&o.material.isMeshToonMaterial) o.material=M(0x3a322c); }); c.userData.ring.visible=false; } });
    torchFlames(); return Promise.all(jobs); }

  // ── a piece lifted and set down along its way, a space at a time ──
  function route(from,to){ const G=S.G, B=G.B, prev={[from]:-1}, q=[from]; const free=n=>n===to||!G.units.some(u=>u.alive&&u.node===n);
    while(q.length){ const a=q.shift(); if(a===to) break; for(const b of B.adj[a]) if(!(b in prev)&&free(b)){ prev[b]=a; q.push(b); } }
    if(!(to in prev)) return [to]; const out=[]; let c=to; while(c!==from){ out.unshift(c); c=prev[c]; } return out; }
  async function walk(f,from,to){ if(f.userData.at===to) return; const G=S.G, path=route(from,to); f.userData.at=to;
    for(const n of path){ const p=W(G,n), x0=f.position.x, z0=f.position.z; const ry0=f.rotation.y, ry1=Math.atan2(p.x-x0,p.z-z0); let d=ry1-ry0; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
      if(typeof SFX!=='undefined') try{ SFX.play('step'); }catch(e){}
      await tween(0.24,k=>{ const e=ease(k); f.position.x=x0+(p.x-x0)*e; f.position.z=z0+(p.z-z0)*e; f.position.y=0.04+Math.sin(k*Math.PI)*0.28; f.rotation.y=ry0+d*Math.min(1,k*2.5); }); } }
  function face(f,x,z){ const ry0=f.rotation.y; let d=Math.atan2(x-f.position.x,z-f.position.z)-ry0; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI; return tween(0.18,k=>{ f.rotation.y=ry0+d*ease(k); }); }

  // ── a blow struck, or an arrow loosed; the dice; the fallen set aside ──
  async function strike(u,t,o){ const a=S.pieces.get(u.id), b=S.pieces.get(t.id), G=S.G; if(!a||!b) return;
    await Promise.all([face(a,b.position.x,b.position.z),face(b,a.position.x,a.position.z)]);
    const far=G.B.dist[u.node][t.node]>1;
    if(far){ const ar=new THREE.Group(); mk(cyl(0.012,0.012,0.34,4),M(0x7a4e2a),0,0,0,ar,Math.PI/2); mk(new THREE.ConeGeometry(0.03,0.07,5),M(0xb4bac4),0,0,0.2,ar,Math.PI/2); S.scene.add(ar);
      const x0=a.position.x, z0=a.position.z, x1=b.position.x, z1=b.position.z, L=Math.hypot(x1-x0,z1-z0); ar.rotation.y=Math.atan2(x1-x0,z1-z0);
      if(typeof SFX!=='undefined') try{ SFX.play('swing'); }catch(e){}
      await tween(0.32+L*0.05,k=>{ ar.position.set(x0+(x1-x0)*k,0.45+Math.sin(k*Math.PI)*L*0.18,z0+(z1-z0)*k); ar.rotation.x=-Math.cos(k*Math.PI)*0.6; }); S.scene.remove(ar); }
    else { const x0=a.position.x, z0=a.position.z, dx=(b.position.x-x0)*0.35, dz=(b.position.z-z0)*0.35; if(typeof SFX!=='undefined') try{ SFX.play('swing'); }catch(e){}
      await tween(0.16,k=>{ a.position.x=x0+dx*k; a.position.z=z0+dz*k; a.position.y=0.04+k*0.12; }); await tween(0.22,k=>{ a.position.x=x0+dx*(1-k); a.position.z=z0+dz*(1-k); a.position.y=0.04+(1-k)*0.12; }); }
    await showDice(o,u,t);
    if(o.res==='DEFEATED'){ if(typeof SFX!=='undefined') try{ SFX.play('hit'); }catch(e){} await setAside(b,t.owner); }
    else { if(typeof SFX!=='undefined') try{ SFX.play('block'); }catch(e){} const x0=b.position.x; await tween(0.35,k=>{ b.position.x=x0+Math.sin(k*Math.PI*6)*0.03*(1-k); }); } }

  // ═══ THE PANELS ═══
  let lay=null, keyH=null, hidden=[];
  // the game's own panels and buttons put away while at the board (all but the board's canvas and its panels)
  function hideHud(on){ if(!on){ hidden.forEach(([e,v])=>{ e.style.visibility=v; }); hidden=[]; return; }
    let c=ENGINE.renderer.domElement; while(c&&c!==document.body){ const par=c.parentElement; if(!par) break; for(const sib of par.children){ if(sib===c||sib===lay||sib.tagName==='SCRIPT'||sib.tagName==='STYLE') continue; hidden.push([sib,sib.style.visibility]); sib.style.visibility='hidden'; } c=par; } }
  const css=`#lfLay{position:fixed;inset:0;z-index:62;font-family:Georgia,serif;color:#3a2a18;touch-action:none;user-select:none;-webkit-user-select:none}
  #lfLay .pn{position:absolute;background:#f4e6c4;border:2px solid #6a4a28;border-radius:10px;box-shadow:0 4px 18px #0009}
  #lfTop{left:50%;top:10px;transform:translateX(-50%);padding:6px 14px;text-align:center;max-width:min(560px,70vw)}
  #lfTop b{font-size:17px} #lfTop div{font-size:13px;opacity:.85;margin-top:2px}
  #lfHouses{left:10px;top:10px;padding:6px 8px;font-size:13px} #lfHouses .h{display:flex;align-items:center;gap:6px;margin:2px 0} #lfHouses .c{width:14px;height:16px;border:1.5px solid #e8c060;border-radius:2px 2px 7px 7px}
  #lfHouses .out{text-decoration:line-through;opacity:.5} #lfHouses .now{font-weight:bold}
  #lfBtns{right:10px;top:10px;padding:4px;display:flex;gap:4px}
  #lfLay button{font:15px Georgia,serif;background:#8a5a2a;color:#fff6e0;border:0;border-radius:8px;padding:7px 12px;cursor:pointer}
  #lfLay button.go{background:#a3221c} #lfLay button.gh{background:#6a4a28}
  #lfAct{left:50%;bottom:12px;transform:translateX(-50%);padding:8px 12px;text-align:center;max-width:min(640px,94vw);display:none}
  #lfAct .inf{font-size:14px;margin-bottom:4px}
  #lfDice{left:50%;bottom:96px;transform:translateX(-50%);padding:8px 14px;display:none;font-size:15px;text-align:center;white-space:nowrap}
  #lfDice .d{display:inline-block;width:30px;height:30px;line-height:30px;margin:0 2px;background:#fffaf0;border:2px solid #6a4a28;border-radius:6px;font-weight:bold;font-size:17px;color:#3a2a18}
  #lfDice .d.ok{border-color:#b8860b;background:#ffe9a0;box-shadow:0 0 6px #e8c060}
  #lfRules{left:50%;top:50%;transform:translate(-50%,-50%);padding:14px 18px;max-width:min(560px,92vw);max-height:80vh;overflow:auto;display:none;font-size:14px;line-height:1.45}
  #lfRules h3{margin:0 0 6px} #lfRules table{border-collapse:collapse;font-size:13px;margin-top:6px} #lfRules td,#lfRules th{border-bottom:1px solid #c9b48a;padding:3px 5px;text-align:left}
  #lfEnd{left:50%;top:50%;transform:translate(-50%,-50%);padding:16px 22px;text-align:center;display:none;max-width:min(460px,90vw)}
  #lfEnd h2{margin:0 0 6px}
  @media (max-width:640px){ #lfTop b{font-size:15px} #lfHouses{font-size:11px;top:auto;bottom:auto;top:64px} #lfLay button{font-size:13px;padding:6px 9px} #lfDice{bottom:110px} }`;
  function ui(){ if(!document.getElementById('lfCss')){ const st=document.createElement('style'); st.id='lfCss'; st.textContent=css; document.head.appendChild(st); }
    lay=document.createElement('div'); lay.id='lfLay';
    lay.innerHTML='<div class="pn" id="lfTop"><b></b><div></div></div><div class="pn" id="lfHouses"></div>'
      +'<div class="pn" id="lfBtns"><button data-b="view" title="Turn the board back to your seat">⟲</button><button data-b="fast" title="Quicker moves">⏩</button><button data-b="rules">📜 Rules</button><button data-b="leave" class="gh">✕ Leave</button></div>'
      +'<div class="pn" id="lfDice"></div><div class="pn" id="lfAct"><div class="inf"></div><div class="bt"></div></div><div class="pn" id="lfRules"></div><div class="pn" id="lfEnd"></div>';
    document.body.appendChild(lay);
    if(SPD>1){ const fb=lay.querySelector('[data-b=fast]'); fb.classList.add('go'); fb.textContent='⏩ Fast'; }
    lay.querySelector('#lfBtns').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; const k=b.dataset.b;
      if(k==='view'){ const y0=S.yaw,p0=S.pitch,d0=S.dist, d1=S.n===4?12.6:10.6; let dy=Math.PI-y0; while(dy>Math.PI) dy-=2*Math.PI; while(dy<-Math.PI) dy+=2*Math.PI; tween(0.5,k2=>{ const e=ease(k2); S.yaw=y0+dy*e; S.pitch=p0+(0.9-p0)*e; S.dist=d0+(d1-d0)*e; }); }
      else if(k==='fast'){ SPD=SPD>1?1:2.2; try{ localStorage.setItem('klk_lf_fast',SPD>1?'1':'0'); }catch(e){} b.classList.toggle('go',SPD>1); b.textContent=SPD>1?'⏩ Fast':'⏩'; }
      else if(k==='rules') rules(); else if(k==='leave') leave(); };
    lay.addEventListener('pointerdown',down); lay.addEventListener('pointermove',move); lay.addEventListener('pointerup',up); lay.addEventListener('pointercancel',up); lay.addEventListener('wheel',e=>{ e.preventDefault(); S.dist=Math.max(6.5,Math.min(18,S.dist*(1+Math.sign(e.deltaY)*0.08))); },{passive:false});
    keyH=e=>{ if(!S) return; e.stopPropagation(); if(e.type!=='keydown') return; if(e.key==='Escape'){ const r=lay.querySelector('#lfRules'); if(r.style.display==='block') r.style.display='none'; else if(S.pend!==null||S.sel!==null){ cancelSel(); } else leave(); } };
    document.addEventListener('keydown',keyH,true); document.addEventListener('keyup',keyH,true); }
  function rules(){ const r=lay.querySelector('#lfRules'); if(r.style.display==='block'){ r.style.display='none'; return; } const L=LF();
    r.innerHTML='<h3>🔥 Lumenfire</h3><p>Each house guards a castle at the edge of the realm, and its Torchbearer carries the house’s flame. <b>Carry your flame onto an enemy castle’s gate and stay there into your next turn, then light it</b> — and that house is beaten. Or bring down every piece they have.'+(S.n===4?' With four houses, a burned castle puts that house out; the last one standing wins.':'')+'</p>'
      +'<p>On your turn, move <b>one</b> piece (or attack with it). Tap a piece to see where it can go (gold) and whom it can strike (red, with the chance of bringing it down). Moving next to an enemy ends a move. To strike, roll dice: every 5 or 6 is a hit; each defense die that also comes up 5 or 6 stops one. More hits than blocks and the piece falls. Each other friend beside your target adds an attack die (two at most).</p>'
      +'<p>The Torchbearer is safe until pinned: it can only be struck while two of your pieces are next to it, or one is and a Ranger shoots. If it falls, the flame goes home — the piece nearest your castle takes it up, and any piece carrying it can light a castle.</p>'
      +'<table><tr><th>Piece</th><th>Move</th><th>Atk</th><th>Def</th><th></th></tr>'+['Torchbearer','Valor','Guard','Faith','Templar','Ranger'].map(k=>{ const c=L.CLASSES[k]; return '<tr><td>'+NAME[k]+'</td><td>'+(k==='Torchbearer'?PRE.tbMove:c.mv)+'</td><td>'+(c.atk||'—')+'</td><td>'+(k==='Torchbearer'?PRE.tbDef:c.def)+'</td><td>'+SPECIAL[k]+'</td></tr>'; }).join('')+'</table>'
      +'<p style="font-size:12px;opacity:.8;margin-top:8px">A game of Zak’s devising. Drag to turn the board; scroll or pinch to lean in.</p><div style="text-align:center"><button data-x="1">Close</button></div>';
    r.style.display='block'; r.querySelector('[data-x]').onclick=()=>{ r.style.display='none'; }; }
  function hud(){ if(!S||!lay) return; const G=S.G, pl=G.players[G.turn], me=G.players[0];
    const top=lay.querySelector('#lfTop'), human=G.winner===null&&G.turn===0&&!S.busy;
    top.querySelector('b').innerHTML=G.winner!==null?(G.draw?'A draw':G.winner===0?'🎉 You win!':esc(hname(G.winner))+' wins'):G.turn===0?'Your move':esc(hname(G.turn))+(S.busy?'':' is thinking…');
    top.querySelector('b').style.color=G.winner===null?PAL[G.turn].css:'#3a2a18';
    let sub=''; if(G.winner===null){ if(me.out) sub='Your castle has fallen — the others play on.'; else if(G.turn===0) sub=S.pend!==null?'Charge! Choose an enemy to strike — or move without attacking.':S.sel!==null?'Gold: where it can go · red: whom it can strike':'Choose one of your pieces.'; else sub='Move '+G.round+'.'; }
    top.querySelector('div').textContent=sub;
    lay.querySelector('#lfHouses').innerHTML=G.players.map(p=>{ const k=G.units.filter(u=>u.owner===p.i&&u.alive).length; return '<div class="h'+(p.out?' out':'')+(p.i===G.turn&&G.winner===null?' now':'')+'"><span class="c" style="background:'+PAL[p.i].css+'"></span>'+esc(hname(p.i))+' · '+k+'</div>'; }).join('');
    const A=lay.querySelector('#lfAct'), u=S.sel!==null?G.units[S.sel]:null;
    if(human&&u){ const L=LF(), c=L.C(G,u); A.style.display='block'; A.querySelector('.inf').innerHTML='<b>'+NAME[u.cls]+'</b> — '+esc(SPECIAL[u.cls])+'. Move '+c.mv+', attack '+(c.atk||'—')+', defense '+c.def+(L.support(G,u)?' (+1 shield)':'')+(u.torch!==null?' · <b>carrying the flame</b> 🔥':'');
      const bt=A.querySelector('.bt'); bt.innerHTML=''; const btn=(t,f,cl)=>{ const b=document.createElement('button'); b.textContent=t; if(cl) b.className=cl; b.style.margin='3px'; b.onclick=f; bt.appendChild(b); };
      if(S.pend!==null){ btn('Move without attacking',()=>act({type:'move',unit:u.id,dest:S.pend,target:null}),'go'); btn('Cancel',cancelSel,'gh'); }
      else { if(L.canIgnite(G,u)) btn('🔥 Light the castle',()=>act({type:'ignite',unit:u.id}),'go'); if(L.canPickup(G,u)) btn('Take up the torch',()=>act({type:'pickup',unit:u.id}),'go');
        btn('Pass',()=>act({type:'pass',unit:u.id})); btn('Put it back',cancelSel,'gh'); } }
    else A.style.display='none'; }
  const hname=i=>i===0?'You':S.names[i]+' ('+PAL[i].nm+')';
  function showDice(o,u,t){ const D=lay.querySelector('#lfDice'), G=S.G, hit=G.cfg.hitOn;
    const face=(arr,fin)=>arr.map(v=>'<span class="d'+(fin&&v>=hit?' ok':'')+'">'+(fin?v:1+Math.floor(Math.random()*6))+'</span>').join('');
    const line=fin=>(u.owner===0?'Your ':esc(S.names[u.owner])+'’s ')+NAME[u.cls]+' '+face(o.a,fin)+' <span style="margin:0 6px">vs</span> '+(o.d.length?face(o.d,fin):'<i>no defense</i>')+(fin?' — <b>'+(o.res==='DEFEATED'?NAME[t.cls]+' falls!':'it holds')+'</b>':'');
    D.style.display='block'; if(typeof SFX!=='undefined') try{ SFX.play('dice'); }catch(e){}
    return new Promise(res=>{ let k=0; const iv=setInterval(()=>{ k++; if(k<7){ D.innerHTML=line(false); return; } clearInterval(iv); D.innerHTML=line(true); setTimeout(res,(u.owner===0||t.owner===0?900:650)/SPD); },70/SPD); }); }

  // ── the highlights for the piece in hand ──
  function clearHL(){ while(S.hl.children.length){ const o=S.hl.children.pop(); if(o.material) o.material.dispose(); if(o.geometry&&!o.isSprite) o.geometry.dispose(); } }
  function ringAt(x,z,r0,r1,col,y,pulse){ const m=new THREE.Mesh(new THREE.RingGeometry(r0,r1,30),new THREE.MeshBasicMaterial({color:PKIT.lin(col),transparent:true,opacity:0.9,depthWrite:false})); m.rotation.x=-Math.PI/2; m.position.set(x,y||0.06,z); m.userData.pulse=!!pulse; S.hl.add(m); return m; }
  function show(){ clearHL(); const G=S.G, L=LF(), T=(G.cfg.spokes>16?9:11)/100;
    if(S.last!==null){ const p=W(G,S.last); ringAt(p.x,p.z,T*0.95,T*1.3,0x8a5a2a,0.05).material.opacity=0.55; }
    if(S.hover!==null&&S.sel===null){ const f=S.pieces.get(S.hover); if(f) ringAt(f.position.x,f.position.z,T*1.6,T*2.0,0xe8a020,0.06,true); }
    if(S.sel===null||G.turn!==0) return; const u=G.units[S.sel], f=S.pieces.get(u.id);
    ringAt(f.position.x,f.position.z,T*1.6,T*2.15,0xe8a020,0.06,true);
    let mv=[],at=[],hl=[]; const o=u.node; if(S.pend!==null) u.node=S.pend; if(S.pend===null){ mv=L.moveTargets(G,u); hl=L.healTargets(G,u); } at=L.attackTargets(G,u); u.node=o;
    mv.forEach(n=>{ const p=W(G,n); ringAt(p.x,p.z,T*0.7,T*1.35,0xffb000,0.066,true); ringAt(p.x,p.z,0,T*0.5,0xfff0a0,0.067); const gem=new THREE.Mesh(new THREE.OctahedronGeometry(T*0.32),new THREE.MeshBasicMaterial({color:PKIT.lin(0xffd84a)})); gem.position.set(p.x,0.2,p.z); gem.userData.bob=n; S.hl.add(gem); });
    const p=(7-G.cfg.hitOn)/6;
    at.forEach(v=>{ const g=S.pieces.get(v.id); ringAt(g.position.x,g.position.z,T*1.6,T*2.3,0xd01808,0.065,true); const o2=u.node; if(S.pend!==null) u.node=S.pend; const [ad,dd]=L.dice(G,u,v); u.node=o2;
      const s=label(Math.round(100*AI().pkill(ad,dd,p))+'%','#c0281e'); s.position.set(g.position.x,0.95,g.position.z); S.hl.add(s); });
    hl.forEach(v=>{ const g=S.pieces.get(v.id); ringAt(g.position.x,g.position.z,T*1.6,T*2.3,0x20a050,0.065,true); });
    S._at=at; S._mv=mv; S._hl=hl; }
  function cancelSel(){ const G=S.G; if(S.sel!==null&&S.pend!==null){ const u=G.units[S.sel], f=S.pieces.get(u.id); f.userData.at=-1; const p=W(G,u.node); f.userData.at=u.node; const x0=f.position.x,z0=f.position.z; tween(0.25,k=>{ f.position.x=x0+(p.x-x0)*k; f.position.z=z0+(p.z-z0)*k; }); }
    if(S.sel!==null){ const f=S.pieces.get(S.sel); f.position.y=0.04; } S.sel=null; S.pend=null; show(); hud(); }
  function select(id){ if(S.sel!==null){ const f=S.pieces.get(S.sel); f.position.y=0.04; } S.sel=id; S.pend=null; const f=S.pieces.get(id); f.position.y=0.16; if(typeof SFX!=='undefined') try{ SFX.play('select'); }catch(e){} show(); hud(); }

  // ── a move made (yours or theirs): the rules, then the pieces ──
  async function act(a){ if(!S||S.busy) return; const G=S.G, L=LF(); const u=a.unit!==undefined&&a.unit!==null?G.units[a.unit]:null, from=u?u.node:null;
    if(S.sel!==null){ const f=S.pieces.get(S.sel); f.position.y=0.04; }
    let o=null; try{ o=L.apply(G,a); }catch(e){ console.warn('[lumenfire]',e); try{ if(u&&G.winner===null) o=L.apply(G,{type:'pass',unit:u.id}); else L.apply(G,{type:'endTurn'}); }catch(e2){ try{ L.apply(G,{type:'endTurn'}); }catch(e3){} } a={type:'pass'}; }
    S.sel=null; S.pend=null; S.busy=true; clearHL(); hud();
    try{
      if(a.type==='move'&&u){ const f=S.pieces.get(u.id); await walk(f,from,a.dest); S.last=from; }
      if(o&&u&&a.target!==undefined&&a.target!==null){ await strike(u,G.units[a.target],o); }
      if(a.type==='ignite'&&u){ const f=S.pieces.get(u.id); if(typeof SFX!=='undefined') try{ SFX.play('bossStrike'); }catch(e){} await tween(0.5,k=>{ f.position.y=0.04+Math.sin(k*Math.PI)*0.3; }); }
      await sync(false); }catch(e){ console.warn('[lumen3d]',e); }
    S.busy=false; show(); hud(); next(); }
  function next(){ if(!S||!S.alive) return; const G=S.G; hud();
    if(G.winner!==null){ end(); return; }
    if(G.turn!==0){ const me=G.players[0].out; setTimeout(()=>{ if(!S||!S.alive||S.busy||G!==S.G||G.turn===0||G.winner!==null) return; let a=null; try{ a=AI().choose(G,S.styles[G.turn]||'balanced'); }catch(e){ console.warn(e); }
        if(!a){ const v=G.units.find(x=>LF().canActivate(G,x)); a=v?{type:'pass',unit:v.id}:{type:'endTurn'}; } act(a); },(me?120:520)/SPD); }
    else show(); }
  function end(){ if(S.endShown) return; S.endShown=true; const G=S.G, E=lay.querySelector('#lfEnd'); const win=G.winner===0, last=G.log[G.log.length-1]||'';
    if(win&&!S.won){ S.won=true; try{ INNLIFE.won&&INNLIFE.won(S.lv,S.who,'lumenfire'); }catch(e){} if(typeof SFX!=='undefined') try{ SFX.play('levelUp'); }catch(e){} }
    const how=/ignites|burns/.test(last)?'by fire':'by the sword';
    E.innerHTML='<h2>'+(G.draw?'A long siege — a draw':win?'🎉 Victory '+how+'!':esc(hname(G.winner))+' wins')+'</h2><p>'+(G.draw?'“Well, neither of us is getting home tonight. Shake on it?”':win?'“'+(S.n===4?'All three of us, beaten by one knight!':'Well played, Sir Knight — I didn’t see that coming.')+' Another?”':'“Ha! Good game, friend. You’ll have me next time.”')+'</p>'
      +'<button data-e="again" class="go">Play again</button> <button data-e="look">Look at the board</button> <button data-e="leave" class="gh">Leave the table</button>';
    E.style.display='block'; E.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.e==='again'){ const lv=S.lv,who=S.who,n=S.n,nm=S.names.slice(1); close(); start(lv,who,n,nm); } else if(b.dataset.e==='look') E.style.display='none'; else close(); }; }
  function leave(){ const G=S.G; if(G.winner!==null||G.actions<2){ close(); return; } const E=lay.querySelector('#lfEnd'); E.innerHTML='<h2>Leave the table?</h2><p>The game will be left unfinished.</p><button data-e="stay" class="go">Keep playing</button> <button data-e="go" class="gh">Leave</button>'; E.style.display='block';
    E.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.e==='go') close(); else E.style.display='none'; }; }
  function close(){ if(!S) return; S.alive=false; cancelAnimationFrame(S.raf); TW.length=0;
    try{ S.scene.traverse(o=>{ if(o.geometry) o.geometry.dispose(); if(o.material&&!Array.isArray(o.material)&&o.material.isMeshBasicMaterial&&o.material!==FL1&&o.material!==FL2&&o.material!==OUTM) o.material.dispose(); }); S.tex.dispose(); }catch(e){}
    if(lay){ lay.remove(); lay=null; } if(keyH){ document.removeEventListener('keydown',keyH,true); document.removeEventListener('keyup',keyH,true); keyH=null; }
    hideHud(false); S=null; window.BOARD_UP=false; try{ ENGINE.hold&&ENGINE.hold(0.3); }catch(e){} }

  // ── the hand on the board: tap a piece or a space; drag to turn the board; pinch or scroll to lean in ──
  const ptr=new Map(); let drag=null, pinch=null; const ray=new THREE.Raycaster(), v2=new THREE.Vector2();
  function pickAt(cx,cy){ const r=ENGINE.renderer.domElement.getBoundingClientRect(); v2.set(((cx-r.left)/r.width)*2-1,-((cy-r.top)/r.height)*2+1); ray.setFromCamera(v2,S.cam);
    const picks=[]; S.pieces.forEach(f=>{ if(!f.userData.aside) picks.push(f.userData.pick); }); const h=ray.intersectObjects(picks,false); if(h.length) return {uid:h[0].object.userData.uid};
    const n=ray.intersectObjects(S.nodes,false); if(n.length) return {node:n[0].object.userData.node}; return null; }
  function down(e){ if(e.target.closest('.pn')) return; ptr.set(e.pointerId,{x:e.clientX,y:e.clientY}); try{ lay.setPointerCapture(e.pointerId); }catch(_){}
    if(ptr.size===1) drag={x:e.clientX,y:e.clientY,moved:0,yaw:S.yaw,pitch:S.pitch}; else if(ptr.size===2){ const [a,b]=[...ptr.values()]; pinch={d:Math.hypot(a.x-b.x,a.y-b.y),dist:S.dist}; drag=null; } }
  function move(e){ if(!S) return; if(ptr.has(e.pointerId)) ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pinch&&ptr.size>=2){ const [a,b]=[...ptr.values()]; const d=Math.hypot(a.x-b.x,a.y-b.y); S.dist=Math.max(6.5,Math.min(18,pinch.dist*pinch.d/Math.max(20,d))); return; }
    if(drag){ const dx=e.clientX-drag.x, dy=e.clientY-drag.y; drag.moved=Math.max(drag.moved,Math.hypot(dx,dy)); if(drag.moved>7){ S.yaw=drag.yaw-dx*0.006; S.pitch=Math.max(0.42,Math.min(1.45,drag.pitch+dy*0.005)); } return; }
    if(e.pointerType==='mouse'&&!e.target.closest('.pn')&&S.G.turn===0&&!S.busy&&S.sel===null){ const h=pickAt(e.clientX,e.clientY); const id=h&&h.uid!==undefined&&LF().canActivate(S.G,S.G.units[h.uid])?h.uid:null; if(id!==S.hover){ S.hover=id; show(); } lay.style.cursor=id!==null?'pointer':''; } }
  function up(e){ const d=drag; ptr.delete(e.pointerId); if(ptr.size<2) pinch=null; if(ptr.size===0) drag=null; if(!d||d.moved>7||!S) return; tap(e.clientX,e.clientY); }
  function tap(cx,cy){ const G=S.G, L=LF(); if(S.busy||G.winner!==null||G.turn!==0) return; const h=pickAt(cx,cy); if(!h) return; const u=S.sel!==null?G.units[S.sel]:null;
    let v=h.uid!==undefined?G.units[h.uid]:null;
    if(!v&&h.node!==undefined){ v=G.units.find(x=>x.alive&&x.node===h.node)||null; }   // a tap on a piece's space is a tap on the piece
    if(v){ if(u&&S.pend!==null){ const o=u.node; u.node=S.pend; const ok=L.attackTargets(G,u).includes(v); u.node=o; if(ok){ act({type:'move',unit:u.id,dest:S.pend,target:v.id}); return; } }
      if(u&&S.pend===null&&L.attackTargets(G,u).includes(v)){ act({type:'attack',unit:u.id,target:v.id}); return; }
      if(u&&S.pend===null&&L.healTargets(G,u).includes(v)){ act({type:'heal',unit:u.id,target:v.id}); return; }
      if(L.canActivate(G,v)){ if(S.pend!==null) cancelSel(); if(S.sel===v.id){ cancelSel(); return; } select(v.id); } return; }
    if(h.node!==undefined&&u&&S.pend===null){ const n=h.node; if(!L.moveTargets(G,u).includes(n)) return;
      if(L.CHARGE[u.cls]){ const o=u.node; u.node=n; const t=L.attackTargets(G,u); u.node=o; if(t.length){ S.pend=n; const f=S.pieces.get(u.id); S.busy=true; walk(f,u.node,n).then(()=>{ S.busy=false; f.position.y=0.16; show(); hud(); }); hud(); return; } }
      act({type:'move',unit:u.id,dest:n}); } }

  // ═══ IN THE INN ═══
  function play(lv,who,opp){ if(!LF()||!AI()){ UI.toast('The board is missing its pieces.',1500); return; }
    const others=(opp||[]).filter(Boolean);
    const go=n=>{ if(UI.close) UI.close(); setTimeout(()=>start(lv,who||'a regular',n,n===4?[who||'a regular'].concat(others).slice(0,3):[who||'a regular']),60); };
    if(typeof UI==='undefined'||!UI.sheet){ go(2); return; }
    UI.sheet({title:'🔥 Lumenfire',html:'<p class="gm-intro">A carved board of the realm, a castle at each gate and an army for every house. Carry your flame to an enemy’s castle and light it — or bring their whole army down.</p>'
      +'<button class="gm-item" data-act="2"><span>⚔ One against one — you and '+esc(/^(Patron|Traveller|Pilgrim)$/i.test(who||'')?'the '+who.toLowerCase():who||'a regular')+'</span></button><button class="gm-item" data-act="4"><span>👑 Four houses — you and three of the regulars, last one standing</span></button><button class="gm-item" data-act="x"><span>Not now</span></button>',
      act:a=>{ if(a==='2') go(2); else if(a==='4') go(4); else UI.close&&UI.close(); }}); }
  // the board set out on a table: a little box board with a few pieces on it, and the place to sit down to it
  function attach(lv,t,y,who,opp){ try{ const g=new THREE.Group(); lv.room.add(g); g.scale.setScalar(1.35);
      if(t.floor){ g.position.set(t.x,0.3,t.z); const st=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.3,0.5),M(0x6a4426)); st.position.set(t.x,0.15,t.z); st.castShadow=st.receiveShadow=true; lv.room.add(st); }   // no tables here: a low stand among the cushions
      else { const along=(t.w||1)>=(t.h||1); g.position.set(t.x+(along&&(t.w||1)>1.5?0.55:0),y+0.012,t.z+(!along&&(t.h||1)>1.5?0.55:0)); }
      g.rotation.y=0.35;
      const fr=new THREE.Mesh(new THREE.BoxGeometry(0.46,0.022,0.46),M(0x5a140c)); fr.position.y=0.011; g.add(fr); const pa=new THREE.Mesh(new THREE.CylinderGeometry(0.19,0.19,0.006,24),M(0xe2c992)); pa.position.y=0.024; g.add(pa);
      [0,1].forEach(r=>{ const ring=new THREE.Mesh(new THREE.TorusGeometry(0.07+r*0.08,0.004,4,24),M(0x6b3d17)); ring.rotation.x=Math.PI/2; ring.position.y=0.028; g.add(ring); });
      [[0,-0.17,0],[1,0.17,0]].forEach(([pi,z])=>{ const c=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.06,0.04),M(0xb8ae98)); c.position.set(0,0.05,z*1.25); g.add(c); const rf=new THREE.Mesh(new THREE.ConeGeometry(0.02,0.04,6),M(PAL[pi].b)); rf.position.set(0.035,0.1,z*1.25); g.add(rf);
        for(let k=-2;k<=2;k++){ const p=new THREE.Group(); p.position.set(k*0.045,0.027,z*0.78+(Math.abs(k)%2)*0.03*(z<0?1:-1)); g.add(p); const b=new THREE.Mesh(new THREE.CylinderGeometry(0.014,0.015,0.008,10),M(PAL[pi].r)); b.position.y=0.004; p.add(b); const bd=new THREE.Mesh(new THREE.ConeGeometry(0.011,0.04,8),M(PAL[pi].b)); bd.position.y=0.028; p.add(bd); const hd=new THREE.Mesh(new THREE.SphereGeometry(0.008,8,6),M(0xb4bac4)); hd.position.y=0.052; p.add(hd); } });
      const tf=new THREE.Group(); tf.position.set(0.02,0.03,0); g.add(tf); const fl=new THREE.Mesh(new THREE.ConeGeometry(0.008,0.024,6),FL1); fl.position.y=0.012; tf.add(fl);
      const at=(t.floor?[[0.85,0],[-0.85,0],[0,0.85],[0,-0.85]]:[]).concat([[1.25,0],[-1.25,0],[0,1.05],[0,-1.05],[1.6,0],[-1.6,0],[0,1.5],[0,-1.5],[1.1,1.1],[-1.1,1.1],[1.1,-1.1],[-1.1,-1.1],[2.1,0],[-2.1,0],[0,2],[0,-2]]).map(([dx,dz])=>({x:t.x+dx,z:t.z+dz})).find(q=>lv.canMove&&lv.canMove(q.x,q.z,q.x,q.z))||{x:t.x,z:t.z};
      lv.spots.push({x:at.x,z:at.z,r:1.0,label:'Play',who:'🔥 Lumenfire board',action:()=>play(lv,who,opp)}); lv.lumenAt={x:at.x,z:at.z,tx:t.x,tz:t.z};
    }catch(e){ console.warn('[lumen3d attach]',e); } }
  return {play,attach,start,close,act,get on(){ return !!S; },get S(){ return S; }};
})();
