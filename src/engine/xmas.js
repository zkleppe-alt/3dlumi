// ════════════════════════════════════════════════════════════════
//  XMAS (V312) — Christmas in Luminar, on the real calendar. Zak's choices: Advent to Epiphany; the villages decorated; a
//  nativity by the chapels; on Christmas Eve a candlelight service; gifts for the villagers; a Christmas-morning surprise.
//   · The season: from the first Sunday of Advent (the fourth Sunday before Christmas) through Epiphany, 6 January — read
//     from the computer's own date (window.XMAS_DATE or ?xmas=YYYY-MM-DD overrides it, for testing).
//   · Every village door (homes, shops, inns) wears an evergreen wreath with a red bow and a swag of greenery; each village
//     (and the Homestead's yard) has a Christmas tree near its middle — tiers of fir, red and gold baubles, a garland of little
//     lights that shine after dark, a star on top, parcels at its foot — and beside it the gift-maker's table.
//   · By every chapel that's been cleansed, a carved stable scene: the manger and the Child, Mary kneeling, Joseph with his
//     staff, the ox and the donkey, a shepherd with a lamb, a lantern, and the star over it (lit at night). "Look": Luke 2.
//   · Christmas Eve (24 December), from the evening: the villagers gather at the stable with candles; "Attend" — the
//     brother reads Luke 2, and everyone sings Silent Night (the minstrels' synth; the words shown).
//   · Gifts: the gift-maker by each tree sells little wrapped gifts (5 for 10g). Carrying one, a villager you haven't given
//     one to this Christmas shows "🎁 Give"; they're glad of it. Nothing comes back but their thanks.
//   · The farmhouse hall has its own tree all season; from Christmas morning there are parcels under it — "Open your gifts":
//     letters from the family, Christmas cake, and a tree of your own for the yard.
//    XMAS.on() · XMAS.eve() · XMAS.day() · XMAS.attach(world) (cities/luminar.js)
// ════════════════════════════════════════════════════════════════
const XMAS=(()=>{
  const S=()=>GAME.S, E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function today(){ try{ const q=(window.XMAS_DATE)||(new URLSearchParams(location.search).get('xmas')); if(q){ const d=new Date(q+'T12:00:00'); if(!isNaN(d)) return d; } }catch(e){} return new Date(); }
  function adventStart(y){ const c=new Date(y,11,25), dw=c.getDay(), fourth=25-(dw===0?7:dw); return new Date(y,11,fourth-21); }
  function on(){ const d=today(), y=d.getFullYear(); if(d.getMonth()===0&&d.getDate()<=6) return true; return d.getMonth()>=10&&d>=adventStart(y); }
  const eve=()=>{ const d=today(); return d.getMonth()===11&&d.getDate()===24; };
  const day=()=>{ const d=today(); return d.getMonth()===11&&d.getDate()>=25||d.getMonth()===0&&d.getDate()<=6; };
  const year=()=>{ const d=today(); return d.getMonth()===0?d.getFullYear()-1:d.getFullYear(); };
  const st=()=>{ const s=S(); s.xmas=s.xmas||{}; const y=year(); if(s.xmas.y!==y){ s.xmas={y,gifts:0,given:{},svc:0,opened:0}; } return s.xmas; };
  const M=c=>typeof mt==='function'?mt(c):new THREE.MeshLambertMaterial({color:c});

  // ── the carol: Silent Night (Gruber 1818; words Mohr, tr. Young 1859) for the minstrels' band ──
  function carol(){ if(typeof MINSTRELS!=='undefined'&&MINSTRELS.SONGS&&!MINSTRELS.SONGS.some(s=>s.name==='Silent Night')){
    MINSTRELS.SONGS.push({ name:'Silent Night', tempo:66, bar:3, pick:0, key:'C', notes:[
      ['G4',1.5],['A4',.5],['G4',1],['E4',3],['G4',1.5],['A4',.5],['G4',1],['E4',3],['D5',2],['D5',1],['B4',3],['C5',2],['C5',1],['G4',3],
      ['A4',2],['A4',1],['C5',1.5],['B4',.5],['A4',1],['G4',1.5],['A4',.5],['G4',1],['E4',3],['A4',2],['A4',1],['C5',1.5],['B4',.5],['A4',1],['G4',1.5],['A4',.5],['G4',1],['E4',3],
      ['D5',2],['D5',1],['F5',1.5],['D5',.5],['B4',1],['C5',3],['E5',3],['C5',1.5],['G4',.5],['E4',1],['G4',1.5],['F4',.5],['D4',1],['C4',3],[null,3]],
      chords:['C','C','C','C','G','G','C','C','F','F','C','C','F','F','C','C','G','G','C','C','C','G','C','C'] }); }
    if(typeof INNLIFE!=='undefined'&&INNLIFE.WORDS) INNLIFE.WORDS['Silent Night']=WORDS; }
  const WORDS=[['Silent night, holy night,','All is calm, all is bright','Round yon Virgin Mother and Child.','Holy Infant so tender and mild,','Sleep in heavenly peace,','Sleep in heavenly peace.'],
    ['Silent night, holy night,','Shepherds quake at the sight;','Glories stream from heaven afar,','Heav’nly hosts sing Alleluia!','Christ the Saviour is born,','Christ the Saviour is born!']];
  // ── the season's cake, from the family ──
  if(typeof SYS!=='undefined'&&SYS.POTIONS&&!SYS.POTIONS.xmasCake) SYS.POTIONS.xmasCake={name:'Mother’s Christmas Cake',emoji:'🎂',heal:60,note:'+60 HP · rich with fruit, and made with love'};

  // ═══ THE PIECES ═══
  // a Christmas tree (also a Homestead decoration: DECOR_KINDS.xmasTree)
  function tree(g,an,h){ h=h||2.6; const fir=[0x2a5a32,0x336a3a,0x2e6236], lights=[];
    Cy(0.09,0.12,0.35,7,0x5a3a22,0,0,0,g); Cy(0.32,0.28,0.3,10,0x8a3a2a,0,0,0,g);
    const tiers=4; for(let i=0;i<tiers;i++){ const r=(0.95-i*0.2)*h/2.6, y=0.3+i*h*0.2, ch=h*0.36; const c=Co(r,ch,10,fir[i%3],0,y,0,g); c.castShadow=true;
      const n=7-i; for(let k=0;k<n;k++){ const a=k/n*Math.PI*2+i*0.7, rr=r*0.82, yy=y+ch*0.18; Sp(0.055*h/2.6,[0xc8302a,0xe0b040,0x3a6ac0,0xc8302a][(k+i)%4],Math.sin(a)*rr,yy,Math.cos(a)*rr,g,8,6); }
      for(let k=0;k<10;k++){ const a=k/10*Math.PI*2+i*1.3, rr=r*(0.55+0.3*((k%3)/2)), yy=y+ch*(0.25+0.45*((k%3)/2)); const l=new THREE.Mesh(new THREE.SphereGeometry(0.028*h/2.6,5,4),M(0x3a3420)); l.position.set(Math.sin(a)*rr,yy,Math.cos(a)*rr); g.add(l); lights.push(l); } }
    // the star
    const sh=new THREE.Shape(); for(let i=0;i<10;i++){ const a=i/10*Math.PI*2, r=i%2?0.07:0.17; i?sh.lineTo(Math.sin(a)*r,Math.cos(a)*r):sh.moveTo(Math.sin(a)*r,Math.cos(a)*r); } sh.closePath();
    const star=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:0.04,bevelEnabled:false}),glow(0xffd84a)); star.position.set(0,0.3+(tiers-1)*h*0.2+h*0.36+0.12,-0.02); star.scale.setScalar(h/2.6); g.add(star);
    // parcels at its foot
    [[0.42,0.2,0xc8302a,0xe0b040],[-0.38,0.3,0x2e6a3a,0xf0e0c0],[0.15,-0.42,0x3a5aa8,0xe0b040],[-0.2,-0.35,0xe0b040,0xc8302a]].forEach(([x,z,c,r],i)=>{ const s=0.18+((i*7)%3)*0.04; const p=group(x,0,z,g); p.rotation.y=i*0.7; B(s,s*0.8,s,c,0,0,0,p); B(s+0.01,s*0.8+0.01,0.03,r,0,0,0,p); B(0.03,s*0.8+0.01,s+0.01,r,0,0,0,p); });
    const LIT=[glow(0xffd27a),glow(0xff7060),glow(0x8ac8ff),glow(0x9ae890)], DARK=M(0x3a3420); let was=null;
    an.push(t=>{ const f=((S().dayFrac||0.5)%1+1)%1, night=f>0.76||f<0.27; if(night){ lights.forEach((l,i)=>{ l.material=(Math.sin(t*1.5+i*1.7)>-0.4)?LIT[i%4]:DARK; }); was=true; } else if(was!==false){ lights.forEach((l,i)=>{ l.material=LIT[i%4]; }); was=false; } star.rotation.y=Math.sin(t*0.6)*0.3; });
    return g; }
  if(typeof DECOR_KINDS!=='undefined'&&!DECOR_KINDS.xmasTree) DECOR_KINDS.xmasTree=(d,g,anim)=>{ g.position.x+=0.5; g.position.z+=0.5; tree(g,anim||[],2.3); };
  if(typeof PASTIME_DATA!=='undefined'&&PASTIME_DATA.trade&&PASTIME_DATA.trade.decor) PASTIME_DATA.trade.decor.xm_tree={name:'Christmas Tree',emoji:'🎄',kind:'xmasTree',w:1};
  // a wreath with a red bow, and a swag of greenery over the door
  const WREATH=(()=>{ let geo=null; return ()=>geo||(geo=new THREE.TorusGeometry(0.15,0.055,6,16)); })();
  function wreath(par,x,y,z,ry){ const g=group(x,y,z,par); g.rotation.y=ry; const w=new THREE.Mesh(WREATH(),M(0x2a5a30)); g.add(w);
    for(let i=0;i<6;i++){ const a=i/6*Math.PI*2; Sp(0.022,i%2?0xc8302a:0xe0b040,Math.cos(a)*0.15,Math.sin(a)*0.15,0.04,g,5,4); }
    const bw=group(0,-0.15,0.05,g); [-1,1].forEach(s=>{ const l=Co(0.05,0.1,4,0xb82020,s*0.05,-0.05,0,bw); l.rotation.z=s*Math.PI/2; }); Sp(0.025,0xb82020,0,0,0,bw,6,5);
    return g; }
  function swag(par,x,y,z,ry,w){ const g=group(x,y,z,par); g.rotation.y=ry; const pts=[]; for(let i=0;i<=8;i++){ const k=i/8; pts.push(new THREE.Vector3(-w/2+w*k,-Math.sin(k*Math.PI)*0.12,0)); }
    const tube=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),12,0.045,5,false),M(0x2e6234)); g.add(tube); [-w/2,w/2].forEach(px=>{ Sp(0.035,0xc8302a,px,0,0.03,g,6,5); }); return g; }
  // the carved stable scene
  function nativity(par,an){ const g=group(0,0,0,par), wood=0x6a4a2a, dk=0x4a3218, thatch=0xb89850;
    [[-1.15,-0.6],[1.15,-0.6],[-1.15,0.55],[1.15,0.55]].forEach(([x,z])=>Cy(0.06,0.07,1.7,6,wood,x,0,z,g));
    B(2.5,1.6,0.06,0x7a5a36,0,0,-0.62,g); for(let i=0;i<5;i++) B(0.03,1.6,0.07,dk,-1.0+i*0.5,0,-0.6,g);
    const roof=B(2.7,0.12,1.6,thatch,0,1.7,-0.05,g); roof.rotation.x=0.28; B(2.7,0.08,0.1,0x8a6a3a,0,1.85,-0.62,g);
    const floor=new THREE.Mesh(new THREE.CircleGeometry(1.3,16),M(0xc8a860)); floor.rotation.x=-Math.PI/2; floor.position.set(0,0.02,0); floor.scale.y=0.55; g.add(floor);
    // the manger and the Child
    const mg=group(0,0,-0.1,g); [[-0.28,1],[0.28,-1]].forEach(([x,s])=>{ const l=B(0.04,0.42,0.04,wood,x,0,0.12,mg); l.rotation.x=0.35; const l2=B(0.04,0.42,0.04,wood,x,0,-0.12,mg); l2.rotation.x=-0.35; });
    B(0.62,0.16,0.3,wood,0,0.32,0,mg); B(0.58,0.06,0.26,0xd8c070,0,0.45,0,mg); const babe=group(0,0.52,0,mg); const sw=Cy(0.07,0.06,0.26,10,0xf4ecd8,0,0,0,babe); sw.rotation.z=Math.PI/2; sw.position.set(0,0,0); Sp(0.055,0xe8c8a0,0.15,0.0,0,babe,10,8);
    const halo=new THREE.Mesh(new THREE.TorusGeometry(0.07,0.008,4,16),glow(0xffd84a)); halo.position.set(0.17,0.04,-0.02); halo.rotation.y=Math.PI/2; babe.add(halo);
    // figures, carved and painted: Mary kneeling (blue), Joseph standing (brown, a staff), a shepherd with a lamb
    const figure=(x,z,ry,robe,mantle,h,kneel)=>{ const f=group(x,0,z,g); f.rotation.y=ry; const L=new THREE.LatheGeometry([[0,0],[0.2,0],[0.18,h*0.35],[0.14,h*0.7],[0.08,h*0.78],[0,h*0.8]].map(([a,b])=>new THREE.Vector2(a,b)),12);
      const body=new THREE.Mesh(L,M(robe)); f.add(body); if(kneel) body.scale.y=0.72; const hh=kneel?h*0.6:h*0.85; Sp(0.09,0xe0bc90,0,hh,0.01,f,10,8); const hood=Sp(0.11,mantle,0,hh+0.02,-0.03,f,10,8); hood.scale.set(1,1.05,1); hood.material=M(mantle);
      const face=Sp(0.085,0xe0bc90,0,hh-0.005,0.035,f,10,8); return f; };
    const mary=figure(-0.55,0.05,0.5,0x3a5aa8,0x6a8ad0,1.0,true); [-1,1].forEach(s=>{ const a=Cy(0.03,0.03,0.22,5,0x3a5aa8,s*0.05,0.48,0.12,mary); a.rotation.x=-1.1; });
    const jos=figure(0.6,0.12,-0.55,0x7a5a3a,0x9a7a4a,1.2,false); const staff=Cy(0.02,0.02,1.3,5,0x5a3a20,0.2,0,0.08,jos); const crook=new THREE.Mesh(new THREE.TorusGeometry(0.06,0.015,4,10,Math.PI),M(0x5a3a20)); crook.position.set(0.26,1.3,0.08); jos.add(crook);
    const shep=figure(1.0,0.75,-0.9,0x8a7a5a,0x6a5a3a,1.05,false); const lamb=group(0.0,0.62,0.16,shep); const lb=Sp(0.1,0xf4f0e8,0,0,0,lamb,8,6); lb.scale.set(1.4,0.9,0.9); Sp(0.05,0x3a3030,0.13,0.02,0,lamb,6,5);
    // the ox and the donkey, lying in the straw
    const ox=group(-0.75,0,-0.4,g); ox.rotation.y=0.3; const ob=Sp(0.32,0x8a5a3a,0,0.25,0,ox,10,8); ob.scale.set(1.5,0.8,0.9); const oh=B(0.22,0.24,0.28,0x7a4a2a,0.45,0.28,0,ox); [-1,1].forEach(s=>{ const hn=Co(0.025,0.16,5,0xe8dcc0,0.47,0.52,s*0.12,ox); hn.rotation.x=s*0.6; });
    const dn=group(0.8,0,-0.42,g); dn.rotation.y=-0.4; const db=Sp(0.26,0x8a8a8a,0,0.22,0,dn,10,8); db.scale.set(1.5,0.8,0.85); B(0.16,0.2,0.24,0x7a7a7a,-0.38,0.28,0,dn); [-1,1].forEach(s=>{ const e=Co(0.035,0.22,5,0x7a7a7a,-0.4,0.5,s*0.07,dn); e.rotation.x=s*0.25; });
    // the lantern and the star
    const ln=group(0,1.35,0.4,g); B(0.12,0.16,0.12,0x2a2018,0,0,0,ln); const lf=B(0.08,0.11,0.08,glow(0xffc870),0,0.025,0,ln); const pl=new THREE.PointLight(0xffb060,0,4.5,1.8); pl.position.set(0,1.3,0.5); g.add(pl);
    const sh=new THREE.Shape(); for(let i=0;i<16;i++){ const a=i/16*Math.PI*2, r=i%2?0.07:(i%4===0?0.3:0.16); i?sh.lineTo(Math.sin(a)*r,Math.cos(a)*r):sh.moveTo(Math.sin(a)*r,Math.cos(a)*r); } sh.closePath();
    const star=new THREE.Mesh(new THREE.ShapeGeometry(sh),glow(0xfff0b0)); star.position.set(0,2.6,0.1); g.add(star); const DIM=M(0xb8a878);
    an.push(t=>{ const f=((S().dayFrac||0.5)%1+1)%1, night=f>0.76||f<0.27; star.material=night?glow(0xfff0b0):DIM; lf.material=night?glow(0xffc870):M(0x8a7a50); pl.intensity=night?1.1+Math.sin(t*9)*0.08:0; star.rotation.z=Math.sin(t*0.4)*0.05; });
    return g; }

  // ═══ IN THE WORLD ═══
  let W=null, DD=null;   /* V391: one set of trees and stables per map (the realm's, and Stormgate's own) — swapped in by each map's tick */
  const TOWNS=['Hearthvale','Ironhold','Saltmere','Thornwood','Dusthaven','Crystalpeak','Ashfield','Stormgate','Shadowmere','Homestead'];
  function townOf(x,z,D){ let best=null,bd=1e9; (D.towns||[]).forEach(t=>{ const d=Math.hypot(t[1]-x,t[2]-z); if(d<bd){ bd=d; best=t[0]; } }); return bd<46?best:null; }
  function openAt(cx,cz,r,avoid){ for(let dz=-Math.ceil(r);dz<=Math.ceil(r);dz++) for(let dx=-Math.ceil(r);dx<=Math.ceil(r);dx++){ if(dx*dx+dz*dz>r*r+0.5) continue; if(!W.walkTile(Math.floor(cx+dx),Math.floor(cz+dz))) return false; }
    return !avoid.some(a=>Math.hypot(a.x-cx,a.z-cz)<a.r); }
  function near(tx,tz,r,avoid,maxD){ for(let d=0;d<=(maxD||22);d++){ const n=Math.max(1,Math.round(d*6.3)); for(let k=0;k<n;k++){ const a=k/n*Math.PI*2, cx=Math.floor(tx+Math.cos(a)*d)+0.5, cz=Math.floor(tz+Math.sin(a)*d)+0.5; if(openAt(cx,cz,r,avoid)) return {x:cx,z:cz}; } } return null; }
  let built=false, root=null, nat=[], trees=[], gath=[];
  function build(){ const D=DD||WORLD_DATA, capOff=!DD&&W&&W.capOn; root=group(0,0,0,W.scene); const an=W.anim; built=true;
    const doors=[], avoid=[];
    // wreaths and swags on every village door
    D.buildings.forEach(b=>{ if(b.deck||b.cave||b.inca||/hg_|sg_keep|sg_cathedral|home_barn/.test(b.id)||capOff&&/^sg_/.test(b.id)) return; const tn=townOf(b.x+b.w/2,b.y+b.h/2,D); if(!tn||tn==='Hellgate') return;
      let d; try{ d=W.doorAt(b); }catch(e){ return; } const ox=-d.auto[0], oz=-d.auto[1], wx=d.x-ox*0.33, wz=d.z-oz*0.33, gy=W.ground(d.sx,d.sz), ry=Math.atan2(ox,oz); doors.push({x:d.sx,z:d.sz,r:2.2}); avoid.push({x:d.sx,z:d.sz,r:2.0});
      if(b.style==='chapel') return; wreath(root,wx+ox*0.03,gy+1.38,wz+oz*0.03,ry); swag(root,wx+ox*0.05,gy+1.6,wz+oz*0.05,ry,0.95); });
    if(typeof MARKET!=='undefined') MARKET.MK.forEach(m=>avoid.push({x:m.x,z:m.z,r:m.r+1.6}));
    (D.decor||[]).forEach(d=>avoid.push({x:d.x+0.5,z:d.y+0.5,r:1.0}));
    // a tree in each village, the gift-maker beside it
    (D.towns||[]).forEach(t=>{ if(!TOWNS.includes(t[0])||capOff&&t[0]==='Stormgate') return; const p=near(t[1],t[2],1.6,avoid,24); if(!p) return; avoid.push({x:p.x,z:p.z,r:3}); const g=group(p.x,W.ground(p.x,p.z),p.z,root); tree(g,an,t[0]==='Homestead'?2.4:2.8); trees.push({town:t[0],x:p.x,z:p.z});
      if(t[0]==='Homestead') return;
      const tx=p.x+1.4, tz=p.z+0.2, tb=group(tx,W.ground(tx,tz),tz,root); B(0.7,0.04,0.4,0x6a4426,0,0.42,0,tb); [[-0.3,-0.15],[0.3,-0.15],[-0.3,0.15],[0.3,0.15]].forEach(([x,z])=>B(0.04,0.42,0.04,0x4a3018,x,0,z,tb));
      [[-0.2,0xc8302a],[0,0x2e6a3a],[0.2,0x3a5aa8]].forEach(([x,c])=>{ B(0.12,0.1,0.12,c,x,0.46,0,tb); B(0.13,0.105,0.02,0xe0b040,x,0.46,0,tb); });
      W.spots.push({x:tx,z:tz+0.7,r:1.0,label:'Gifts',who:'The gift-maker’s table',hide:()=>!on(),action:giftTable}); });
    // the stable scenes by the cleansed chapels
    D.buildings.forEach(b=>{ if(b.style!=='chapel'&&b.id!=='sg_cathedral'||capOff&&b.id==='sg_cathedral') return; const ti=D.chapelTown&&D.chapelTown[b.id]; if(ti===undefined||ti>8) return;
      let d; try{ d=W.doorAt(b); }catch(e){ return; } const ox=-d.auto[0], oz=-d.auto[1], sx=-oz, sz=ox; let at=null;
      for(const side of [1,-1]) for(const k of [3.0,3.6,4.2,2.6]){ const x=d.sx+sx*side*k+ox*0.6, z=d.sz+sz*side*k+oz*0.6; if(openAt(x,z,1.3,[])){ at={x,z}; break; } } if(!at) for(const k of [3,4]){ const x=d.sx+ox*k, z=d.sz+oz*k; if(openAt(x,z,1.3,[])){ at={x,z}; break; } }
      if(!at) return; const g=group(at.x,W.ground(at.x,at.z),at.z,root); g.rotation.y=Math.atan2(ox,oz); nativity(g,an); g.scale.setScalar(0.85);
      const N={b,ti,x:at.x,z:at.z,g,fx:ox,fz:oz}; nat.push(N);
      W.spots.push({x:at.x+ox*1.5,z:at.z+oz*1.5,r:1.4,label:'Look',who:'The stable',hide:()=>!N.g.visible||(eve()&&evening()),action:()=>ENGINE.speak('The stable',['“And she brought forth her firstborn son, and wrapped him in swaddling clothes, and laid him in a manger; because there was no room for them in the inn.”','— Luke 2:7','Someone has laid fresh straw, and a sprig of holly at the Child’s feet.'])});
      W.spots.push({x:at.x+ox*1.9,z:at.z+oz*1.9,r:1.6,label:'Attend',who:'The Christmas Eve service',hide:()=>!N.g.visible||!(eve()&&evening()),action:()=>service(N)}); });
    tick(true); }
  const evening=()=>{ const f=((S().dayFrac||0.5)%1+1)%1; return f>=0.72||f<0.08; };
  const cleansed=ti=>ti<(S().chapels||0);
  function tick(force){ const want=on(); if(!want){ if(root) root.visible=false; return; } if(!built) build(); root.visible=true;
    nat.forEach(N=>{ N.g.visible=cleansed(N.ti); });
    // Christmas Eve: the gathering with candles at each lit stable
    const gather=eve()&&evening(); nat.forEach(N=>{ const want=gather&&N.g.visible&&Math.hypot(ENGINE.P.x-N.x,ENGINE.P.z-N.z)<60; if(want&&!N.crowd) crowd(N); else if(!want&&N.crowd) uncrowd(N); });
    giftLabels(); }
  // ── the Christmas Eve gathering and service ──
  function crowd(N){ N.crowd=[]; const n=9, lk=['peasantF','farmer','peasant','pilgrimF','child','smithF','fisher','monk','child'];
    for(let i=0;i<n;i++){ const a=(i/(n-1)-0.5)*2.2, r=2.6+(i%2)*0.6, x=N.x+N.fx*r*Math.cos(a)-N.fz*r*Math.sin(a), z=N.z+N.fz*r*Math.cos(a)+N.fx*r*Math.sin(a);
      try{ const f=addPerson(W,W.scene,lk[i],x,z,W.ground(x,z)+0.02,i===4||i===8?'A child':'A villager',[['Peace to you, Sir Knight.','Shh — the brother’s about to read.','I come every year. I’ll come every year as long as I live.','Look at the star over the stable…'][i%4]],{rest:Math.atan2(N.x-x,N.z-z)});
        f.still=true; f.near=40; f.breathe=true; f.xmasCrowd=true; const c=new THREE.Group(); const cd=Cy(0.012,0.012,0.08,5,0xf4ecd8,0,0,0,c); const fl=Co(0.012,0.035,4,glow(0xffd27a),0,0.08,0,c); f.candle=c; W.scene.add(c); N.crowd.push(f); }catch(e){} }
    try{ const p={x:N.x+N.fx*1.2+N.fz*1.0,z:N.z+N.fz*1.2-N.fx*1.0}; const b=addPerson(W,W.scene,'monk',p.x,p.z,W.ground(p.x,p.z)+0.02,'Brother Anselm',['Come in close, all of you — and you, Sir Knight. Tonight we keep the old watch.'],{rest:Math.atan2(N.fx,N.fz)}); b.still=true; b.near=40; N.crowd.push(b); N.brother=b; }catch(e){} }
  function uncrowd(N){ (N.crowd||[]).forEach(f=>{ const i=W.folk.indexOf(f); if(i>=0) W.folk.splice(i,1); if(f.candle) W.scene.remove(f.candle); if(typeof folkSleep==='function') try{ folkSleep(f); }catch(e){} if(f.g&&f.g.parent) f.g.parent.remove(f.g); }); N.crowd=null; N.brother=null; }
  // candles held at the chest, flickering, follow their bearers
  function candles(t){ nat.forEach(N=>(N.crowd||[]).forEach((f,i)=>{ if(!f.candle||!f.g) return; const ry=f.g.rotation.y; f.candle.position.set(f.x+Math.sin(ry)*0.18,(f.g.position.y||0)+0.72,f.z+Math.cos(ry)*0.18); f.candle.children[1].scale.y=1+Math.sin(t*11+i)*0.3; })); }
  let cap=null; function caption(t){ if(!cap){ cap=document.createElement('div'); cap.style.cssText='position:fixed;left:50%;bottom:16%;transform:translateX(-50%);z-index:40;pointer-events:none;font:italic 20px Georgia,serif;color:#fff6e0;text-shadow:0 2px 6px #000,0 0 2px #000;text-align:center;transition:opacity .4s;max-width:90vw'; document.body.appendChild(cap); } cap.textContent=t; cap.style.opacity=t?'1':'0'; }
  let svcOn=null;
  function service(N){ if(svcOn) return; const X=st(); svcOn=N;
    const LUKE=['“And there were in the same country shepherds abiding in the field, keeping watch over their flock by night.”','“And, lo, the angel of the Lord came upon them, and the glory of the Lord shone round about them: and they were sore afraid.”',
      '“And the angel said unto them, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people.”','“For unto you is born this day in the city of David a Saviour, which is Christ the Lord.”',
      '“And suddenly there was with the angel a multitude of the heavenly host praising God, and saying, Glory to God in the highest, and on earth peace, good will toward men.”','— Luke 2:8–11, 13–14','Let us sing.'];
    ENGINE.speak('Brother Anselm',LUKE,N.brother||null,()=>{ const i=MINSTRELS.SONGS.findIndex(s=>s.name==='Silent Night'); W.bardAt={x:N.x,z:N.z}; if(i<0||!MINSTRELS.request(i,W)){ caption(''); svcOn=null; done(N); return; }
      const t0=performance.now(); const iv=setInterval(()=>{ const R=MINSTRELS.req, b=MINSTRELS.beat(); if(!R||R.done||R.lv!==W||performance.now()-t0>240000){ clearInterval(iv); caption(''); svcOn=null; done(N); return; }
        if(b!=null){ const S0=MINSTRELS.SONGS[R.i], total=S0.notes.reduce((a,n)=>a+n[1],0), lines=WORDS[R.passN?1:0], per=total/lines.length, k=Math.min(lines.length-1,Math.max(0,Math.floor(b/per))); caption(b>=0&&b<total+1?lines[k]:''); }
        (N.crowd||[]).forEach(f=>{ if(f._sw) return; f._sw=1; const p0=f.pose; f.pose=(r,t)=>{ if(p0) p0(r,t); const B=MINSTRELS.beat(); if(B==null) return; r.torso.rotation.z+=Math.sin(B*Math.PI/3*2)*0.06; }; }); },250); }); }
  function done(N){ const X=st(); (N.crowd||[]).forEach(f=>{ delete f._sw; });
    if(!X.svc){ X.svc=1; try{ JOURNAL.write('Christmas Eve at '+(SYS.TOWN_DATA[N.ti]&&SYS.TOWN_DATA[N.ti].name||'the chapel')+'. The whole village stood at the stable with candles while Brother Anselm read from Luke, and we sang Silent Night under the star. For one night there was nothing to fight — only peace, and a Child in the straw.',{place:'Christmas Eve'}); }catch(e){} GAME.save&&GAME.save(); }
    UI.toast('✨ “Glory to God in the highest, and on earth peace, good will toward men.”',3600); }
  // ── gifts for the villagers ──
  function giftTable(){ const X=st(), s=S(); UI.sheet({title:'🎁 The gift-maker’s table',html:`<p class="gm-intro">Little things, wrapped in brown paper and red thread: a carved wooden star, a pot of honey, mittens, a tin whistle, sugared plums. “For giving, sir — that’s the best of Christmas.” <b style="color:var(--gold)">You have ${s.gold}g · ${X.gifts} gift${X.gifts===1?'':'s'} to give.</b></p>`
      +`<button class="gm-item" data-act="5"><span>🎁 Five wrapped gifts — <b style="color:var(--gold)">10g</b></span><i>buy</i></button><button class="gm-item" data-act="15"><span>🎁 Fifteen wrapped gifts — <b style="color:var(--gold)">25g</b></span><i>buy</i></button><p class="gm-hint">Give them to the villagers: anyone you haven’t given one to this Christmas shows 🎁 Give while you carry some.</p>`,
      act:a=>{ const n=+a, c=n===5?10:25; if(s.gold<c){ UI.toast('Not enough gold.',1400); return; } s.gold-=c; X.gifts+=n; GAME.changed&&GAME.changed(); GAME.save&&GAME.save(); UI.close(); UI.toast('🎁 '+n+' wrapped gifts, tied with red thread.',1800); }}); }
  const GIFTS=['a carved wooden star','a pot of honey','a pair of red mittens','a tin whistle','a bag of sugared plums','a little brass bell','a beeswax candle','a wooden horse on wheels'];
  const THANKS={child:['For ME? Oh — oh, thank you, Sir Knight! I’m going to show everyone!','You remembered me! Nobody ever gives knights anything, so I’ll make you something too. Wait and see.'],
    guard:['On duty, and a knight brings me a gift. That’s a first. Thank you, sir — truly.','I’ll keep it in my pack all winter. Merry Christmas, Sir Knight.'],
    any:['Oh, you shouldn’t have! …I’m glad you did. Merry Christmas, and God bless you.','A gift? From you? Well — come in out of the cold next time you pass, and have something warm.','I haven’t been given a gift since my husband passed. Thank you. You don’t know what it means.','Bless you, sir. “Every good gift is from above” — and some come by way of a knight.','Ha! Merry Christmas to you! My little ones will want to know all about the knight who stops to give gifts.','That’s kind. That’s very kind. I’ll put it on the mantel where we can all see it.']};
  const hh=s=>{ let h=0; for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))|0; return Math.abs(h); };
  function giftLabels(){ const X=on()?st():null, P=ENGINE.P; if(!W||ENGINE.level!==W) return;
    W.folk.forEach(f=>{ if(f.xmasCrowd) return; const plain=f.town&&!f.quest&&!f.sideq&&!f.market&&(!f.action||f._xmA)&&!f.mute;
      const want=X&&plain&&X.gifts>0&&!X.given[f.key||f.who]&&Math.hypot(f.x-P.x,f.z-P.z)<14;
      if(want&&!f._xmA){ f._xmA=1; f._xmL=f.label; f.label='🎁 Give'; f.action=()=>give(f); }
      else if(!want&&f._xmA){ delete f._xmA; f.label=f._xmL; delete f._xmL; delete f.action; } }); }
  function give(f){ const X=st(); if(X.gifts<=0) return; X.gifts--; X.given[f.key||f.who]=1; const k=f.key||f.who, gift=GIFTS[hh(k)%GIFTS.length];
    const pool=/child|boy|girl|pip|little/i.test((f.look||'')+' '+(f.who||''))?THANKS.child:/guard|watch|soldier/i.test(f.who||'')?THANKS.guard:THANKS.any;
    delete f._xmA; f.label=f._xmL; delete f._xmL; delete f.action; GAME.save&&GAME.save();
    ENGINE.speak(f.who,['🎁 You give '+gift+'.',pool[hh(k+'t')%pool.length]],f); }
  // ── the farmhouse hall: a tree all season; parcels under it from Christmas morning ──
  function hall(lv){ try{ if(!on()) return; const an=lv.anim; let at=null; const ok=(x,z)=>[[0,0],[0.45,0],[-0.45,0],[0,0.45],[0,-0.45]].every(([a,b])=>lv.canMove&&lv.canMove(x+a,z+b,x+a,z+b))&&!lv.folk.some(f=>Math.hypot(f.x-x,f.z-z)<0.9)&&!(lv.spots||[]).some(s=>!/^(Upstairs|Leave)$/.test(s.who)&&Math.hypot(s.x-x,s.z-z)<0.55)&&!(lv.spots||[]).some(s=>/^(Upstairs|Leave)$/.test(s.who)&&Math.hypot(s.x-x,s.z-z)<2.2);
      const W0=lv.W||14, H0=lv.H||9; for(let r=0;r<16&&!at;r++) for(let z=1.5;z<H0-1&&!at;z+=0.5) for(let x=1.5;x<W0-1&&!at;x+=0.5){ if(Math.abs(Math.hypot(x-W0*0.75,z-H0*0.35)-r)>0.5) continue; if(ok(x,z)) at={x,z}; }
      if(!at){ console.warn('[xmas] no room for the hall tree'); return; } const g=group(at.x,0,at.z,lv.scene); tree(g,an,1.65);
      lv.spots.push({x:at.x,z:at.z+0.9,r:1.1,label:'Open',who:'Your Christmas gifts',hide:()=>!day()||st().opened,action:openGifts});
      lv.spots.push({x:at.x+0.9,z:at.z,r:0.9,label:'Look',who:'The Christmas tree',hide:()=>day()&&!st().opened,action:()=>ENGINE.speak('The Christmas tree',[day()?'The tree, and the empty paper on the floor beneath it. The twins won’t let anyone sweep it up.':'Mother’s tree, hung with the same baubles as every year since you were small. Someone has put your old wooden knight at the very top, under the star.'])}); }catch(e){ console.warn('[xmas hall]',e); } }
  function openGifts(){ const X=st(); if(X.opened) return; X.opened=1; const s=S(); s.inventory.xmasCake=(s.inventory.xmasCake||0)+3; s.homesteadDecor=s.homesteadDecor||{inv:{},placed:[]}; s.homesteadDecor.inv=s.homesteadDecor.inv||{}; s.homesteadDecor.inv.xm_tree=(s.homesteadDecor.inv.xm_tree||0)+1;
    const wed=!!s.homecoming; const L=['Under the tree, in brown paper and string, with your name in Mother’s hand on every one.',
      '🎂 From Mother: three of her Christmas cakes, wrapped in cloth. “For the road. Eat them slowly — I know you won’t.”',
      '🎄 From Father: a little fir in a tub, already hung with carved stars. “For the yard. A house should have a tree a man can see from the road.” (Place it from ☰ Home.)',
      '✏️ From the twins: a drawing of you on a horse fighting something enormous. You are much taller than the horse. Underneath, in big letters: OUR KNIGHT.',
      '📜 From Grandfather Tobias, a letter: “Your father once asked me what a knight is for. I told him: to keep the door, so that others can keep Christmas. You have kept it. Come and sit by my fire before the New Year.”'];
    if(wed) L.push('📖 From the Princess: a small book of psalms, bound in blue, with a ribbon at the hundred and twenty-first. Inside the cover: “I lift up mine eyes unto the hills — and there you are, coming home. — M.”');
    L.push('Merry Christmas, Sir Knight.');
    try{ JOURNAL.write('Christmas morning at home. Cake from Mother, a tree for the yard from Father, a drawing from the twins, a letter from Grandfather'+(wed?', and a book of psalms from my wife':'')+'. I gave them what I could. It was enough — it was more than enough.',{place:'The Homestead'}); }catch(e){}
    GAME.changed&&GAME.changed(); GAME.save&&GAME.save(); ENGINE.speak('Christmas morning',L); }

  const swapIn=I=>{ W=I.W; DD=I.D; built=I.built; root=I.root; nat=I.nat; trees=I.trees; gath=I.gath; }, swapOut=I=>{ I.built=built; I.root=root; I.nat=nat; I.trees=trees; I.gath=gath; };
  let first=true;
  function attach(w,D){ const I={W:w,D:D||null,built:false,root:null,nat:[],trees:[],gath:[]}; const once=first; first=false; if(once){ W=w; carol(); }
    let acc=0; w.anim.push((t,dt)=>{ if(!GAME.S||ENGINE.level!==w) return; swapIn(I); try{ candles(t); const nw=performance.now(); if(nw-acc>=1000){ acc=nw; tick(); } }catch(e){ console.warn('[xmas]',e); } swapOut(I); });
    if(!once) return;
    // the farmhouse hall: dressed when it's built (its lazy maker wrapped, again if a new game remakes it) or, if it's up already, at once
    setInterval(()=>{ try{ if(!GAME.S||!on()) return; const R=ENGINE.levels&&ENGINE.levels['in:home_house:0']; if(R&&R.lazy&&!R.lazy._xm){ const lz=R.lazy; R.lazy=()=>{ const lv=lz(); if(!lv._xm){ lv._xm=1; hall(lv); } return lv; }; R.lazy._xm=1; }
      const L=ENGINE.level; if(L&&L.id==='in:home_house:0'&&!L._xm){ L._xm=1; hall(L); } }catch(e){} },1000); }
  return {on,eve,day,attach,adventStart,give,service,_tick:tick,get NAT(){ return nat; },get TREES(){ return trees; },openGifts,giftTable};
})();
