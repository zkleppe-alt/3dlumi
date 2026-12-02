// ════════════════════════════════════════════════════════════════
//  STOREFRONT (V294) — the shops and inns of the realm can be told from the houses: by every shop's and inn's door a painted
//  signboard swings from an iron bracket (a sack of goods for a store, a tankard for an inn, an anvil for the smith, a fish
//  for the fishmonger, a spice jar for a bazaar, a gem for fine goods), and a shop has a striped awning over its door in its
//  village's colours with its wares set out beneath (crates of apples, a barrel, baskets on a bench). Both maps mark them:
//  small icons of the same picture on the minimap and on the ☰ Map (tap one for its name).
//    STOREFRONT.dress(b, par, lv, AN)   — world.js buildHouse, for each building as its chunk is dressed
//    STOREFRONT.pins()                  — [{x,y,icon,kind,name,town}] for the maps
//    STOREFRONT.icon(kind)              — a 48 px canvas of the picture
// ════════════════════════════════════════════════════════════════
const STOREFRONT=(()=>{
  const WD=()=>typeof WORLD_DATA!=='undefined'?WORLD_DATA:null;
  const kindOf=b=>{ const D=WD(); if(!D) return null; const J=D.interiors[b.interior||b.id]; if(!J) return null; if(J.theme==='inn') return 'inn'; if(J.theme!=='shop') return null;
    const r=(J.siRoom&&J.siRoom[0])||'plain'; return r==='forge'?'smith':r==='fish'?'fish':r==='bazaar'?'bazaar':r==='fine'?'fine':'shop'; };
  const NAME={inn:'Inn',shop:'Store',smith:'Smithy',fish:'Fishmonger',bazaar:'Bazaar',fine:'Fine goods'};
  // ── the pictures, drawn in code (no emoji fonts needed) ──
  const IC={}; function icon(kind){ if(IC[kind]) return IC[kind]; const c=document.createElement('canvas'); c.width=c.height=48; const x=c.getContext('2d');
    // a round badge: dark rim, parchment face
    x.fillStyle='#2a1a0e'; x.beginPath(); x.arc(24,24,23,0,7); x.fill(); x.fillStyle=kind==='inn'?'#f3dfb0':'#f6e7c2'; x.beginPath(); x.arc(24,24,19.5,0,7); x.fill();
    x.lineJoin='round'; x.lineCap='round'; picture(x,kind,24,25,1); return IC[kind]=c; }
  function picture(x,kind,cx,cy,s){ x.save(); x.translate(cx,cy); x.scale(s,s); x.lineWidth=2;
    if(kind==='inn'){ // a tankard with a head of foam
      x.fillStyle='#b8823a'; x.strokeStyle='#3a2410'; x.beginPath(); x.rect(-9,-6,14,17); x.fill(); x.stroke(); x.beginPath(); x.arc(7,2,5,-1.4,1.4); x.stroke();
      x.strokeStyle='#6a4420'; x.beginPath(); x.moveTo(-9,0); x.lineTo(5,0); x.moveTo(-9,6); x.lineTo(5,6); x.stroke();
      x.fillStyle='#fffaf0'; x.strokeStyle='#3a2410'; x.beginPath(); x.arc(-6,-7,4,0,7); x.arc(-1,-9,4.5,0,7); x.arc(4,-7,4,0,7); x.fill(); }
    else if(kind==='smith'){ // an anvil and hammer
      x.fillStyle='#4a4a54'; x.strokeStyle='#14141a'; x.beginPath(); x.moveTo(-13,-2); x.lineTo(11,-2); x.lineTo(14,-5); x.lineTo(8,-6); x.lineTo(-11,-6); x.closePath(); x.fill(); x.stroke();
      x.beginPath(); x.rect(-5,-2,8,8); x.fill(); x.stroke(); x.beginPath(); x.rect(-9,6,16,4); x.fill(); x.stroke();
      x.strokeStyle='#6a4420'; x.lineWidth=2.5; x.beginPath(); x.moveTo(2,-14); x.lineTo(10,-8); x.stroke(); x.fillStyle='#4a4a54'; x.strokeStyle='#14141a'; x.lineWidth=2; x.save(); x.translate(2,-14); x.rotate(0.6); x.fillRect(-5,-3,10,6); x.strokeRect(-5,-3,10,6); x.restore(); }
    else if(kind==='fish'){ x.fillStyle='#5a8ab8'; x.strokeStyle='#14283a'; x.beginPath(); x.ellipse(-2,0,11,6,0,0,7); x.fill(); x.stroke(); x.beginPath(); x.moveTo(8,0); x.lineTo(15,-6); x.lineTo(15,6); x.closePath(); x.fill(); x.stroke(); x.fillStyle='#14283a'; x.beginPath(); x.arc(-8,-1,1.6,0,7); x.fill(); }
    else if(kind==='bazaar'){ x.fillStyle='#c8602a'; x.strokeStyle='#3a1a08'; x.beginPath(); x.moveTo(-9,-4); x.quadraticCurveTo(-12,12,0,12); x.quadraticCurveTo(12,12,9,-4); x.closePath(); x.fill(); x.stroke();
      x.fillStyle='#e8b040'; x.beginPath(); x.ellipse(0,-5,10,4,0,0,7); x.fill(); x.stroke(); x.fillStyle='#d83a2a'; x.beginPath(); x.moveTo(-6,-6); x.quadraticCurveTo(0,-15,6,-6); x.fill(); }
    else if(kind==='fine'){ x.fillStyle='#8ac8f0'; x.strokeStyle='#14283a'; x.beginPath(); x.moveTo(-11,-4); x.lineTo(-6,-10); x.lineTo(6,-10); x.lineTo(11,-4); x.lineTo(0,11); x.closePath(); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(-11,-4); x.lineTo(11,-4); x.moveTo(-6,-10); x.lineTo(-3,-4); x.lineTo(0,11); x.lineTo(3,-4); x.lineTo(6,-10); x.stroke(); }
    else { // the store: a tied sack of goods with a coin
      x.fillStyle='#c8a060'; x.strokeStyle='#3a2410'; x.beginPath(); x.moveTo(-5,-8); x.quadraticCurveTo(-14,0,-11,8); x.quadraticCurveTo(0,15,11,8); x.quadraticCurveTo(14,0,5,-8); x.closePath(); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(-5,-8); x.lineTo(-7,-13); x.lineTo(7,-13); x.lineTo(5,-8); x.fillStyle='#b8904e'; x.fill(); x.stroke(); x.strokeStyle='#8a2a1a'; x.lineWidth=2.5; x.beginPath(); x.moveTo(-6,-8); x.lineTo(6,-8); x.stroke();
      x.fillStyle='#f2c14e'; x.strokeStyle='#6a4a10'; x.lineWidth=1.6; x.beginPath(); x.arc(7,7,5,0,7); x.fill(); x.stroke(); }
    x.restore(); }
  // the signboard's face: a board in the village's colours with the picture, the shop's kind lettered below
  const ST={}, TM={}; function signTex(kind,acc,trim){ const key=kind+acc+trim; if(ST[key]) return ST[key]; const c=document.createElement('canvas'); c.width=128; c.height=96; const x=c.getContext('2d');
    x.fillStyle='#5a3a20'; x.fillRect(0,0,128,96); x.fillStyle=acc; x.fillRect(6,6,116,84); x.strokeStyle=trim; x.lineWidth=3; x.strokeRect(10,10,108,76);
    x.fillStyle='rgba(250,240,215,0.92)'; x.beginPath(); x.arc(64,42,26,0,7); x.fill(); picture(x,kind,64,43,1.55);
    x.fillStyle=trim; x.font='bold 13px Georgia,serif'; x.textAlign='center'; x.fillText(NAME[kind].toUpperCase(),64,82);
    const t=new THREE.CanvasTexture(c); t.anisotropy=4; return ST[key]=t; }
  const hexs=c=>'#'+new THREE.Color(c).getHexString();
  const M=(c)=>typeof PKIT!=='undefined'?PKIT.mat(c):new THREE.MeshLambertMaterial({color:c});
  const OAK=()=>typeof PKIT!=='undefined'?PKIT.mat(0xb08c6c,PKIT.tex.oak()):new THREE.MeshLambertMaterial({color:0x6a4426});
  // ── the front ──
  const WS=0.7;   // V297: the wares, benches and barrels at the size of the realm's folk (who stand about 1.3 tall), not a man's
  function dress(b,par,lv,AN,Y){ try{ const kind=kindOf(b); if(!kind||!lv||!lv.doorAt) return; const D=WD(), J=D.interiors[b.interior||b.id], st=J.siTown||['#2f4a8f','#e8c766'];
    const d=lv.doorAt(b), ax=d.auto[0], az=d.auto[1], ox=-ax, oz=-az, lx=-oz, lz=ox;   // auto: into the house; o: out of it; l: along the wall
    const wx=d.x+ax*0.32, wz=d.z+az*0.32, y0=Y||0, face=Math.atan2(ox,oz);
    const g=new THREE.Group(); g.position.set(wx,y0,wz); g.rotation.y=face; par.add(g);   // local: +z out from the wall, +x along it
    const iron=M(0x2a2624);
    const barrel=(x,z)=>{ const c=new THREE.Group(); c.position.set(x,0,z); c.scale.setScalar(WS); g.add(c); const bd=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.6,12),M(0x8a5a32)); bd.position.y=0.3; c.add(bd); const mid=new THREE.Mesh(new THREE.CylinderGeometry(0.225,0.225,0.3,12),M(0x8a5a32)); mid.position.y=0.3; c.add(mid);
      [0.08,0.52].forEach(y=>{ const h=new THREE.Mesh(new THREE.CylinderGeometry(0.212,0.212,0.04,12),iron); h.position.y=y; c.add(h); }); const lid=new THREE.Mesh(new THREE.CylinderGeometry(0.19,0.19,0.02,12),M(0x6a4426)); lid.position.y=0.605; c.add(lid); return c; };
    // the signboard on its bracket, beside the door, hanging out over the street
    const side=(b.id.length%2)?1:-1, sx=side*(kind==='inn'?0.95:1.5); const br=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.05,0.85),iron); br.position.set(sx,1.88,0.42); g.add(br);
    const st2=new THREE.Mesh(new THREE.BoxGeometry(0.04,0.04,0.5),iron); st2.position.set(sx,1.7,0.18); st2.rotation.x=0.75; g.add(st2);
    const sg=new THREE.Group(); sg.userData.keep=true; sg.position.set(sx,1.86,0.62); sg.scale.setScalar(1.25); g.add(sg); [-0.18,0.18].forEach(a=>{ const ch=new THREE.Mesh(new THREE.BoxGeometry(0.012,0.12,0.012),iron); ch.position.set(0,-0.06,a); sg.add(ch); });
    const bd=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.42,0.56),OAK()); bd.position.y=-0.33; sg.add(bd);
    const tk=kind+st[0]; const tm=TM[tk]||(TM[tk]=new THREE.MeshLambertMaterial({map:signTex(kind,st[0],st[1])})); [1,-1].forEach(s=>{ const f=new THREE.Mesh(new THREE.PlaneGeometry(0.52,0.38),tm); f.position.set(s*0.027,-0.33,0); f.rotation.y=s*Math.PI/2; sg.add(f); });
    const ph=b.x*0.7+b.y; (AN||lv.anim).push(t=>{ sg.rotation.x=Math.sin(t*1.3+ph)*0.06; });
    // a lantern on the other side of the door
    { const l=new THREE.Group(); l.position.set(-side*0.85,1.55,0.12); g.add(l); const a=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.03,0.18),iron); a.position.set(0,0.12,-0.04); l.add(a);
      l.userData.keep=true; const gl=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.15,0.11),typeof glow==='function'?glow(0xffd27a):new THREE.MeshBasicMaterial({color:0xffd27a})); gl.position.set(0,-0.02,0.05); l.add(gl); if(typeof DAYNIGHT!=='undefined') DAYNIGHT.lamp(gl,1.1);   /* V306: lit at dusk, a halo by night */ const cap=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.07,4),iron); cap.position.set(0,0.09,0.05); cap.rotation.y=Math.PI/4; l.add(cap); }
    if(kind==='inn'){ // a bench by the door and a barrel to lean on
      const be=new THREE.Group(); be.position.set(sx*1.6,0,0.42); be.scale.setScalar(WS); g.add(be); const top=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.06,0.3),OAK()); top.position.y=0.36; be.add(top); [-0.4,0.4].forEach(a=>{ const lg=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.36,0.26),OAK()); lg.position.set(a,0.18,0); be.add(lg); });
      fin(g); return; }
    // a shop: a striped awning in the village's colours, out on two posts past the eaves, and the wares set out beneath it
    const W=2.5, ax0=-side*0.05, z0=0.25, z1=1.6, y0a=2.06, y1a=1.74, sl=Math.atan2(y0a-y1a,z1-z0), Ln=Math.hypot(y0a-y1a,z1-z0), N=7, cA=new THREE.Color(st[0]).getHex(), cB=0xf4ecd8;
    for(let i=0;i<N;i++){ const col=i%2?cA:cB, x=ax0-W/2+W/N*(i+0.5); const m=new THREE.Mesh(new THREE.BoxGeometry(W/N,0.035,Ln),M(col)); m.position.set(x,(y0a+y1a)/2,(z0+z1)/2); m.rotation.x=sl; g.add(m);
      const v=new THREE.Mesh(new THREE.BoxGeometry(W/N,0.2,0.02),M(col)); v.position.set(x,y1a-0.1,z1+0.01); g.add(v);
      const tip=new THREE.Mesh(new THREE.CylinderGeometry(W/N/2,W/N/2,0.02,10,1,false,0,Math.PI),M(col)); tip.rotation.x=Math.PI/2; tip.rotation.y=0; tip.position.set(x,y1a-0.2,z1+0.01); tip.rotation.z=Math.PI; g.add(tip); }
    const rail=new THREE.Mesh(new THREE.BoxGeometry(W+0.08,0.06,0.06),M(new THREE.Color(st[1]).getHex())); rail.position.set(ax0,y1a+0.01,z1+0.03); g.add(rail);
    [-W/2+0.05,W/2-0.05].forEach(a=>{ const p=new THREE.Mesh(new THREE.BoxGeometry(0.08,y1a,0.08),OAK()); p.position.set(ax0+a,y1a/2,z1-0.02); g.add(p); });
    const goods=kind==='fish'?[0x9ab0c0,0xc0a080,0x8aa0b0]:kind==='bazaar'?[0xd8742a,0xc8402e,0xe8c040]:kind==='smith'?[0x6a6a74,0x8a8a94,0x5a5a64]:kind==='fine'?[0xe8c766,0x8a5ab8,0xc8402e]:[0xc8302a,0x8ab040,0xd8a040];
    const crate=(x,z,col,y)=>{ const c=new THREE.Group(); c.position.set(x,(y||0)*WS,z); c.rotation.y=(x*3)%0.5; c.scale.setScalar(WS); g.add(c); const bx=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.34,0.4),OAK()); bx.position.y=0.17; c.add(bx);
      for(let i=0;i<6;i++){ const s=new THREE.Mesh(new THREE.SphereGeometry(0.075,7,5),M(col)); s.position.set(-0.15+(i%3)*0.15,0.36,-0.08+Math.floor(i/3)*0.16); c.add(s); } };
    crate(side*0.95,0.45,goods[0]); crate(side*1.0,0.43,goods[1],0.34); crate(side*1.45,0.5,goods[2]);   // two stacked, one beside
    barrel(-side*1.45,0.4);
    const bk=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.13,0.14,10),M(0xc8a860)); bk.position.set(-side*1.45,0.69*WS,0.4); bk.scale.setScalar(WS); g.add(bk);
    fin(g); }catch(e){ console.warn('[storefront]',e); } }
  function fin(g){ g.traverse(o=>{ if(o.isMesh){ o.castShadow=true; o.receiveShadow=true; } }); if(typeof mergeByMat==='function') mergeByMat(g); if(typeof freezeStill==='function') g.children.forEach(c=>{ if(!c.userData.keep) freezeStill(c); }); }
  // ── the maps ──
  let PINS=null; function pins(){ if(PINS) return PINS; const D=WD(); if(!D) return []; const towns=D.towns||[];
    PINS=D.buildings.map(b=>{ const k=kindOf(b); if(!k) return null; const cx=b.x+b.w/2, cy=b.y+b.h/2; let tn='',bd=1e9; towns.forEach(t=>{ const tx=t.x!==undefined?t.x:t[1], ty=t.y!==undefined?t.y:t[2], dd=Math.hypot(tx-cx,ty-cy); if(dd<bd){ bd=dd; tn=t.name||t[0]; } });
      return {x:cx,y:cy,kind:k==='inn'?'inn':k,name:b.name||NAME[k],town:tn,icon:icon(k==='inn'?'inn':k)}; }).filter(Boolean); return PINS; }
  return {dress,pins,icon,kindOf};
})();
