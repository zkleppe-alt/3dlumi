// ════════════════════════════════════════════════════════════════
//  BOSSMOVE (V313) — the guardians move like monsters, not like fencers: they take to the air, cling to the walls and scuttle
//  along them, prowl low on all fours, dive at you from on high, and come down hard when you bring them down. Zak: "more
//  dynamic in their movements, much like bosses in Zelda… actually moving or flying or crawling around the map"; reaching
//  one up high: bring it down (an arrow, a parried bolt, the arena's own light), or wait for its dive to bring it to you.
//  One guardian at a time; the first is the Shadow Imp of Hearthvale.
//
//  THE SHADOW IMP (form 0)
//   · on the ground it prowls on all fours, quick and low (bossfight.js still runs its claws, pounce and tail)
//   · every so often it beats its wings and is gone: up in an arc to a wall of the sanctum, where it clings, head turned to
//     you, and scuttles along the stone; from there it spits bolts of shadow at you (three, then four, then five) — roll them,
//     or PARRY one straight back up at it — and flies on to another wall, or DIVES: a red line on the floor fills, and it
//     comes down it claws first and lands right by you, spent and open
//   · up there your sword can't reach it ("Too high"), but: an ARROW (or any shot) that finds it, a parried bolt, or a lit
//     LAMP raised when it hangs near one ("Raise the lamp": the page-lamps of the sanctum flare) — brings it down: it tumbles,
//     hits the floor, and lies there reeling, open to your blade, for a long breath
//   · past two-thirds it takes off more often; past a third it also circles the vault, raining shadow
//
//  THE IRON WRAITH (form 1, V314) — Zak: "haunts the armour"
//   · every so often it sinks into the floor and is gone: a cold ripple and a green glint glide under the flagstones to one
//     of the sanctum's armour stands (one near you), and the stand begins to SHAKE, green fire in its visor
//   · STRIKE that stand (or shoot it) while it shakes and the Wraith is driven out of the iron: thrown down, solid, open
//   · leave it, and a ring of red fills round the stand: it BURSTS out with an iron slam you cannot block — get clear
//   · past two-thirds other stands shake too (only the true one has the green eyes); past a third, two of them
//
//  BOSSMOVE.has(form) · BOSSMOVE.takeoff(d,K,dist) → true if it went up (bossfight.js, when it would pick a move)
//  BOSSMOVE.tick(d,dx,dz,dist,K,F) (bossfight.js, mode 'air') → true when the sortie is over
//  BOSSMOVE.air(d) → it's out of reach up there · BOSSMOVE.down(d,K,how) → bring it down (combat.js: shots; guardians.js: lamps)
// ════════════════════════════════════════════════════════════════
const BOSSMOVE=(function(){
  const PI=Math.PI, now=()=>performance.now();
  const lerp=(a,b,k)=>a+(b-a)*k, ease=k=>k<0.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  const IMP={ perchAlt:2.9, flyApex:4.4, sorties:[0.34,0.5,0.62], bolts:[3,4,5], boltSpeed:0.17, boltDmg:0.75, downT:170 };
  const has=f=>f===0||f===1;
  const WR={ chance:[0.45,0.55,0.65], hold:[118,98,84], tel:46, decoys:[0,1,2], burstR:2.2, burstDmg:1.7, downT:190, cool:7000 };
  const air=d=>!!(d&&d.bm&&d.bm.air);
  // ── the walls: where it can cling (the last floor before the stone, along a ray out from the middle) ──
  function wallPoint(K,cx,cz,ang){ const c=K.A().cfg, W=c.W||20, H=c.H||20; let x=cx, z=cz, lx=cx, lz=cz; for(let r=0;r<Math.max(W,H);r+=0.25){ x=cx+Math.sin(ang)*r; z=cz+Math.cos(ang)*r; if(x<1||z<1||x>W-1||z>H-1||!K.walk(x,z)) break; lx=x; lz=z; }
    const back=0.35; return {x:lx-Math.sin(ang)*back,z:lz-Math.cos(ang)*back,face:ang+PI}; }
  function centre(K){ const c=K.A().cfg; return {x:(c.W||20)/2,z:(c.H||20)/2}; }
  // a perch: a wall away from where it is, not right behind you, often by a lamp
  function choosePerch(d,K){ const C=centre(K), p=K.P(), cands=[]; for(let i=0;i<16;i++){ const a=i/16*PI*2+Math.random()*0.2, w=wallPoint(K,C.x,C.z,a); const dMe=Math.hypot(w.x-d.x,w.z-d.z), dYou=Math.hypot(w.x-p.x,w.z-p.z);
      if(dMe<4||dYou<3.5) continue; let sc=Math.random()*3+Math.min(dYou,9)*0.3; (d.bm.lamps||[]).forEach(L=>{ if(L.lit&&Math.hypot(L.x-w.x,L.z-w.z)<4.5) sc+=1.2; }); cands.push({w,sc}); }
    cands.sort((a,b)=>b.sc-a.sc); return cands.length?cands[0].w:wallPoint(K,C.x,C.z,Math.random()*PI*2); }

  // ── bolts of shadow, spat from on high; roll them, or parry one back up at it ──
  const bolts=[]; let boltGeo=null, boltMat=null, haloMat=null;
  function bolt(d,K,tx,tz,delay){ const c=K.A(); if(!boltGeo){ boltGeo=new THREE.SphereGeometry(0.2,10,8); boltMat=new THREE.MeshBasicMaterial({color:0x2a1040}); haloMat=new THREE.MeshBasicMaterial({color:0xa070ff,transparent:true,opacity:0.45,depthWrite:false,blending:THREE.AdditiveBlending}); }
    const g=new THREE.Group(); g.add(new THREE.Mesh(boltGeo,boltMat)); const h=new THREE.Mesh(boltGeo,haloMat); h.scale.setScalar(1.9); g.add(h); g.visible=false; c.fx.add(g);
    const y0=ENGINE.level.ground(d.x,d.z)+(d.alt||0)+1.9; bolts.push({d,g,x:d.x,z:d.z,y:y0,tx,tz,ty:ENGINE.level.ground(tx,tz)+0.9,delay:delay||0,k:0,T:0,back:false}); }
  function tickBolts(K){ const p=K.P(), pl=K.pl, lv=ENGINE.level;
    for(let i=bolts.length-1;i>=0;i--){ const b=bolts[i]; if(b.delay>0){ b.delay--; if(b.delay===0){ b.x=b.d.x; b.z=b.d.z; b.y=lv.ground(b.d.x,b.d.z)+(b.d.alt||0)+1.9; b.tx=p.x; b.tz=p.z; b.ty=lv.ground(p.x,p.z)+0.9; b.g.visible=true; SFX.play('bossStrike'); b.T=Math.max(16,Math.hypot(b.tx-b.x,b.tz-b.z,b.ty-b.y)/IMP.boltSpeed); } continue; }
      b.k++; const k=b.k/b.T; b.g.children[1].scale.setScalar(1.9+Math.sin(b.k*0.6)*0.3);
      if(!b.back){ const X=lerp(b.x,b.tx,k), Z=lerp(b.z,b.tz,k), Y=lerp(b.y,b.ty,k); b.g.position.set(X,Y,Z);
        if(k>=0.78&&!b.judged&&Math.hypot(p.x-X,p.z-Z)<1.1){ b.judged=true;
          if(K.parryNow()){ b.back=true; b.k=0; b.x=X; b.z=Z; b.y=Y; b.T=Math.max(14,Math.hypot(b.d.x-X,b.d.z-Z)/0.22); K.pop(p.x,lv.ground(p.x,p.z)+2.1,p.z,'Parried — back at it!','#c8a0ff'); K.spirit&&K.spirit(); SFX.play('parry'); continue; }
          if(pl.dashing>0||pl.iframes>0){ if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); }
          else { K.hurt(b.dmg||8); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Shadow!','#c0a0ff'); } }
        if(k>=1){ K.dust(X,Z); b.g.parent&&b.g.parent.remove(b.g); bolts.splice(i,1); } }
      else { const d=b.d, Y1=lv.ground(d.x,d.z)+(d.alt||0)+1.6, X=lerp(b.x,d.x,k), Z=lerp(b.z,d.z,k), Y=lerp(b.y,Y1,k); b.g.position.set(X,Y,Z);
        if(k>=1){ b.g.parent&&b.g.parent.remove(b.g); bolts.splice(i,1); if(d.alive&&air(d)) down(d,K,'bolt'); } } } }
  function clearBolts(){ bolts.forEach(b=>{ b.g.parent&&b.g.parent.remove(b.g); }); bolts.length=0; }

  // ── a sortie: up, to a wall, cling and spit, on or down ──
  let lastK=null;
  function takeoff(d,K,dist){ lastK=K; if(!has(d.bossForm)||d._hold) return false; if(d.bossForm===1) return wSink(d,K); const bm=d.bm||(d.bm={}); const ph=d.bf.ph;
    if((bm.cool||0)>now()) return false; if(Math.random()>IMP.sorties[ph]) return false;
    bm.air=true; bm.st='launch'; bm.t=0; bm.perches=ph>=2?3:ph>=1?2:1+(Math.random()<0.4?1:0); bm.circled=false; d.bf.mode='air'; d.pose='launch'; d.poseK=0; SFX.play('bossTelegraph');
    if(!bm.tip){ bm.tip=true; setTimeout(()=>UI.toast('🦇 It takes to the walls! Your blade can’t reach it up there — shoot it down, parry a bolt back at it, or raise a lamp beside it.',3400),300); }
    return true; }
  function startFlight(d,K,to,alt){ const bm=d.bm; bm.st='fly'; bm.t=0; bm.x0=d.x; bm.z0=d.z; bm.a0=d.alt||0; bm.to=to; bm.aTo=alt; const L=Math.hypot(to.x-d.x,to.z-d.z); bm.T=Math.round(36+L*4); bm.apex=Math.max(alt,bm.a0)+1.2+L*0.08; d.pose='fly'; SFX.play('wingbeat'); }
  function tick(d,dx,dz,dist,K,F){ if(d.bossForm===1) return wTick(d,K,F); const bm=d.bm, p=K.P(), lv=ENGINE.level, ph=d.bf.ph; bm.t++; lastK=K; d.walking=false;
    d.bfOpen=false; d.bfActing=true; d.guardUntil=0;
    if(bm.st==='launch'){ d.poseK=Math.min(1,bm.t/14); if(bm.t===14) K.dust(d.x,d.z); if(bm.t>=16){ if(ph>=2&&!bm.circled&&Math.random()<0.6){ bm.circled=true; startCircle(d,K); } else startFlight(d,K,choosePerch(d,K),IMP.perchAlt); } return false; }
    if(bm.st==='fly'){ const k=Math.min(1,bm.t/bm.T), e=ease(k); d.x=lerp(bm.x0,bm.to.x,e); d.z=lerp(bm.z0,bm.to.z,e);
      const base=lerp(bm.a0,bm.aTo,e); d.alt=base+Math.sin(k*PI)*(bm.apex-Math.max(bm.a0,bm.aTo))*1.0; d.face=Math.atan2(bm.to.x-bm.x0,bm.to.z-bm.z0); d.pose='fly'; d.poseK=k;
      if(bm.t%18===0) SFX.play('wingbeat');
      if(k>=1){ bm.st='cling'; bm.t=0; bm.face=bm.to.face; bm.crawl=(Math.random()<0.5?1:-1); bm.spat=0; bm.hold=Math.round((ph>=2?70:ph>=1?90:110)+Math.random()*40); d.pose='cling'; K.dust(d.x,d.z); } return false; }
    if(bm.st==='cling'){ d.alt=IMP.perchAlt+Math.sin(bm.t*0.08)*0.05; d.face=Math.atan2(p.x-d.x,p.z-d.z); d.pose='cling'; d.poseK=bm.t;
      // it scuttles along the wall, sideways, a little at a time
      const tang=bm.face+PI/2, sx=Math.sin(tang)*bm.crawl*0.03, sz=Math.cos(tang)*bm.crawl*0.03; if(bm.t%60<34){ const nx=d.x+sx, nz=d.z+sz, C=centre(K), w=wallPoint(K,C.x,C.z,Math.atan2(nx-C.x,nz-C.z)); if(Math.hypot(w.x-nx,w.z-nz)<0.9){ d.x=w.x; d.z=w.z; bm.face=w.face; d.crawling=true; } else bm.crawl*=-1; } else d.crawling=false;
      if(bm.t===Math.round(bm.hold*0.35)&&bm.spat<1){ bm.spat++; d.pose='spit'; const n=IMP.bolts[ph]; for(let i=0;i<n;i++) bolt(d,K,p.x,p.z,8+i*14); bolts.forEach(b=>{ if(b.d===d) b.dmg=(6+(d.level||5)*0.9)*IMP.boltDmg; }); SFX.play('bossTelegraph'); }
      if(bm.t>=bm.hold){ bm.perches--; if(bm.perches>0){ startFlight(d,K,choosePerch(d,K),IMP.perchAlt); } else startDive(d,K); } return false; }
    if(bm.st==='circle'){ const C=centre(K), k=bm.t/bm.T, a=bm.a+k*PI*2*1.3; d.x=C.x+Math.sin(a)*bm.r; d.z=C.z+Math.cos(a)*bm.r; d.alt=4.2+Math.sin(k*PI*4)*0.3; d.face=a+PI/2; d.pose='fly'; d.poseK=k;
      if(bm.t%22===0&&bm.t<bm.T-20){ const r=Math.random()*1.6; const a2=Math.random()*PI*2; bolt(d,K,p.x+Math.sin(a2)*r,p.z+Math.cos(a2)*r,1); bolts[bolts.length-1].dmg=(6+(d.level||5)*0.9)*IMP.boltDmg; }
      if(bm.t%18===0) SFX.play('wingbeat');
      if(bm.t>=bm.T){ startFlight(d,K,choosePerch(d,K),IMP.perchAlt); } return false; }
    if(bm.st==='aim'){ const tel=Math.round(40*(ph>=2?0.85:1)), k=Math.min(1,bm.t/tel); d.pose='cling'; d.alt=IMP.perchAlt+0.2*k;
      if(k<0.75){ bm.tx=p.x; bm.tz=p.z; } d.face=Math.atan2(bm.tx-d.x,bm.tz-d.z); const L=Math.hypot(bm.tx-d.x,bm.tz-d.z)+0.6; bm.P.g.scale.set(1,1,L/bm.P.len0); BOSSFIGHT._place(bm.P,d.x,d.z,d.face); BOSSFIGHT._fill(bm.P,k);
      if(bm.t>=tel){ BOSSFIGHT._fire(bm.P); bm.st='dive'; bm.t=0; bm.x0=d.x; bm.z0=d.z; bm.a0=d.alt; bm.hit=false; d.pose='dive'; SFX.play('bossStrike'); } return false; }
    if(bm.st==='dive'){ const N=20, k=Math.min(1,bm.t/N); d.x=lerp(bm.x0,bm.tx,k); d.z=lerp(bm.z0,bm.tz,k); d.alt=bm.a0*(1-k*k); d.pose='dive';
      if(!bm.hit&&k>0.55&&Math.hypot(p.x-d.x,p.z-d.z)<1.2){ bm.hit=true; const pl=K.pl;
        if(pl.dashing>0){ K.pop(p.x,lv.ground(p.x,p.z)+2.1,p.z,'Perfect dodge!','#8affd8'); bm.perfect=true; }
        else if(pl.iframes<=0){ if(K.parryNow()){ K.pop(p.x,lv.ground(p.x,p.z)+2.1,p.z,'Parried!','#ffe27a'); K.spirit&&K.spirit(); SFX.play('parry'); K.shake(0.3); bm.perfect=true; } else { K.hurt((6+(d.level||5)*0.9)*1.5); } } }
      if(k>=1){ K.dust(d.x,d.z); K.shake(0.45); d.alt=0; land(d,K,bm.perfect?150:118,bm.perfect?'Off balance — strike!':'It’s down — strike!'); } return false; }
    if(bm.st==='fall'){ bm.v=(bm.v||0)+0.022; d.alt=Math.max(0,(d.alt||0)-bm.v); d.pose='fall'; d.poseK=bm.t;
      if(d.alt<=0){ K.dust(d.x,d.z); K.shake(0.55); SFX.play('hit'); land(d,K,IMP.downT,'Brought down — strike!'); } return false; }
    return true; }
  function startCircle(d,K){ const bm=d.bm, C=centre(K), c=K.A().cfg; bm.st='circle'; bm.t=0; bm.T=200; bm.r=Math.min((c.W||20),(c.H||20))*0.3; bm.a=Math.atan2(d.x-C.x,d.z-C.z); d.pose='fly'; UI.toast('🌑 It circles the vault, raining shadow!',1600); }
  function startDive(d,K){ const bm=d.bm, p=K.P(); bm.st='aim'; bm.t=0; bm.tx=p.x; bm.tz=p.z; bm.perfect=false; const L=Math.hypot(p.x-d.x,p.z-d.z)+0.6; bm.P=BOSSFIGHT._paint(K,'thrust',{w:1.5,reach:L,un:true}); bm.P.len0=L; SFX.play('bossTelegraph'); }
  // back on the floor: it reels, open, then takes up the fight on foot
  function land(d,K,T,msg){ const bm=d.bm;
    if(!K.walk(d.x,d.z)){ const C=centre(K); for(let i=1;i<=20;i++){ const k=i/20, x=d.x+(C.x-d.x)*k, z=d.z+(C.z-d.z)*k; if(K.walk(x,z)){ d.x=x+(C.x-x)*0.08; d.z=z+(C.z-z)*0.08; break; } } d.g.position.x=d.x; d.g.position.z=d.z; }
    bm.air=false; bm.st=null; bm.cool=now()+6500; d.alt=0; d.pose=null; d.crawling=false; if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; }
    d.bf.mode='stagger'; d.bf.t=T; d.bfOpen=true; K.pop(d.x,ENGINE.level.ground(d.x,d.z)+(d.g.userData.tall||3.2)*0.8,d.z,msg,'#ffd84a'); }
  // knocked out of its flight by anything else: it simply lands
  function settle(d){ const bm=d.bm; if(!bm||!bm.air) return; bm.air=false; bm.st=null; bm.cool=now()+5000; d.alt=0; d.crawling=false; if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; } }
  // brought down: an arrow, a parried bolt, a lamp
  function down(d,K,how){ K=K||lastK; if(!K) return false; const bm=d.bm; if(d.bossForm===1){ if(!air(d)||bm.st!=='lurk'||how==='lamp'||how==='bolt') return false; const p=K.P(); if((how==='strike'||how==='leap')&&Math.hypot(p.x-bm.to.x,p.z-bm.to.z)>2.4) return false; return wExpel(d,K); }   /* a blow only counts from your own blade, at the stand */ if(!air(d)||bm.st==='fall'||bm.st==='dive'||bm.st==='launch') return false; bm.st='fall'; bm.t=0; bm.v=0; if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; }
    const lv=ENGINE.level; K.pop(d.x,lv.ground(d.x,d.z)+(d.alt||0)+2.6,d.z,how==='lamp'?'The light burns it!':how==='bolt'?'Its own shadow strikes it!':how==='leap'?'Struck out of the air!':'Shot down!','#ffe08a'); SFX.play('bossRoar');
    if(!bm.tipDown){ bm.tipDown=true; UI.toast('⬇ Down it comes — it can’t guard on the floor. Strike!',2000); } return true; }
  // ── THE IRON WRAITH: in the armour ──
  const stands=()=>(ENGINE.level&&ENGINE.level._wraithStands)||[];
  let rip=null, shook=[];
  function ripple(K){ if(rip&&rip.parent) return rip; const g=new THREE.Group(); const dark=new THREE.Mesh(new THREE.CircleGeometry(0.55,24),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.45,depthWrite:false}));
    const ring=new THREE.Mesh(new THREE.RingGeometry(0.42,0.55,28),new THREE.MeshBasicMaterial({color:0x6cff9a,transparent:true,opacity:0.5,depthWrite:false,blending:THREE.AdditiveBlending}));
    [dark,ring].forEach(m=>{ m.rotation.x=-PI/2; g.add(m); }); ring.position.y=0.01; g.userData.ring=ring; K.A().fx.add(g); rip=g; return g; }
  function wClear(){ if(rip&&rip.parent) rip.parent.remove(rip); rip=null; shook.forEach(s=>{ s.g.rotation.set(0,0,0); s.g.position.y=s.y0||0; if(s.eyes) s.eyes.visible=false; }); shook=[]; }
  function wSink(d,K){ const bm=d.bm||(d.bm={}), ph=d.bf.ph, st=stands(); if(!st.length) return false;
    if((bm.cool||0)>now()||Math.random()>WR.chance[ph]) return false;
    bm.air=true; bm.st='sink'; bm.t=0; d.bf.mode='air'; d.pose='burrow'; d.poseK=0; SFX.play('bossTelegraph'); K.dust(d.x,d.z);
    if(!bm.tip){ bm.tip=true; setTimeout(()=>UI.toast('⚔ It sinks into the floor and takes the armour! Strike the stand that shakes with green eyes — or get clear before it bursts.',3600),300); }
    return true; }
  function wPick(d,K){ const p=K.P(), st=stands(); let best=null, bs=1e9; st.forEach(s=>{ const dy=Math.hypot(s.x-p.x,s.z-p.z), sc=Math.abs(dy-3.4)+Math.random()*1.5+(dy<1.4?6:0); if(sc<bs){ bs=sc; best=s; } }); return best; }
  function wTick(d,K,F){ const bm=d.bm, p=K.P(), lv=ENGINE.level, ph=d.bf.ph; bm.t++; lastK=K; d.walking=false; d.guardUntil=0; d.bfOpen=false;
    if(bm.st==='sink'){ d.bfActing=true; d.pose='burrow'; d.poseK=Math.min(1,bm.t/30); if(bm.t>=32){ bm.st='glide'; bm.t=0; bm.to=wPick(d,K); bm.x0=d.x; bm.z0=d.z; const L=Math.hypot(bm.to.x-d.x,bm.to.z-d.z); bm.T=Math.max(30,Math.round(L/0.085)); d.bfActing=false; ripple(K); } return false; }
    if(bm.st==='glide'){ d.pose='burrow'; d.poseK=1; const k=Math.min(1,bm.t/bm.T), e=ease(k); d.x=lerp(bm.x0,bm.to.x,e); d.z=lerp(bm.z0,bm.to.z,e);
      if(rip){ rip.position.set(d.x,lv.ground(d.x,d.z)+0.04,d.z); rip.userData.ring.scale.setScalar(1+Math.sin(bm.t*0.3)*0.12); rip.visible=k<0.94; }
      if(bm.t%20===0) SFX.play('step');
      if(k>=1){ bm.st='lurk'; bm.t=0; bm.hold=WR.hold[ph]; if(rip) rip.visible=false;
        const others=stands().filter(s=>s!==bm.to).sort(()=>Math.random()-0.5).slice(0,WR.decoys[ph]); shook=[bm.to].concat(others); shook.forEach(s=>{ s.y0=s.g.position.y; if(s.eyes) s.eyes.visible=(s===bm.to); });
        SFX.play('bossTelegraph'); } return false; }
    if(bm.st==='lurk'){ d.pose='burrow'; d.poseK=1; const s0=bm.to, tel=Math.round(WR.tel*(ph>=2?0.85:1)), k=bm.t/bm.hold;
      shook.forEach(s=>{ const a=(s===s0?0.06:0.045)*(0.6+k); s.g.rotation.z=Math.sin(bm.t*(s===s0?0.9:0.8)+s.x)*a; s.g.rotation.x=Math.cos(bm.t*0.7+s.z)*a*0.6; s.g.position.y=(s.y0||0)+Math.abs(Math.sin(bm.t*0.45))*0.03;
        if(s.eyes){ s.eyes.children.forEach(e=>e.scale.setScalar(0.8+Math.sin(bm.t*0.5)*0.25)); } });
      if(bm.t%26===0) SFX.play('step');
      const left=bm.hold-bm.t; if(left===tel){ bm.P=BOSSFIGHT._paint(K,'spin',{reach:WR.burstR,un:true}); BOSSFIGHT._place(bm.P,s0.x,s0.z,0); }
      if(bm.P&&left<tel) BOSSFIGHT._fill(bm.P,1-left/tel);
      if(left<=0){ // it bursts out of the iron
        if(bm.P){ BOSSFIGHT._fire(bm.P); bm.P=null; } K.shake(0.5); K.dust(s0.x,s0.z); SFX.play('bossStrike');
        const dp=Math.hypot(p.x-s0.x,p.z-s0.z), pl=K.pl; if(dp<WR.burstR){ if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0) K.hurt((6+(d.level||5)*0.9)*WR.burstDmg); }
        const a=Math.atan2(p.x-s0.x,p.z-s0.z); d.x=s0.x+Math.sin(a)*0.85; d.z=s0.z+Math.cos(a)*0.85; d.face=a; d.g.position.x=d.x; d.g.position.z=d.z;
        wEnd(d); d.bf.mode='recover'; d.bf.t=F.recover; d._solidT=F.recover+30; d.bfOpen=true; d.pose='recover'; } return false; }
    if(bm.st==='out'){ const k=Math.min(1,bm.t/22); d.pose='fall'; d.poseK=bm.t; d.x+=bm.vx*(1-k); d.z+=bm.vz*(1-k);
      if(k>=1){ K.dust(d.x,d.z); K.shake(0.45); SFX.play('hit'); land(d,K,WR.downT,'Driven out — strike!'); d._solidT=WR.downT+40; } return false; }
    return true; }
  function wEnd(d){ const bm=d.bm; bm.air=false; bm.st=null; bm.cool=now()+WR.cool; d.alt=0; d.poseK=0; wClear(); }
  function wExpel(d,K){ const bm=d.bm, s0=bm.to, p=K.P(), lv=ENGINE.level; if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; } wClear(); bm.air=true;
    const a=Math.atan2(p.x-s0.x,p.z-s0.z); d.x=s0.x+Math.sin(a)*0.6; d.z=s0.z+Math.cos(a)*0.6; d.face=a; d.g.position.x=d.x; d.g.position.z=d.z; bm.vx=Math.sin(a)*0.04; bm.vz=Math.cos(a)*0.04;
    bm.st='out'; bm.t=0; d.bfActing=true; d._solidT=60; K.pop(s0.x,lv.ground(s0.x,s0.z)+2.2,s0.z,'Driven out of the iron!','#9affb8'); SFX.play('bossRoar'); K.shake(0.35);
    if(!bm.tipDown){ bm.tipDown=true; UI.toast('⬇ Out of the armour it falls — solid, and open. Strike!',2000); } return true; }
  // a shot or a blow that lands on the haunted stand
  function standHit(x,z,K){ const L=ENGINE.level, c=L&&L.combat, d=c&&c.foes.find(f=>f.boss&&f.alive); if(!d||d.bossForm!==1||!air(d)||d.bm.st!=='lurk') return false; const s0=d.bm.to; if(Math.hypot(x-s0.x,z-s0.z)>0.75) return false; return wExpel(d,K||lastK); }
  const ghost=d=>air(d)&&d.bossForm===1;
  // the fight left, or won: the bolts taken up
  function reset(d){ clearBolts(); wClear(); if(d&&d.bm){ if(d.bm.P) BOSSFIGHT._fade(d.bm.P); d.bm={}; } }
  return {bolts:K=>{ lastK=K; tickBolts(K); },has,air,ghost,standHit,down,settle,takeoff,WR,_n:()=>bolts.length,tick,reset,near:(d,x,z,r)=>air(d)&&Math.hypot(d.x-x,d.z-z)<(r||4.5),IMP};
})();
