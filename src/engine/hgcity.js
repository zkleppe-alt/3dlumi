// ════════════════════════════════════════════════════════════════
//  HELLGATE ON ITS OWN MAP (V393) — the fallen citadel behind its outer gate, as Stormgate is behind its Harbour Gate.
//  The seven circles are kept as they are (engine/hellgate.js draws and peoples them), and the city grows:
//   • the Great Causeway: from a new outer gatehouse the paved processional road runs north to the Great Gate between the
//     fallen kings' statues and the violet braziers (gold once Abaddon falls), banners torn on their poles
//   • the Outer Quarter: under the first wall, either side of the causeway, the outcasts' town — shanties and tents, salvage,
//     cookfires, a rag-market and its stalls, a well, the ruined fronts of the old outer houses, and the folk who live there
//   • the summit: the citadel's top cut back into the mountain — a forecourt, the throne hall's great door carved into the
//     cliff at its head between two colossal kings, the Court of the Fallen Kings on the west and, in its own walled court on
//     the east, the Desecrated Cathedral, grander than it was
//  It's built as a second realm from the realm's own data (same tiles, same coordinates, everything outside cut to sea), so
//  every door, ladder, bridge, vault and crypt in Hellgate is exactly where it was and works as it did.
//  HGCITY.on() · HGCITY.patch(WD) (both maps, before the realm is built) · HGCITY.build(WD, opts) → the level
//  HGCITY.inCity(x,z) · HGCITY.facade(lv) · HGCITY.GATE (the outer gate, in the realm)
// ════════════════════════════════════════════════════════════════
const HGCITY=(function(){
  const DEFAULT=true, REG=[596,24,748,136];
  const on=()=>{ try{ const q=location.search; if(/[?&]hellgate=0\b/.test(q)) return false; if(/[?&]hellgate\b/.test(q)) return true; const v=localStorage.getItem('klk3d_hellgate'); if(v==='1') return true; if(v==='0') return false; }catch(e){} return DEFAULT; };
  const QX0=628, QX1=690, QY0=95, QY1=122, GX0=656, GX1=660, CW0=655, CW1=661;   // the outer quarter, its gate, the causeway
  const CX=658, CY=50, KY=0.85;
  const inRings=(x,z)=>z>=44&&Math.hypot(x-CX,(z-CY)/KY)<=53;
  const inCity=(x,z)=>inRings(x,z)||(x>=QX0&&x<=QX1+1&&z>=QY0-1&&z<QY1+1)||(x>=634&&x<=683&&z>=31&&z<=46);
  const GATE={x:(GX0+GX1+1)/2,z:QY1+1.5};   // in the realm, just outside the outer gate
  const KEEP={x:653,y:31,w:11,h:6,door:{x:658,y:36}}, CATHB={x:668,y:36,w:11,h:8,door:{x:673,y:43}};

  function patch(WD){ if(!WD||!WD.raw||WD._hgcity) return; WD._hgcity=1; (WD.aprons||(WD.aprons=[])).push([648,123,670,138]);   /* V395: the ground before the outer gate kept level (a crag stood in front of it) */ const W=WD.W, H=WD.H, N=W*H, bin=atob(WD.raw), A=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) A[i]=bin.charCodeAt(i);
    const T=(x,y)=>A[y*W+x], E=(x,y)=>A[N+y*W+x]&15;
    const put=(x,y,t,e,walk)=>{ if(x<0||y<0||x>=W||y>=H) return; const k=y*W+x; A[k]=t; A[N+k]=(e&15)|((walk?1:0)<<4); };
    const rect=(x0,y0,x1,y1,t,e,walk)=>{ for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++) put(x,y,t,e,walk); };
    const D=WD.decor, V=WD.villagers, SG=WD.signs=WD.signs||{};
    const dec=(x,y,kind,w,solid)=>{ D.push({x,y,kind,w:w||1}); if(solid!==false) for(let j=0;j<(w||1);j++) for(let i=0;i<(w||1);i++) A[N+(y+j)*W+x+i]&=15; };
    // ── the Outer Quarter and the Great Causeway (all on the low ground, e0) ──
    rect(QX0,QY0,QX1,QY1,0,0,true);
    for(let y=QY0;y<=QY1+1;y++){ put(QX0-1,y,5,0,false); put(QX1+1,y,5,0,false); }
    for(let x=QX0-1;x<=QX1+1;x++) if(x<GX0||x>GX1) put(x,QY1+1,5,0,false);
    for(let x=GX0;x<=GX1;x++){ put(x,QY1+1,8,0,true); }
    rect(CW0,QY0,CW1,QY1,6,0,true);                                         // the causeway, paved
    for(let y=QY0+1;y<=QY1;y++){ if(y%7===3) continue; put(CW0-1,y,80,0,false); put(CW1+1,y,80,0,false); }   // its balustrades, open to the quarter every few paces
    // the outer gate's own little square, the road on beyond it
    rect(GX0-2,QY1+2,GX1+2,QY1+4,2,0,true);
    // statues of the old kings along the causeway (some fallen), braziers between them, torn banners
    for(let y=QY0+3;y<=QY1-2;y+=5){ dec(CW0,y,y%2?'brokenPillar':'cap_statue'); dec(CW1,y,y%2?'cap_statue':'brokenPillar'); dec(CW0,y+2,'emberPit',1,true); dec(CW1,y+2,'emberPit',1,true); }
    // the quarter: shanty clusters of tents and salvage, cookfires, the rag-market, the old houses' ruined fronts, a well
    const CL=[[632,98],[641,104],[633,112],[645,116],[668,99],[678,106],[670,114],[684,116],[684,99]];
    CL.forEach(([x,y],i)=>{ dec(x,y,'tent',2); dec(x+3,y,'tent',2); dec(x+1,y+3,'campfire'); dec(x+4,y+3,i%2?'crate':'barrel'); dec(x-1,y+2,i%3?'logpile':'barrel'); });
    [[646,98],[651,98],[646,108],[651,111]].forEach(([x,y],i)=>dec(x,y,'marketStall'));
    [[648,101],[648,105]].forEach(([x,y])=>dec(x,y,'awning',1,false));
    for(let x=QX0+1;x<QX1;x+=4) if(x<CW0-3||x>CW1+3) dec(x,QY0,'ruinfront');
    dec(663,110,'hsWell'); dec(652,119,'charredTree'); dec(667,120,'charredTree'); dec(637,120,'deadTree');
    [[654,QY1],[662,QY1],[654,QY0+1],[662,QY0+1]].forEach(([x,y])=>dec(x,y,'lantern',1,false));
    SG[(GX0-2)+','+(QY1+3)]='HELLGATE\nThe Great Causeway, to the Great Gate.\n“Lift up your heads, O ye gates.” — Psalm 24:7'; put(GX0-2,QY1+3,16,0,false);
    SG['647,103']='THE RAG-MARKET\nSalvage, cloth and charms.\nNo questions asked; none answered.'; put(647,103,16,0,false);
    SG['663,96']='THE OUTER QUARTER\nWhere the city’s outcasts live, under the first wall.'; put(663,96,16,0,false);
    // its people: the outcasts (they change once Abaddon falls)
    const OC=[[636,101,'peasant','A ragged man',['Keep walking, knight. Nothing here worth taking. We took it already.'],['They’re roofing the shanties with real slate now. Slate! From the citadel.']],
      [643,106,'peasantF','A scavenger',['Every stone in the outer houses is somebody’s. I just borrow them.'],['I’m a mason now, they tell me. I was always a mason. I just didn’t have anything to build.']],
      [649,99,'merchant','The rag-merchant',['Rags, rope, a good knife with only a little rust. Coin or barter.'],['Business is good! People buy things now that they mean to keep.']],
      [637,115,'child','An outcast child',['Are you here to fight the thing on the top? Everyone says it can’t be fought.'],['You did it! You fought the thing on the top! Can I hold your sword? Just the end?']],
      [647,118,'pilgrimF','A widow',['My husband went up the stair to the citadel and didn’t come down. I wait at the bottom of it every day.'],['I went up to the cathedral yesterday. The whole way up. I lit a candle for him, and then I wasn’t waiting any more.']],
      [670,103,'vill','A hooded woman',['Don’t look at the braziers too long. The light gets in you.'],['The braziers burn gold now. You can warm your hands at them.']],
      [681,110,'farmer','An old soldier',['I held the Great Gate thirty years ago. We lost it on a Tuesday. I remember because it was raining.'],['I walked up to the Great Gate this morning and put my hand on it. Thirty years. It felt like coming home.']],
      [676,118,'peasant','A gravedigger',['More of us go up to the ossuary than come back from the market.'],['I dig gardens now. Same spade.']],
      [688,103,'child','A thin boy',['Got any bread? No? Got any stories, then?'],['The brothers give out bread at the cathedral now. And stories!']],
      [665,117,'pilgrim','A preacher of the outcasts',['“The light shineth in darkness; and the darkness comprehended it not.” I say it every night, and every night it is still true.'],['“The darkness is past, and the true light now shineth.” I have waited my whole life to preach that verse.']]];
    OC.forEach(([x,y,o,name,lines,after])=>V.push({x,y,outfit:o,name,lines,after}));
    V.push({x:655,y:QY1-1,outfit:'soldier',name:'A watchman at the outer gate',lines:['The Great Causeway. The kings walked it to be crowned, once. Now the outcasts sell rags along it.','Mind the braziers — that light isn’t fire.'],after:['The braziers burn clean now. They say the King himself will walk the causeway at Easter.']});
    // ── the summit, cut back into the mountain: the forecourt, the throne hall's door in the cliff, the cathedral's court ──
    const ZE=13;
    rect(634,36,682,44,6,ZE,true);
    rect(652,45,664,45,6,ZE,true);
    // the old keep and cathedral leave the summit's top: their ground becomes the summit's own floor
    WD.buildings.forEach(b=>{ if(b.id!=='hg_keep'&&b.id!=='hg_chapel') return; for(let y=b.y;y<b.y+b.h;y++) for(let x=b.x;x<b.x+b.w;x++){ if(E(x,y)>=12) put(x,y,6,ZE,true); } });
    const keep=WD.buildings.find(b=>b.id==='hg_keep'), cath=WD.buildings.find(b=>b.id==='hg_chapel');
    if(keep){ Object.assign(keep,{x:KEEP.x,y:KEEP.y,w:KEEP.w,h:KEEP.h,door:Object.assign({},KEEP.door),noDraw:true,carved:true}); rect(KEEP.x,KEEP.y,KEEP.x+KEEP.w-1,KEEP.y+KEEP.h-1,5,ZE,false); put(KEEP.door.x,KEEP.door.y,9,ZE,true); }
    if(cath){ Object.assign(cath,{x:CATHB.x,y:CATHB.y,w:CATHB.w,h:CATHB.h,door:Object.assign({},CATHB.door),noDraw:true,grand:true}); rect(CATHB.x,CATHB.y,CATHB.x+CATHB.w-1,CATHB.y+CATHB.h-1,5,ZE,false); put(CATHB.door.x,CATHB.door.y,9,ZE,true); }
    // the cathedral's court: a low wall round it, open on the forecourt
    for(let y=36;y<=44;y++){ if(y<41||y>43) put(666,y,80,ZE,false); put(681,y,80,ZE,false); }
    // the Court of the Fallen Kings (west): their statues in two rows, some toppled; the forecourt's braziers and dead trees
    for(let x=637;x<=649;x+=3){ dec(x,37,x%2?'brokenPillar':'cap_statue'); dec(x,43,x%2?'cap_statue':'brokenPillar'); }
    [[652,38],[664,38],[652,43],[664,43]].forEach(([x,y])=>dec(x,y,'emberPit',1,true));
    [[669,44],[679,44],[667,37]].forEach(([x,y])=>dec(x,y,'charredTree'));
    SG['651,40']='THE CITADEL\nAbaddon’s Throne — the old kings’ hall, cut into the mountain.\nThe cathedral stands in its own court to the east.'; put(651,40,16,ZE,false);
    let s=''; const CH=0x8000; for(let i=0;i<A.length;i+=CH) s+=String.fromCharCode.apply(null,A.subarray(i,i+CH)); WD.raw=btoa(s); }

  // the throne hall's front, carved into the cliff: a great arched doorway, pilasters, a frieze and a carved crown, two
  // colossal kings with their swords grounded; a violet glow in the doorway while Abaddon holds it, gold daylight after
  function facade(lv){ const k=lv._buildings&&lv._buildings.find(b=>b.id==='hg_keep'); if(!k) return null;
    const cx=k.door.x+0.5, fz=k.y+k.h, y0=lv.ground(cx,fz+0.6), g=new THREE.Group(); g.position.set(cx,y0,fz); lv.scene.add(g); g.name='throne-facade';
    const R1=0x6e6a62, R2=0x5a564f, R3=0x7e7a70, DK=0x141218;
    const bx=(w,h,d,c,x,y,z)=>B(w,h,d,softMat(c),x,y,z,g);
    bx(12,9.5,1.6,R2,0,0,-1.2); bx(10.6,0.5,0.4,R3,0,7.6,-0.3); bx(11.2,0.35,0.5,R1,0,8.1,-0.3);
    for(const x of [-4.4,-2.6,2.6,4.4]){ bx(0.7,7.4,0.5,R3,x,0.2,-0.3); bx(0.9,0.3,0.6,R1,x,7.4,-0.3); bx(0.9,0.25,0.6,R1,x,0,-0.3); }
    bx(3.4,5.0,0.4,DK,0,0,-0.35); const ar=new THREE.Mesh(new THREE.CylinderGeometry(1.7,1.7,0.4,16,1,false,0,Math.PI),softMat(DK)); ar.rotation.z=Math.PI/2; ar.rotation.y=Math.PI/2; ar.position.set(0,5.0,-0.35); g.add(ar);
    const arch=new THREE.Mesh(new THREE.TorusGeometry(1.85,0.22,6,16,Math.PI),softMat(R3)); arch.position.set(0,5.0,-0.2); g.add(arch);
    bx(1.2,0.5,0.3,R3,0,7.0,-0.2); [-0.5,0,0.5].forEach((x,i)=>Co(0.14,0.45+(i===1?0.2:0),5,softMat(R3),x,7.5,-0.2,g));   // the carved crown
    for(let i=0;i<4;i++) bx(4.6-i*0.4,0.18,0.7-i*0.12,R1,0,-0.0+i*0.18,0.3+i*0.12);   // the steps
    [-1,1].forEach(sd=>{ const s=group(sd*6.3,0,0.2,g); bx(1.8,0.8,1.8,R1,sd*6.3,0,0.2); const body=Cy(0.55,0.8,4.6,8,softMat(R3),0,0.8,0,s); Sp(0.42,softMat(R3),0,5.8,0,s,8,6); Co(0.46,0.5,6,softMat(R1),0,6.15,0,s);
      const sw=B(0.18,3.6,0.1,softMat(R1),0,0.8,0.62,s); B(1.0,0.12,0.14,softMat(R1),0,4.2,0.62,s); });
    const glowV=new THREE.Mesh(new THREE.PlaneGeometry(3.1,6.2),new THREE.MeshBasicMaterial({color:0xb86aff,transparent:true,opacity:0.35,depthWrite:false})); glowV.position.set(0,3.1,-0.1); g.add(glowV);
    shade(g); lv.anim.push(t=>{ const won=!!(GAME.S&&GAME.S.abaddonWon); glowV.material.color.setHex(won?0xfff2c8:0xb86aff); glowV.material.opacity=won?0.5:0.28+Math.sin(t*1.7)*0.08; });
    const cb0=lv.camBlock; lv.camBlock=(x,z,y)=>{ if(z<fz-0.2&&z>fz-3&&Math.abs(x-cx)<6.5&&y<y0+9.5) return true; return cb0?cb0(x,z,y):false; };
    return g; }

  // THE DESECRATED CATHEDRAL, grand: a tall gothic nave with buttresses and pointed windows, its roof fallen in to bare
  //  ribs, a rose window over the west door, a broken spire; the stone sooted dark. (hellgate.js lights it once Abaddon falls.)
  function cathedral(lv){ const b=lv._buildings&&lv._buildings.find(q=>q.id==='hg_chapel'); if(!b) return null;
    const cx=b.x+b.w/2, cz=b.y+b.h/2, y0=lv.ground(b.door.x+0.5,b.y+b.h+0.6), g=new THREE.Group(); g.position.set(cx,y0,cz); lv.scene.add(g); g.name='hg-cathedral';
    const ST=0x5a5650, SD=0x46423d, SL=0x6e6a62, GL=0x2a2236, w=b.w-0.6, d=b.h-0.6, H=6.2;
    const bx=(W2,h,D2,c,x,y,z)=>B(W2,h,D2,softMat(c),x,y,z,g);
    bx(w,0.4,d,SD,0,0,0);                                          // the plinth
    [-1,1].forEach(sd=>bx(0.5,H,d,ST,sd*(w/2-0.25),0.4,0));        // the side walls
    bx(w,H,0.5,ST,0,0.4,-d/2+0.25); bx(w,H+1.2,0.5,ST,0,0.4,d/2-0.25);   // the east wall, and the taller west front
    for(let i=0;i<4;i++){ const z=-d/2+1.2+i*(d-2.4)/3; [-1,1].forEach(sd=>{ bx(0.7,H*0.8,0.6,SD,sd*(w/2+0.25),0.4,z); bx(0.1,2.4,0.7,GL,sd*(w/2-0.02),2.0,z+0.9); }); }   // buttresses, lancet windows
    const pts=new THREE.Shape(); pts.moveTo(-w/2,0); pts.lineTo(w/2,0); pts.lineTo(0,2.6); pts.closePath(); const gb=new THREE.Mesh(new THREE.ExtrudeGeometry(pts,{depth:0.5,bevelEnabled:false}),softMat(ST)); gb.position.set(0,H+1.6,d/2-0.5); g.add(gb);   // the west gable
    const rose=new THREE.Mesh(new THREE.CircleGeometry(1.1,16),new THREE.MeshBasicMaterial({color:0x3a2a5a})); rose.position.set(0,H-0.4,d/2+0.02); g.add(rose); const rr=new THREE.Mesh(new THREE.TorusGeometry(1.15,0.12,6,16),softMat(SL)); rr.position.copy(rose.position); g.add(rr);
    bx(1.8,3.0,0.1,0x0c0a10,0,0.4,d/2+0.01); const da=new THREE.Mesh(new THREE.TorusGeometry(0.95,0.14,6,12,Math.PI),softMat(SL)); da.position.set(0,3.2,d/2+0.05); g.add(da);
    for(let i=0;i<7;i++){ const z=-d/2+0.8+i*(d-1.6)/6, rib=new THREE.Mesh(new THREE.TorusGeometry(w/2-0.3,0.12,5,12,Math.PI),softMat(SD)); rib.position.set(0,H+0.3,z); g.add(rib); if(i%3===1) rib.rotation.z=0.25; }   // the bare roof ribs
    const sp=group(-w/2+1.0,0,-d/2+1.0,g); B(1.8,H+4,1.8,softMat(ST),0,0.4,0,sp); B(2.0,0.3,2.0,softMat(SL),0,H+4.4,0,sp); const cone=Co(1.0,3.2,4,softMat(SD),0,H+4.7,0,sp); cone.rotation.y=Math.PI/4; cone.scale.y=0.7; B(0.1,1.6,0.1,softMat(SD),0.3,H+6.5,0,sp).rotation.z=0.5;   // the broken spire
    shade(g); const cb0=lv.camBlock; lv.camBlock=(x,z,y)=>{ if(Math.abs(x-cx)<w/2+0.4&&Math.abs(z-cz)<d/2+0.4&&y<y0+H+2) return true; return cb0?cb0(x,z,y):false; };
    return g; }

  // the level: the realm's own data with everything outside Hellgate cut to the sea
  function build(WD,opts){ const W=WD.W, H=WD.H, N=W*H, bin=atob(WD.raw), A=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) A[i]=bin.charCodeAt(i);
    const inR=(x,y)=>x>=REG[0]&&x<=REG[2]&&y>=REG[1]&&y<=REG[3];
    for(let y=0;y<H;y++) for(let x=0;x<W;x++){ if(inR(x,y)) continue; const k=y*W+x; A[k]=3; A[N+k]=0; }
    let s=''; const CH=0x8000; for(let i=0;i<A.length;i+=CH) s+=String.fromCharCode.apply(null,A.subarray(i,i+CH));
    const D=Object.assign({},WD,{raw:btoa(s),buildings:WD.buildings.filter(b=>inR(b.x,b.y)).map(b=>Object.assign({},b,{noDraw:!!(b.carved||b.grand)})),decor:WD.decor.filter(d=>inR(d.x,d.y)),
      villagers:(WD._hgVillagers||WD.villagers).filter(v=>inR(v.x,v.y)),signs:Object.fromEntries(Object.entries(WD.signs||{}).filter(([k])=>{ const [x,y]=k.split(',').map(Number); return inR(x,y); })),
      treetops:WD.treetops?{rect:WD.treetops.rect,bridges:(WD.treetops.bridges||[]).filter(b=>b.a&&inR(b.a[0],b.a[1])),decks:[],ladders:[],climbs:[],stairs:[],pools:[],giants:[],shade:[]}:WD.treetops});
    const lv=buildWorld(D,Object.assign({},opts,{id:'hellgate',name:'Hellgate'}));
    lv.speed=5.0; lv.D=D; return lv; }
  return {on,patch,build,facade,cathedral,inCity,inRings,GATE,REG,QY1,KEEP,CATHB};
})();
