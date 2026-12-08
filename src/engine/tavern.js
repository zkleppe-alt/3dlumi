// ════════════════════════════════════════════════════════════════
//  TAVERN (V293) — the shops and inns rebuilt in the painted, cel-shaded style (PKIT), each village in its own manner.
//  First: Hearthvale (the General Store, the Hearth & Home Inn and its upstairs) — a half-timbered cottage interior:
//  lime plaster between dark oak posts, braces and rails on a fieldstone plinth; wide oak floor boards; a low ceiling of
//  plaster between heavy beams and joists; deep leaded windows throwing sunbeams; an inglenook hearth with logs, a crane
//  and cauldron, a mantel of pewter and candlesticks; trestle tables, ladder-back chairs, settles and wing chairs; a panelled
//  bar with its tapped barrels; shelves of the store's wares; and the life of the place (patrons at their tables, a girl
//  carrying ale between them, dried herbs and hops from the beams, crocks, sacks and baskets).
//  objectRoom (rooms.js) asks TAVERN.on(spec); when it answers, the shell comes from TAVERN.shell and each furnishing
//  from TAVERN.O / TAVERN.WALL (falling back to the old pieces for anything not rebuilt); TAVERN.after dresses it last.
//  Everything else (where people stand, the counter's trade, the beds, the doors, the stairs) is as before.
// ════════════════════════════════════════════════════════════════
const TAVERN=(()=>{
  // V296: every village's shops and inns, each in its own look. A style: walls (plaster, stone, logs, adobe or boards) and
  // their tint, the frame timber (posts, braces and rails, or none for stone and adobe), the floor, the hearth stone, and
  // what hangs from the beams.
  const STY={
    hearthvale: {wall:[0xf2e4cc,'plaster'],wallD:0xd8c8ac,frame:0x8a6a52,oak:0xe8c8a0,oakD:0xb08c6c,floor:[0xf2e6d6,'planks'],stone:0xfff4e8,timber:true,hang:'herbs'},
    ironhold:   {wall:[0xb4aea6,'field'],wallD:0x8a847c,frame:0x4a3a30,oak:0xb89878,oakD:0x7a6050,floor:[0xa8a49c,'flags'],stone:0xc8c0b4,timber:false,hang:'iron'},
    saltmere:   {wall:[0xfaf6f0,'plaster'],wallD:0xd8e0e4,frame:0x4a6a8a,oak:0xe0d4c0,oakD:0xa8a090,floor:[0xe8e2d8,'planks'],stone:0xf0ece4,timber:true,hang:'nets'},
    thornwood:  {wall:[0xd8a870,'oak'],wallD:0xa07a50,frame:0x5a4028,oak:0xd8b080,oakD:0x9a7448,floor:[0xc8a478,'planks'],stone:0xd8d0b8,timber:true,hang:'pine'},
    dusthaven:  {wall:[0xf0c890,'plaster'],wallD:0xd8a870,frame:0xa07848,oak:0xe8c8a0,oakD:0xb89068,floor:[0xc0ae9c,'tiles'],stone:0xf8e0c0,timber:false,hang:'chili'},
    crystalpeak:{wall:[0xe0e4ec,'ashlar'],wallD:0xa8b0bc,frame:0x6a5444,oak:0xe0c8a8,oakD:0xa88a6a,floor:[0xe8dcc8,'planks'],stone:0xf0f4f8,timber:true,hang:'pine'},
    ashfield:   {wall:[0xf4ead8,'plaster'],wallD:0xd8ccb4,frame:0xc8a070,oak:0xf0d8b0,oakD:0xc8a678,floor:[0xf8ecd8,'planks'],stone:0xc8c0b8,timber:true,hang:'herbs'},
    stormgate:  {wall:[0xfff0d0,'ashlar'],wallD:0xc8b48c,frame:0x5a3a28,oak:0xd8b088,oakD:0x8a6448,floor:[0xf0e8d8,'flags'],stone:0xf8ecd0,timber:false,hang:'banners'},
    shadowmere: {wall:[0x9aa6a0,'planks'],wallD:0x76827c,frame:0x2e3430,oak:0xa8a090,oakD:0x6a6a5e,floor:[0x8a8a80,'planks'],stone:0x9a9690,timber:true,hang:'lanterns'} };
  let cur=STY.hearthvale;
  const styleOf=spec=>STY[(typeof TOWN_KEYS!=='undefined'&&TOWN_KEYS[spec.town|0])||'hearthvale']||STY.hearthvale;
  const on=spec=>{ const ok=!!(spec&&(spec.theme==='shop'||spec.theme==='inn')&&typeof PKIT!=='undefined'&&!window.NO_TAVERN); if(ok) cur=styleOf(spec); return ok; };
  const K=()=>(typeof PROP_IN!=='undefined'?PROP_IN:0.76);
  const T=PKIT.tex, M=PKIT.mat, box=PKIT.box, beam=PKIT.beam;
  // the village's materials
  const MAT={ plaster:()=>M(cur.wall[0],T[cur.wall[1]]()), plasterD:()=>M(cur.wallD,T.plaster()), frame:()=>M(cur.frame,T.oak()), oak:()=>M(cur.oak,T.oak()), oakD:()=>M(cur.oakD,T.oak()),
    floor:()=>M(cur.floor[0],T[cur.floor[1]]()), stone:()=>M(cur.stone,T.field()), stoneD:()=>M(0xb8ac9c,T.field()), iron:()=>M(0x3a3634), pewter:()=>M(0xb8bcc4), brass:()=>M(0xd8b060),
    cream:()=>M(0xf4ecd8), rush:()=>M(0xc8a860), burlap:()=>M(0xffffff,T.burlap()), soot:()=>M(0x1c1612), clay:()=>M(0xb86a42), leaf:()=>M(0x5a8a3a), leafD:()=>M(0x3e6a2c) };
  const G=(par,x,z,ry,keep)=>{ const g=new THREE.Group(); g.position.set(x,0,z); if(ry) g.rotation.y=ry; g.userData.keepScale=true; if(keep!==false) g.scale.setScalar(K()); par.add(g); return g; };
  const hex=c=>'#'+new THREE.Color(c).getHexString();
  // ── the shell ──
  function shell(spec,G0){ const lv=roomShell(spec,G0), R=lv.room, W=lv.W, H=lv.H, WH=WALL_H, pal=lv.pal;
    R.children.slice().forEach(c=>R.remove(c));   // the old shell's look goes; its doors, stairs, clamps and camera rules stay
    const S=new THREE.Group(); S.userData.keepScale=true; R.add(S);
    const isWall=(x,y)=>{ const t=G0[y]&&G0[y][x]; return t===5||((y===0||y===H-1||x===0||x===W-1)&&(t===45||t===51||t===54)); }   /* V299: a home's hearth and windows stand in its outer wall */, wall=MAT.plaster(), frame=MAT.frame(), stone=MAT.stone();
    // floor: one run of boards over the room
    { const f=box(W-1.6,0.1,H-1.6,MAT.floor(),W/2,-0.1,H/2,S,1.7); f.castShadow=false; }
    // walls: runs of wall cells as single blocks (perimeter and partitions)
    const runs=[]; for(let y=0;y<H;y++){ let x=0; while(x<W){ if(isWall(x,y)&&(isWall(x+1,y)||isWall(x-1,y)||y===0||y===H-1)){ let e=x; while(e+1<W&&isWall(e+1,y)) e++; if(e>x||y===0||y===H-1){ runs.push([x,y,e-x+1,1]); for(let i=x;i<=e;i++) G0[y][i]=G0[y][i]; } x=e+1; } else x++; } }
    const done=new Set(); runs.forEach(([x,y,w])=>{ for(let i=0;i<w;i++) done.add((x+i)+','+y); });
    for(let x=0;x<W;x++){ let y=0; while(y<H){ if(isWall(x,y)&&!done.has(x+','+y)){ let e=y; while(e+1<H&&isWall(x,e+1)&&!done.has(x+','+(e+1))) e++; runs.push([x,y,1,e-y+1]); y=e+1; } else y++; } }
    runs.forEach(([x,y,w,h])=>{ const b=box(w,WH,h,wall,x+w/2,0,y+h/2,S,1.6); b.castShadow=false; });
    // the inner faces: a fieldstone plinth, a sill rail on it, posts, a wall-plate, and braces in the bays the walls leave bare
    const busy=new Set(); ((spec.room&&spec.room.wall)||[]).forEach(([k,x,w])=>{ for(let i=-1;i<=(w||1);i++) busy.add(x+i); });
    for(let x=0;x<W;x++){ const t=G0[0]&&G0[0][x]; if(t===45||t===51||t===54) for(let i=-1;i<=1;i++) busy.add(x+i); }
    const faces=[]; for(let x=1;x<W-1;x++){ if(isWall(x,0)&&!isWall(x,1)) faces.push([x+0.5,1.0,0,'n',x]); if(isWall(x,H-1)&&!isWall(x,H-2)&&G0[H-1][x]!==9) faces.push([x+0.5,H-1,Math.PI,'s',x]); }
    for(let y=1;y<H-1;y++){ if(isWall(0,y)&&!isWall(1,y)) faces.push([1.0,y+0.5,Math.PI/2,'w',y]); if(isWall(W-1,y)&&!isWall(W-2,y)) faces.push([W-1,y+0.5,-Math.PI/2,'e',y]); }
    for(let y=1;y<H-1;y++) for(let x=1;x<W-1;x++) if(isWall(x,y)){ const fl=(i,j)=>!isWall(i,j)&&G0[j]&&G0[j][i]!==undefined;
      if(fl(x+1,y)) faces.push([x+1.0,y+0.5,Math.PI/2,'p',y]); if(fl(x-1,y)) faces.push([x,y+0.5,-Math.PI/2,'p',y]); }
    const PH=0.48;   // the plinth's height
    faces.forEach(([x,z,ry,side,k])=>{ const g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=ry; S.add(g);
      box(1.0,PH,0.08,stone,0,0,0.04,g,0.9); beam(1.02,0.12,0.12,frame,0,PH,0.06,g,1.2); beam(1.02,0.16,0.14,frame,0,WH-0.16,0.07,g,1.2);
      if(!cur.timber) return;
      if(k%2===0){ beam(0.16,WH-PH,0.12,frame,0.5,PH,0.06,g,1.2); }
      if(side==='n'&&busy.has(k)) return; if(k%4===1){ const hh=WH-PH-0.3, L=Math.hypot(0.86,hh), br=beam(0.1,L,0.09,frame,0,0,0.06,g,1.2); br.position.y=PH+0.12+hh/2; br.rotation.z=(k%8===1?1:-1)*Math.atan2(0.86,hh); }   /* a brace corner to corner of its bay */
      if(k%4===3) beam(1.02,0.1,0.1,frame,0,PH+0.95,0.06,g,1.2); });
    // the ceiling: plaster between joists, two great beams across, a post under each where the room is long
    { const c=box(W,0.06,H,MAT.plasterD(),W/2,WH,H/2,S,1.6); c.castShadow=false; }
    for(let z=1.4;z<H-1;z+=0.62) beam(W-2,0.1,0.1,frame,W/2,WH-0.1,z,S,1.2);
    [Math.round(W*0.35),Math.round(W*0.68)].forEach(x=>{ if(isWall(x,1)) x+=1; beam(0.26,0.28,H-1.6,frame,x,WH-0.38,H/2,S,1.2); });
    // the doorway: a plank threshold, posts and a lintel, and the bright day outside
    for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const t=G0[y][x]; if(t!==9||(x>0&&G0[y][x-1]===9)) continue; const w=G0[y][x+1]===9?2:1, DH=2.3;   /* V357: a door a head taller than the knight */
      const d=new THREE.Group(); d.position.set(x+w/2,0,y); S.add(d); box(w,DH,0.02,ROOM_GLASS,0,0,0.95,d); beam(w+0.4,0.22,0.24,frame,0,DH,0.82,d,1.2); beam(0.2,DH,0.24,frame,-w/2-0.08,0,0.82,d,1.2); beam(0.2,DH,0.24,frame,w/2+0.08,0,0.82,d,1.2);
      box(w,WH-DH,1,wall,0,DH+0.2,0.5,d,1.6); box(w-0.1,0.03,0.5,MAT.oakD(),0,0,0.72,d,1.0);
      box(w*0.8,0.015,0.55,M(new THREE.Color(pal.cloth||0x8a3a2a).getHex()),0,0.005,0.25,d); }
    // stairs up: oak treads on a stringer with a newel post; the way down: a hatch with a rail
    for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const t=G0[y][x];
      if(t===10){ const s=new THREE.Group(); s.position.set(x+0.5,0,y+0.5); S.add(s); for(let i=0;i<6;i++){ box(0.86,0.05,0.24,MAT.oak(),0,(i+1)*0.36-0.05,0.38-i*0.2,s,0.8); box(0.84,(i+1)*0.36-0.05,0.04,MAT.oakD(),0,0,0.5-i*0.2,s,0.8); }
        beam(0.06,2.4,1.3,MAT.oakD(),-0.45,0,0,s,1.2).rotation.x=0; beam(0.12,1.1,0.12,frame,0.45,0,0.48,s,1.2); beam(0.06,0.06,1.4,frame,0.45,1.05,-0.15,s,1.2).rotation.x=-0.55; }
      if(t===11){ const s=new THREE.Group(); s.position.set(x+0.5,0,y+0.5); S.add(s); box(0.9,0.02,0.9,MAT.soot(),0,0.0,0,s); for(let i=0;i<3;i++) box(0.84,0.05,0.18,MAT.oak(),0,-0.06-i*0.08,-0.3+i*0.25,s,0.8);
        [[-0.47,0],[0.47,0]].forEach(([a])=>{ beam(0.06,0.9,0.06,frame,a,0,0.45,s,1.2); beam(0.06,0.9,0.06,frame,a,0,-0.45,s,1.2); beam(0.05,0.05,0.96,frame,a,0.88,0,s,1.2); }); } }
    mergeByMat(S); freezeStill(S);
    // the lanterns from the beams (their own lights; the light budget picks the nearest)
    const nx=Math.max(1,Math.min(3,Math.round((W-2)/5))); for(let a=0;a<nx;a++){ const lx=1+(W-2)*(a+0.5)/nx, lz=H*0.55; if(!isWall(Math.floor(lx),Math.floor(lz))) roomLantern(R,lx,lz,lv,pal); }
    lv.v2=true; lv.shellN=R.children.length; return lv; }
  // ── furniture (built at full size; G() shrinks it to the room's scale) ──
  const leg=(g,x,z,h,m)=>beam(0.07,h,0.07,m||MAT.oak(),x,0,z,g,1);
  function table(p,o){ const g=G(p,o.cx,o.cz,o.w<o.h?Math.PI/2:0), w=Math.max(o.w,o.h)-0.12, d=Math.min(o.w,o.h)-0.14, oak=MAT.oak();
    box(w,0.07,d,oak,0,0.62,0,g,1.1); [-1,1].forEach(s=>{ const t=new THREE.Group(); t.position.set(s*(w/2-0.22),0,0); g.add(t); [-1,1].forEach(q=>{ const l=beam(0.07,0.7,0.07,MAT.oakD(),0,0,0,t,1); l.position.set(0,0.31,q*0.14); l.rotation.x=q*0.32; }); beam(0.07,0.07,d-0.1,MAT.oakD(),0,0.08,0,t,1); });
    beam(w-0.4,0.06,0.06,MAT.oakD(),0,0.3,0,g,1); return g; }
  function chair(p,o){ let best=null,bd=9; (o.tables||[]).forEach(t=>{ const d=Math.hypot(t.x-o.cx,t.z-o.cz); if(d<bd){bd=d;best=t;} }); const g=G(p,o.cx,o.cz,best?faceTo(o.cx,o.cz,best.x,best.z):0), oak=MAT.oak();
    box(0.42,0.05,0.4,MAT.rush(),0,0.4,0,g,0.3); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>leg(g,a*0.18,b*0.17,0.4,oak)); [-1,1].forEach(a=>beam(0.06,0.6,0.06,oak,a*0.18,0.45,-0.17,g,1));
    for(let i=0;i<3;i++){ const s=box(0.36,0.06,0.03,oak,0,0.6+i*0.16,-0.17,g,0.6); s.rotation.x=0.04; } beam(0.36,0.04,0.04,oak,0,0.12,0.17,g,1); beam(0.04,0.04,0.36,oak,-0.18,0.12,0,g,1); beam(0.04,0.04,0.36,oak,0.18,0.12,0,g,1); return g; }
  function wingChair(p,o){ const g=G(p,o.cx,o.cz,Math.PI), cl=M(o.pal.accent||0x8a3a3a), cd=M(new THREE.Color(o.pal.accent||0x8a3a3a).multiplyScalar(0.75).getHex()), oak=MAT.oakD();
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>leg(g,a*0.3,b*0.26,0.16,oak)); box(0.72,0.24,0.62,cd,0,0.14,0,g); box(0.6,0.12,0.5,cl,0,0.38,0.04,g);
    const bk=box(0.7,0.72,0.14,cl,0,0.38,-0.28,g); [-1,1].forEach(s=>{ box(0.12,0.32,0.56,cd,s*0.32,0.38,0,g); const wg=box(0.1,0.42,0.22,cl,s*0.34,0.7,-0.2,g); wg.rotation.y=s*0.3; Sp(0.07,cd,s*0.32,0.7,0.24,g,8,6); });
    Sp(0.16,cl,0,1.08,-0.28,g,10,6).scale.set(2.2,0.45,0.9); return g; }
  function settle(p,o){ const g=G(p,o.cx,o.cz,o.x>6?-Math.PI/2:Math.PI/2), L=Math.max(o.w,o.h)-0.15, oak=MAT.oakD(), cl=M(o.pal.accent||0x8a3a3a);
    box(L,0.42,0.5,oak,0,0,0,g,1); box(L-0.1,0.07,0.44,cl,0,0.42,0.02,g); box(L,1.35,0.08,oak,0,0.42,-0.24,g,1); for(let i=0;i<Math.floor(L/0.5);i++) beam(0.04,1.0,0.03,MAT.oak(),-L/2+0.35+i*0.5,0.55,-0.19,g,1);
    beam(L+0.06,0.08,0.14,oak,0,1.77,-0.22,g,1); [-1,1].forEach(s=>box(0.06,0.6,0.5,oak,s*L/2,0.42,0,g,1)); return g; }
  function bar(p,o){ const g=G(p,o.cx,o.cz,0), w=o.w-0.05, oak=MAT.oak(), oakD=MAT.oakD();
    box(w,0.98,0.55,oakD,0,0,0,g,1.1); box(w+0.16,0.08,0.7,oak,0,0.98,0,g,1.1); beam(w+0.1,0.1,0.06,MAT.frame(),0,0,0.3,g,1);
    for(let i=0;i<Math.round(w/0.6);i++){ const px=-w/2+0.3+i*(w/Math.round(w/0.6)); box(0.44,0.6,0.02,oak,px,0.2,0.285,g,0.8); beam(0.05,0.98,0.05,MAT.frame(),px-0.29,0,0.29,g,1); }
    // on top: tankards, a jug, a candle, a bowl of apples
    const pw=MAT.pewter(); for(let i=0;i<Math.min(6,Math.floor(w));i++){ const x=-w/2+0.5+i*0.8+((i*37)%7)/20; Cy(0.06,0.055,0.15,10,i%3?pw:MAT.clay(),x,1.06,0.12-(i%2)*0.2,g); }
    Cy(0.1,0.08,0.24,10,MAT.cream(),w/2-0.4,1.06,-0.15,g); Cy(0.03,0.03,0.12,6,MAT.cream(),-w/2+0.25,1.06,-0.2,g); flame(-w/2+0.25,1.22,-0.2,g,o.lv.anim,0.7);
    return g; }
  function counter(p,o){ const g=bar(p,o); // the store's: a brass scale and bread and cheese on it besides
    const s=new THREE.Group(); s.position.set(0.2,1.06,0); g.add(s); Cy(0.02,0.02,0.4,6,MAT.brass(),0,0,0,s); beam(0.5,0.02,0.02,MAT.brass(),0,0.4,0,s,1); [-1,1].forEach(a=>{ Cy(0.09,0.06,0.03,10,MAT.brass(),a*0.24,0.2,0,s); });
    [[-0.9,0.05],[-0.6,-0.1]].forEach(([x,z])=>{ const b=Sp(0.13,M(0xc8843a),x,1.12,z,g,10,7); b.scale.set(1.3,0.7,0.9); }); Cy(0.16,0.16,0.1,14,M(0xe8c050),-1.25,1.06,0.1,g); return g; }
  function barrel(p,o,top){ const g=G(p,o.cx,o.cz,0), st=MAT.oak(); const c=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,0.8,14),st); c.position.y=0.4; g.add(c); const bl=new THREE.Mesh(new THREE.SphereGeometry(0.32,14,10),st); bl.scale.set(1,1.25,1); bl.position.y=0.4; g.add(bl);
    [0.1,0.4,0.7].forEach(y=>{ const r=new THREE.Mesh(new THREE.TorusGeometry(y===0.4?0.325:0.29,0.02,4,18),MAT.iron()); r.rotation.x=Math.PI/2; r.position.y=y; g.add(r); });
    const lid=Cy(0.28,0.28,0.03,14,MAT.oakD(),0,0.8,0,g); if(top==='apples') for(let i=0;i<7;i++) Sp(0.07,i%3?M(0xc8302a):M(0x8ab040),Math.sin(i*2.3)*0.14,0.86,Math.cos(i*2.3)*0.14,g,8,6); return g; }
  function cask(p,x,z,y,ry){ const g=G(p,x,z,ry||0); g.position.y=(y||0)*K(); const st=MAT.oak(); const c=new THREE.Mesh(new THREE.SphereGeometry(0.3,14,10),st); c.scale.set(1.25,1,1); c.rotation.z=Math.PI/2; c.position.y=0.36; g.add(c); c.scale.set(1,1.35,1);
    [-0.25,0.25].forEach(a=>{ const r=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.02,4,16),MAT.iron()); r.position.set(a,0.36,0); r.rotation.y=Math.PI/2; g.add(r); }); Cy(0.26,0.26,0.02,12,MAT.oakD(),0.41,0.36,0,g).rotation.z=Math.PI/2; Cy(0.025,0.025,0.1,6,MAT.brass(),0.45,0.26,0,g).rotation.z=Math.PI/2;
    beam(0.08,0.12,0.6,MAT.oakD(),-0.2,0,0,g,1); beam(0.08,0.12,0.6,MAT.oakD(),0.2,0,0,g,1); return g; }
  function sack(p,x,z,col){ const g=G(p,x,z,(x*7)%3); const b=new THREE.Mesh(new THREE.SphereGeometry(0.24,10,8),MAT.burlap()); b.scale.set(1,1.25,0.9); b.position.y=0.28; g.add(b); const n=Cy(0.07,0.12,0.12,8,MAT.burlap(),0,0.56,0,g); Cy(0.075,0.075,0.03,8,M(0x6a4a2a),0,0.6,0,g);
    if(col){ const sp=Sp(0.11,M(col),0,0.62,0,g,8,6); sp.scale.y=0.4; } return g; }
  function crate(p,x,z,fill){ const g=G(p,x,z,((x+z)*3)%0.6-0.3), oak=MAT.oak(); for(let i=0;i<3;i++){ box(0.62,0.12,0.04,oak,0,0.05+i*0.16,0.29,g,0.6); box(0.62,0.12,0.04,oak,0,0.05+i*0.16,-0.29,g,0.6); box(0.04,0.12,0.56,oak,0.29,0.05+i*0.16,0,g,0.6); box(0.04,0.12,0.56,oak,-0.29,0.05+i*0.16,0,g,0.6); }
    box(0.6,0.03,0.6,MAT.oakD(),0,0.02,0,g,0.6); if(fill) for(let i=0;i<9;i++) Sp(0.08,M(fill[i%fill.length]),-0.18+(i%3)*0.18,0.46,-0.18+Math.floor(i/3)*0.18,g,8,6); return g; }
  function plant(p,o){ const g=G(p,o.cx,o.cz,0); Cy(0.2,0.14,0.32,12,MAT.clay(),0,0,0,g); const r=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.025,4,14),MAT.clay()); r.rotation.x=Math.PI/2; r.position.y=0.32; g.add(r);
    for(let i=0;i<9;i++){ const a=i*2.4, s=Sp(0.13,i%2?MAT.leaf():MAT.leafD(),Math.sin(a)*0.12,0.42+(i%3)*0.1,Math.cos(a)*0.12,g,7,5); s.scale.set(1,1.3,1); } return g; }
  function rug(p,o){ const g=G(p,o.cx,o.cz,o.w<o.h?Math.PI/2:0,false); const m=new THREE.Mesh(new THREE.PlaneGeometry(Math.max(o.w,o.h)-0.3,Math.min(o.w,o.h)-0.3),new THREE.MeshLambertMaterial({map:T.braid(hex(o.pal.accent||0x8a3a3a),hex(o.pal.trim||0xc9a046)),transparent:true,alphaTest:0.5}));
    m.rotation.x=-Math.PI/2; m.position.y=0.012; m.receiveShadow=true; g.add(m); return g; }
  const mute=(c,k)=>new THREE.Color(c).lerp(new THREE.Color(0x8a6a4a),k).getHex();
  function runner(p,o){ const g=G(p,o.cx,o.cz,o.w<o.h?Math.PI/2:0,false), a=mute(o.pal.accent||0x8a3a3a,0.45), t=mute(o.pal.trim||0xc9a046,0.6); box(Math.max(o.w,o.h)-0.4,0.012,Math.min(o.w,o.h)-0.9,M(a),0,0,0,g); box(Math.max(o.w,o.h)-0.6,0.014,Math.min(o.w,o.h)-1.1,M(t),0,0,0,g); box(Math.max(o.w,o.h)-0.75,0.016,Math.min(o.w,o.h)-1.2,M(a),0,0,0,g); return g; }
  function bed(p,o){ const g=G(p,o.cx,o.cz,0), oak=MAT.oakD(), L=o.h*0.95; box(0.95,0.32,L,oak,0,0,0,g,1); box(0.88,0.14,L-0.1,MAT.cream(),0,0.32,0.02,g);
    const q=box(0.92,0.06,L*0.62,M(0xffffff,T.quilt(hex(o.pal.accent||0x8a3a3a),hex(o.pal.trim||0xc9a046))),0,0.44,L*0.17,g,0.9); box(0.6,0.12,0.3,MAT.cream(),0,0.44,-L/2+0.25,g);
    box(1.0,0.9,0.08,oak,0,0,-L/2-0.02,g,1); beam(1.04,0.08,0.1,MAT.frame(),0,0.9,-L/2-0.02,g,1); box(1.0,0.5,0.06,oak,0,0,L/2+0.02,g,1); [-1,1].forEach(s=>beam(0.08,1.05,0.08,MAT.frame(),s*0.5,0,-L/2-0.02,g,1)); return g; }
  function chest(p,o){ const g=G(p,o.cx,o.cz,0), oak=MAT.oak(); box(0.72,0.42,0.44,oak,0,0,0,g,0.8); const lid=box(0.74,0.12,0.46,MAT.oakD(),0,0.42,0,g,0.8); [-0.25,0.25].forEach(x=>box(0.05,0.56,0.47,MAT.iron(),x,0,0,g)); box(0.08,0.1,0.02,MAT.brass(),0,0.36,0.23,g); return g; }
  function wash(p,o){ const g=G(p,o.cx,o.cz,0); box(0.5,0.72,0.4,MAT.oakD(),0,0,0,g,0.8); Cy(0.18,0.11,0.1,14,MAT.cream(),0,0.72,0,g); const j=Cy(0.07,0.09,0.24,10,MAT.cream(),0.17,0.72,0.08,g); Cy(0.04,0.05,0.04,8,MAT.cream(),0.17,0.96,0.08,g); box(0.3,0.02,0.2,MAT.cream(),-0.08,0.73,-0.12,g); return g; }
  function wheel(p,o){ const g=G(p,o.cx,o.cz,0,false), r=Math.min(o.w,2)*0.42, y=WALL_H-0.85; const rim=new THREE.Mesh(new THREE.TorusGeometry(r,0.035,6,22),MAT.iron()); rim.rotation.x=Math.PI/2; rim.position.y=y; g.add(rim);
    for(let i=0;i<4;i++){ const s=beam(r*2,0.03,0.03,MAT.iron(),0,y-0.015,0,g,1); s.rotation.y=i*Math.PI/4; }
    [[r,0],[-r,0],[0,r],[0,-r]].forEach(([a,b])=>{ const c=Cy(0.006,0.006,WALL_H-y,4,MAT.iron(),a*0.7,y,b*0.7,g); c.rotation.z=0; });
    for(let i=0;i<8;i++){ const a=i/8*Math.PI*2; Cy(0.025,0.025,0.1,6,MAT.cream(),Math.sin(a)*r,y+0.03,Math.cos(a)*r,g); flame(Math.sin(a)*r,y+0.18,Math.cos(a)*r,g,o.lv.anim,0.6); }
    const l=new THREE.PointLight(0xffd6a0,0.6,8,1.5); l.position.y=y-0.2; g.add(l); return g; }
  function sconces(p,o){ const g=G(p,0,0,0,false); for(let i=0;i<o.w;i+=3){ const x=o.x+i+0.5; const s=new THREE.Group(); s.position.set(x,1.45,o.y+0.06); g.add(s); box(0.08,0.24,0.04,MAT.iron(),0,0,0,s); beam(0.04,0.04,0.16,MAT.iron(),0,0.1,0.08,s,1); Cy(0.05,0.03,0.03,8,MAT.iron(),0,0.12,0.16,s); Cy(0.025,0.025,0.1,6,MAT.cream(),0,0.15,0.16,s); flame(x,1.45+0.32,o.y+0.22,p,o.lv.anim,0.6); } return g; }
  // the store's shelving: three boards of wares — crocks and jars, folded cloth, baskets, candles, rope
  function shelfUnit(p,o){ const side=o.x<7?Math.PI/2:-Math.PI/2, L=Math.max(o.h,o.w)-0.1, g=G(p,o.cx,o.cz,side), oak=MAT.oakD();
    box(L,2.0,0.06,oak,0,0,-0.2,g,1); [-1,1].forEach(s=>box(0.06,2.0,0.42,oak,s*L/2,0,0,g,1)); const cols=[0xc89060,0x6a8ab8,0xe8dcc8,0x8a5a3a,0x9ab06a,0xb85a3a,0xd8c070];
    [0.08,0.6,1.1,1.6].forEach((y,j)=>{ box(L,0.05,0.42,MAT.oak(),0,y,0,g,1); const n=Math.floor(L/0.24);
      for(let i=0;i<n;i++){ const x=-L/2+0.18+i*(L-0.3)/Math.max(1,n-1), k=(i*5+j*3)%7;
        if(j===0){ if(i%3===0) sackOn(g,x,y); else if(i%3===1){ const b=Cy(0.14,0.11,0.16,10,MAT.rush(),x,y+0.05,0,g); } }
        else if(j===1){ Cy(0.07,0.08,0.14+(i%2)*0.06,10,M(cols[k]),x,y+0.05,0.02,g); }
        else if(j===2){ const c=box(0.18,0.08+(i%3)*0.03,0.3,M([0x8a2a5a,0x2f4a8f,0xe8c766,0x3a8a6a,0xc8402e,0xf0e8d8][(i+j)%6]),x,y+0.05,0.02,g); }
        else { if(i%2) for(let c=0;c<3;c++) Cy(0.02,0.02,0.22,6,MAT.cream(),x-0.05+c*0.05,y+0.05,0.05,g); else { const r=new THREE.Mesh(new THREE.TorusGeometry(0.08,0.03,6,12),M(0xb89a6a)); r.position.set(x,y+0.14,0.02); g.add(r); } } } });
    return g; }
  function sackOn(g,x,y){ const b=new THREE.Mesh(new THREE.SphereGeometry(0.1,8,6),MAT.burlap()); b.scale.set(1,1.3,0.9); b.position.set(x,y+0.15,0.02); g.add(b); }
  function wallShelf(p,o){ const g=G(p,o.cx,o.z!==undefined?o.z:1.2,0,true), L=o.w-0.2; [0.9,1.35,1.8].forEach((y,j)=>{ box(L,0.05,0.28,MAT.oak(),0,y,0,g,1); for(let i=0;i<Math.floor(L/0.28);i++){ const x=-L/2+0.2+i*0.28;
      if(j===0) Cy(0.06,0.07,0.16,10,M([0xc89060,0x6a8ab8,0xe8dcc8,0x8a5a3a][i%4]),x,y+0.05,0,g); else if(j===1) Cy(0.05,0.05,0.2+(i%2)*0.08,8,M([0x3a6a3a,0x6a2a2a,0x2a4a6a,0x8a6a2a][i%4]),x,y+0.05,0,g); else { const pl=Cy(0.11,0.11,0.02,14,MAT.pewter(),x,y+0.14,-0.05,g); pl.rotation.x=1.2; } } });
    [-L/2+0.1,L/2-0.1].forEach(x=>beam(0.05,0.3,0.05,MAT.iron(),x,0.75,0.05,g,1)); return g; }
  // ── wall pieces (at the room's own size, against the north wall) ──
  // one glass and one sunbeam material to a room, following the day: honey-bright by day, deep blue at night, the beam gone
  function dayGlass(lv){ if(lv._glass) return lv._glass; const gl=new THREE.MeshBasicMaterial({map:T.lead()}), sh=ROOM_SHAFT.clone(), day=new THREE.Color(0xffffff), nite=new THREE.Color(0x2a3456);
    lv.anim.push(()=>{ const st=typeof ROOM_DAY!=='undefined'?ROOM_DAY():{night:0}; gl.color.copy(day).lerp(nite,st.night); sh.opacity=ROOM_SHAFT.opacity*(1-st.night); }); return lv._glass={gl,sh}; }
  function window2(p,o){ const GL=dayGlass(o.lv); for(let i=0;i<o.w;i++){ const x=o.x+i+0.5, g=G(p,x,o.z!==undefined?o.z:1.0,0,false), w=0.78;
      box(w+0.12,0.08,0.24,MAT.oak(),0,1.02,0.08,g,1); box(w,1.0,0.03,GL.gl,0,1.1,-0.02,g); beam(w+0.2,0.12,0.12,MAT.frame(),0,2.1,0.06,g,1);
      [-1,1].forEach(s=>{ box(0.08,1.1,0.2,MAT.plasterD(),s*(w/2+0.04),1.04,0.08,g,1.6); const sh=box(0.36,0.92,0.04,MAT.oakD(),s*(w/2+0.24),1.12,0.12,g,0.8); sh.rotation.y=-s*0.5; });
      Cy(0.07,0.05,0.1,8,MAT.clay(),0.22,1.1,0.1,g); for(let k=0;k<4;k++) Sp(0.05,MAT.leaf(),0.22+(k-1.5)*0.03,1.22,0.1,g,6,4);
      const sh=new THREE.Mesh(new THREE.BoxGeometry(w*0.85,0.9,3.2),GL.sh); sh.position.set(0,1.0,1.5); sh.rotation.x=0.45; sh.renderOrder=3; g.add(sh); } }
  function hearth2(p,o){ const g=G(p,o.cx,o.z!==undefined?o.z:1.0,0,false), w=o.w+0.6, st=MAT.stone(), an=o.lv.anim;
    box(w+0.3,WALL_H,0.62,st,0,0,0.25,g,0.9); box(w*0.66,0.95,0.06,MAT.soot(),0,0.08,0.57,g); box(w*0.7,0.08,0.4,MAT.stoneD(),0,0,0.72,g,0.9);   // the breast, the dark mouth, the hearthstone
    beam(w+0.5,0.18,0.24,MAT.frame(),0,1.1,0.62,g,1.2); box(w+0.6,0.05,0.3,MAT.oakD(),0,1.28,0.62,g,1);   // the mantel beam and shelf
    // on the mantel: candlesticks, pewter plates, a jug, a sprig of dried herbs
    [-w/2+0.15,w/2-0.15].forEach(x=>{ Cy(0.04,0.06,0.18,8,MAT.brass(),x,1.33,0.64,g); Cy(0.02,0.02,0.1,6,MAT.cream(),x,1.51,0.64,g); flame(x,1.65,0.64,g,an,0.55); });
    [-0.35,0,0.35].forEach((x,i)=>{ const pl=Cy(0.13,0.13,0.02,16,MAT.pewter(),x,1.45,0.55,g); pl.rotation.x=1.35; }); Cy(0.07,0.09,0.2,10,MAT.clay(),0.6,1.33,0.66,g);
    // the fire: logs, flames that dance, embers, a crane and cauldron
    // the fire: a bed of ash and embers, logs crossed on the irons, soft tongues of flame (additive, so they glow), and the warm light on the fireback
    const ash=Cy(0.34,0.38,0.03,16,M(0x5a5450),0,0.08,0.74,g); for(let i=0;i<14;i++){ const a=i*2.39, r=0.06+((i*37)%10)/40; Sp(0.035+((i*13)%5)/200,glow(i%3?0xff5a18:0xffa040),Math.sin(a)*r,0.11,0.74+Math.cos(a)*r*0.6,g,6,4); }
    [[0.4,-0.05,0.1],[-0.4,0.05,0.1],[0,0,0.19]].forEach(([r,dx,y],i)=>{ const l=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.06,0.58,8),M(i===2?0x4a3018:0x5a3a22)); l.rotation.set(0,r,Math.PI/2); l.position.set(dx,y,0.74); g.add(l); });
    const FM=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false});
    const fl=[]; [[-0.14,0.3,0.73,0xff7a20,0.75],[0.13,0.34,0.75,0xff7a20,0.75],[0,0.42,0.74,0xffa030,0.8],[-0.05,0.26,0.71,0xffd060,0.9],[0.07,0.22,0.76,0xfff0a0,0.9]].forEach(([x,h,z,c,o],i)=>{
      const f=new THREE.Mesh(new THREE.ConeGeometry(0.07,1,9,1,true),FM(c,o)); f.geometry.translate(0,0.5,0); const tip=new THREE.Mesh(new THREE.SphereGeometry(0.07,9,6,0,6.3,Math.PI/2,Math.PI/2),f.material); f.add(tip);
      f.scale.set(1.1-i*0.12,h*1.25,0.8); f.position.set(x,0.12,z); f.userData.h=h*1.25; g.add(f); fl.push(f); });   // tongues of flame rising from the embers
    const back=new THREE.Mesh(new THREE.PlaneGeometry(w*0.62,0.9),FM(0xff8a3a,0.22)); back.position.set(0,0.52,0.605); g.add(back);
    an.push(t=>{ fl.forEach((f,i)=>{ f.scale.y=f.userData.h*(1+Math.sin(t*(8+i*2.1)+i)*0.18+Math.sin(t*(15+i))*0.07); f.position.x+=(Math.sin(t*(5+i)+i*3)*0.004); }); back.material.opacity=0.18+Math.sin(t*9)*0.04; });
    const cr=new THREE.Group(); cr.position.set(-w*0.28,0,0.62); g.add(cr); beam(0.04,0.9,0.04,MAT.iron(),0,0.1,0,cr,1); beam(0.5,0.04,0.04,MAT.iron(),0.25,0.9,0,cr,1); Cy(0.006,0.006,0.3,4,MAT.iron(),0.42,0.6,0,cr);
    const pot=new THREE.Mesh(new THREE.SphereGeometry(0.15,12,8,0,6.3,0.5,2.2),MAT.iron()); pot.position.set(0.42,0.55,0); cr.add(pot);
    // fire irons and a log basket beside
    const fi=new THREE.Group(); fi.position.set(w/2+0.05,0,0.7); g.add(fi); [-0.05,0,0.05].forEach((x,i)=>beam(0.02,0.7,0.02,MAT.iron(),x,0,0,fi,1));
    const lb=new THREE.Group(); lb.position.set(-w/2-0.05,0,0.75); g.add(lb); Cy(0.2,0.18,0.25,10,MAT.rush(),0,0,0,lb); for(let i=0;i<4;i++){ const l=Cy(0.05,0.05,0.4,6,M(0x6a4428),(i%2-0.5)*0.12,0.3,(i>1?0.05:-0.05),lb); l.rotation.z=Math.PI/2; }
    const L=new THREE.PointLight(0xffa050,0.95,8,1.5); L.position.set(0,0.7,1.2); g.add(L); an.push(t=>{ L.intensity=0.85+Math.sin(t*9)*0.1+Math.sin(t*14.3)*0.07; }); return g; }
  function kegsWall(p,o){ const g=G(p,0,0,0,false); beam(o.w,0.1,0.5,MAT.oakD(),o.cx,1.05,1.3,g,1); for(let i=0;i<o.w;i++) cask(p,o.x+i+0.5,1.3,1.15/K(),Math.PI/2);
    // hops hung along the wall over them
    for(let i=0;i<o.w*3;i++){ const x=o.x+0.2+i*0.33; Sp(0.06,MAT.leaf(),x,2.05+Math.sin(i*1.7)*0.06,1.12,g,6,4); } beam(o.w,0.04,0.04,MAT.frame(),o.cx,2.1,1.1,g,1); return g; }
  function clock2(p,o){ const g=G(p,o.cx,1.05,0); box(0.5,1.9,0.3,MAT.oakD(),0,0,0,g,1); box(0.42,0.4,0.02,MAT.oak(),0,0.5,0.16,g,0.8); const f=new THREE.Mesh(new THREE.CircleGeometry(0.17,18),MAT.cream()); f.position.set(0,1.5,0.16); g.add(f);
    const pd=new THREE.Group(); pd.position.set(0,1.2,0.12); g.add(pd); Cy(0.008,0.008,0.4,4,MAT.brass(),0,-0.4,0,pd); Cy(0.06,0.06,0.02,12,MAT.brass(),0,-0.42,0,pd).rotation.x=Math.PI/2; o.lv.anim.push(t=>{ pd.rotation.z=Math.sin(t*3.1)*0.25; }); return g; }
  // the store's display tables: baskets of apples, loaves, crocks, cheeses, laid out on a cloth
  function display(p,o){ const g=table(p,o), w=Math.max(o.w,o.h)-0.12, top=0.69; box(w*0.7,0.01,0.5,MAT.cream(),0,top,0,g);
    const goods=[x=>{ const b=Cy(0.17,0.13,0.12,12,MAT.rush(),x,top,0,g); for(let i=0;i<7;i++) Sp(0.06,i%3?M(0xc0392e):M(0x8ab04a),x-0.09+(i%4)*0.06,top+0.13,(i>3?0.05:-0.04),g,6,5); },
      x=>{ box(0.42,0.03,0.26,MAT.oakD(),x,top,0,g,0.6); for(let i=0;i<3;i++){ const l=Sp(0.09,M(0xc8843a),x-0.12+i*0.12,top+0.07,0,g,10,7); l.scale.set(1.5,0.7,0.9); } },
      x=>{ for(let i=0;i<4;i++) Cy(0.055,0.07,0.15+(i%2)*0.06,10,M([0xb86a4a,0x6a8ab8,0xe8dcc8,0x8a5a3a][i]),x-0.18+i*0.12,top,0.02*(i%2),g); },
      x=>{ for(let i=0;i<3;i++) Cy(0.11,0.11,0.07,14,M(0xf0d070),x-0.12+i*0.13,top+(i===2?0.07:0),i===2?0:0.05,g); }];
    const k=Math.floor(o.cx*3); goods[k%4](-w*0.25); goods[(k+1)%4](w*0.25); return g; }
  const O={display,table,btable:table,chair,armchair:wingChair,booth:settle,bar,counter,barrel:(p,o)=>barrel(p,o),
    kegs2:(p,o)=>{ for(let i=0;i<o.w;i++) cask(p,o.x+i+0.5,o.cz,0,0); },
    crates:(p,o)=>{ for(let i=0;i<o.w;i++) crate(p,o.x+i+0.5,o.cz,i%2?[0xc8302a,0x8ab040]:[0xd8a040,0xc87a2a]); }, crate:(p,o)=>crate(p,o.cx,o.cz),
    sacks:(p,o)=>{ for(let i=0;i<o.w;i++) sack(p,o.x+i+0.5,o.cz,[0xe8d8a8,0xc8a050,0x8a5a3a][i%3]); },
    plant, hearthrug:rug, runner, hallrunner:runner, bed, chest, wash, wheel, sconces, shelf:shelfUnit };
  const WALL={window:window2, hearth:hearth2, kegs:kegsWall, clock:clock2, goods:wallShelf};
  // ── last of all: the life of the place ──
  const o2=spec=>spec.pal||{};
  function after(lv,spec){ try{ cur=styleOf(spec); const R=lv.room, an=lv.anim, W=lv.W, H=lv.H, deco=G(R,0,0,0,false), dk=MAT.frame();
    // hung from the joists, by the village: dried herbs and garlic, nets and floats, pine boughs and cones, strings of red
    // peppers, iron lamps, little banners, or the marsh's lanterns
    const hang=cur.hang;
    for(let i=0;i<Math.round(W*0.8);i++){ const x=1.6+((i*7.3)%(W-3.2)), z=1.6+((i*3.7)%(H-3.2)); if(!lv.canMove(x,z,x,z)) continue; const g=new THREE.Group(); g.position.set(x,WALL_H-0.12,z); deco.add(g);
      Cy(0.004,0.004,0.2,3,M(0x6a5a3a),0,-0.2,0,g);
      if(hang==='nets'){ const n=box(0.5,0.4,0.01,M(0x8a7a5a),0,-0.62,0,g); n.material=new THREE.MeshLambertMaterial({color:0x8a7a5a,transparent:true,opacity:0.55}); [-0.2,0.2].forEach(a=>Sp(0.05,M(i%2?0xd83a2a:0xe8d8a8),a,-0.66,0.01,g,8,6)); }
      else if(hang==='pine'){ for(let k=0;k<4;k++){ const c=new THREE.Mesh(new THREE.ConeGeometry(0.04,0.11,7),M(0x6a4428)); c.position.set((k-1.5)*0.05,-0.3-(k%2)*0.06,0); c.rotation.x=Math.PI; g.add(c); } const b=box(0.36,0.03,0.12,MAT.leafD(),0,-0.22,0,g); b.rotation.z=0.2; }
      else if(hang==='chili'){ for(let k=0;k<7;k++){ const c=new THREE.Mesh(new THREE.ConeGeometry(0.025,0.08,6),M(k%3?0xc8281e:0xe0601e)); c.position.set(Math.sin(k)*0.02,-0.26-k*0.06,0); c.rotation.x=Math.PI; g.add(c); } }
      else if(hang==='iron'&&i%2===0){ Cy(0.07,0.05,0.12,6,MAT.iron(),0,-0.42,0,g); Sp(0.04,glow(0xffb050),0,-0.44,0,g,6,4); }
      else if(hang==='banners'){ const b=box(0.26,0.42,0.01,M(i%2?(o2(spec).accent||0x2f4a8f):(o2(spec).trim||0xe8c766)),0,-0.62,0,g); }
      else if(hang==='lanterns'&&i%2===0){ Cy(0.06,0.06,0.14,6,M(0x2a2624),0,-0.45,0,g); Sp(0.045,glow(0x9ae0c8),0,-0.42,0,g,6,4); }
      else { for(let k=0;k<5;k++){ const s=Sp(0.05,i%3?MAT.leafD():M(0xd0bc94),(k-2)*0.025,-0.3-Math.abs(k-2)*0.03,0,g,6,4); s.scale.y=1.8; } } }
    // on the tables: mugs, a candle in a holder, bread on a board
    ((spec.room&&spec.room.objs)||[]).filter(o=>o[0]==='table'||o[0]==='btable').forEach(([k,x,y,w,h],j)=>{ w=w||1; h=h||1; const cx=x+w/2, cz=y+h/2, top=0.69*K();
      const g=new THREE.Group(); g.position.set(cx,top,cz); deco.add(g); g.scale.setScalar(K());
      Cy(0.04,0.06,0.05,8,MAT.brass(),0,0,0,g); Cy(0.025,0.025,0.12,6,MAT.cream(),0,0.05,0,g); flame(cx,top+0.19*K()+0.02,cz,R,an,0.45);
      if(spec.theme==='inn'){ [[-0.35,0.12],[0.4,-0.1],[0.1,0.18]].slice(0,1+(j%3)).forEach(([a,b])=>Cy(0.055,0.05,0.13,10,j%2?MAT.pewter():MAT.clay(),a*(w>h?1:0.4),0,b*(w>h?0.4:1),g)); }
      else { const bd=box(0.34,0.03,0.22,MAT.oakD(),0.3,0,0.05,g,0.6); const loaf=Sp(0.1,M(0xc8843a),0.3,0.08,0.05,g,10,7); loaf.scale.set(1.4,0.7,0.9); } });
    // the store: a barrel of apples by the counter, brooms, baskets
    if(spec.theme==='shop'){ const P=[[lv.W-3.5,lv.H-2.5],[2.5,lv.H-3.5]]; const sp=typeof lv.spawn==='function'?null:lv.spawn; P.forEach(([x,z],i)=>{ if(lv.canMove(x,z,x,z)&&!(sp&&Math.hypot(sp.x-x,sp.z-z)<3)) barrel(R,{cx:x,cz:z},'apples'); }); }
    // inn life: the patrons sit at the tables with their drink; a girl carries ale between them
    if(spec.theme==='inn'&&!spec.floor){ const chairs=((spec.room&&spec.room.objs)||[]).filter(o=>o[0]==='chair').map(([k,x,y])=>({x:x+0.5,z:y+0.5})), tabs=((spec.room&&spec.room.objs)||[]).filter(o=>o[0]==='table'||o[0]==='btable').map(([k,x,y,w,h])=>({x:x+(w||1)/2,z:y+(h||1)/2,w:w||1,h:h||1}));
      lv._tabs=tabs; const used=new Set(); lv.folk.filter(f=>/Patron|Stranger|Traveller|Pilgrim/i.test(f.who||'')).forEach(f=>{ let best=-1,bd=9; chairs.forEach((c,i)=>{ if(used.has(i)) return; const d=Math.hypot(c.x-f.x,c.z-f.z); if(d<bd){ bd=d; best=i; } }); if(best<0) return; used.add(best); const c=chairs[best];
        let t=null,td=9; tabs.forEach(q=>{ const d=Math.hypot(q.x-c.x,q.z-c.z); if(d<td){ td=d; t=q; } }); f.x=c.x; f.z=c.z; f.rest=t?faceTo(c.x,c.z,t.x,t.z):0; f.g.position.set(f.x,0.02,f.z); f.g.rotation.y=f.rest; f.sit=true; f.still=true; f.near=30; f.lookAbout=0.5; f.breathe=true; });
      if(tabs.length&&typeof addPerson==='function'){ const bar=((spec.room&&spec.room.objs)||[]).find(o=>o[0]==='bar'); const home={x:bar?bar[1]+bar[3]/2:W/2,z:bar?bar[2]+1.6:3};
        const sg=addPerson(lv,R,'vill',home.x,home.z,0,'Serving Girl',['Ale, cider, or the stew? The stew\'s lamb tonight — Mother\'s own.','Mind the step by the hearth, sir. Everyone trips on it once.','Busy night! Half the town\'s come in out of the cold.'],{outfit:'peasantF',rest:Math.PI});
        sg.still=true; sg.near=30; sg.breathe=true; sg.lookAbout=0.4; sg.idle='clasped'; const tray=new THREE.Group(); sg.g.add(tray); tray.position.set(0.22,0.95,0.18); box(0.3,0.02,0.22,MAT.oakD(),0,0,0,tray,0.6); Cy(0.04,0.035,0.09,8,MAT.pewter(),-0.06,0.02,0,tray); Cy(0.04,0.035,0.09,8,MAT.clay(),0.07,0.02,0.03,tray);
        // a walk between the bar and the tables, along open floor (a little grid search), a pause at each
        const free=(x,z)=>lv.canMove(x,z,x,z); const stops=[home].concat(tabs.map(t=>{ for(const [dx,dz] of [[0,1.1],[0,-1.1],[1.2,0],[-1.2,0]]) if(free(t.x+dx,t.z+dz)) return {x:t.x+dx,z:t.z+dz,face:faceTo(t.x+dx,t.z+dz,t.x,t.z)}; return null; }).filter(Boolean));
        const route=(a,b)=>{ const k=(x,z)=>Math.floor(x)+','+Math.floor(z), Q=[[Math.floor(a.x),Math.floor(a.z)]], prev={}; prev[k(a.x,a.z)]=null; const goal=k(b.x,b.z);
          while(Q.length){ const [x,z]=Q.shift(); if(x+','+z===goal) break; for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, nz=z+dz, kk=nx+','+nz; if(kk in prev||!free(nx+0.5,nz+0.5)) continue; prev[kk]=x+','+z; Q.push([nx,nz]); } }
          if(!(goal in prev)) return [b]; const out=[]; let c=goal; while(c){ const [x,z]=c.split(',').map(Number); out.unshift({x:x+0.5,z:z+0.5}); c=prev[c]; } out.shift(); out[out.length-1]={x:b.x,z:b.z}; return out; };
        let si=0, path=[], wait=4, dest=stops[0]; an.push((t,dt)=>{ dt=Math.min(dt||0.016,0.1); if(ENGINE.talking&&ENGINE.talking()===sg){ sg.walking=false; return; }
          if(path.length){ const q=path[0], dx=q.x-sg.x, dz=q.z-sg.z, d=Math.hypot(dx,dz), sp=1.05*dt; if(d<=sp){ sg.x=q.x; sg.z=q.z; path.shift(); if(!path.length){ sg.walking=false; wait=3+((si*1.7)%3); if(dest.face!==undefined) sg.rest=dest.face; } }
            else { sg.x+=dx/d*sp; sg.z+=dz/d*sp; const want=Math.atan2(dx,dz); let df=want-sg.rest; df=Math.atan2(Math.sin(df),Math.cos(df)); sg.rest+=df*Math.min(1,dt*8); sg.walking=true; }
            sg.g.position.set(sg.x,0,sg.z); sg.g.rotation.y=sg.rest; return; }
          wait-=dt; if(wait>0) return; si=(si+1+Math.floor((t*3)%2))%stops.length; dest=stops[si]; path=route({x:sg.x,z:sg.z},dest); }); } }
    // a notice board by the door with the village's news
    mergeByMat(deco); }catch(e){ console.warn('[tavern]',e); } }
  // V299: the village homes too (gridRoom): the same shell and furniture in the village's look
  const home=spec=>{ const ok=!!(spec&&spec.theme==='home'&&typeof PKIT!=='undefined'&&!window.NO_TAVERN&&!/^in:home_(house|barn)|robby/i.test(spec.id||'')); if(ok) cur=styleOf(spec); return ok; };
  const KIT={G,MAT,M,T,box,beam,K,barrel,cask,crate,sack,table,counter,bar,plant,hex,mute};
  return {on,home,shell,O,WALL,after,KIT};
})();
