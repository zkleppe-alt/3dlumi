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
//  THE TIDE SPECTER (form 2, V315) — Zak: "elements of each" (dive and surface, ride a wave, the whirlpool)
//   · it sinks into the flood and swims as a fin and a wake, circling you; the water bulges where you stand — it LUNGES up
//     out of it. Be up on a counting-stone when it comes and it strikes the rock: stunned, open. Wading, you take it (roll!)
//   · past two-thirds it may surface at a wall and RIDE A WAVE across the hall at you: a stone breaks the wave — be on one
//     and it washes up beached at your feet, open; in the water the wave bowls you over
//   · past a third it may draw the flood into a WHIRLPOOL in the middle and hang over it, pulling you in and lashing with
//     tentacles that rise round the pool's edge; cut all three and the pool collapses and drops it, open
//   · while it's under the water, riding the wave or over the pool, your blade and your shots pass through it
//
//  THE ROOT FIEND (form 3, V316) — Zak: it walks on a tangle of wild roots (rootlegs.js) "allowing it to cling to the walls
//  and roof"; cut its anchor roots to bring it down; from above "it wraps vines around your legs that slow you down and then
//  shoots acorns. If you're under it it drops down, but if it misses it's briefly stunned"
//   · it strides to a wall and climbs it, then out onto the vault over the hall, hanging from its roots
//   · while it's up, two or three ANCHOR roots stand planted in the floor round you, a vine from each up to it: cut them all
//     and it tears loose and crashes down, open
//   · from up there: a VINE SNARE (a green ring under you — get out of it, or be slowed for a few seconds) and a volley of
//     ACORNS (roll them, or parry one back at it); stand UNDER it and its shadow gathers and it DROPS on you — clear out and
//     it lands on nothing, stunned and open
//   · it climbs down on its own if you leave it long enough
//
//  THE EMBER HOLLOW (form 4, V317) — Zak: "flies and firebombs"
//   · it beats up into the air and circles high over the hall, out of reach
//   · then a STRAFING RUN: a burning line is drawn across the floor through where you stand; it swoops down it low, a sheet
//     of fire under it, leaving flames behind and setting any grain it passes alight — roll aside, or out of the line
//   · one run, then two, then three; after the last its furnace OVERHEATS: it comes down at the end of the run, panting
//     steam, its heart open — strike it then
//
//  THE FROST REVENANT (form 5, V318) — Zak: "fuse all three" (skate the ice lanes, the ice mirrors, the whiteout stalk)
//   · the ICE LANE: it freezes a lane across the floor through you and skates down it, blade out — roll out of the line, or
//     parry it (off balance, open). It skids to a halt with mirrors of ice beside it (one, then two), and they may swap
//     places: strike the real one while it stands there open — a mirror shatters and bites you with cold
//   · past two-thirds, the ICE MIRRORS: pillars of ice rise round you and it walks into one; its blue eyes burn in that one.
//     Shatter that pillar (blade or arrow) and it's thrown out, open; leave it and it bursts from the pillar nearest you
//   · past a third, the WHITEOUT: the hall goes white, and only its eyes and its footprints in the frost show it circling
//     in. Get to a fire: if it's close when you're by the flames, they burn the white away and it stands caught, open
//
//  THE CHAR DEMON (form 6, V319) — Zak: "fuse them" (the bull's charge, the leaps from pyre to pyre, the burning wings)
//   · the CHARGE: it lowers its horns (a red line through you to the wall) and rampages down it, a trail of fire behind —
//     sidestep at the last moment and it crashes into the wall, stunned and open; gored, you're thrown, and it goes again
//   · past two-thirds, the PYRES: three pyres rise in the hall and it leaps onto one, raining fire where you stand, and on
//     to the next; strike the pyre it stands on until it topples, and it comes down with it, open
//   · past a third, the WINGS: it rises over the middle and sweeps a beam of fire round the hall (roll it, or jump it);
//     three arrows into its wings and it falls, open
//
//  THE THUNDER LORD (form 7, V320) — Zak: "fuse them" (the hammer leap, riding the lightning, the storm overhead). Only once
//  King Karl is free of him (phase 2 of the hall); never while he stills his hammer to call the storm on Ruth's people.
//   · the HAMMER LEAP: he crouches and leaps, a ring marking where he'll land under you; he slams down and a shockwave rolls
//     out (jump it). Be out of the ring when he lands and his hammer sticks in the floor: open
//   · past two-thirds, RIDING THE LIGHTNING: he goes up as a bolt and the ground is marked where he'll strike down; raise
//     your shield (or parry) inside the mark as he lands and the charge turns back into him: stunned, open
//   · past a third, the STORM OVERHEAD: he rises into the vault and calls bolts down on you; take one on your shield and it
//     runs back up into him — he falls, open
//
//  THE DARK PALADIN (form 8, V321) — Zak: "fuse them, but he should be the size of the knight, with the same detail, like a
//  dark copy" (bosses3d.js paladin(…,copy): the knight's own body and your armour, blackened). Never under the veil.
//   · FOOTWORK: he circles you like a swordsman, changing his feet; a lunge is painted — sometimes only a feint that he pulls
//     back — then the real one: PARRY it and his guard breaks, open; after it he springs back out of reach
//   · past two-thirds, SHADOW STEPS: he sinks into his own shadow, which slides round behind you and rises: strike the
//     shadow as it slides to pin him (open), or parry him as he rises
//   · past a third, the DARK STEED: he calls a black horse and makes passes at you down a painted line: stand and PARRY as
//     he passes and he's thrown from the saddle, open
//
//  THE VOID CHAMPION (form 9, V322) — Zak: "fuse them" (rifts, the shard flight, the gravity well)
//   · RIFTS: he tears three rifts in the air round you, steps into one and comes out of another with a slash down a red line;
//     the one he's coming through glows — strike it before he's out and it snaps shut on him, caught half-out, open
//   · past two-thirds, the SHARD FLIGHT: he hovers high, circling, and looses his anti-halo's shards at you; parry them back
//     into him — three, and he falls, open
//   · past a third, the GRAVITY WELL: he hangs over the middle and drags the hall in, debris wheeling round him; break the
//     three gold anchor shards on the floor and the well collapses, and him with it
//
//  ABADDON (form 'ab', V323) — Zak: "fuse them, like the others"
//   · the LEAPS: he leaps across the breaking floor at you, a ring where he'll land; a shockwave rolls out (jump it); land
//     on nothing and he reels, open
//   · in his second shape, the WINGS: he soars over the abyss and dives down a painted line at you — parry the dive and he
//     crashes onto the stone, open
//   · in his last shape, the TITAN: he walks to the head of the hall, grows to his full height and braces two great hands on
//     the ledge, bringing his fists down the hall in lines; break both hands and he topples onto the ledge, open
//  THE PRETENDER KING (form 'pk', V323) — Zak: "mirror walker": gilt mirrors rise round you; he steps into one, and his
//  reflection shows in every mirror — but only in his own does it breathe. Break that one and he's thrown out, open; break
//  another and it bursts in shards. Otherwise he lunges out of the mirror nearest you (parry it: open).
//
//  BOSSMOVE.has(form) · BOSSMOVE.takeoff(d,K,dist) → true if it went up (bossfight.js, when it would pick a move)
//  BOSSMOVE.tick(d,dx,dz,dist,K,F) (bossfight.js, mode 'air') → true when the sortie is over
//  BOSSMOVE.air(d) → it's out of reach up there · BOSSMOVE.down(d,K,how) → bring it down (combat.js: shots; guardians.js: lamps)
// ════════════════════════════════════════════════════════════════
const BOSSMOVE=(function(){
  const PI=Math.PI, now=()=>performance.now();
  const lerp=(a,b,k)=>a+(b-a)*k, ease=k=>k<0.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  const IMP={ perchAlt:2.9, flyApex:4.4, sorties:[0.34,0.5,0.62], bolts:[3,4,5], boltSpeed:0.17, boltDmg:0.75, downT:170 };
  const has=f=>(f>=0&&f<=9)||f==='ab'||f==='pk';
  const AB={ chance:[0.42,0.5,0.6], leaps:[2,2,2], leapT:56, leapH:5.0, slamR:2.6, slamDmg:1.3, missT:170, flyAlt:5.2, soarT:110, diveTel:50, diveW:2.0, diveDmg:1.4, dives:[2,2,3], crashT:200, handX:3.6, handZ:3.6, handHp:60, slamEvery:[80,70,60], fistTel:40, fistW:1.8, fistDmg:1.3, braceT:[700,700,640], toppleT:240, cool:7500 };
  const PKm={ chance:[0.45,0.55,0.65], mirrors:[3,4,4], steps:[2,2,3], hold:[90,80,70], tel:[38,34,30], dmg:1.3, outT:200, parryT:180, cool:6500 };
  const VC={ chance:[0.45,0.55,0.65], rifts:[3,3,4], hops:[2,3,3], betweenT:[40,34,28], riftTel:[40,36,32], slashDmg:1.4, trapT:200, parryT:180, flyAlt:3.9, volleyEvery:[110,95,80], shards:[3,4,5], backHits:3, flightT:[560,520,480], fallT:210, wellAlt:1.6, anchorHp:14, pull:[0.012,0.014,0.016], wellDmg:0.8, wellT:[620,620,560], cool:6500 };
  const PD={ chance:[0.45,0.55,0.65], ring:2.7, circleT:[100,85,70], lunges:[2,2,3], feintTel:22, lungeTel:30, lungeR:3.0, lungeDmg:1.3, breakT:190, steps:[2,2,3], riseTel:[34,30,26], riseDmg:1.3, pinT:200, passes:[2,2,3], passTel:52, passW:1.4, passSpd:0.27, passDmg:1.5, thrownT:220, cool:6500 };
  const TL={ chance:[0.42,0.52,0.62], leaps:[2,2,3], jumpT:[54,50,46], jumpH:4.2, slamR:2.0, slamDmg:1.6, waveSpd:0.12, waveMax:7, waveDmg:0.6, stuckT:180, rides:[2,3,3], rideTel:44, rideR:1.6, rideDmg:1.4, turnT:200, stormAlt:4.4, callEvery:[60,56,50], callDmg:1.1, stormT:[480,480,440], groundT:220, cool:7000 };
  const CD={ chance:[0.42,0.52,0.62], tel:46, chargeW:1.7, chargeSpd:0.26, chargeDmg:1.5, charges:[2,2,3], crashT:190, perchAlt:1.75, pyreHp:16, leaps:[2,2,3], perchT:[170,150,130], rainEvery:[70,60,50], toppleT:210, flyAlt:3.4, sweepW:1.1, sweepR:9, sweepSpd:[0.018,0.022,0.026], sweepT:[420,420,380], sweepDmg:0.9, wingHits:3, wingT:220, cool:7000 };
  const FR={ chance:[0.42,0.52,0.62], tel:44, laneW:1.5, skateSpd:0.24, skateDmg:1.35, mirrors:[1,2,2], poiseT:150, parryT:170, pillars:[3,3,4], hold:[110,110,95], burstR:2.0, burstDmg:1.5, outT:200, fireR:2.6, pounceDmg:1.6, revealT:210, cool:7000 };
  const EH={ chance:[0.42,0.52,0.62], circleAlt:4.3, circleT:[110,90,76], runs:[1,2,3], tel:48, runAlt:1.5, runSpd:0.2, runW:1.8, runDmg:1.3, flameLife:150, flameDmg:0.25, heatT:[200,190,180], cool:7000 };
  const RF={ chance:[0.4,0.5,0.6], walk:0.05, wallAlt:2.1, roofAlt:3.0, hang:[620,560,500], anchors:[2,3,3], every:[150,130,112], acorns:[3,4,5], dropR:1.5, under:26, snare:3200, snareK:0.45, downT:210, missT:130, cool:7000 };
  const TD={ chance:[0.42,0.52,0.62], lunges:[2,2,3], swim:[110,90,76], tel:44, lungeR:1.3, lungeDmg:1.3, wave:[0,0.45,0.4], waveSpd:0.16, waveDmg:1.2, pool:[0,0,0.45], poolT:720, poolPull:0.011, slamEvery:76, stoneT:200, beachT:220, poolDownT:240, cool:6500 };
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
  let acornM=null, capM=null, capGeo=null;
  let shardM=null, shardG=null;
  function bolt(d,K,tx,tz,delay,kind){ const c=K.A(); if(kind==='shard'){ if(!shardM){ shardM=new THREE.MeshBasicMaterial({color:0xffd870}); shardG=new THREE.OctahedronGeometry(0.12,0); }
      const g=new THREE.Group(), sh=new THREE.Mesh(shardG,shardM); sh.scale.set(0.7,2.2,0.7); g.add(sh); const h=new THREE.Mesh(new THREE.SphereGeometry(0.2,8,6),new THREE.MeshBasicMaterial({color:0xc070ff,transparent:true,opacity:0.35,depthWrite:false,blending:THREE.AdditiveBlending})); g.add(h); g.visible=false; c.fx.add(g);
      bolts.push({d,g,x:d.x,z:d.z,y:0,tx,tz,ty:0,delay:delay||0,k:0,T:0,back:false,shard:true}); return; }
    if(kind==='acorn'){ if(!acornM){ acornM=new THREE.MeshLambertMaterial({color:0x9a6a2a}); capM=new THREE.MeshLambertMaterial({color:0x4a3418}); capGeo=new THREE.SphereGeometry(0.15,8,5,0,PI*2,0,PI/2); }
      const g=new THREE.Group(), nut=new THREE.Mesh(new THREE.SphereGeometry(0.13,8,6),acornM); nut.scale.y=1.3; g.add(nut); const cap=new THREE.Mesh(capGeo,capM); cap.position.y=0.08; g.add(cap); g.visible=false; c.fx.add(g);
      bolts.push({d,g,x:d.x,z:d.z,y:0,tx,tz,ty:0,delay:delay||0,k:0,T:0,back:false,acorn:true}); return; }
    if(!boltGeo){ boltGeo=new THREE.SphereGeometry(0.2,10,8); boltMat=new THREE.MeshBasicMaterial({color:0x2a1040}); haloMat=new THREE.MeshBasicMaterial({color:0xa070ff,transparent:true,opacity:0.45,depthWrite:false,blending:THREE.AdditiveBlending}); }
    const g=new THREE.Group(); g.add(new THREE.Mesh(boltGeo,boltMat)); const h=new THREE.Mesh(boltGeo,haloMat); h.scale.setScalar(1.9); g.add(h); g.visible=false; c.fx.add(g);
    const y0=ENGINE.level.ground(d.x,d.z)+(d.alt||0)+1.9; bolts.push({d,g,x:d.x,z:d.z,y:y0,tx,tz,ty:ENGINE.level.ground(tx,tz)+0.9,delay:delay||0,k:0,T:0,back:false}); }
  function tickBolts(K){ const p=K.P(), pl=K.pl, lv=ENGINE.level;
    for(let i=bolts.length-1;i>=0;i--){ const b=bolts[i]; if(b.delay>0){ b.delay--; if(b.delay===0){ b.x=b.d.x; b.z=b.d.z; b.y=lv.ground(b.d.x,b.d.z)+(b.d.alt||0)+1.9; b.tx=p.x; b.tz=p.z; b.ty=lv.ground(p.x,p.z)+0.9; b.g.visible=true; SFX.play('bossStrike'); b.T=Math.max(16,Math.hypot(b.tx-b.x,b.tz-b.z,b.ty-b.y)/IMP.boltSpeed); } continue; }
      b.k++; const k=b.k/b.T; if(b.acorn||b.shard){ b.g.rotation.x+=0.3; b.g.rotation.z+=0.17; } else b.g.children[1].scale.setScalar(1.9+Math.sin(b.k*0.6)*0.3);
      if(!b.back){ const X=lerp(b.x,b.tx,k), Z=lerp(b.z,b.tz,k), Y=lerp(b.y,b.ty,k); b.g.position.set(X,Y,Z);
        if(k>=0.78&&!b.judged&&Math.hypot(p.x-X,p.z-Z)<1.1){ b.judged=true;
          if(K.parryNow()){ b.back=true; b.k=0; b.x=X; b.z=Z; b.y=Y; b.T=Math.max(14,Math.hypot(b.d.x-X,b.d.z-Z)/0.22); K.pop(p.x,lv.ground(p.x,p.z)+2.1,p.z,'Parried — back at it!','#c8a0ff'); K.spirit&&K.spirit(); SFX.play('parry'); continue; }
          if(pl.dashing>0||pl.iframes>0){ if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); }
          else { K.hurt(b.dmg||8); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,b.acorn?'Thunk!':'Shadow!',b.acorn?'#d8b070':'#c0a0ff'); } }
        if(k>=1){ K.dust(X,Z); b.g.parent&&b.g.parent.remove(b.g); bolts.splice(i,1); } }
      else { const d=b.d, Y1=lv.ground(d.x,d.z)+(d.alt||0)+1.6, X=lerp(b.x,d.x,k), Z=lerp(b.z,d.z,k), Y=lerp(b.y,Y1,k); b.g.position.set(X,Y,Z);
        if(k>=1){ b.g.parent&&b.g.parent.remove(b.g); bolts.splice(i,1); if(d.alive&&air(d)&&b.shard){ d.bm.back=(d.bm.back||0)+1; K.pop(d.x,lv.ground(d.x,d.z)+(d.alt||0)+2.4,d.z,'Shard back! ('+Math.min(d.bm.back,VC.backHits)+'/'+VC.backHits+')','#ffe08a'); } else if(d.alive&&air(d)&&!b.acorn) down(d,K,'bolt'); else if(b.acorn&&d.alive) K.pop(d.x,lv.ground(d.x,d.z)+(d.alt||0)+2.4,d.z,'Back at it!','#d8b070'); } } } }
  function clearBolts(){ bolts.forEach(b=>{ b.g.parent&&b.g.parent.remove(b.g); }); bolts.length=0; }

  // ── a sortie: up, to a wall, cling and spit, on or down ──
  let lastK=null;
  function takeoff(d,K,dist){ lastK=K; if(!has(d.bossForm)||d._hold) return false; if(d.bossForm===1) return wSink(d,K); if(d.bossForm===2) return tSink(d,K); if(d.bossForm===3) return rClimb(d,K); if(d.bossForm===4) return eUp(d,K); if(d.bossForm===5) return fUp(d,K); if(d.bossForm===6) return cUp(d,K); if(d.bossForm===7) return lUp(d,K); if(d.bossForm===8) return pUp(d,K); if(d.bossForm===9) return vUp(d,K); if(d.bossForm==='ab') return abUp(d,K); if(d.bossForm==='pk') return pkUp(d,K); const bm=d.bm||(d.bm={}); const ph=d.bf.ph;
    if((bm.cool||0)>now()) return false; if(Math.random()>IMP.sorties[ph]) return false;
    bm.air=true; bm.st='launch'; bm.t=0; bm.perches=ph>=2?3:ph>=1?2:1+(Math.random()<0.4?1:0); bm.circled=false; d.bf.mode='air'; d.pose='launch'; d.poseK=0; SFX.play('bossTelegraph');
    if(!bm.tip){ bm.tip=true; setTimeout(()=>UI.toast('🦇 It takes to the walls! Your blade can’t reach it up there — shoot it down, parry a bolt back at it, or raise a lamp beside it.',3400),300); }
    return true; }
  function startFlight(d,K,to,alt){ const bm=d.bm; bm.st='fly'; bm.t=0; bm.x0=d.x; bm.z0=d.z; bm.a0=d.alt||0; bm.to=to; bm.aTo=alt; const L=Math.hypot(to.x-d.x,to.z-d.z); bm.T=Math.round(36+L*4); bm.apex=Math.max(alt,bm.a0)+1.2+L*0.08; d.pose='fly'; SFX.play('wingbeat'); }
  function tick(d,dx,dz,dist,K,F){ if(d.bossForm===1) return wTick(d,K,F); if(d.bossForm===2) return tTick(d,K,F); if(d.bossForm===3) return rTick(d,K,F); if(d.bossForm===4) return eTick(d,K,F); if(d.bossForm===5) return fTick(d,K,F); if(d.bossForm===6) return cTick(d,K,F); if(d.bossForm===7) return lTick(d,K,F); if(d.bossForm===8) return pTick(d,K,F); if(d.bossForm===9) return vTick(d,K,F); if(d.bossForm==='ab') return abTick(d,K,F); if(d.bossForm==='pk') return pkTick(d,K,F); const bm=d.bm, p=K.P(), lv=ENGINE.level, ph=d.bf.ph; bm.t++; lastK=K; d.walking=false;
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
  function down(d,K,how){ K=K||lastK; if(!K) return false; const bm=d.bm; if(typeof d.bossForm==='string') return false; if(d.bossForm===8) return air(d)&&how==='strike'?pPin(d,K):false; if(d.bossForm===5) return air(d)&&how!=='lamp'&&how!=='bolt'?fOut(d,K,how):false; if(d.bossForm>=2) return false; if(d.bossForm===1){ if(!air(d)||bm.st!=='lurk'||how==='lamp'||how==='bolt') return false; const p=K.P(); if((how==='strike'||how==='leap')&&Math.hypot(p.x-bm.to.x,p.z-bm.to.z)>2.4) return false; return wExpel(d,K); }   /* a blow only counts from your own blade, at the stand */ if(!air(d)||bm.st==='fall'||bm.st==='dive'||bm.st==='launch') return false; bm.st='fall'; bm.t=0; bm.v=0; if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; }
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
  function standHit(x,z,K){ const L=ENGINE.level, c=L&&L.combat, d=c&&c.foes.find(f=>f.boss&&f.alive); if(d&&d.bossForm===5&&air(d)&&d.bm.st==='inside'&&d.bm.true&&Math.hypot(x-d.bm.true.x,z-d.bm.true.z)<0.8) return fOut(d,K||lastK,'shot'); if(!d||d.bossForm!==1||!air(d)||d.bm.st!=='lurk') return false; const s0=d.bm.to; if(Math.hypot(x-s0.x,z-s0.z)>0.75) return false; return wExpel(d,K||lastK); }
  const ghost=d=>air(d)&&(d.bossForm===1||((d.bossForm===2||d.bossForm===5||d.bossForm===7||d.bossForm===8||d.bossForm===9||d.bossForm==='pk')&&!!d.bm.hide));
  // ── THE TIDE SPECTER: under the flood, on the wave, over the pool ──
  const onStone=(x,z)=>{ const f=ENGINE.level&&ENGINE.level._tideStone; return f?f(x,z):false; };
  let fin=null, wave=null, pool=null;
  function finMesh(K){ if(fin&&fin.parent) return fin; const g=new THREE.Group(); const f=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.6,4),new THREE.MeshLambertMaterial({color:0x1f5a58})); f.scale.z=0.35; f.position.y=0.22; f.rotation.x=-0.35; g.add(f);
    const w=new THREE.Mesh(new THREE.RingGeometry(0.35,0.62,24,1,PI*0.15,PI*0.7),new THREE.MeshBasicMaterial({color:0xe8fbff,transparent:true,opacity:0.55,depthWrite:false,side:THREE.DoubleSide})); w.rotation.x=-PI/2; w.position.y=0.09; g.add(w); g.userData.w=w; K.A().fx.add(g); fin=g; return g; }
  function waveMesh(K){ const g=new THREE.Group(), m=new THREE.MeshLambertMaterial({color:0x3fa8b8,transparent:true,opacity:0.78}), foam=new THREE.MeshBasicMaterial({color:0xf2fdff,transparent:true,opacity:0.85});
    const body=new THREE.Mesh(new THREE.CylinderGeometry(0.75,0.75,3.0,14,1,true,0,PI),m); body.rotation.z=PI/2; body.position.y=0.15; g.add(body);
    const lip=new THREE.Mesh(new THREE.TorusGeometry(0.75,0.12,6,14,PI*0.6),foam); lip.rotation.y=PI/2; lip.scale.set(1,1,1); lip.position.y=0.15; const lips=new THREE.Group(); for(let i=-1;i<=1;i++){ const l=lip.clone(); l.position.x=i*1.0; lips.add(l); } g.add(lips);
    g.scale.setScalar(0.01); K.A().fx.add(g); wave=g; return g; }
  function poolMesh(K,x,z){ const g=new THREE.Group(); const lv=ENGINE.level; for(let i=0;i<3;i++){ const r=new THREE.Mesh(new THREE.RingGeometry(0.6+i*0.95,1.15+i*0.95,40,1,i*1.7,PI*1.3),new THREE.MeshBasicMaterial({color:i===1?0xe8fbff:0x2a8aa0,transparent:true,opacity:0.55-i*0.12,depthWrite:false,side:THREE.DoubleSide})); r.rotation.x=-PI/2; r.position.y=0.1+i*0.005; g.add(r); }
    const eye=new THREE.Mesh(new THREE.CircleGeometry(0.62,24),new THREE.MeshBasicMaterial({color:0x07202a,transparent:true,opacity:0.8,depthWrite:false})); eye.rotation.x=-PI/2; eye.position.y=0.11; g.add(eye);
    g.position.set(x,lv.ground(x,z),z); g.scale.setScalar(0.01); K.A().fx.add(g); pool=g; return g; }
  function tentModel(){ const g=new THREE.Group(), m=new THREE.MeshPhongMaterial({color:0x3f8a6a,flatShading:true}), s=new THREE.MeshPhongMaterial({color:0xc8e8b8,flatShading:true}); let y=0;
    for(let i=0;i<5;i++){ const r=0.16-i*0.026, c=new THREE.Mesh(new THREE.CylinderGeometry(r-0.02,r,0.34,7),m); c.position.set(Math.sin(i*0.7)*0.08,y+0.17,0); c.rotation.z=Math.sin(i*0.9)*0.25; g.add(c); for(let k=0;k<2;k++){ const su=new THREE.Mesh(new THREE.SphereGeometry(0.035,5,4),s); su.position.set(c.position.x+(k?0.07:-0.07),y+0.15,r*0.9); g.add(su); } y+=0.3; }
    g.userData.mats=[m]; g.userData.tent=true; return g; }
  function tClear(){ [fin,wave,pool].forEach(o=>{ if(o&&o.parent) o.parent.remove(o); }); fin=wave=pool=null; }
  function tSink(d,K){ const bm=d.bm||(d.bm={}), ph=d.bf.ph; if(!ENGINE.level._tideStone) return false; if((bm.cool||0)>now()||Math.random()>TD.chance[ph]) return false;
    bm.air=true; bm.hide=false; bm.st='sink'; bm.t=0; bm.lunges=TD.lunges[ph]; bm.plan=Math.random()<TD.pool[ph]?'pool':Math.random()<TD.wave[ph]?'wave':'lunge'; bm.ang=Math.atan2(d.x-K.P().x,d.z-K.P().z);
    d.bf.mode='air'; d.pose='burrow'; d.poseK=0; SFX.play('bossTelegraph');
    if(!bm.tip){ bm.tip=true; setTimeout(()=>UI.toast('🌊 It sinks into the flood! When the water bulges under you, be up on a stone — it will strike the rock.',3600),300); }
    return true; }
  function tEnd(d,F,open){ const bm=d.bm; bm.air=false; bm.hide=false; bm.st=null; bm.cool=now()+TD.cool; d.alt=0; tClear(); clearTents(d); if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; }
    if(open){ d.bf.mode='recover'; d.bf.t=F.recover; d.bfOpen=true; d.pose='recover'; } else { d.bf.mode='stalk'; d.bf.t=F.idle[d.bf.ph]; d.pose=null; } }
  function clearTents(d){ const c=ENGINE.level&&ENGINE.level.combat; if(!c) return; (d.bm.tents||[]).forEach(a=>{ if(a.alive){ a.alive=false; a.hp=0; if(a.g&&a.g.parent) a.g.parent.remove(a.g); } }); d.bm.tents=[]; }
  function tLand(d,K,T,msg){ const bm=d.bm; bm.hide=false; tClear(); clearTents(d); land(d,K,T,msg); d.bm.cool=now()+TD.cool; }
  function tTick(d,K,F){ const bm=d.bm, p=K.P(), lv=ENGINE.level, ph=d.bf.ph, C=centre(K); bm.t++; lastK=K; d.walking=false; d.guardUntil=0; d.bfOpen=false; d.bfActing=true;
    const finAt=(on)=>{ const f=finMesh(K); f.visible=on; if(on){ f.position.set(d.x,lv.ground(d.x,d.z)+0.02,d.z); f.rotation.y=d.face; f.userData.w.scale.setScalar(1+Math.sin(bm.t*0.25)*0.1); } };
    if(bm.st==='sink'){ d.pose='burrow'; d.poseK=Math.min(1,bm.t/26); if(bm.t===6){ K.dust(d.x,d.z); SFX.play('splash'); } if(bm.t>=28){ bm.hide=true; bm.t=0;
        if(bm.plan==='wave'){ const a=Math.atan2(C.x-p.x,C.z-p.z), w=wallPoint(K,C.x,C.z,a); bm.st='swimTo'; bm.to={x:w.x,z:w.z}; bm.next='rise'; }
        else if(bm.plan==='pool'){ bm.st='swimTo'; bm.to={x:C.x,z:C.z}; bm.next='pool'; }
        else { bm.st='swim'; bm.T=TD.swim[ph]+Math.round(Math.random()*30); } } return false; }
    if(bm.st==='swimTo'){ d.pose='burrow'; d.poseK=1; const dx=bm.to.x-d.x, dz=bm.to.z-d.z, L=Math.hypot(dx,dz); d.face=Math.atan2(dx,dz); if(L>0.12){ const v=Math.min(L,0.11); d.x+=dx/L*v; d.z+=dz/L*v; } finAt(true);
      if(L<=0.12||bm.t>260){ bm.st=bm.next; bm.t=0; finAt(false); if(bm.st==='pool'){ poolMesh(K,d.x,d.z); } } return false; }
    if(bm.st==='swim'){ d.pose='burrow'; d.poseK=1; const r=3.4+Math.sin(bm.t*0.05)*0.6; bm.ang+=0.022; const tx=p.x+Math.sin(bm.ang)*r, tz=p.z+Math.cos(bm.ang)*r, dx=tx-d.x, dz=tz-d.z, L=Math.hypot(dx,dz);
      if(L>0.01){ const v=Math.min(L,0.1); const nx=d.x+dx/L*v, nz=d.z+dz/L*v; if(K.walk(nx,nz)){ d.x=nx; d.z=nz; } else bm.ang+=0.08; d.face=Math.atan2(dx,dz); } finAt(true); if(bm.t%30===0) SFX.play('splash');
      if(bm.t>=bm.T){ bm.st='mark'; bm.t=0; bm.mx=p.x; bm.mz=p.z; bm.P=BOSSFIGHT._paint(K,'slam',{reach:TD.lungeR,un:true}); SFX.play('bossTelegraph'); } return false; }
    if(bm.st==='mark'){ const tel=Math.round(TD.tel*(ph>=2?0.85:1)), k=Math.min(1,bm.t/tel); if(k<0.7){ bm.mx=p.x; bm.mz=p.z; } BOSSFIGHT._place(bm.P,bm.mx,bm.mz,0); BOSSFIGHT._fill(bm.P,k);
      const dx=bm.mx-d.x, dz=bm.mz-d.z, L=Math.hypot(dx,dz); if(L>0.05){ const v=Math.min(L,0.09); d.x+=dx/L*v; d.z+=dz/L*v; d.face=Math.atan2(dx,dz); } finAt(true);
      if(bm.t>=tel){ BOSSFIGHT._fire(bm.P); bm.P=null; bm.st='lunge'; bm.t=0; finAt(false); d.x=bm.mx; d.z=bm.mz; bm.hide=false; d.pose='launch'; d.poseK=0; SFX.play('bossStrike'); K.dust(d.x,d.z); } return false; }
    if(bm.st==='lunge'){ const k=Math.min(1,bm.t/20); d.alt=Math.sin(k*PI)*0.9; d.pose=k<0.5?'launch':'dive'; d.poseK=k;
      if(bm.t===7){ const dp=Math.hypot(p.x-bm.mx,p.z-bm.mz), pl=K.pl;
        if(dp<TD.lungeR+0.2&&onStone(p.x,p.z)){ K.shake(0.55); SFX.play('hit'); const a=Math.atan2(d.x-p.x,d.z-p.z); d.x=p.x+Math.sin(a||0.5)*0.95; d.z=p.z+Math.cos(a||0.5)*0.95; d.alt=0; tLand(d,K,TD.stoneT,'It strikes the stone — strike!'); if(!bm.tipDown){ bm.tipDown=true; UI.toast('⬇ Stunned on the rock — it can’t guard. Strike!',2000); } return false; }
        if(dp<TD.lungeR){ if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0){ K.hurt((6+(d.level||5)*0.9)*TD.lungeDmg); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dragged under!','#8ad8ff'); } } }
      if(k>=1){ d.alt=0; bm.lunges--; if(bm.lunges>0){ bm.st='sink'; bm.t=20; bm.plan='lunge'; d.pose='burrow'; bm.ang=Math.atan2(d.x-p.x,d.z-p.z); } else tEnd(d,F,true); } return false; }
    if(bm.st==='rise'){ const tel=Math.round(50*(ph>=2?0.85:1)), k=Math.min(1,bm.t/tel); bm.hide=true; d.pose='cast'; d.poseK=k; d.alt=0.7*k; if(!wave) waveMesh(K);
      if(k<0.7){ bm.ex=p.x; bm.ez=p.z; } const a=Math.atan2(bm.ex-d.x,bm.ez-d.z); d.face=a; wave.position.set(d.x,lv.ground(d.x,d.z),d.z); wave.rotation.y=a; wave.scale.set(Math.max(0.01,k)*1.3,Math.max(0.01,k)*2.1,Math.max(0.01,k)*1.3);
      const L=Math.hypot(bm.ex-d.x,bm.ez-d.z)+3; if(!bm.P){ bm.P=BOSSFIGHT._paint(K,'thrust',{w:2.8,reach:L,un:true}); bm.P.len0=L; } bm.P.g.scale.set(1,1,L/bm.P.len0); BOSSFIGHT._place(bm.P,d.x,d.z,a); BOSSFIGHT._fill(bm.P,k);
      if(bm.t>=tel){ BOSSFIGHT._fire(bm.P); bm.P=null; bm.st='ride'; bm.t=0; bm.dx=Math.sin(a); bm.dz=Math.cos(a); bm.hitDone=false; SFX.play('bossRoar'); if(!bm.tipW){ bm.tipW=true; UI.toast('🌊 A wave! Get up on a stone — it breaks on the rock.',2200); } } return false; }
    if(bm.st==='ride'){ d.pose='dive'; d.poseK=0.4; d.alt=0.7; const nx=d.x+bm.dx*TD.waveSpd, nz=d.z+bm.dz*TD.waveSpd; const blocked=!K.walk(nx,nz)||bm.t>240;
      if(!blocked){ d.x=nx; d.z=nz; } wave.position.set(d.x,lv.ground(d.x,d.z),d.z); if(bm.t%10===0) K.dust(d.x-bm.dx*0.6,d.z-bm.dz*0.6);
      const rx=p.x-d.x, rz=p.z-d.z, along=rx*bm.dx+rz*bm.dz, side=Math.abs(rx*bm.dz-rz*bm.dx);
      if(!bm.hitDone&&along<0.5&&along>-0.6&&side<1.5){ bm.hitDone=true; const pl=K.pl;
        if(onStone(p.x,p.z)){ K.shake(0.6); SFX.play('splash'); K.pop(p.x,lv.ground(p.x,p.z)+2.2,p.z,'The wave breaks on the stone!','#bff4ff'); d.x=p.x-bm.dx*0.95; d.z=p.z-bm.dz*0.95; d.alt=0; tLand(d,K,TD.beachT,'Beached — strike!'); return false; }
        if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0){ K.hurt((6+(d.level||5)*0.9)*TD.waveDmg); K.knock(bm.dx*0.32,bm.dz*0.32); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Bowled over!','#8ad8ff'); } }
      if(blocked){ K.dust(d.x,d.z); K.shake(0.3); SFX.play('splash'); tEnd(d,F,true); } return false; }
    if(bm.st==='pool'){ const k=Math.min(1,bm.t/40); bm.hide=true; d.pose='cast'; d.poseK=k; d.alt=1.1*k+Math.sin(bm.t*0.06)*0.08; d.face+=0.03; if(pool){ pool.scale.setScalar(Math.max(0.01,k)); pool.children.forEach((r,i)=>r.rotation.z+=0.02+i*0.012); }
      if(bm.t===40){ bm.tents=[]; const lvl=Math.max(1,(d.level||6)-3); for(let i=0;i<3;i++){ let a=bm.t*0.1+i*PI*2/3, x=0, z=0, ok=false; for(let tr=0;tr<12&&!ok;tr++){ const r=3.1-tr*0.15; x=d.x+Math.sin(a)*r; z=d.z+Math.cos(a)*r; ok=K.walk(x,z); if(!ok) a+=0.25; } if(!ok) continue;
          const t=COMBAT.add({x,z,hp:9+lvl,level:lvl,speed:0,root:true,tent:true,model:tentModel()}); if(t) bm.tents.push(t); K.dust(x,z); }
        if(!bm.tents.length){ bm.tents=[]; } SFX.play('bossRoar'); UI.toast('🌀 A whirlpool! Cut the tentacles round its edge to break it.',2400); }
      if(bm.t>40){ const dx=d.x-p.x, dz=d.z-p.z, L=Math.hypot(dx,dz); if(L>0.8&&L<7) K.knock(dx/L*TD.poolPull,dz/L*TD.poolPull);
        const live=(bm.tents||[]).filter(a=>a.alive&&a.hp>0); bm.tents.forEach(a=>{ if(a.alive&&a.g){ a.g.rotation.z=Math.sin(bm.t*0.08+a.x)*0.25; } });
        if(!live.length&&(bm.tents||[]).length){ bm.st='poolfall'; bm.t=0; bm.v=0; K.pop(d.x,lv.ground(d.x,d.z)+2.8,d.z,'The whirlpool breaks!','#bff4ff'); SFX.play('bossRoar'); if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; } return false; }
        if((bm.t-40)%TD.slamEvery===TD.slamEvery-36&&!bm.P){ bm.P=BOSSFIGHT._paint(K,'slam',{reach:1.0,un:true}); bm.sx=p.x; bm.sz=p.z; bm.sT=0; }
        if(bm.P){ bm.sT++; const k2=Math.min(1,bm.sT/36); if(k2<0.6){ bm.sx=p.x; bm.sz=p.z; } BOSSFIGHT._place(bm.P,bm.sx,bm.sz,0); BOSSFIGHT._fill(bm.P,k2);
          if(k2>=1){ BOSSFIGHT._fire(bm.P); bm.P=null; K.dust(bm.sx,bm.sz); SFX.play('bossStrike'); const pl=K.pl; if(Math.hypot(p.x-bm.sx,p.z-bm.sz)<1.0){ if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0) K.hurt((6+(d.level||5)*0.9)*1.1); } } }
        if(bm.t>=TD.poolT){ tEnd(d,F,false); } } return false; }
    if(bm.st==='poolfall'){ bm.v=(bm.v||0)+0.02; d.alt=Math.max(0,d.alt-bm.v); d.pose='fall'; d.poseK=bm.t; if(pool) pool.scale.setScalar(Math.max(0.01,1-bm.t/20));
      if(d.alt<=0){ K.dust(d.x,d.z); K.shake(0.55); SFX.play('splash'); tLand(d,K,TD.poolDownT,'Dropped on the floor — strike!'); } return false; }
    return true; }
  // ── THE ROOT FIEND: up the wall, out on the vault ──
  let vines=[], snareV=null, snaredTo=0;
  const snared=()=>now()<snaredTo;
  function vineMesh(K){ const m=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.07,1,6),new THREE.MeshLambertMaterial({color:0x3a5a22})); m.geometry.translate(0,0.5,0); K.A().fx.add(m); return m; }
  const UPV=new THREE.Vector3(0,1,0), tv=new THREE.Vector3();
  function stretch(m,ax,ay,az,bx,by,bz){ tv.set(bx-ax,by-ay,bz-az); const l=Math.max(0.01,tv.length()); m.position.set(ax,ay,az); m.quaternion.setFromUnitVectors(UPV,tv.multiplyScalar(1/l)); m.scale.set(1,l,1); }
  function anchorModel(){ const g=new THREE.Group(), m=new THREE.MeshPhongMaterial({color:0x4a3a22,flatShading:true}), mo=new THREE.MeshPhongMaterial({color:0x4a6a2a,flatShading:true});
    const c=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.2,1.5,7),m); c.position.y=0.75; g.add(c); for(let i=0;i<4;i++){ const r=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.6,5),m); const a=i*PI/2+0.4; r.position.set(Math.sin(a)*0.22,0.12,Math.cos(a)*0.22); r.rotation.set(Math.cos(a)*1.2,0,-Math.sin(a)*1.2); g.add(r); }
    const moss=new THREE.Mesh(new THREE.SphereGeometry(0.16,6,5),mo); moss.position.y=0.95; moss.scale.set(1,0.6,1); g.add(moss); g.userData.mats=[m]; return g; }
  function rClear(d){ vines.forEach(v=>v.parent&&v.parent.remove(v)); vines=[]; if(snareV&&snareV.parent) snareV.parent.remove(snareV); snareV=null; snaredTo=0;
    if(d&&d.bm){ (d.bm.anchors||[]).forEach(a=>{ if(a.alive){ a.alive=false; a.hp=0; if(a.g&&a.g.parent) a.g.parent.remove(a.g); } }); d.bm.anchors=[]; } if(d) d.rootSurf=null; }
  function rClimb(d,K){ const bm=d.bm||(d.bm={}), ph=d.bf.ph; if((bm.cool||0)>now()||Math.random()>RF.chance[ph]) return false;
    const C=centre(K), a=Math.atan2(d.x-C.x,d.z-C.z), w=wallPoint(K,C.x,C.z,a); bm.w=w; bm.n={x:Math.sin(w.face),z:Math.cos(w.face)};
    bm.air=true; bm.st='toWall'; bm.t=0; d.bf.mode='air'; d.pose=null; d.rootSurf=null; bm.anchors=[];
    if(!bm.tip){ bm.tip=true; setTimeout(()=>UI.toast('🌿 It climbs! Up there it holds on by roots planted in the floor — cut every anchor root and it falls.',3600),300); }
    return true; }
  function rEnd(d,F,open){ const bm=d.bm; bm.air=false; bm.st=null; bm.cool=now()+RF.cool; d.alt=0; d.rootSurf=null; if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; } rClear(d);
    if(open){ d.bf.mode='recover'; d.bf.t=F.recover; d.bfOpen=true; d.pose='recover'; } else { d.bf.mode='stalk'; d.bf.t=F.idle[d.bf.ph]; d.pose=null; } }
  function rLand(d,K,T,msg){ const bm=d.bm; rClear(d); d.rootSurf=null; land(d,K,T,msg); bm.cool=now()+RF.cool; }
  function rTick(d,K,F){ const bm=d.bm, p=K.P(), lv=ENGINE.level, ph=d.bf.ph, H=(d.g.userData.tall||3.2)*d.g.scale.y; bm.t++; lastK=K; d.guardUntil=0; d.bfOpen=false; d.bfActing=true;
    const gy=lv.ground(d.x,d.z);
    // the vines down to its anchors, and the snare round your feet
    (bm.anchors||[]).forEach((a,i)=>{ const v=vines[i]; if(!v) return; v.visible=a.alive&&a.hp>0; if(v.visible) stretch(v,a.x,lv.ground(a.x,a.z)+1.3,a.z,d.x,gy+(d.alt||0)+H*0.3,d.z); });
    if(snareV){ snareV.visible=snared(); if(snareV.visible) stretch(snareV,p.x,lv.ground(p.x,p.z)+0.15,p.z,d.x,gy+(d.alt||0)+H*0.35,d.z); }
    if(bm.st==='toWall'){ const dx=bm.w.x-d.x, dz=bm.w.z-d.z, L=Math.hypot(dx,dz); d.face=Math.atan2(dx,dz); d.walking=true; if(L>0.25){ const v=Math.min(L,RF.walk*1.4), nx=d.x+dx/L*v, nz=d.z+dz/L*v; if(K.walk(nx,nz)){ d.x=nx; d.z=nz; } else bm.t+=3; }
      if(L<=0.25||bm.t>300){ bm.st='up'; bm.t=0; d.walking=false; d.rootSurf={kind:'wall',x:bm.w.x-bm.n.x*0.45,z:bm.w.z-bm.n.z*0.45,nx:bm.n.x,nz:bm.n.z}; SFX.play('step'); } return false; }
    if(bm.st==='up'){ const k=Math.min(1,bm.t/60); d.alt=RF.wallAlt*k; d.face=Math.atan2(-bm.n.x,-bm.n.z); d.pose='cling'; d.crawling=true; d.poseK=bm.t; if(bm.t%14===0) SFX.play('step');
      if(k>=1){ bm.st='over'; bm.t=0; bm.x0=d.x; bm.z0=d.z; } return false; }
    if(bm.st==='over'){ const k=Math.min(1,bm.t/55), e=ease(k); d.alt=lerp(RF.wallAlt,RF.roofAlt,e); d.x=bm.x0+bm.n.x*1.7*e; d.z=bm.z0+bm.n.z*1.7*e; d.pose='cling'; d.poseK=bm.t;
      if(k>0.45) d.rootSurf={kind:'roof',y:gy+RF.roofAlt+H*1.05};
      if(k>=1){ bm.st='hang'; bm.t=0; bm.atk=0; bm.under=0; d.crawling=false;
        // the anchor roots: planted round you, between you and it
        const n=RF.anchors[ph], lvl=Math.max(1,(d.level||6)-3), base=Math.atan2(d.x-p.x,d.z-p.z); bm.anchors=[];
        for(let i=0;i<n;i++){ let a=base+(i-(n-1)/2)*1.25, x=0, z=0, ok=false; for(let tr=0;tr<10&&!ok;tr++){ const r=2.3+tr*0.2; x=p.x+Math.sin(a)*r; z=p.z+Math.cos(a)*r; ok=K.walk(x,z)&&Math.hypot(x-p.x,z-p.z)>1.2; if(!ok) a+=0.3; } if(!ok) continue;
          const an=COMBAT.add({x,z,hp:10+lvl,level:lvl,speed:0,anchor:true,prop:true,model:anchorModel()}); if(an){ bm.anchors.push(an); vines[bm.anchors.length-1]=vines[bm.anchors.length-1]||vineMesh(K); } K.dust(x,z); }
        SFX.play('bossRoar'); } return false; }
    if(bm.st==='hang'){ d.alt=RF.roofAlt+Math.sin(bm.t*0.05)*0.08; d.pose='cling'; d.poseK=bm.t; d.rootSurf={kind:'roof',y:gy+RF.roofAlt+H*1.05};
      const live=(bm.anchors||[]).filter(a=>a.alive&&a.hp>0);
      if(bm.anchors.length&&!live.length){ bm.st='fall'; bm.t=0; bm.v=0; d.rootSurf=null; K.pop(d.x,gy+d.alt+2.6,d.z,'Torn loose!','#c8ff8a'); SFX.play('bossRoar'); if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; } return false; }
      // it creeps along the vault after you
      const dx=p.x-d.x, dz=p.z-d.z, L=Math.hypot(dx,dz); d.face=Math.atan2(dx,dz); if(L>0.6&&!bm.drop){ const v=Math.min(L-0.6,0.028), nx=d.x+dx/L*v, nz=d.z+dz/L*v; if(K.walk(nx,nz)){ d.x=nx; d.z=nz; } }
      // you under it: its shadow gathers, and it drops
      if(!bm.drop&&!bm.P){ if(L<RF.dropR) bm.under++; else bm.under=Math.max(0,bm.under-2);
        if(bm.under>=RF.under){ bm.drop={t:0}; bm.P=BOSSFIGHT._paint(K,'slam',{reach:RF.dropR+0.3,un:true}); BOSSFIGHT._place(bm.P,d.x,d.z,0); SFX.play('bossTelegraph'); } }
      if(bm.drop){ bm.drop.t++; const k=Math.min(1,bm.drop.t/30); BOSSFIGHT._fill(bm.P,k); d.pose='wind'; if(k>=1){ BOSSFIGHT._fire(bm.P); bm.P=null; bm.st='drop'; bm.t=0; bm.a0=d.alt; d.rootSurf=null; SFX.play('bossStrike'); } return false; }
      // the vine snare, then the acorns, by turns
      bm.atk++; const every=RF.every[ph];
      if(bm.atk===every-40&&!bm.P){ bm.snr={t:0,x:p.x,z:p.z}; bm.P=BOSSFIGHT._paint(K,'slam',{reach:0.95,un:true}); SFX.play('bossTelegraph'); }
      if(bm.snr){ bm.snr.t++; const k=Math.min(1,bm.snr.t/40); if(k<0.7){ bm.snr.x=p.x; bm.snr.z=p.z; } BOSSFIGHT._place(bm.P,bm.snr.x,bm.snr.z,0); BOSSFIGHT._fill(bm.P,k);
        if(k>=1){ BOSSFIGHT._fire(bm.P); bm.P=null; const pl=K.pl; if(Math.hypot(p.x-bm.snr.x,p.z-bm.snr.z)<0.95){ if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0){ snaredTo=now()+RF.snare; if(!snareV) snareV=vineMesh(K); K.hurt((6+(d.level||5)*0.9)*0.5); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Snared!','#a8e070'); } }
          bm.snr=null; bm.spit=24; } }
      if(bm.spit>0&&--bm.spit===0){ d.pose='spit'; const n=RF.acorns[ph]; for(let i=0;i<n;i++) bolt(d,K,p.x,p.z,4+i*12,'acorn'); bolts.forEach(b=>{ if(b.d===d&&b.acorn) b.dmg=(6+(d.level||5)*0.9)*0.6; }); }
      if(bm.atk>=every) bm.atk=0;
      if(bm.t>=RF.hang[ph]){ bm.st='climbDown'; bm.t=0; bm.a0=d.alt; d.rootSurf=null; if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; } bm.snr=null; }
      return false; }
    if(bm.st==='drop'){ const k=Math.min(1,bm.t/10); d.alt=bm.a0*(1-k*k); d.pose='dive';
      if(k>=1){ d.alt=0; K.dust(d.x,d.z); K.shake(0.6); SFX.play('hit'); const pl=K.pl, dp=Math.hypot(p.x-d.x,p.z-d.z);
        if(dp<RF.dropR+0.3&&pl.iframes<=0&&!(pl.dashing>0)){ K.hurt((6+(d.level||5)*0.9)*1.8); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Crushed!','#ff9a6a'); rEnd(d,F,true); }
        else { rLand(d,K,RF.missT,'It missed — strike!'); if(!bm.tipDown){ bm.tipDown=true; UI.toast('⬇ It landed on nothing — stunned. Strike!',2000); } } } return false; }
    if(bm.st==='fall'){ bm.v=(bm.v||0)+0.022; d.alt=Math.max(0,d.alt-bm.v); d.pose='fall'; d.poseK=bm.t;
      if(d.alt<=0){ K.dust(d.x,d.z); K.shake(0.6); SFX.play('hit'); rLand(d,K,RF.downT,'Torn loose — strike!'); if(!bm.tipDown){ bm.tipDown=true; UI.toast('⬇ Down it crashes — strike!',2000); } } return false; }
    if(bm.st==='climbDown'){ const k=Math.min(1,bm.t/45); d.alt=bm.a0*(1-k); d.pose='cling'; d.poseK=bm.t; if(k>=1){ if(!K.walk(d.x,d.z)){ const C=centre(K); d.x+=(C.x-d.x)*0.3; d.z+=(C.z-d.z)*0.3; } rEnd(d,F,false); } return false; }
    return true; }
  // ── THE EMBER HOLLOW: the strafing runs ──
  const flames=[]; let flameGeo=null, flameM=null, flameM2=null, steam=null, lastD=null;
  function flameAt(K,x,z){ if(!flameGeo){ flameGeo=new THREE.ConeGeometry(0.22,0.75,6); flameGeo.translate(0,0.37,0); flameM=new THREE.MeshBasicMaterial({color:0xff7a20,transparent:true,opacity:0.85,depthWrite:false,blending:THREE.AdditiveBlending}); flameM2=new THREE.MeshBasicMaterial({color:0xffd060,transparent:true,opacity:0.9,depthWrite:false,blending:THREE.AdditiveBlending}); }
    const g=new THREE.Group(), a=new THREE.Mesh(flameGeo,flameM), b=new THREE.Mesh(flameGeo,flameM2); b.scale.setScalar(0.55); g.add(a,b); g.position.set(x,ENGINE.level.ground(x,z),z); K.A().fx.add(g); flames.push({g,x,z,t:EH.flameLife,hit:0}); if(flames.length>70){ const f=flames.shift(); f.g.parent&&f.g.parent.remove(f.g); } }
  function tickFlames(K){ const p=K.P(), pl=K.pl, lv=ENGINE.level; for(let i=flames.length-1;i>=0;i--){ const f=flames[i]; f.t--; const k=f.t/EH.flameLife; f.g.scale.set(0.7+k*0.5,(0.5+k*0.7)*(1+Math.sin(f.t*0.7+f.x*5)*0.2),0.7+k*0.5);
      if(f.hit>0) f.hit--; else if(Math.hypot(p.x-f.x,p.z-f.z)<0.5&&pl.iframes<=0&&!(pl.dashing>0)&&lastD){ f.hit=45; K.hurt((6+(lastD.level||5)*0.9)*EH.flameDmg); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Burning!','#ffb060'); }
      if(f.t<=0){ f.g.parent&&f.g.parent.remove(f.g); flames.splice(i,1); } } }
  function eClear(){ flames.forEach(f=>f.g.parent&&f.g.parent.remove(f.g)); flames.length=0; if(steam&&steam.parent) steam.parent.remove(steam); steam=null; }
  function eUp(d,K){ const bm=d.bm||(d.bm={}), ph=d.bf.ph; if((bm.cool||0)>now()||Math.random()>EH.chance[ph]) return false;
    bm.air=true; bm.st='launch'; bm.t=0; bm.runs=EH.runs[ph]; d.bf.mode='air'; d.pose='launch'; d.poseK=0; SFX.play('bossTelegraph'); lastD=d;
    if(!bm.tip){ bm.tip=true; setTimeout(()=>UI.toast('🔥 It takes wing! Get out of the burning line when it swoops — after its last run it overheats and lands, its heart open.',3600),300); }
    return true; }
  function eTick(d,K,F){ const bm=d.bm, p=K.P(), lv=ENGINE.level, ph=d.bf.ph, C=centre(K), c=K.A().cfg; bm.t++; lastK=K; lastD=d; d.walking=false; d.guardUntil=0; d.bfOpen=false; d.bfActing=true;
    if(bm.st==='launch'){ const k=Math.min(1,bm.t/30); d.alt=EH.circleAlt*ease(k); d.pose=k<0.5?'launch':'fly'; d.poseK=k; if(bm.t===10) K.dust(d.x,d.z); if(bm.t%16===0) SFX.play('wingbeat');
      if(k>=1){ bm.st='circle'; bm.t=0; bm.r=Math.min(c.W||20,c.H||20)*0.3; bm.a=Math.atan2(d.x-C.x,d.z-C.z); bm.x0=d.x; bm.z0=d.z; } return false; }
    if(bm.st==='circle'){ const T=EH.circleT[ph]; bm.a+=0.018; const tx=C.x+Math.sin(bm.a)*bm.r, tz=C.z+Math.cos(bm.a)*bm.r, e=Math.min(1,bm.t/30); d.x=lerp(bm.x0,tx,e); d.z=lerp(bm.z0,tz,e); d.alt=EH.circleAlt+Math.sin(bm.t*0.08)*0.2; d.face=bm.a+PI/2; d.pose='fly'; d.poseK=bm.t; if(bm.t%16===0) SFX.play('wingbeat');
      if(bm.t>=T){ bm.st='aim'; bm.t=0; } return false; }
    if(bm.st==='aim'){ const tel=Math.round(EH.tel*(ph>=2?0.85:1)), k=Math.min(1,bm.t/tel); d.pose='fly'; d.alt=EH.circleAlt; if(bm.t%16===0) SFX.play('wingbeat');
      if(k<0.7){ bm.tx=p.x; bm.tz=p.z; } const a=Math.atan2(bm.tx-d.x,bm.tz-d.z); d.face=a; const w=wallPoint(K,bm.tx,bm.tz,a), L=Math.max(1,Math.hypot(w.x-d.x,w.z-d.z));
      if(!bm.P){ bm.P=BOSSFIGHT._paint(K,'thrust',{w:EH.runW,reach:L,un:true}); bm.P.len0=L; SFX.play('bossTelegraph'); } bm.P.g.scale.set(1,1,L/bm.P.len0); BOSSFIGHT._place(bm.P,d.x,d.z,a); BOSSFIGHT._fill(bm.P,k);
      if(bm.t>=tel){ BOSSFIGHT._fire(bm.P); bm.P=null; bm.st='run'; bm.t=0; bm.dx=Math.sin(a); bm.dz=Math.cos(a); bm.ex=w.x; bm.ez=w.z; bm.hitDone=false; bm.a0=d.alt; SFX.play('bossRoar'); } return false; }
    if(bm.st==='run'){ const k=Math.min(1,bm.t/18); d.alt=lerp(bm.a0,EH.runAlt,ease(k)); d.pose='dive'; d.poseK=0.5;
      const nx=d.x+bm.dx*EH.runSpd, nz=d.z+bm.dz*EH.runSpd, end=(bm.ex-nx)*bm.dx+(bm.ez-nz)*bm.dz<0.3||bm.t>220||(bm.runs===1&&(nx-bm.tx)*bm.dx+(nz-bm.tz)*bm.dz>2.6);   /* the last run comes down just past you */ if(!end){ d.x=nx; d.z=nz; }
      if(bm.t%3===0) flameAt(K,d.x+(Math.random()-0.5)*0.6,d.z+(Math.random()-0.5)*0.6); if(bm.t%9===0) SFX.play('bossStrike');
      const ig=lv._emberIgnite; if(ig) ig(Math.floor(d.x),Math.floor(d.z));
      const rx=p.x-d.x, rz=p.z-d.z, along=rx*bm.dx+rz*bm.dz, side=Math.abs(rx*bm.dz-rz*bm.dx);
      if(!bm.hitDone&&along<0.4&&along>-0.5&&side<EH.runW*0.5){ bm.hitDone=true; const pl=K.pl; if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0){ K.hurt((6+(d.level||5)*0.9)*EH.runDmg); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Scorched!','#ffb060'); } }
      if(end){ bm.runs--; bm.t=0; bm.a0=d.alt; bm.st=bm.runs>0?'climb':'land'; } return false; }
    if(bm.st==='climb'){ const k=Math.min(1,bm.t/34); d.alt=lerp(bm.a0,EH.circleAlt,ease(k)); d.pose='fly'; d.x-=bm.dx*0.04*(1-k); d.z-=bm.dz*0.04*(1-k); if(bm.t%16===0) SFX.play('wingbeat'); if(k>=1){ bm.st='aim'; bm.t=0; } return false; }
    if(bm.st==='land'){ const k=Math.min(1,bm.t/20); d.alt=bm.a0*(1-k); d.pose='fall'; d.poseK=bm.t;
      if(k>=1){ K.dust(d.x,d.z); K.shake(0.5); SFX.play('hit'); land(d,K,EH.heatT[ph],'Overheated — strike the heart!'); bm.cool=now()+EH.cool;
        if(!steam){ steam=new THREE.Group(); for(let i=0;i<6;i++){ const s=new THREE.Mesh(new THREE.SphereGeometry(0.22,6,5),new THREE.MeshBasicMaterial({color:0xf0f0f0,transparent:true,opacity:0.35,depthWrite:false})); s.userData.o=i; steam.add(s); } K.A().fx.add(steam); }
        steam.userData.d=d; steam.userData.until=now()+EH.heatT[ph]*16.7;
        if(!bm.tipDown){ bm.tipDown=true; UI.toast('♨ Its furnace is spent — it can’t guard. Strike!',2000); } } return false; }
    return true; }
  function tickSteam(){ if(!steam) return; const d=steam.userData.d; if(!d||now()>steam.userData.until||!d.alive){ steam.visible=false; return; } steam.visible=true; const lv=ENGINE.level, H=(d.g.userData.tall||3.2)*d.g.scale.y, t=now()/1000;
    steam.children.forEach(s=>{ const o=s.userData.o, k=((t*0.6+o/6)%1); s.position.set(d.x+Math.sin(o*2.1)*0.3*k,lv.ground(d.x,d.z)+H*0.55+k*1.6,d.z+Math.cos(o*2.1)*0.3*k); s.scale.setScalar(0.6+k*1.6); s.material.opacity=0.35*(1-k); }); }
  // ── THE FROST REVENANT: the ice lane, the mirrors, the whiteout ──
  let lane=null, mirrors=[], prints=[], eyesM=null, white=null;
  function fClear(d){ if(lane&&lane.parent) lane.parent.remove(lane); lane=null; mirrors.forEach(m=>{ if(m.a&&m.a.alive){ m.a.alive=false; m.a.hp=0; } if(m.a&&m.a.g&&m.a.g.parent) m.a.g.parent.remove(m.a.g); if(m.eyes&&m.eyes.parent) m.eyes.parent.remove(m.eyes); }); mirrors=[];
    prints.forEach(p=>p.m.parent&&p.m.parent.remove(p.m)); prints=[]; if(eyesM&&eyesM.parent) eyesM.parent.remove(eyesM); eyesM=null; whiteout(0); if(d&&d.g) d.g.userData.hidden=false; }
  let fog0=null;
  function whiteout(k){ const sc=fog0?fog0.sc:ENGINE.level&&ENGINE.level.scene, f=sc&&sc.fog; if(!f) return;
    if(!fog0){ if(!k) return; fog0={sc,c:f.color.clone(),n:f.near,f:f.far,bg:sc.background&&sc.background.isColor?sc.background.clone():null}; }
    const W=new THREE.Color(0xe6f2ff); f.color.copy(fog0.c).lerp(W,k); f.near=fog0.n+(0.6-fog0.n)*k; f.far=fog0.f+(7.5-fog0.f)*k; if(fog0.bg) sc.background.copy(fog0.bg).lerp(W,k);
    if(!k){ f.color.copy(fog0.c); f.near=fog0.n; f.far=fog0.f; if(fog0.bg) sc.background.copy(fog0.bg); fog0=null; } }
  const fires=()=>(ENGINE.level&&ENGINE.level._frostFires)||[];
  const byFire=(x,z,r)=>fires().some(f=>Math.hypot(f.x-x,f.z-z)<=r);
  function iceMat(op){ return new THREE.MeshPhongMaterial({color:0x9fd8f0,emissive:0x0a2a3a,transparent:true,opacity:op,shininess:120,specular:0xffffff,depthWrite:false}); }
  function ghostCopy(d){ const c=d.g.clone(true), m=iceMat(0.42); c.traverse(o=>{ if(o.isMesh||o.isPoints||o.isSprite){ if(o.isMesh) o.material=m; else o.visible=false; } }); c.userData={mats:[m]}; c.animate=null; return c; }
  function pillar(){ const g=new THREE.Group(), m=iceMat(0.62); const p=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.62,2.6,6),m); p.position.y=1.3; g.add(p); for(let i=0;i<4;i++){ const s=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.9,5),m); const a=i*1.7; s.position.set(Math.sin(a)*0.5,0.4,Math.cos(a)*0.5); s.rotation.set(Math.cos(a)*0.5,0,-Math.sin(a)*0.5); g.add(s); } g.userData.mats=[m]; return g; }
  function eyePair(col){ const g=new THREE.Group(); [-0.09,0.09].forEach(x=>{ const e=new THREE.Mesh(new THREE.SphereGeometry(0.05,8,6),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.95,depthWrite:false,blending:THREE.AdditiveBlending,fog:false})); e.position.x=x; g.add(e); const h=new THREE.Mesh(new THREE.SphereGeometry(0.13,8,6),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.3,depthWrite:false,blending:THREE.AdditiveBlending,fog:false})); h.position.x=x; g.add(h); }); return g; }
  function fUp(d,K){ const bm=d.bm||(d.bm={}), ph=d.bf.ph; if((bm.cool||0)>now()||Math.random()>FR.chance[ph]) return false;
    const r=Math.random(); bm.plan=FR.force||(ph>=2?(r<0.4?'blizzard':r<0.7?'mirror':'skate'):ph>=1?(r<0.5?'mirror':'skate'):'skate');
    bm.air=true; bm.hide=false; bm.st=bm.plan==='skate'?'freeze':bm.plan==='mirror'?'raise':'white'; bm.t=0; d.bf.mode='air'; d.pose='cast'; d.poseK=0; SFX.play('bossTelegraph');
    const tips={skate:'❄ It freezes a lane across the floor and skates down it! Get out of the line.',mirror:'❄ It steps into the ice! Strike the pillar where its eyes burn blue — before it comes out of another.',blizzard:'❄ A whiteout! Watch for its eyes and footprints — and get to a fire: the flames burn the white away.'};
    bm.tips=bm.tips||{}; if(!bm.tips[bm.plan]){ bm.tips[bm.plan]=1; setTimeout(()=>UI.toast(tips[bm.plan],3400),300); }
    return true; }
  function fEnd(d,F,open){ const bm=d.bm; bm.air=false; bm.hide=false; bm.st=null; bm.cool=now()+FR.cool; d.alt=0; d.g.userData.hidden=false; whiteout(0); if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; }
    if(open){ d.bf.mode='recover'; d.bf.t=F.recover; d.bfOpen=true; d.pose='recover'; } else { d.bf.mode='stalk'; d.bf.t=F.idle[d.bf.ph]; d.pose=null; } }
  function fLand(d,K,T,msg){ const bm=d.bm; bm.hide=false; d.g.userData.hidden=false; whiteout(0); if(eyesM&&eyesM.parent) eyesM.parent.remove(eyesM); eyesM=null; land(d,K,T,msg); bm.cool=now()+FR.cool; }
  function fOut(d,K,how){ const bm=d.bm; if(bm.st!=='inside'||!bm.true) return false; const p=K.P(), s0=bm.true; if(how==='strike'&&Math.hypot(p.x-s0.x,p.z-s0.z)>2.2) return false;
    mirrors.forEach(m=>{ if(m.a&&m.a.alive){ m.a.alive=false; m.a.hp=0; } if(m.a&&m.a.g&&m.a.g.parent) m.a.g.parent.remove(m.a.g); if(m.eyes&&m.eyes.parent) m.eyes.parent.remove(m.eyes); }); mirrors=[];
    const a=Math.atan2(p.x-s0.x,p.z-s0.z); d.x=s0.x+Math.sin(a)*0.7; d.z=s0.z+Math.cos(a)*0.7; d.face=a; d.g.position.x=d.x; d.g.position.z=d.z; K.dust(s0.x,s0.z); K.shake(0.45); SFX.play('hit');
    K.pop(s0.x,ENGINE.level.ground(s0.x,s0.z)+2.4,s0.z,'The ice shatters!','#bfefff'); fLand(d,K,FR.outT,'Thrown from the ice — strike!'); return true; }
  function fTick(d,K,F){ const bm=d.bm, p=K.P(), lv=ENGINE.level, ph=d.bf.ph, C=centre(K); bm.t++; lastK=K; d.walking=false; d.guardUntil=0; d.bfOpen=false; d.bfActing=true;
    // footprints fade
    for(let i=prints.length-1;i>=0;i--){ const f=prints[i]; f.t--; f.m.material.opacity=0.6*Math.min(1,f.t/60); if(f.t<=0){ f.m.parent&&f.m.parent.remove(f.m); prints.splice(i,1); } }
    if(lane&&lane.userData.t!==undefined&&--lane.userData.t<=0){ lane.parent&&lane.parent.remove(lane); lane=null; }
    // ── the ice lane ──
    if(bm.st==='freeze'){ const tel=Math.round(FR.tel*(ph>=2?0.85:1)), k=Math.min(1,bm.t/tel); d.pose='cast'; d.poseK=k; if(k<0.7){ bm.tx=p.x; bm.tz=p.z; } const a=Math.atan2(bm.tx-d.x,bm.tz-d.z); d.face=a; const w=wallPoint(K,bm.tx,bm.tz,a), L=Math.max(1,Math.hypot(w.x-d.x,w.z-d.z));
      if(!bm.P){ bm.P=BOSSFIGHT._paint(K,'thrust',{w:FR.laneW,reach:L,un:true}); bm.P.len0=L; } bm.P.g.scale.set(1,1,L/bm.P.len0); BOSSFIGHT._place(bm.P,d.x,d.z,a); BOSSFIGHT._fill(bm.P,k);
      if(bm.t>=tel){ BOSSFIGHT._fire(bm.P); bm.P=null; bm.st='skate'; bm.t=0; bm.dx=Math.sin(a); bm.dz=Math.cos(a); bm.ex=w.x; bm.ez=w.z; bm.hitDone=false; bm.x0=d.x; bm.z0=d.z; SFX.play('bossRoar');
        if(lane&&lane.parent) lane.parent.remove(lane); lane=new THREE.Mesh(new THREE.PlaneGeometry(FR.laneW*0.9,L),new THREE.MeshPhongMaterial({color:0xd8f4ff,emissive:0x2a4a5a,transparent:true,opacity:0.55,shininess:140,depthWrite:false})); lane.geometry.translate(0,L/2,0); lane.rotation.x=-PI/2; lane.rotation.z=-a+PI; lane.position.set(d.x,lv.ground(d.x,d.z)+0.03,d.z); lane.rotation.order='YXZ'; lane.rotation.set(-PI/2,a,0); lane.userData.t=420; K.A().fx.add(lane); } return false; }
    if(bm.st==='skate'){ d.pose='strike'; d.poseK=0.5; const nx=d.x+bm.dx*FR.skateSpd, nz=d.z+bm.dz*FR.skateSpd, end=(bm.ex-nx)*bm.dx+(bm.ez-nz)*bm.dz<0.4||bm.t>200; if(!end){ d.x=nx; d.z=nz; } if(bm.t%5===0) K.dust(d.x,d.z);
      const rx=p.x-d.x, rz=p.z-d.z, along=rx*bm.dx+rz*bm.dz, side=Math.abs(rx*bm.dz-rz*bm.dx);
      if(!bm.hitDone&&along<0.4&&along>-0.5&&side<FR.laneW*0.55){ bm.hitDone=true; const pl=K.pl; if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0){ if(K.parryNow()){ K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Parried!','#ffe27a'); SFX.play('parry'); K.spirit&&K.spirit(); bm.parried=true; } else { K.hurt((6+(d.level||5)*0.9)*FR.skateDmg); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Frostbitten!','#bfefff'); } } }
      if(end){ // it skids to a halt — and two of it stand there
        bm.st='poised'; bm.t=0; K.dust(d.x,d.z); SFX.play('step'); const n=FR.mirrors[ph], lvl=Math.max(1,(d.level||6)-3);
        for(let i=0;i<n;i++){ let a2=Math.atan2(p.x-d.x,p.z-d.z)+(i?-1:1)*1.3, x=0, z=0, ok=false; for(let tr=0;tr<10&&!ok;tr++){ x=d.x+Math.sin(a2)*2.2; z=d.z+Math.cos(a2)*2.2; ok=K.walk(x,z); if(!ok) a2+=0.35; } if(!ok) continue;
          const g=ghostCopy(d); g.rotation.y=d.face; const a=COMBAT.add({x,z,hp:1,level:lvl,speed:0,mirror:true,model:g}); if(a){ a.g.scale.copy(d.g.scale); a.g.position.set(x,lv.ground(x,z),z); mirrors.push({a,decoy:true}); } }
        // which is which? they swap places, quick
        if(mirrors.length&&Math.random()<0.6){ const m=mirrors[Math.random()*mirrors.length|0].a, ox=d.x, oz=d.z; d.x=m.x; d.z=m.z; m.x=ox; m.z=oz; m.g.position.set(ox,lv.ground(ox,oz),oz); d.g.position.x=d.x; d.g.position.z=d.z; }
        if(bm.parried){ bm.parried=false; fLand(d,K,FR.parryT,'Off balance — strike!'); clearMirrorsLater(); } } return false; }
    if(bm.st==='poised'){ d.pose=null; d.bfOpen=true; d.bfActing=true; // the real one is open; the copies shatter at a touch, biting back with cold
      mirrors.forEach(m=>{ if(m.done) return; if(!m.a.alive||m.a.hp<=0){ m.done=true; if(m.a.g&&m.a.g.parent) m.a.g.parent.remove(m.a.g); K.dust(m.a.x,m.a.z); SFX.play('hit'); K.pop(m.a.x,lv.ground(m.a.x,m.a.z)+2.2,m.a.z,'A mirror of ice!','#bfefff'); const pl=K.pl; if(Math.hypot(p.x-m.a.x,p.z-m.a.z)<2&&pl.iframes<=0) K.hurt((6+(d.level||5)*0.9)*0.5); } });
      if(bm.t>=FR.poiseT){ mirrors.forEach(m=>{ if(m.a&&m.a.alive){ m.a.alive=false; m.a.hp=0; } if(m.a&&m.a.g&&m.a.g.parent) m.a.g.parent.remove(m.a.g); }); mirrors=[]; fEnd(d,F,false); } return false; }
    // ── the ice mirrors it walks through ──
    if(bm.st==='raise'){ const k=Math.min(1,bm.t/30); d.pose='cast'; d.poseK=k;
      if(bm.t===1){ mirrors=[]; const lvl=Math.max(1,(d.level||6)-3), n=FR.pillars[ph]; for(let i=0;i<n;i++){ let a=i/n*PI*2+Math.random()*0.5, x=0, z=0, ok=false; for(let tr=0;tr<14&&!ok;tr++){ const r=3.4+Math.random()*1.6; x=p.x+Math.sin(a)*r; z=p.z+Math.cos(a)*r; ok=K.walk(x,z)&&mirrors.every(m=>Math.hypot(m.x-x,m.z-z)>2.2); if(!ok) a+=0.4; } if(!ok) continue;
          const a2=COMBAT.add({x,z,hp:1,level:lvl,speed:0,mirror:true,prop:true,model:pillar()}); if(a2){ a2.g.position.set(x,lv.ground(x,z),z); mirrors.push({a:a2,x,z}); K.dust(x,z); } } SFX.play('bossStrike'); }
      mirrors.forEach(m=>{ if(m.a.g) m.a.g.scale.setScalar(Math.max(0.05,k)); });
      if(k>=1){ if(!mirrors.length){ fEnd(d,F,false); return false; } // in it goes — the pillar nearest itself
        let best=mirrors[0]; mirrors.forEach(m=>{ if(Math.hypot(m.x-d.x,m.z-d.z)<Math.hypot(best.x-d.x,best.z-d.z)) best=m; }); bm.to=best; bm.st='walkIn'; bm.t=0; } return false; }
    if(bm.st==='walkIn'){ const dx=bm.to.x-d.x, dz=bm.to.z-d.z, L=Math.hypot(dx,dz); d.face=Math.atan2(dx,dz); d.walking=true; if(L>0.15){ const v=Math.min(L,0.12); d.x+=dx/L*v; d.z+=dz/L*v; }
      if(L<=0.15||bm.t>200){ d.walking=false; bm.true=bm.to; bm.st='inside'; bm.t=0; bm.hide=true; d.g.userData.hidden=true; bm.hold=FR.hold[ph]; const e=eyePair(0x6ad8ff); e.position.set(bm.true.x,lv.ground(bm.true.x,bm.true.z)+1.95,bm.true.z); K.A().fx.add(e); bm.true.eyes=e; SFX.play('bossTelegraph'); } return false; }
    if(bm.st==='inside'){ if(bm.true.eyes){ bm.true.eyes.lookAt(p.x,bm.true.eyes.position.y,p.z); bm.true.eyes.children.forEach(c=>c.scale.setScalar(0.85+Math.sin(bm.t*0.4)*0.2)); }
      if(!bm.true.a.alive||bm.true.a.hp<=0){ fOut(d,K,'shot'); return false; }
      mirrors.forEach(m=>{ if(m!==bm.true&&!m.done&&(!m.a.alive||m.a.hp<=0)){ m.done=true; if(m.a.g&&m.a.g.parent) m.a.g.parent.remove(m.a.g); K.dust(m.x,m.z); SFX.play('hit'); K.pop(m.x,lv.ground(m.x,m.z)+2.2,m.z,'Empty ice!','#bfefff'); } });
      if(bm.t>=bm.hold){ // out it comes — from the ice behind you
        const opts=mirrors.filter(m=>m!==bm.true&&!m.done); const from=opts.length?opts.sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0]:bm.true;
        mirrors.forEach(m=>{ if(m.a&&m.a.alive){ m.a.alive=false; m.a.hp=0; } if(m!==from&&m.a&&m.a.g&&m.a.g.parent) m.a.g.parent.remove(m.a.g); if(m.eyes&&m.eyes.parent) m.eyes.parent.remove(m.eyes); });
        bm.from=from; d.x=from.x; d.z=from.z; d.g.position.x=d.x; d.g.position.z=d.z; bm.st='emerge'; bm.t=0; bm.P=BOSSFIGHT._paint(K,'slam',{reach:FR.burstR,un:true}); BOSSFIGHT._place(bm.P,d.x,d.z,0); SFX.play('bossTelegraph'); } return false; }
    if(bm.st==='emerge'){ const tel=34, k=Math.min(1,bm.t/tel); BOSSFIGHT._fill(bm.P,k); if(bm.from.a&&bm.from.a.g) bm.from.a.g.rotation.z=Math.sin(bm.t*0.9)*0.05*k;
      if(bm.t>=tel){ BOSSFIGHT._fire(bm.P); bm.P=null; if(bm.from.a&&bm.from.a.g&&bm.from.a.g.parent) bm.from.a.g.parent.remove(bm.from.a.g); mirrors=[]; bm.hide=false; d.g.userData.hidden=false; K.dust(d.x,d.z); K.shake(0.45); SFX.play('bossStrike');
        const pl=K.pl; if(Math.hypot(p.x-d.x,p.z-d.z)<FR.burstR){ if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0) K.hurt((6+(d.level||5)*0.9)*FR.burstDmg); }
        d.face=Math.atan2(p.x-d.x,p.z-d.z); fEnd(d,F,true); } return false; }
    // ── the whiteout ──
    if(bm.st==='white'){ const k=Math.min(1,bm.t/40); whiteout(k); d.pose='cast'; d.poseK=k;
      if(k>=1){ bm.st='stalkW'; bm.t=0; bm.hide=true; d.g.userData.hidden=true; bm.ang=Math.atan2(d.x-p.x,d.z-p.z); bm.r=Math.max(4.5,Math.hypot(d.x-p.x,d.z-p.z)); eyesM=eyePair(0x9ae8ff); K.A().fx.add(eyesM); } return false; }
    if(bm.st==='stalkW'){ const H=(d.g.userData.tall||3.2)*d.g.scale.y; bm.ang+=0.012; bm.r=Math.max(1.3,bm.r-0.018); const tx=p.x+Math.sin(bm.ang)*bm.r, tz=p.z+Math.cos(bm.ang)*bm.r, dx=tx-d.x, dz=tz-d.z, L=Math.hypot(dx,dz);
      if(L>0.01){ const v=Math.min(L,0.09), nx=d.x+dx/L*v, nz=d.z+dz/L*v; if(K.walk(nx,nz)){ d.x=nx; d.z=nz; } else bm.ang+=0.1; d.face=Math.atan2(p.x-d.x,p.z-d.z); }
      eyesM.position.set(d.x,lv.ground(d.x,d.z)+H*0.82,d.z); eyesM.lookAt(p.x,eyesM.position.y,p.z);
      if(bm.t%18===0){ const fp=new THREE.Mesh(new THREE.CircleGeometry(0.16,10),new THREE.MeshBasicMaterial({color:0x2a4a6a,transparent:true,opacity:0.6,depthWrite:false,fog:false})); fp.rotation.x=-PI/2; fp.scale.y=1.6; const s=(bm.t/18)%2?1:-1; fp.position.set(d.x+Math.cos(d.face)*0.2*s,lv.ground(d.x,d.z)+0.03,d.z-Math.sin(d.face)*0.2*s); K.A().fx.add(fp); prints.push({m:fp,t:200}); SFX.play('step'); }
      // a fire near you burns the white away while it's close
      const near=Math.hypot(p.x-d.x,p.z-d.z); if(byFire(p.x,p.z,FR.fireR)&&near<3.2){ fReveal(d,K,F); return false; }
      if(bm.r<=1.35&&near<1.8){ bm.st='pounce'; bm.t=0; bm.P=BOSSFIGHT._paint(K,'slam',{reach:1.6,un:true}); BOSSFIGHT._place(bm.P,p.x,p.z,0); bm.px=p.x; bm.pz=p.z; SFX.play('bossTelegraph'); }
      if(bm.t>900) fReveal(d,K,F,true); return false; }
    if(bm.st==='pounce'){ const k=Math.min(1,bm.t/26); BOSSFIGHT._fill(bm.P,k); if(eyesM) eyesM.children.forEach(c=>c.scale.setScalar(1+k*0.6));
      if(byFire(p.x,p.z,FR.fireR)){ if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; } fReveal(d,K,F); return false; }
      if(k>=1){ BOSSFIGHT._fire(bm.P); bm.P=null; const pl=K.pl; if(Math.hypot(p.x-bm.px,p.z-bm.pz)<1.6){ if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0){ K.hurt((6+(d.level||5)*0.9)*FR.pounceDmg); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Out of the white!','#bfefff'); } }
        if(eyesM&&eyesM.parent) eyesM.parent.remove(eyesM); eyesM=null; d.x=bm.px+(d.x-bm.px)*0.4; d.z=bm.pz+(d.z-bm.pz)*0.4; fEnd(d,F,true); } return false; }
    return true; }
  function fReveal(d,K,F,quiet){ const lv=ENGINE.level; if(eyesM&&eyesM.parent) eyesM.parent.remove(eyesM); eyesM=null; if(d.bm.P){ BOSSFIGHT._fade(d.bm.P); d.bm.P=null; }
    if(quiet){ fEnd(d,F,false); return; } K.pop(d.x,lv.ground(d.x,d.z)+2.6,d.z,'The fire burns the white away!','#ffd090'); SFX.play('bossRoar'); fLand(d,K,FR.revealT,'Caught in the firelight — strike!'); if(!d.bm.tipDown){ d.bm.tipDown=true; UI.toast('⬇ Seen! It can’t guard. Strike!',2000); } }
  function clearMirrorsLater(){ mirrors.forEach(m=>{ if(m.a&&m.a.alive){ m.a.alive=false; m.a.hp=0; } if(m.a&&m.a.g&&m.a.g.parent) m.a.g.parent.remove(m.a.g); }); mirrors=[]; }
  // ── THE CHAR DEMON: the charge, the pyres, the burning wings ──
  let pyres=[], sweepM=null;
  function pyreModel(){ const g=new THREE.Group(), st=new THREE.MeshPhongMaterial({color:0x5a5048,flatShading:true}), ir=new THREE.MeshPhongMaterial({color:0x2a2420,flatShading:true});
    const c=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.55,1.5,8),st); c.position.y=0.75; g.add(c); const bowl=new THREE.Mesh(new THREE.CylinderGeometry(0.62,0.4,0.25,10),ir); bowl.position.y=1.6; g.add(bowl);
    const f1=new THREE.Mesh(new THREE.ConeGeometry(0.45,0.9,7),new THREE.MeshBasicMaterial({color:0xff6a10,transparent:true,opacity:0.85,depthWrite:false,blending:THREE.AdditiveBlending})); f1.position.y=2.1; g.add(f1); g.userData.fire=f1; g.userData.mats=[st,ir]; return g; }
  function cClear(){ pyres.forEach(p=>{ if(p.a&&p.a.alive){ p.a.alive=false; p.a.hp=0; } if(p.a&&p.a.g&&p.a.g.parent) p.a.g.parent.remove(p.a.g); }); pyres=[]; if(sweepM){ BOSSFIGHT._fade(sweepM); sweepM=null; } }
  function cUp(d,K){ const bm=d.bm||(d.bm={}), ph=d.bf.ph; if((bm.cool||0)>now()||Math.random()>CD.chance[ph]) return false;
    const r=Math.random(); bm.plan=CD.force||(ph>=2?(r<0.4?'fly':r<0.7?'pyre':'charge'):ph>=1?(r<0.55?'pyre':'charge'):'charge');
    bm.air=true; bm.st=bm.plan==='charge'?'lower':bm.plan==='pyre'?'raise':'rise'; bm.t=0; bm.charges=CD.charges[ph]; bm.wing=0; d.bf.mode='air'; lastD=d; SFX.play('bossTelegraph');
    const tips={charge:'🐂 It lowers its horns! Sidestep at the last moment — let it hit the wall.',pyre:'🔥 It leaps onto a pyre! Topple the pyre it stands on and it falls.',fly:'🔥 It takes wing! Shoot its burning wings — three arrows bring it down.'};
    bm.tips=bm.tips||{}; if(!bm.tips[bm.plan]){ bm.tips[bm.plan]=1; setTimeout(()=>UI.toast(tips[bm.plan],3200),300); }
    return true; }
  function cEnd(d,F,open){ const bm=d.bm; bm.air=false; bm.st=null; bm.cool=now()+CD.cool; d.alt=0; if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; } cClear();
    if(open){ d.bf.mode='recover'; d.bf.t=F.recover; d.bfOpen=true; d.pose='recover'; } else { d.bf.mode='stalk'; d.bf.t=F.idle[d.bf.ph]; d.pose=null; } }
  function cLand(d,K,T,msg){ cClear(); land(d,K,T,msg); d.bm.cool=now()+CD.cool; }
  function cTick(d,K,F){ const bm=d.bm, p=K.P(), lv=ENGINE.level, ph=d.bf.ph, C=centre(K); bm.t++; lastK=K; lastD=d; d.walking=false; d.guardUntil=0; d.bfOpen=false; d.bfActing=true;
    // ── the charge ──
    if(bm.st==='lower'){ const tel=Math.round(CD.tel*(ph>=2?0.85:1)), k=Math.min(1,bm.t/tel); d.pose='wind'; d.poseK=k; if(k<0.75){ bm.tx=p.x; bm.tz=p.z; } const a=Math.atan2(bm.tx-d.x,bm.tz-d.z); d.face=a; const w=wallPoint(K,d.x,d.z,a), L=Math.max(1,Math.hypot(w.x-d.x,w.z-d.z));
      if(!bm.P){ bm.P=BOSSFIGHT._paint(K,'thrust',{w:CD.chargeW,reach:L,un:true}); bm.P.len0=L; } bm.P.g.scale.set(1,1,L/bm.P.len0); BOSSFIGHT._place(bm.P,d.x,d.z,a); BOSSFIGHT._fill(bm.P,k); if(bm.t%10===0) K.dust(d.x-Math.sin(a)*0.5,d.z-Math.cos(a)*0.5);
      if(bm.t>=tel){ BOSSFIGHT._fire(bm.P); bm.P=null; bm.st='charge'; bm.t=0; bm.dx=Math.sin(a); bm.dz=Math.cos(a); bm.hitDone=false; bm.gored=false; SFX.play('bossRoar'); } return false; }
    if(bm.st==='charge'){ d.pose='dive'; d.poseK=0.5; d.walking=true; const nx=d.x+bm.dx*CD.chargeSpd, nz=d.z+bm.dz*CD.chargeSpd, wall=!K.walk(nx+bm.dx*0.4,nz+bm.dz*0.4)||bm.t>160; if(!wall){ d.x=nx; d.z=nz; }
      if(bm.t%4===0){ K.dust(d.x,d.z); SFX.play('step'); } if(bm.t%5===0) flameAt(K,d.x-bm.dx*0.4,d.z-bm.dz*0.4);
      const rx=p.x-d.x, rz=p.z-d.z, along=rx*bm.dx+rz*bm.dz, side=Math.abs(rx*bm.dz-rz*bm.dx);
      if(!bm.hitDone&&along<0.5&&along>-0.4&&side<CD.chargeW*0.55){ bm.hitDone=true; const pl=K.pl; if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0){ K.hurt((6+(d.level||5)*0.9)*CD.chargeDmg); K.knock(bm.dx*0.35,bm.dz*0.35); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Gored!','#ff9a6a'); bm.gored=true; } }
      if(wall){ K.shake(0.65); K.dust(d.x+bm.dx*0.5,d.z+bm.dz*0.5); SFX.play('hit'); bm.charges--;
        if(!bm.gored){ cLand(d,K,CD.crashT,'Into the wall — strike!'); if(!bm.tipDown){ bm.tipDown=true; UI.toast('⬇ Stunned against the stone — strike!',2000); } }
        else if(bm.charges>0){ bm.st='lower'; bm.t=0; } else cEnd(d,F,false); } return false; }
    // ── the pyres ──
    if(bm.st==='raise'){ const k=Math.min(1,bm.t/30); d.pose='cast'; d.poseK=k;
      if(bm.t===1){ pyres=[]; const lvl=Math.max(1,(d.level||6)-2); for(let i=0;i<3;i++){ let a=i/3*PI*2+Math.random()*0.6, x=0, z=0, ok=false; for(let tr=0;tr<14&&!ok;tr++){ const r=4+Math.random()*2.5; x=C.x+Math.sin(a)*r; z=C.z+Math.cos(a)*r; ok=K.walk(x,z)&&pyres.every(q=>Math.hypot(q.x-x,q.z-z)>3)&&Math.hypot(x-p.x,z-p.z)>2.2; if(!ok) a+=0.4; } if(!ok) continue;
          const a2=COMBAT.add({x,z,hp:CD.pyreHp+lvl,level:lvl,speed:0,pyre:true,prop:true,model:pyreModel()}); if(a2){ a2.g.position.set(x,lv.ground(x,z),z); pyres.push({a:a2,x,z}); K.dust(x,z); } } SFX.play('bossStrike'); }
      pyres.forEach(q=>{ if(q.a.g) q.a.g.scale.set(1,Math.max(0.05,k),1); });
      if(k>=1){ if(!pyres.length){ cEnd(d,F,false); return false; } bm.st='leap'; bm.t=0; bm.to=pyres[Math.random()*pyres.length|0]; bm.x0=d.x; bm.z0=d.z; bm.a0=d.alt||0; bm.leaps=CD.leaps[ph]; } return false; }
    if(bm.st==='leap'){ const T=36, k=Math.min(1,bm.t/T), e=ease(k); d.x=lerp(bm.x0,bm.to.x,e); d.z=lerp(bm.z0,bm.to.z,e); d.alt=lerp(bm.a0,CD.perchAlt,k)+Math.sin(k*PI)*2.2; d.pose=k<0.3?'launch':'fly'; d.poseK=k; d.face=Math.atan2(bm.to.x-bm.x0,bm.to.z-bm.z0);
      if(k>=1){ d.alt=CD.perchAlt; bm.st='perch'; bm.t=0; K.dust(d.x,d.z); K.shake(0.3); SFX.play('hit'); bm.rain=0; } return false; }
    if(bm.st==='perch'){ d.alt=CD.perchAlt; d.pose=null; d.face=Math.atan2(p.x-d.x,p.z-d.z);
      if(!bm.to.a.alive||bm.to.a.hp<=0){ K.pop(d.x,lv.ground(d.x,d.z)+3.2,d.z,'The pyre topples!','#ffd090'); SFX.play('bossRoar'); if(bm.to.a.g&&bm.to.a.g.parent) bm.to.a.g.parent.remove(bm.to.a.g); bm.st='tumble'; bm.t=0; bm.v=0; if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; } return false; }
      pyres.forEach(q=>{ if(q.a.g&&q.a.g.userData.fire) q.a.g.userData.fire.scale.set(1,1+Math.sin(bm.t*0.3+q.x)*0.25,1); });
      // fire rains where you stand
      if(!bm.P&&++bm.rain>=CD.rainEvery[ph]){ bm.rain=0; bm.P=BOSSFIGHT._paint(K,'slam',{reach:1.15,un:true}); bm.rx=p.x; bm.rz=p.z; bm.rt=0; SFX.play('bossTelegraph'); }
      if(bm.P){ bm.rt++; const k=Math.min(1,bm.rt/34); if(k<0.65){ bm.rx=p.x; bm.rz=p.z; } BOSSFIGHT._place(bm.P,bm.rx,bm.rz,0); BOSSFIGHT._fill(bm.P,k);
        if(k>=1){ BOSSFIGHT._fire(bm.P); bm.P=null; SFX.play('bossStrike'); for(let i=0;i<4;i++) flameAt(K,bm.rx+(Math.random()-0.5)*1.2,bm.rz+(Math.random()-0.5)*1.2); const pl=K.pl; if(Math.hypot(p.x-bm.rx,p.z-bm.rz)<1.15){ if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0) K.hurt((6+(d.level||5)*0.9)*0.9); } } }
      if(bm.t>=CD.perchT[ph]&&!bm.P){ const live=pyres.filter(q=>q!==bm.to&&q.a.alive&&q.a.hp>0); bm.leaps--; if(live.length&&bm.leaps>0){ bm.x0=d.x; bm.z0=d.z; bm.a0=d.alt; bm.to=live[Math.random()*live.length|0]; bm.st='leap'; bm.t=0; } else { bm.st='hop'; bm.t=0; bm.a0=d.alt; const a=Math.atan2(p.x-d.x,p.z-d.z); bm.hx=d.x+Math.sin(a)*1.6; bm.hz=d.z+Math.cos(a)*1.6; } } return false; }
    if(bm.st==='tumble'){ bm.v=(bm.v||0)+0.025; d.alt=Math.max(0,d.alt-bm.v); d.pose='fall'; d.poseK=bm.t; if(d.alt<=0){ K.dust(d.x,d.z); K.shake(0.55); SFX.play('hit'); cLand(d,K,CD.toppleT,'Thrown down — strike!'); if(!bm.tipDown){ bm.tipDown=true; UI.toast('⬇ Down off the pyre — strike!',2000); } } return false; }
    if(bm.st==='hop'){ const k=Math.min(1,bm.t/24); d.x=lerp(d.x,bm.hx,0.1); d.z=lerp(d.z,bm.hz,0.1); d.alt=bm.a0*(1-k)+Math.sin(k*PI)*0.8; d.pose='fall'; if(k>=1){ if(!K.walk(d.x,d.z)){ d.x+=(C.x-d.x)*0.3; d.z+=(C.z-d.z)*0.3; } K.dust(d.x,d.z); cEnd(d,F,false); } return false; }
    // ── the burning wings ──
    if(bm.st==='rise'){ const k=Math.min(1,bm.t/36); d.alt=CD.flyAlt*ease(k); d.pose=k<0.5?'launch':'fly'; d.poseK=k; if(bm.t%14===0) SFX.play('wingbeat'); const dx=C.x-d.x, dz=C.z-d.z; d.x+=dx*0.03; d.z+=dz*0.03;
      if(k>=1){ bm.st='sweep'; bm.t=0; bm.sa=Math.atan2(p.x-d.x,p.z-d.z)+PI*0.6; bm.sd=Math.random()<0.5?1:-1; sweepM=BOSSFIGHT._paint(K,'thrust',{w:CD.sweepW,reach:CD.sweepR,un:true}); sweepM.len0=CD.sweepR; bm.hitT=0; } return false; }
    if(bm.st==='sweep'){ d.alt=CD.flyAlt+Math.sin(bm.t*0.07)*0.2; d.pose='fly'; d.poseK=bm.t; if(bm.t%14===0) SFX.play('wingbeat'); const warm=Math.min(1,bm.t/40);
      bm.sa+=bm.sd*CD.sweepSpd[ph]*warm; d.face=bm.sa; BOSSFIGHT._place(sweepM,d.x,d.z,bm.sa); BOSSFIGHT._fill(sweepM,warm<1?warm:0.85+Math.sin(bm.t*0.4)*0.1);
      if(warm>=1&&bm.t%4===0) flameAt(K,d.x+Math.sin(bm.sa)*(1.5+Math.random()*(CD.sweepR-1.5)),d.z+Math.cos(bm.sa)*(1.5+Math.random()*(CD.sweepR-1.5)));
      if(warm>=1){ const rx=p.x-d.x, rz=p.z-d.z, along=rx*Math.sin(bm.sa)+rz*Math.cos(bm.sa), side=Math.abs(rx*Math.cos(bm.sa)-rz*Math.sin(bm.sa)); if(bm.hitT>0) bm.hitT--;
        else if(along>0&&along<CD.sweepR&&side<CD.sweepW*0.5){ const pl=K.pl; if(pl.dashing>0||(K.airH&&K.airH()>0.25)){ bm.hitT=30; K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,pl.dashing>0?'Dodged':'Over it!','#8affd8'); } else if(pl.iframes<=0){ bm.hitT=40; K.hurt((6+(d.level||5)*0.9)*CD.sweepDmg); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Scorched!','#ffb060'); } } }
      if(bm.wing>=CD.wingHits){ if(sweepM){ BOSSFIGHT._fade(sweepM); sweepM=null; } bm.st='wingfall'; bm.t=0; bm.v=0; K.pop(d.x,lv.ground(d.x,d.z)+d.alt+2.4,d.z,'Its wings fail!','#ffd090'); SFX.play('bossRoar'); return false; }
      if(bm.t>=CD.sweepT[ph]){ if(sweepM){ BOSSFIGHT._fade(sweepM); sweepM=null; } bm.st='hop'; bm.t=0; bm.a0=d.alt; bm.hx=d.x; bm.hz=d.z; } return false; }
    if(bm.st==='wingfall'){ bm.v=(bm.v||0)+0.022; d.alt=Math.max(0,d.alt-bm.v); d.pose='fall'; d.poseK=bm.t; if(d.alt<=0){ K.dust(d.x,d.z); K.shake(0.6); SFX.play('hit'); cLand(d,K,CD.wingT,'Grounded — strike!'); if(!bm.tipDown){ bm.tipDown=true; UI.toast('⬇ Down on the floor — strike!',2000); } } return false; }
    return true; }
  // an arrow into the burning wings
  function shotAt(d,K){ if(!d||!d.boss||d.bossForm!==6||!air(d)||d.bm.st!=='sweep') return false; d.bm.wing++; const lv=ENGINE.level; K.pop(d.x,lv.ground(d.x,d.z)+d.alt+2.2,d.z,'Wing hit! ('+Math.min(d.bm.wing,CD.wingHits)+'/'+CD.wingHits+')','#ffd090'); SFX.play('hit'); return true; }
  // ── THE THUNDER LORD: the hammer leap, riding the lightning, the storm overhead ──
  let waves=[], flashes=[];
  function boltFlash(K,x,z,h){ const lv=ENGINE.level, g=new THREE.Group(); const m=new THREE.MeshBasicMaterial({color:0xbfe6ff,transparent:true,opacity:0.95,depthWrite:false,blending:THREE.AdditiveBlending,fog:false});
    const c=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.28,h||9,6,1,true),m); c.position.y=(h||9)/2; g.add(c); const c2=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.6,h||9,8,1,true),new THREE.MeshBasicMaterial({color:0x6ab8ff,transparent:true,opacity:0.4,depthWrite:false,blending:THREE.AdditiveBlending,fog:false})); c2.position.y=(h||9)/2; g.add(c2);
    g.position.set(x,lv.ground(x,z),z); K.A().fx.add(g); flashes.push({g,t:14}); K.shake(0.35); SFX.play('bossStrike'); }
  function shockwave(K,x,z,d){ const lv=ENGINE.level, m=new THREE.Mesh(new THREE.RingGeometry(0.9,1,48),new THREE.MeshBasicMaterial({color:0x8ad0ff,transparent:true,opacity:0.8,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending})); m.rotation.x=-PI/2; m.position.set(x,lv.ground(x,z)+0.06,z); K.A().fx.add(m); waves.push({m,x,z,r:0.5,hit:false,d}); }
  function tickWaves(K){ const p=K.P(), pl=K.pl, lv=ENGINE.level;
    for(let i=waves.length-1;i>=0;i--){ const w=waves[i]; w.r+=TL.waveSpd; w.m.scale.setScalar(w.r); w.m.material.opacity=0.8*Math.max(0,1-w.r/TL.waveMax);
      const dp=Math.hypot(p.x-w.x,p.z-w.z); if(!w.hit&&Math.abs(dp-w.r)<0.35){ w.hit=true; if(pl.dashing>0||(K.airH&&K.airH()>0.18)) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Over it!','#8affd8'); else if(pl.iframes<=0&&w.d){ K.hurt((6+(w.d.level||5)*0.9)*TL.waveDmg); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Shockwave!','#8ad0ff'); } }
      if(w.r>=TL.waveMax){ w.m.parent&&w.m.parent.remove(w.m); waves.splice(i,1); } }
    for(let i=flashes.length-1;i>=0;i--){ const f=flashes[i]; f.t--; f.g.children.forEach(c=>c.material.opacity*=0.82); f.g.scale.x=f.g.scale.z=1+Math.random()*0.3; if(f.t<=0){ f.g.parent&&f.g.parent.remove(f.g); flashes.splice(i,1); } } }
  function lClear(){ waves.forEach(w=>w.m.parent&&w.m.parent.remove(w.m)); waves=[]; flashes.forEach(f=>f.g.parent&&f.g.parent.remove(f.g)); flashes=[]; }
  function lUp(d,K){ const bm=d.bm||(d.bm={}), ph=d.bf.ph, cf=K.A().cfg; if(cf.quiet&&cf.quiet()) return false; if((bm.cool||0)>now()||Math.random()>TL.chance[ph]) return false;
    const r=Math.random(); bm.plan=TL.force||(ph>=2?(r<0.4?'storm':r<0.7?'ride':'leap'):ph>=1?(r<0.55?'ride':'leap'):'leap');
    bm.air=true; bm.hide=false; bm.st=bm.plan==='leap'?'crouch':bm.plan==='ride'?'charge':'ascend'; bm.t=0; bm.n=bm.plan==='leap'?TL.leaps[ph]:TL.rides[ph]; d.bf.mode='air'; SFX.play('bossTelegraph');
    const tips={leap:'🔨 He leaps! Get out of the ring before the hammer lands — and jump the shockwave. A missed slam leaves his hammer stuck.',ride:'⚡ He rides the lightning! Where the ground is marked, raise your shield as he lands — the charge turns back on him.',storm:'⛈ He rises into the storm! When a bolt comes down on you, raise your shield — turn it up into him.'};
    bm.tips=bm.tips||{}; if(!bm.tips[bm.plan]){ bm.tips[bm.plan]=1; setTimeout(()=>UI.toast(tips[bm.plan],3400),300); }
    return true; }
  function lEnd(d,F,open){ const bm=d.bm; bm.air=false; bm.hide=false; bm.st=null; bm.cool=now()+TL.cool; d.alt=0; d.g.userData.hidden=false; if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; }
    if(open){ d.bf.mode='recover'; d.bf.t=F.recover; d.bfOpen=true; d.pose='recover'; } else { d.bf.mode='stalk'; d.bf.t=F.idle[d.bf.ph]; d.pose=null; } }
  function lLand(d,K,T,msg){ d.bm.hide=false; d.g.userData.hidden=false; land(d,K,T,msg); d.bm.cool=now()+TL.cool; }
  const shielded=K=>K.parryNow()||(K.pl.blocking&&!(K.pl.guardBreak>0));
  function lTick(d,K,F){ const bm=d.bm, p=K.P(), lv=ENGINE.level, ph=d.bf.ph, C=centre(K), cf=K.A().cfg; bm.t++; lastK=K; d.walking=false; d.guardUntil=0; d.bfOpen=false; d.bfActing=true;
    if(cf.quiet&&cf.quiet()&&bm.st!=='fall'){ if(!K.walk(d.x,d.z)){ d.x+=(C.x-d.x)*0.3; d.z+=(C.z-d.z)*0.3; } lEnd(d,F,false); return false; }   // the storm on Ruth's people comes first
    // ── the hammer leap ──
    if(bm.st==='crouch'){ const k=Math.min(1,bm.t/18); d.pose='wind'; d.shape='slam'; d.poseK=k; if(k>=1){ bm.st='jump'; bm.t=0; bm.x0=d.x; bm.z0=d.z; bm.tx=p.x; bm.tz=p.z; bm.P=BOSSFIGHT._paint(K,'slam',{reach:TL.slamR,un:true}); K.dust(d.x,d.z); SFX.play('bossRoar'); } return false; }
    if(bm.st==='jump'){ const T=TL.jumpT[ph], k=Math.min(1,bm.t/T); if(k<0.6){ bm.tx=p.x; bm.tz=p.z; } const e=ease(k); d.x=lerp(bm.x0,bm.tx,e); d.z=lerp(bm.z0,bm.tz,e); d.alt=Math.sin(k*PI)*TL.jumpH; d.pose=k<0.8?'launch':'dive'; d.poseK=k; d.face=Math.atan2(bm.tx-bm.x0,bm.tz-bm.z0);
      BOSSFIGHT._place(bm.P,bm.tx,bm.tz,0); BOSSFIGHT._fill(bm.P,k);
      if(k>=1){ BOSSFIGHT._fire(bm.P); bm.P=null; d.alt=0; d.x=bm.tx; d.z=bm.tz; K.dust(d.x,d.z); K.shake(0.7); SFX.play('bossStrike'); shockwave(K,d.x,d.z,d); const pl=K.pl, dp=Math.hypot(p.x-d.x,p.z-d.z); bm.n--;
        if(dp<TL.slamR){ if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0) K.hurt((6+(d.level||5)*0.9)*TL.slamDmg); if(bm.n>0){ bm.st='crouch'; bm.t=0; } else lEnd(d,F,true); }
        else { lLand(d,K,TL.stuckT,'His hammer is stuck — strike!'); if(!bm.tipDown){ bm.tipDown=true; UI.toast('⬇ The hammer is buried in the floor — strike!',2000); } } } return false; }
    // ── riding the lightning ──
    if(bm.st==='charge'){ const k=Math.min(1,bm.t/24); d.pose='cast'; d.poseK=k; if(bm.t%6===0) K.dust(d.x+(Math.random()-0.5),d.z+(Math.random()-0.5)); if(k>=1){ boltFlash(K,d.x,d.z); bm.hide=true; d.g.userData.hidden=true; bm.st='mark'; bm.t=0; bm.P=BOSSFIGHT._paint(K,'slam',{reach:TL.rideR,un:true}); bm.tx=p.x; bm.tz=p.z; } return false; }
    if(bm.st==='mark'){ const tel=Math.round(TL.rideTel*(ph>=2?0.85:1)), k=Math.min(1,bm.t/tel); if(k<0.6){ const a=Math.random()*PI*2; bm.tx=p.x+Math.sin(a)*0.4; bm.tz=p.z+Math.cos(a)*0.4; } BOSSFIGHT._place(bm.P,bm.tx,bm.tz,0); BOSSFIGHT._fill(bm.P,k);
      if(bm.t>=tel){ BOSSFIGHT._fire(bm.P); bm.P=null; d.x=bm.tx; d.z=bm.tz; d.g.position.x=d.x; d.g.position.z=d.z; boltFlash(K,d.x,d.z); bm.hide=false; d.g.userData.hidden=false; d.face=Math.atan2(p.x-d.x,p.z-d.z); bm.n--;
        const pl=K.pl, dp=Math.hypot(p.x-d.x,p.z-d.z);
        if(dp<TL.rideR+0.3&&shielded(K)){ K.pop(p.x,lv.ground(p.x,p.z)+2.2,p.z,'Turned — the charge goes back into him!','#bfe6ff'); SFX.play('parry'); K.spirit&&K.spirit(); boltFlash(K,d.x,d.z,4); lLand(d,K,TL.turnT,'Stunned by his own storm — strike!'); return false; }
        if(dp<TL.rideR){ if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0){ K.hurt((6+(d.level||5)*0.9)*TL.rideDmg); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Struck!','#bfe6ff'); } }
        if(bm.n>0){ bm.st='charge'; bm.t=6; } else lEnd(d,F,true); } return false; }
    // ── the storm overhead ──
    if(bm.st==='ascend'){ const k=Math.min(1,bm.t/40); d.alt=TL.stormAlt*ease(k); d.pose='cast'; d.poseK=k; d.x+=(C.x-d.x)*0.03; d.z+=(C.z-d.z)*0.03; if(k>=1){ bm.st='storm'; bm.t=0; bm.calls=0; } return false; }
    if(bm.st==='storm'){ d.alt=TL.stormAlt+Math.sin(bm.t*0.05)*0.15; d.pose='cast'; d.poseK=1; d.face=Math.atan2(p.x-d.x,p.z-d.z); if(bm.t%9===0) K.dust(d.x+(Math.random()-0.5)*3,d.z+(Math.random()-0.5)*3);
      if(!bm.P&&bm.t%TL.callEvery[ph]===0){ bm.P=BOSSFIGHT._paint(K,'slam',{reach:1.1,un:true}); bm.bx=p.x; bm.bz=p.z; bm.bt=0; SFX.play('bossTelegraph'); }
      if(bm.P){ bm.bt++; const k=Math.min(1,bm.bt/40); if(k<0.6){ bm.bx=p.x; bm.bz=p.z; } BOSSFIGHT._place(bm.P,bm.bx,bm.bz,0); BOSSFIGHT._fill(bm.P,k);
        if(k>=1){ BOSSFIGHT._fire(bm.P); bm.P=null; boltFlash(K,bm.bx,bm.bz); const pl=K.pl, dp=Math.hypot(p.x-bm.bx,p.z-bm.bz);
          if(dp<1.1&&shielded(K)){ K.pop(p.x,lv.ground(p.x,p.z)+2.2,p.z,'Turned up into him!','#bfe6ff'); SFX.play('parry'); K.spirit&&K.spirit(); bm.st='fall'; bm.t=0; bm.v=0; boltFlash(K,d.x,d.z,lv.ground(d.x,d.z)+d.alt+2); return false; }
          if(dp<1.1){ if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0) K.hurt((6+(d.level||5)*0.9)*TL.callDmg); } } }
      if(bm.t>=TL.stormT[ph]&&!bm.P){ bm.st='descend'; bm.t=0; bm.a0=d.alt; } return false; }
    if(bm.st==='descend'){ const k=Math.min(1,bm.t/30); d.alt=bm.a0*(1-k); d.pose='fall'; if(k>=1){ K.dust(d.x,d.z); shockwave(K,d.x,d.z,d); lEnd(d,F,false); } return false; }
    if(bm.st==='fall'){ bm.v=(bm.v||0)+0.024; d.alt=Math.max(0,d.alt-bm.v); d.pose='fall'; d.poseK=bm.t; if(d.alt<=0){ K.dust(d.x,d.z); K.shake(0.65); SFX.play('hit'); lLand(d,K,TL.groundT,'Grounded by his own storm — strike!'); if(!bm.tipDown){ bm.tipDown=true; UI.toast('⬇ Down out of the storm — strike!',2000); } } return false; }
    return true; }
  // ── THE DARK PALADIN: footwork, shadow steps, the dark steed ──
  let shade=null, steed=null;
  function pClear(d){ if(shade&&shade.parent) shade.parent.remove(shade); shade=null; if(steed&&steed.parent) steed.parent.remove(steed); steed=null; if(d){ d.rideMode=0; if(d.g) d.g.userData.hidden=false; } }
  function pUp(d,K){ const bm=d.bm||(d.bm={}), ph=d.bf.ph, cf=K.A().cfg; if(cf.quiet&&cf.quiet()) return false; if((bm.cool||0)>now()||Math.random()>PD.chance[ph]) return false;
    const r=Math.random(); bm.plan=PD.force||(ph>=2?(r<0.4?'steed':r<0.7?'shadow':'duel'):ph>=1?(r<0.5?'shadow':'duel'):'duel');
    bm.air=true; bm.hide=false; bm.st=bm.plan==='duel'?'circle':bm.plan==='shadow'?'melt':'summon'; bm.t=0; bm.n=bm.plan==='duel'?PD.lunges[ph]:bm.plan==='shadow'?PD.steps[ph]:PD.passes[ph]; d.bf.mode='air'; bm.dir=Math.random()<0.5?1:-1;
    const tips={duel:'⚔ He circles like a swordsman. One lunge is a feint — wait for the real one and PARRY it to break his guard.',shadow:'🌑 He sinks into his own shadow! Strike the shadow as it slides to pin him — or face him when he rises behind you.',steed:'🐴 He calls a dark steed! Stand your ground and PARRY as he passes — it throws him from the saddle.'};
    bm.tips=bm.tips||{}; if(!bm.tips[bm.plan]){ bm.tips[bm.plan]=1; setTimeout(()=>UI.toast(tips[bm.plan],3400),300); }
    return true; }
  function pEnd(d,F,open){ const bm=d.bm; bm.air=false; bm.hide=false; bm.st=null; bm.cool=now()+PD.cool; d.alt=0; if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; } pClear(d);
    if(open){ d.bf.mode='recover'; d.bf.t=F.recover; d.bfOpen=true; d.pose='recover'; } else { d.bf.mode='stalk'; d.bf.t=F.idle[d.bf.ph]; d.pose=null; } }
  function pLand(d,K,T,msg){ pClear(d); d.bm.hide=false; land(d,K,T,msg); d.bm.cool=now()+PD.cool; }
  function pTick(d,K,F){ const bm=d.bm, p=K.P(), lv=ENGINE.level, ph=d.bf.ph, C=centre(K), cf=K.A().cfg; bm.t++; lastK=K; d.guardUntil=0; d.bfOpen=false; d.bfActing=true; d.walking=false;
    if(cf.quiet&&cf.quiet()){ pEnd(d,F,false); return false; }   // the veil comes first
    const toward=(tx,tz,v)=>{ const dx=tx-d.x, dz=tz-d.z, L=Math.hypot(dx,dz); if(L>0.02){ const s=Math.min(L,v), nx=d.x+dx/L*s, nz=d.z+dz/L*s; if(K.walk(nx,nz)){ d.x=nx; d.z=nz; return true; } } return false; };
    // ── footwork: circle, feint, lunge, spring away ──
    if(bm.st==='circle'){ const a=Math.atan2(d.x-p.x,d.z-p.z)+bm.dir*0.035, r=PD.ring; d.walking=true; if(!toward(p.x+Math.sin(a)*r,p.z+Math.cos(a)*r,0.075)) bm.dir*=-1; d.face=Math.atan2(p.x-d.x,p.z-d.z);
      if(bm.t%37===0&&Math.random()<0.5) bm.dir*=-1;   // he changes his feet
      if(bm.t>=PD.circleT[ph]){ bm.st='feint'; bm.t=0; bm.real=Math.random()<0.35; } return false; }
    if(bm.st==='feint'||bm.st==='aimL'){ const tel=bm.st==='feint'?PD.feintTel:Math.round(PD.lungeTel*(ph>=2?0.85:1)), k=Math.min(1,bm.t/tel); d.face=Math.atan2(p.x-d.x,p.z-d.z); d.state='telegraph';
      if(!bm.P){ bm.P=BOSSFIGHT._paint(K,'thrust',{w:1.0,reach:PD.lungeR}); SFX.play(bm.st==='feint'?'step':'bossTelegraph'); } BOSSFIGHT._place(bm.P,d.x,d.z,d.face); BOSSFIGHT._fill(bm.P,bm.st==='feint'?Math.min(k,0.6):k);
      if(bm.st==='feint'&&bm.t>=tel){ if(bm.real){ BOSSFIGHT._fade(bm.P); bm.P=null; bm.st='aimL'; bm.t=0; } else { BOSSFIGHT._fade(bm.P); bm.P=null; K.pop(d.x,lv.ground(d.x,d.z)+2.2,d.z,'— a feint —','#c8b0ff'); d.x-=Math.sin(d.face)*0.4; d.z-=Math.cos(d.face)*0.4; bm.real=true; bm.st='aimL'; bm.t=-10; } }
      if(bm.st==='aimL'&&bm.t>=tel){ BOSSFIGHT._fire(bm.P); bm.P=null; d.state='charge'; bm.st='lunge'; bm.t=0; bm.dx=Math.sin(d.face); bm.dz=Math.cos(d.face); bm.hitDone=false; bm.x0=d.x; bm.z0=d.z; SFX.play('bossStrike'); }
      return false; }
    if(bm.st==='lunge'){ const k=Math.min(1,bm.t/12); toward(bm.x0+bm.dx*PD.lungeR,bm.z0+bm.dz*PD.lungeR,PD.lungeR/12+0.02); d.state='slam';
      if(!bm.hitDone&&Math.hypot(p.x-d.x,p.z-d.z)<1.0){ bm.hitDone=true; const pl=K.pl;
        if(K.parryNow()){ K.pop(p.x,lv.ground(p.x,p.z)+2.2,p.z,'Parried — his guard is broken!','#ffe27a'); SFX.play('parry'); K.spirit&&K.spirit(); d.state='idle'; pLand(d,K,PD.breakT,'Guard broken — strike!'); return false; }
        if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0) K.hurt((6+(d.level||5)*0.9)*PD.lungeDmg*(pl.blocking?0.4:1)); }
      if(k>=1){ d.state='idle'; bm.n--; bm.st='spring'; bm.t=0; bm.x0=d.x; bm.z0=d.z; const a=Math.atan2(d.x-p.x,d.z-p.z); bm.bx=d.x+Math.sin(a)*2.4; bm.bz=d.z+Math.cos(a)*2.4; } return false; }
    if(bm.st==='spring'){ const k=Math.min(1,bm.t/20); toward(bm.bx,bm.bz,0.14); d.alt=Math.sin(k*PI)*0.9; d.face=Math.atan2(p.x-d.x,p.z-d.z); if(k>=1){ d.alt=0; K.dust(d.x,d.z); if(bm.n>0){ bm.st='circle'; bm.t=Math.round(PD.circleT[ph]*0.5); } else pEnd(d,F,false); } return false; }
    // ── the shadow steps ──
    if(bm.st==='melt'){ const k=Math.min(1,bm.t/24); if(!shade){ shade=new THREE.Mesh(new THREE.CircleGeometry(0.7,24),new THREE.MeshBasicMaterial({color:0x0a0410,transparent:true,opacity:0,depthWrite:false})); shade.rotation.x=-PI/2; K.A().fx.add(shade); }
      shade.position.set(d.x,lv.ground(d.x,d.z)+0.04,d.z); shade.material.opacity=0.75*k; if(k>=1){ bm.hide=true; d.g.userData.hidden=true; bm.st='slide'; bm.t=0; SFX.play('bossTelegraph'); } return false; }
    if(bm.st==='slide'){ const a=Math.atan2(p.x-d.x,p.z-d.z), back=K.face?K.face():0, tx=p.x-Math.sin(back)*1.5, tz=p.z-Math.cos(back)*1.5; toward(tx,tz,0.13); shade.position.set(d.x,lv.ground(d.x,d.z)+0.04,d.z); shade.scale.setScalar(1+Math.sin(bm.t*0.4)*0.08);
      if(Math.hypot(tx-d.x,tz-d.z)<0.25||bm.t>150){ bm.st='rise'; bm.t=0; bm.P=BOSSFIGHT._paint(K,'slam',{reach:1.35,un:true}); BOSSFIGHT._place(bm.P,d.x,d.z,0); } return false; }
    if(bm.st==='rise'){ const k=Math.min(1,bm.t/PD.riseTel[ph]); BOSSFIGHT._fill(bm.P,k); shade.position.set(d.x,lv.ground(d.x,d.z)+0.04,d.z);
      if(k>=1){ BOSSFIGHT._fire(bm.P); bm.P=null; bm.hide=false; d.g.userData.hidden=false; shade.material.opacity=0; d.face=Math.atan2(p.x-d.x,p.z-d.z); SFX.play('bossStrike'); K.dust(d.x,d.z); const pl=K.pl;
        if(Math.hypot(p.x-d.x,p.z-d.z)<1.35){ if(K.parryNow()){ SFX.play('parry'); K.spirit&&K.spirit(); pLand(d,K,PD.breakT,'Parried out of the dark — strike!'); return false; } if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0) K.hurt((6+(d.level||5)*0.9)*PD.riseDmg); }
        bm.n--; if(bm.n>0){ bm.st='melt'; bm.t=8; } else pEnd(d,F,true); } return false; }
    // ── the dark steed ──
    if(bm.st==='summon'){ const k=Math.min(1,bm.t/40); d.pose='cast';
      if(bm.t===1&&typeof horseModel==='function'){ try{ steed=horseModel({kind:'horse',coat:['#1a1420','#0c0810','#2a1a3a'],mane:'#3a1050'}); steed.traverse(m=>{ if(m.isMesh&&m.material&&m.material.color){ m.material=m.material.clone(); m.material.color.multiplyScalar(0.6); } }); K.A().fx.add(steed); }catch(e){ steed=null; } }
      if(!steed){ pEnd(d,F,false); return false; } const sc=(ENGINE.K&&ENGINE.K.scale.x)||0.45; steed.scale.setScalar(sc*k); steed.position.set(d.x+0.8,lv.ground(d.x,d.z),d.z); steed.rotation.y=d.face;
      if(k>=1){ bm.st='mount'; bm.t=0; SFX.play('bossRoar'); } return false; }
    if(bm.st==='mount'||bm.st==='turn'){ const sc=steed.scale.x, seat=(steed.userData.seat||1.33)*sc; if(bm.st==='mount'){ d.x=lerp(d.x,steed.position.x,0.2); d.z=lerp(d.z,steed.position.z,0.2); d.alt=seat*Math.min(1,bm.t/14); }
      d.rideMode=0.2; const tel=Math.round(PD.passTel*(ph>=2?0.88:1)), k=Math.min(1,bm.t/tel); if(k<0.7){ bm.tx=p.x; bm.tz=p.z; } const a=Math.atan2(bm.tx-d.x,bm.tz-d.z); d.face=a; const w=wallPoint(K,d.x,d.z,a), L=Math.max(1,Math.hypot(w.x-d.x,w.z-d.z));
      if(!bm.P){ bm.P=BOSSFIGHT._paint(K,'thrust',{w:PD.passW,reach:L,un:false}); bm.P.len0=L; SFX.play('bossTelegraph'); } bm.P.g.scale.set(1,1,L/bm.P.len0); BOSSFIGHT._place(bm.P,d.x,d.z,a); BOSSFIGHT._fill(bm.P,k);
      steed.position.set(d.x,lv.ground(d.x,d.z),d.z); steed.rotation.y=a; if(steed.userData.gallop) steed.userData.gallop(now()/1000,0.1,0,0);
      if(bm.t>=tel){ BOSSFIGHT._fire(bm.P); bm.P=null; bm.st='pass'; bm.t=0; bm.dx=Math.sin(a); bm.dz=Math.cos(a); bm.hitDone=false; } return false; }
    if(bm.st==='pass'){ d.rideMode=1; const sc=steed.scale.x, nx=d.x+bm.dx*PD.passSpd, nz=d.z+bm.dz*PD.passSpd, end=!K.walk(nx+bm.dx*0.6,nz+bm.dz*0.6)||bm.t>160; if(!end){ d.x=nx; d.z=nz; }
      steed.position.set(d.x,lv.ground(d.x,d.z),d.z); steed.rotation.y=Math.atan2(bm.dx,bm.dz); if(steed.userData.gallop) steed.userData.gallop(now()/1000,1,0,0); if(bm.t%6===0){ K.dust(d.x,d.z); SFX.play('step'); }
      const rx=p.x-d.x, rz=p.z-d.z, along=rx*bm.dx+rz*bm.dz, side=Math.abs(rx*bm.dz-rz*bm.dx);
      if(!bm.hitDone&&along<0.6&&along>-0.4&&side<PD.passW*0.6){ bm.hitDone=true; const pl=K.pl;
        if(K.parryNow()){ K.pop(p.x,lv.ground(p.x,p.z)+2.2,p.z,'Unhorsed!','#ffe27a'); SFX.play('parry'); K.spirit&&K.spirit(); K.shake(0.5); bm.st='thrown'; bm.t=0; bm.v=0; d.rideMode=0; return false; }
        if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0){ K.hurt((6+(d.level||5)*0.9)*PD.passDmg*(pl.blocking?0.45:1)); K.knock(bm.dx*0.3,bm.dz*0.3); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Ridden down!','#c8b0ff'); } }
      if(end){ bm.n--; if(bm.n>0){ bm.st='turn'; bm.t=0; } else { d.alt=0; d.rideMode=0; pEnd(d,F,false); } } return false; }
    if(bm.st==='thrown'){ bm.v=(bm.v||0)+0.03; d.alt=Math.max(0,d.alt-bm.v); d.x+=bm.dx*0.03; d.z+=bm.dz*0.03; if(steed){ steed.position.x+=bm.dx*0.2; steed.position.z+=bm.dz*0.2; }
      if(d.alt<=0){ K.dust(d.x,d.z); K.shake(0.5); SFX.play('hit'); pLand(d,K,PD.thrownT,'Thrown from the saddle — strike!'); } return false; }
    return true; }
  // pinning the shadow: a blow on it while it slides
  function pPin(d,K){ const bm=d.bm, p=K.P(); if(bm.st!=='slide'&&bm.st!=='rise') return false; if(Math.hypot(p.x-d.x,p.z-d.z)>2.2) return false; if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; }
    K.pop(d.x,ENGINE.level.ground(d.x,d.z)+2,d.z,'His shadow is pinned!','#c8b0ff'); SFX.play('bossRoar'); pLand(d,K,PD.pinT,'Dragged out of the dark — strike!'); return true; }
  // ── THE VOID CHAMPION: rifts, the shard flight, the gravity well ──
  let rifts=[], well=null, debris=null;
  function riftModel(){ const g=new THREE.Group(); const m=new THREE.MeshBasicMaterial({color:0x1a0828,transparent:true,opacity:0.92,side:THREE.DoubleSide,depthWrite:false});
    const e=new THREE.Mesh(new THREE.CircleGeometry(0.55,28),m); e.scale.set(1,2.1,1); e.position.y=1.25; g.add(e);
    const rim=new THREE.Mesh(new THREE.RingGeometry(0.5,0.62,28),new THREE.MeshBasicMaterial({color:0xc070ff,transparent:true,opacity:0.85,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending})); rim.scale.set(1,2.1,1); rim.position.y=1.25; g.add(rim); g.userData.rim=rim; g.userData.mats=[m]; return g; }
  function vClear(d){ rifts.forEach(r=>{ if(r.a&&r.a.alive){ r.a.alive=false; r.a.hp=0; } if(r.a&&r.a.g&&r.a.g.parent) r.a.g.parent.remove(r.a.g); }); rifts=[]; if(well&&well.parent) well.parent.remove(well); well=null; if(debris&&debris.parent) debris.parent.remove(debris); debris=null; if(d&&d.g) d.g.userData.hidden=false;
    if(d&&d.bm){ (d.bm.anchors||[]).forEach(a=>{ if(a.alive){ a.alive=false; a.hp=0; if(a.g&&a.g.parent) a.g.parent.remove(a.g); } }); d.bm.anchors=[]; } }
  function vUp(d,K){ const bm=d.bm||(d.bm={}), ph=d.bf.ph; if((bm.cool||0)>now()||Math.random()>VC.chance[ph]) return false;
    const r=Math.random(); bm.plan=VC.force||(ph>=2?(r<0.4?'well':r<0.7?'flight':'rift'):ph>=1?(r<0.5?'flight':'rift'):'rift');
    bm.air=true; bm.hide=false; bm.st=bm.plan==='rift'?'tear':bm.plan==='flight'?'rise':'gather'; bm.t=0; bm.n=VC.hops[ph]; bm.back=0; d.bf.mode='air'; SFX.play('bossTelegraph');
    const tips={rift:'🌀 He tears rifts in the air! When one glows to let him through, strike it — he\'ll be caught half-out.',flight:'✦ He takes to the air and looses his shards! Parry them back into him — three, and he falls.',well:'🕳 He drags the hall into himself! Break the three anchor shards on the floor and the well collapses.'};
    bm.tips=bm.tips||{}; if(!bm.tips[bm.plan]){ bm.tips[bm.plan]=1; setTimeout(()=>UI.toast(tips[bm.plan],3400),300); }
    return true; }
  function vEnd(d,F,open){ const bm=d.bm; bm.air=false; bm.hide=false; bm.st=null; bm.cool=now()+VC.cool; d.alt=0; if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; } vClear(d);
    if(open){ d.bf.mode='recover'; d.bf.t=F.recover; d.bfOpen=true; d.pose='recover'; } else { d.bf.mode='stalk'; d.bf.t=F.idle[d.bf.ph]; d.pose=null; } }
  function vLand(d,K,T,msg){ vClear(d); d.bm.hide=false; land(d,K,T,msg); d.bm.cool=now()+VC.cool; }
  function vTick(d,K,F){ const bm=d.bm, p=K.P(), lv=ENGINE.level, ph=d.bf.ph, C=centre(K); bm.t++; lastK=K; d.walking=false; d.guardUntil=0; d.bfOpen=false; d.bfActing=true;
    rifts.forEach(r=>{ if(r.a&&r.a.g){ r.a.g.lookAt(p.x,r.a.g.position.y,p.z); const rim=r.a.g.userData.rim; if(rim) rim.material.opacity=r.hot?0.6+Math.sin(bm.t*0.6)*0.4:0.5; } });
    // ── the rifts ──
    if(bm.st==='tear'){ const k=Math.min(1,bm.t/30); d.pose='cast'; d.poseK=k;
      if(bm.t===1){ vClear(d); const lvl=Math.max(1,(d.level||6)-3); for(let i=0;i<VC.rifts[ph];i++){ let a=i/VC.rifts[ph]*PI*2+Math.random()*0.5, x=0, z=0, ok=false; for(let tr=0;tr<14&&!ok;tr++){ const r=3.2+Math.random()*1.5; x=p.x+Math.sin(a)*r; z=p.z+Math.cos(a)*r; ok=K.walk(x,z)&&rifts.every(q=>Math.hypot(q.x-x,q.z-z)>2.2); if(!ok) a+=0.4; } if(!ok) continue;
          const a2=COMBAT.add({x,z,hp:1,level:lvl,speed:0,mirror:true,prop:true,rift:true,model:riftModel()}); if(a2){ a2.g.position.set(x,lv.ground(x,z),z); rifts.push({a:a2,x,z}); } } SFX.play('bossStrike'); }
      rifts.forEach(r=>{ if(r.a.g) r.a.g.scale.setScalar(Math.max(0.05,k)); });
      if(k>=1){ if(!rifts.length){ vEnd(d,F,false); return false; } bm.st='step'; bm.t=0; let best=rifts[0]; rifts.forEach(r=>{ if(Math.hypot(r.x-d.x,r.z-d.z)<Math.hypot(best.x-d.x,best.z-d.z)) best=r; }); bm.to=best; } return false; }
    if(bm.st==='step'){ const dx=bm.to.x-d.x, dz=bm.to.z-d.z, L=Math.hypot(dx,dz); d.face=Math.atan2(dx,dz); d.walking=true; if(L>0.15){ const v=Math.min(L,0.16); d.x+=dx/L*v; d.z+=dz/L*v; }
      if(L<=0.15||bm.t>160){ d.walking=false; bm.hide=true; d.g.userData.hidden=true; bm.st='between'; bm.t=0; SFX.play('bossTelegraph'); } return false; }
    if(bm.st==='between'){ if(bm.t<VC.betweenT[ph]) return false;
      const live=rifts.filter(r=>r!==bm.to&&r.a.alive&&r.a.hp>0); if(!live.length){ bm.hide=false; d.g.userData.hidden=false; vEnd(d,F,false); return false; }
      bm.from=live.sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[Math.random()<0.7?0:live.length-1]; bm.from.hot=true; d.x=bm.from.x; d.z=bm.from.z; d.g.position.x=d.x; d.g.position.z=d.z;
      bm.st='through'; bm.t=0; const a=Math.atan2(p.x-d.x,p.z-d.z), L=Math.hypot(p.x-d.x,p.z-d.z)+1.2; bm.P=BOSSFIGHT._paint(K,'thrust',{w:1.2,reach:L,un:true}); bm.P.len0=L; BOSSFIGHT._place(bm.P,d.x,d.z,a); bm.a=a; SFX.play('bossTelegraph'); return false; }
    if(bm.st==='through'){ const tel=VC.riftTel[ph], k=Math.min(1,bm.t/tel); if(k<0.6){ bm.a=Math.atan2(p.x-d.x,p.z-d.z); } const L=Math.hypot(p.x-d.x,p.z-d.z)+1.2; bm.P.g.scale.set(1,1,L/bm.P.len0); BOSSFIGHT._place(bm.P,d.x,d.z,bm.a); BOSSFIGHT._fill(bm.P,k);
      if(!bm.from.a.alive||bm.from.a.hp<=0){ BOSSFIGHT._fade(bm.P); bm.P=null; bm.hide=false; d.g.userData.hidden=false; K.pop(d.x,lv.ground(d.x,d.z)+2.4,d.z,'The rift snaps shut on him!','#d8a0ff'); SFX.play('bossRoar'); vLand(d,K,VC.trapT,'Caught half-out — strike!'); if(!bm.tipDown){ bm.tipDown=true; UI.toast('⬇ Trapped in the closing rift — strike!',2000); } return false; }
      if(bm.t>=tel){ BOSSFIGHT._fire(bm.P); bm.P=null; bm.hide=false; d.g.userData.hidden=false; bm.from.hot=false; if(bm.from.a.g&&bm.from.a.g.parent) bm.from.a.g.parent.remove(bm.from.a.g); bm.from.a.alive=false; rifts=rifts.filter(r=>r!==bm.from); bm.st='slash'; bm.t=0; bm.dx=Math.sin(bm.a); bm.dz=Math.cos(bm.a); bm.hitDone=false; SFX.play('bossStrike'); } return false; }
    if(bm.st==='slash'){ const k=Math.min(1,bm.t/14); const nx=d.x+bm.dx*0.24, nz=d.z+bm.dz*0.24; if(k<1&&K.walk(nx,nz)){ d.x=nx; d.z=nz; } d.pose='strike'; d.poseK=0.6;
      if(!bm.hitDone&&Math.hypot(p.x-d.x,p.z-d.z)<1.1){ bm.hitDone=true; const pl=K.pl; if(K.parryNow()){ SFX.play('parry'); K.spirit&&K.spirit(); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Parried!','#ffe27a'); vLand(d,K,VC.parryT,'Off balance — strike!'); return false; } if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0) K.hurt((6+(d.level||5)*0.9)*VC.slashDmg); }
      if(k>=1){ bm.n--; bm.to=null; if(bm.n>0&&rifts.length){ let best=rifts[0]; rifts.forEach(r=>{ if(Math.hypot(r.x-d.x,r.z-d.z)<Math.hypot(best.x-d.x,best.z-d.z)) best=r; }); bm.to=best; bm.st='step'; bm.t=0; } else vEnd(d,F,true); } return false; }
    // ── the shard flight ──
    if(bm.st==='rise'){ const k=Math.min(1,bm.t/36); d.alt=VC.flyAlt*ease(k); d.pose=k<0.5?'launch':'fly'; d.poseK=k; if(bm.t%16===0) SFX.play('wingbeat'); if(k>=1){ bm.st='hover'; bm.t=0; bm.ang=Math.atan2(d.x-C.x,d.z-C.z); } return false; }
    if(bm.st==='hover'){ bm.ang+=0.012; const r=Math.min(K.A().cfg.W||20,K.A().cfg.H||20)*0.28; d.x=lerp(d.x,C.x+Math.sin(bm.ang)*r,0.04); d.z=lerp(d.z,C.z+Math.cos(bm.ang)*r,0.04); d.alt=VC.flyAlt+Math.sin(bm.t*0.06)*0.15; d.pose='fly'; d.face=Math.atan2(p.x-d.x,p.z-d.z); if(bm.t%18===0) SFX.play('wingbeat');
      if(bm.t%VC.volleyEvery[ph]===30){ d.pose='spit'; const n=VC.shards[ph]; for(let i=0;i<n;i++) bolt(d,K,p.x,p.z,6+i*12,'shard'); bolts.forEach(b=>{ if(b.d===d&&b.shard) b.dmg=(6+(d.level||5)*0.9)*0.7; }); SFX.play('bossTelegraph'); }
      if(bm.back>=VC.backHits){ bm.st='vfall'; bm.t=0; bm.v=0; K.pop(d.x,lv.ground(d.x,d.z)+d.alt+2.4,d.z,'His own shards bring him down!','#ffe08a'); SFX.play('bossRoar'); return false; }
      if(bm.t>=VC.flightT[ph]){ bm.st='descend'; bm.t=0; bm.a0=d.alt; } return false; }
    if(bm.st==='descend'){ const k=Math.min(1,bm.t/30); d.alt=bm.a0*(1-k); d.pose='fall'; if(k>=1){ K.dust(d.x,d.z); vEnd(d,F,false); } return false; }
    if(bm.st==='vfall'){ bm.v=(bm.v||0)+0.024; d.alt=Math.max(0,d.alt-bm.v); d.pose='fall'; d.poseK=bm.t; if(d.alt<=0){ K.dust(d.x,d.z); K.shake(0.6); SFX.play('hit'); vLand(d,K,VC.fallT,'Down out of the air — strike!'); } return false; }
    // ── the gravity well ──
    if(bm.st==='gather'){ const k=Math.min(1,bm.t/40); const dx=C.x-d.x, dz=C.z-d.z; d.x+=dx*0.05; d.z+=dz*0.05; d.alt=VC.wellAlt*ease(k); d.pose='cast'; d.poseK=k;
      if(bm.t===1){ well=new THREE.Group(); for(let i=0;i<3;i++){ const r=new THREE.Mesh(new THREE.RingGeometry(1+i*1.3,1.5+i*1.3,48,1,i,PI*1.4),new THREE.MeshBasicMaterial({color:i===1?0xc070ff:0x2a0a3a,transparent:true,opacity:0.5,depthWrite:false,side:THREE.DoubleSide})); r.rotation.x=-PI/2; r.position.y=0.06+i*0.004; well.add(r); } K.A().fx.add(well);
        debris=new THREE.Group(); for(let i=0;i<14;i++){ const s=new THREE.Mesh(new THREE.DodecahedronGeometry(0.12+Math.random()*0.14,0),new THREE.MeshLambertMaterial({color:0x4a4050})); s.userData.o={r:1.2+Math.random()*3.5,a:Math.random()*PI*2,y:0.6+Math.random()*2.6,s:0.01+Math.random()*0.02}; debris.add(s); } K.A().fx.add(debris);
        const lvl=Math.max(1,(d.level||6)-2); bm.anchors=[]; for(let i=0;i<3;i++){ let a=i*PI*2/3+Math.random()*0.4, x=0, z=0, ok=false; for(let tr=0;tr<12&&!ok;tr++){ const r=4.2-tr*0.15; x=C.x+Math.sin(a)*r; z=C.z+Math.cos(a)*r; ok=K.walk(x,z); if(!ok) a+=0.3; } if(!ok) continue;
          const m=new THREE.Group(), cm=new THREE.MeshPhongMaterial({color:0xe0c060,emissive:0x3a2a00,flatShading:true}); const o=new THREE.Mesh(new THREE.OctahedronGeometry(0.4,0),cm); o.scale.y=2.2; o.position.y=0.9; m.add(o); m.userData.mats=[cm];
          const an=COMBAT.add({x,z,hp:VC.anchorHp+lvl,level:lvl,speed:0,prop:true,model:m}); if(an){ an.g.position.set(x,lv.ground(x,z),z); bm.anchors.push(an); } } }
      if(well){ well.position.set(d.x,lv.ground(d.x,d.z),d.z); well.scale.setScalar(Math.max(0.05,k)); }
      if(k>=1){ bm.st='well'; bm.t=0; SFX.play('bossRoar'); } return false; }
    if(bm.st==='well'){ d.alt=VC.wellAlt+Math.sin(bm.t*0.05)*0.1; d.pose='cast'; d.poseK=1; d.face+=0.02; if(well){ well.position.set(d.x,lv.ground(d.x,d.z),d.z); well.children.forEach((r,i)=>r.rotation.z+=0.015+i*0.01); }
      if(debris){ debris.position.set(d.x,lv.ground(d.x,d.z),d.z); debris.children.forEach(s=>{ const o=s.userData.o; o.a+=o.s*(4/o.r); o.r=Math.max(0.8,o.r-0.002); s.position.set(Math.sin(o.a)*o.r,o.y,Math.cos(o.a)*o.r); s.rotation.x+=0.03; }); }
      const dx=d.x-p.x, dz=d.z-p.z, L=Math.hypot(dx,dz); if(L>0.9&&L<9) K.knock(dx/L*VC.pull[ph],dz/L*VC.pull[ph]);
      if(L<1.4){ if((bm.pulse=(bm.pulse||0)+1)%45===1){ const pl=K.pl; if(pl.iframes<=0) K.hurt((6+(d.level||5)*0.9)*VC.wellDmg); K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'The void!','#c070ff'); } } else bm.pulse=0;
      (bm.anchors||[]).forEach(a=>{ if(a.alive&&a.g) a.g.rotation.y+=0.03; });
      const live=(bm.anchors||[]).filter(a=>a.alive&&a.hp>0);
      if((bm.anchors||[]).length&&!live.length){ K.pop(d.x,lv.ground(d.x,d.z)+3,d.z,'The well collapses!','#d8a0ff'); SFX.play('bossRoar'); bm.st='vfall'; bm.t=0; bm.v=0; if(well&&well.parent) well.parent.remove(well); well=null; if(debris&&debris.parent) debris.parent.remove(debris); debris=null; return false; }
      if(bm.t>=VC.wellT[ph]){ bm.st='descend'; bm.t=0; bm.a0=d.alt; } return false; }
    return true; }
  // ── ABADDON: the leaps, the wings over the abyss, the titan at the ledge ──
  let hands=[], s0=null;
  function aClear(d){ hands.forEach(h=>{ if(h.a&&h.a.alive){ h.a.alive=false; h.a.hp=0; } if(h.a&&h.a.g&&h.a.g.parent) h.a.g.parent.remove(h.a.g); }); hands=[]; if(d&&d.g&&s0){ d.g.scale.copy(s0); } s0=null; }
  function handModel(){ const g=new THREE.Group(), m=new THREE.MeshPhongMaterial({color:0x2a1424,flatShading:true}), cl=new THREE.MeshPhongMaterial({color:0x8a6a3a,flatShading:true});
    const palm=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.45,1.0),m); palm.position.y=0.25; g.add(palm); for(let i=0;i<4;i++){ const f=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.12,0.7,6),m); f.rotation.x=PI/2; f.position.set(-0.4+i*0.27,0.2,0.75); g.add(f); const c=new THREE.Mesh(new THREE.ConeGeometry(0.08,0.25,5),cl); c.rotation.x=PI/2; c.position.set(-0.4+i*0.27,0.15,1.15); g.add(c); }
    const arm=new THREE.Mesh(new THREE.CylinderGeometry(0.35,0.45,2.2,8),m); arm.rotation.x=-0.9; arm.position.set(0,0.9,-0.9); g.add(arm); g.userData.mats=[m]; return g; }
  function abUp(d,K){ const bm=d.bm||(d.bm={}), ph=d.bf.ph; if((bm.cool||0)>now()||Math.random()>AB.chance[ph]) return false;
    bm.plan=AB.force||(ph>=2?'titan':ph>=1?'wings':'leap'); bm.air=true; bm.hide=false; bm.st=bm.plan==='leap'?'crouch':bm.plan==='wings'?'spread':'toLedge'; bm.t=0; bm.n=bm.plan==='leap'?AB.leaps[ph]:AB.dives[ph]; d.bf.mode='air'; SFX.play('bossTelegraph');
    const tips={leap:'🔥 He leaps across the broken floor! Be out of the ring when he lands — a missed landing leaves him reeling.',wings:'🦇 He spreads his wings over the abyss! When he dives down the red line, parry — he crashes, open.',titan:'👹 He rises to his full height at the edge of the hall! Strike the hands he braces on the ledge.'};
    bm.tips=bm.tips||{}; if(!bm.tips[bm.plan]){ bm.tips[bm.plan]=1; setTimeout(()=>UI.toast(tips[bm.plan],3400),300); } return true; }
  function abEnd(d,F,open){ const bm=d.bm; bm.air=false; bm.hide=false; bm.st=null; bm.cool=now()+AB.cool; d.alt=0; if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; } aClear(d);
    if(open){ d.bf.mode='recover'; d.bf.t=F.recover; d.bfOpen=true; d.pose='recover'; } else { d.bf.mode='stalk'; d.bf.t=F.idle[d.bf.ph]; d.pose=null; } }
  function abLand(d,K,T,msg){ aClear(d); land(d,K,T,msg); d.bm.cool=now()+AB.cool; }
  function abTick(d,K,F){ const bm=d.bm, p=K.P(), lv=ENGINE.level, ph=d.bf.ph, C=centre(K), c=K.A().cfg, dmg=k=>(6+(d.level||5)*0.9)*k; bm.t++; lastK=K; d.walking=false; d.guardUntil=0; d.bfOpen=false; d.bfActing=true;
    // ── the leaps ──
    if(bm.st==='crouch'){ const k=Math.min(1,bm.t/22); d.pose='wind'; d.shape='slam'; d.poseK=k; if(k>=1){ bm.st='leapA'; bm.t=0; bm.x0=d.x; bm.z0=d.z; bm.tx=p.x; bm.tz=p.z; bm.P=BOSSFIGHT._paint(K,'slam',{reach:AB.slamR,un:true}); K.dust(d.x,d.z); SFX.play('bossRoar'); } return false; }
    if(bm.st==='leapA'){ const T=AB.leapT, k=Math.min(1,bm.t/T); if(k<0.6){ bm.tx=p.x; bm.tz=p.z; } const e=ease(k); d.x=lerp(bm.x0,bm.tx,e); d.z=lerp(bm.z0,bm.tz,e); d.alt=Math.sin(k*PI)*AB.leapH; d.pose=k<0.8?'launch':'dive'; d.poseK=k; d.face=Math.atan2(bm.tx-bm.x0,bm.tz-bm.z0);
      BOSSFIGHT._place(bm.P,bm.tx,bm.tz,0); BOSSFIGHT._fill(bm.P,k);
      if(k>=1){ BOSSFIGHT._fire(bm.P); bm.P=null; d.alt=0; K.dust(d.x,d.z); K.shake(0.8); SFX.play('bossStrike'); shockwave(K,d.x,d.z,d); bm.n--; const pl=K.pl;
        if(Math.hypot(p.x-d.x,p.z-d.z)<AB.slamR){ if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0) K.hurt(dmg(AB.slamDmg)); if(bm.n>0){ bm.st='crouch'; bm.t=0; } else abEnd(d,F,true); }
        else abLand(d,K,AB.missT,'He lands on nothing — strike!'); } return false; }
    // ── the wings over the abyss ──
    if(bm.st==='spread'){ const k=Math.min(1,bm.t/36); d.alt=AB.flyAlt*ease(k); d.pose=k<0.5?'launch':'fly'; d.poseK=k; if(bm.t%14===0) SFX.play('wingbeat'); if(k>=1){ bm.st='soar'; bm.t=0; bm.a=Math.atan2(d.x-C.x,d.z-C.z); } return false; }
    if(bm.st==='soar'){ bm.a+=0.016; const r=Math.min(c.W||20,c.H||20)*0.32; d.x=lerp(d.x,C.x+Math.sin(bm.a)*r,0.05); d.z=lerp(d.z,C.z+Math.cos(bm.a)*r,0.05); d.alt=AB.flyAlt+Math.sin(bm.t*0.06)*0.3; d.pose='fly'; d.face=bm.a+PI/2; if(bm.t%14===0) SFX.play('wingbeat');
      if(bm.t>=AB.soarT){ bm.st='aimA'; bm.t=0; } return false; }
    if(bm.st==='aimA'){ const tel=Math.round(AB.diveTel*(ph>=2?0.85:1)), k=Math.min(1,bm.t/tel); d.pose='fly'; if(k<0.72){ bm.tx=p.x; bm.tz=p.z; } const a=Math.atan2(bm.tx-d.x,bm.tz-d.z); d.face=a; const L=Math.hypot(bm.tx-d.x,bm.tz-d.z)+2.5;
      if(!bm.P){ bm.P=BOSSFIGHT._paint(K,'thrust',{w:AB.diveW,reach:L,un:false}); bm.P.len0=L; SFX.play('bossTelegraph'); } bm.P.g.scale.set(1,1,L/bm.P.len0); BOSSFIGHT._place(bm.P,d.x,d.z,a); BOSSFIGHT._fill(bm.P,k);
      if(bm.t>=tel){ BOSSFIGHT._fire(bm.P); bm.P=null; bm.st='diveA'; bm.t=0; bm.dx=Math.sin(a); bm.dz=Math.cos(a); bm.a0=d.alt; bm.hitDone=false; bm.L=L; SFX.play('bossRoar'); } return false; }
    if(bm.st==='diveA'){ const T=Math.max(16,Math.round(bm.L/0.3)), k=Math.min(1,bm.t/T); d.x+=bm.dx*0.3; d.z+=bm.dz*0.3; d.alt=lerp(bm.a0,0.9,Math.min(1,k*2.2)); d.pose='dive';
      const rx=p.x-d.x, rz=p.z-d.z, along=rx*bm.dx+rz*bm.dz, side=Math.abs(rx*bm.dz-rz*bm.dx);
      if(!bm.hitDone&&along<0.6&&along>-0.6&&side<AB.diveW*0.6){ bm.hitDone=true; const pl=K.pl;
        if(K.parryNow()){ K.pop(p.x,lv.ground(p.x,p.z)+2.4,p.z,'Parried — he crashes!','#ffe27a'); SFX.play('parry'); K.spirit&&K.spirit(); K.shake(0.6); bm.st='crash'; bm.t=0; bm.v=0; return false; }
        if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0) K.hurt(dmg(AB.diveDmg)*(pl.blocking?0.45:1)); }
      if(k>=1||!K.walk(d.x+bm.dx,d.z+bm.dz)){ bm.n--; if(bm.n>0){ bm.st='climbA'; bm.t=0; bm.a0=d.alt; } else { bm.st='alight'; bm.t=0; bm.a0=d.alt; } } return false; }
    if(bm.st==='climbA'){ const k=Math.min(1,bm.t/30); d.alt=lerp(bm.a0,AB.flyAlt,ease(k)); d.pose='fly'; if(bm.t%14===0) SFX.play('wingbeat'); if(k>=1){ bm.st='aimA'; bm.t=0; } return false; }
    if(bm.st==='alight'){ const k=Math.min(1,bm.t/26); d.alt=bm.a0*(1-k); d.pose='fall'; if(k>=1){ if(!K.walk(d.x,d.z)||(lv.ground(d.x,d.z)<-0.1)){ d.x+=(C.x-d.x)*0.4; d.z+=(C.z-d.z)*0.4; } K.dust(d.x,d.z); abEnd(d,F,false); } return false; }
    if(bm.st==='crash'){ bm.v=(bm.v||0)+0.03; d.alt=Math.max(0,d.alt-bm.v); d.x+=bm.dx*0.05; d.z+=bm.dz*0.05; d.pose='fall'; if(d.alt<=0){ if(lv.ground(d.x,d.z)<-0.1){ d.x+=(C.x-d.x)*0.3; d.z+=(C.z-d.z)*0.3; } K.dust(d.x,d.z); K.shake(0.7); SFX.play('hit'); abLand(d,K,AB.crashT,'Crashed on the stone — strike!'); } return false; }
    // ── the titan at the ledge ──
    if(bm.st==='toLedge'){ const tx=C.x, tz=1.6, dx=tx-d.x, dz=tz-d.z, L=Math.hypot(dx,dz); d.walking=true; d.face=Math.atan2(dx,dz); if(L>0.2){ const v=Math.min(L,0.12); d.x+=dx/L*v; d.z+=dz/L*v; }
      if(L<=0.2||bm.t>260){ d.walking=false; bm.st='grow'; bm.t=0; s0=d.g.scale.clone(); } return false; }
    if(bm.st==='grow'){ const k=Math.min(1,bm.t/50); d.g.scale.copy(s0).multiplyScalar(1+0.45*ease(k)); d.pose='roar'; d.face=Math.atan2(p.x-d.x,p.z-d.z); if(bm.t%10===0) K.shake(0.15);
      if(k>=1){ bm.st='brace'; bm.t=0; hands=[]; const lvl=Math.max(1,(d.level||20)-10); [-1,1].forEach(s=>{ const x=C.x+s*AB.handX, z=AB.handZ; const a=COMBAT.add({x,z,hp:AB.handHp,level:lvl,speed:0,prop:true,hand:true,model:handModel()}); if(a){ a.g.position.set(x,lv.ground(x,z),z); a.g.scale.setScalar(1.2); hands.push({a,x,z,s}); K.dust(x,z); } }); SFX.play('bossRoar'); K.shake(0.6); bm.slam=0; } return false; }
    if(bm.st==='brace'){ d.pose='wind'; d.shape='slam'; d.poseK=0.4+Math.sin(bm.t*0.05)*0.1; d.face=Math.atan2(p.x-d.x,p.z-d.z);
      const live=hands.filter(h=>h.a.alive&&h.a.hp>0);
      hands.forEach(h=>{ if(!h.done&&(!h.a.alive||h.a.hp<=0)){ h.done=true; K.pop(h.x,lv.ground(h.x,h.z)+2,h.z,'A hand gives way!','#ffd090'); SFX.play('bossRoar'); K.shake(0.4); if(h.a.g&&h.a.g.parent) h.a.g.parent.remove(h.a.g); } });
      if(!live.length){ K.pop(d.x,lv.ground(d.x,d.z)+4,d.z,'He topples onto the ledge!','#ffd090'); bm.st='topple'; bm.t=0; return false; }
      // the fists come down the hall in lines, by turns
      if(!bm.P&&++bm.slam>=AB.slamEvery[ph]){ bm.slam=0; const h=live[Math.random()*live.length|0]; bm.sh=h; const a=Math.atan2(p.x-h.x,p.z-h.z), L=Math.hypot(p.x-h.x,p.z-h.z)+2; bm.sa=a; bm.P=BOSSFIGHT._paint(K,'thrust',{w:AB.fistW,reach:L,un:true}); bm.P.len0=L; bm.pt=0; SFX.play('bossTelegraph'); }
      if(bm.P){ bm.pt++; const k=Math.min(1,bm.pt/AB.fistTel), h=bm.sh; if(k<0.65) bm.sa=Math.atan2(p.x-h.x,p.z-h.z); const L=Math.hypot(p.x-h.x,p.z-h.z)+2; bm.P.g.scale.set(1,1,L/bm.P.len0); BOSSFIGHT._place(bm.P,h.x,h.z,bm.sa); BOSSFIGHT._fill(bm.P,k); if(h.a.g) h.a.g.position.y=lv.ground(h.x,h.z)+Math.sin(k*PI)*1.2;
        if(k>=1){ BOSSFIGHT._fire(bm.P); bm.P=null; if(h.a.g) h.a.g.position.y=lv.ground(h.x,h.z); K.shake(0.6); SFX.play('bossStrike'); const dx=Math.sin(bm.sa), dz=Math.cos(bm.sa), rx=p.x-h.x, rz=p.z-h.z, along=rx*dx+rz*dz, side=Math.abs(rx*dz-rz*dx);
          for(let i=1;i<6;i++) K.dust(h.x+dx*i*1.6,h.z+dz*i*1.6); const pl=K.pl; if(along>0&&side<AB.fistW*0.55){ if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0) K.hurt(dmg(AB.fistDmg)); } } }
      if(bm.t>=AB.braceT[ph]&&!bm.P){ bm.st='shrink'; bm.t=0; } return false; }
    if(bm.st==='topple'){ const k=Math.min(1,bm.t/30); d.pose='fall'; d.poseK=bm.t; if(k>=1){ K.shake(0.8); SFX.play('hit'); abLand(d,K,AB.toppleT,'His head on the ledge — strike!'); if(!bm.tipDown){ bm.tipDown=true; UI.toast('⬇ The Demon King is down — strike!',2000); } } return false; }
    if(bm.st==='shrink'){ const k=Math.min(1,bm.t/40); if(s0) d.g.scale.copy(s0).multiplyScalar(1+0.45*(1-k)); if(k>=1) abEnd(d,F,false); return false; }
    return true; }
  // ── THE PRETENDER: the mirrors ──
  let glass=[];
  function mirrorModel(d){ const g=new THREE.Group(), fr=new THREE.MeshPhongMaterial({color:0xc8a040,shininess:80,flatShading:true}), gl=new THREE.MeshPhongMaterial({color:0x8a9ab8,shininess:140,specular:0xffffff,emissive:0x141822});
    const f=new THREE.Mesh(new THREE.BoxGeometry(1.5,2.9,0.16),fr); f.position.y=1.45; g.add(f); const pane=new THREE.Mesh(new THREE.PlaneGeometry(1.25,2.6),gl); pane.position.set(0,1.45,0.09); g.add(pane); const top=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.5,4),fr); top.position.y=3.1; g.add(top);
    if(d){ const r=ghostCopy(d); r.scale.copy(d.g.scale).multiplyScalar(0.5); r.position.set(0,0.1,0.12); r.traverse(o=>{ if(o.isMesh) o.material=new THREE.MeshBasicMaterial({color:0x4a3a6a,transparent:true,opacity:0.5,depthWrite:false}); }); g.add(r); g.userData.refl=r; }
    g.userData.mats=[fr]; g.userData.pane=pane; return g; }
  function gClear(){ glass.forEach(m=>{ if(m.a&&m.a.alive){ m.a.alive=false; m.a.hp=0; } if(m.a&&m.a.g&&m.a.g.parent) m.a.g.parent.remove(m.a.g); }); glass=[]; }
  function pkUp(d,K){ const bm=d.bm||(d.bm={}), ph=d.bf.ph; if((bm.cool||0)>now()||Math.random()>PKm.chance[ph]) return false;
    bm.air=true; bm.hide=false; bm.st='raiseM'; bm.t=0; bm.n=PKm.steps[ph]; d.bf.mode='air'; SFX.play('bossTelegraph');
    if(!bm.tip){ bm.tip=true; setTimeout(()=>UI.toast('🪞 He steps into the mirrors! Every one shows him — but only in his own does the reflection breathe. Break that one.',3600),300); } return true; }
  function pkEnd(d,F,open){ const bm=d.bm; bm.air=false; bm.hide=false; bm.st=null; bm.cool=now()+PKm.cool; d.alt=0; d.g.userData.hidden=false; if(bm.P){ BOSSFIGHT._fade(bm.P); bm.P=null; } gClear();
    if(open){ d.bf.mode='recover'; d.bf.t=F.recover; d.bfOpen=true; d.pose='recover'; } else { d.bf.mode='stalk'; d.bf.t=F.idle[d.bf.ph]; d.pose=null; } }
  function pkTick(d,K,F){ const bm=d.bm, p=K.P(), lv=ENGINE.level, ph=d.bf.ph, dmg=k=>(6+(d.level||5)*0.9)*k; bm.t++; lastK=K; d.walking=false; d.guardUntil=0; d.bfOpen=false; d.bfActing=true;
    glass.forEach(m=>{ if(m.a.g){ m.a.g.lookAt(p.x,m.a.g.position.y,p.z); const r=m.a.g.userData.refl; if(r){ r.visible=bm.st==='inside'; if(m===bm.true&&r.visible){ r.position.y=0.1+Math.sin(bm.t*0.12)*0.05; r.rotation.y=Math.sin(bm.t*0.05)*0.15; } } } });
    if(bm.st==='raiseM'){ const k=Math.min(1,bm.t/30); d.pose='cast'; d.poseK=k;
      if(bm.t===1){ gClear(); const lvl=Math.max(1,(d.level||20)-10), n=PKm.mirrors[ph]; for(let i=0;i<n;i++){ let a=i/n*PI*2+Math.random()*0.4, x=0, z=0, ok=false; for(let tr=0;tr<14&&!ok;tr++){ const r=3.4+Math.random()*1.8; x=p.x+Math.sin(a)*r; z=p.z+Math.cos(a)*r; ok=K.walk(x,z)&&lv.ground(x,z)>-0.1&&glass.every(q=>Math.hypot(q.x-x,q.z-z)>2.2); if(!ok) a+=0.4; } if(!ok) continue;
          const a2=COMBAT.add({x,z,hp:1,level:lvl,speed:0,mirror:true,prop:true,model:mirrorModel(d)}); if(a2){ a2.g.position.set(x,lv.ground(x,z),z); glass.push({a:a2,x,z}); } } SFX.play('bossStrike'); }
      glass.forEach(m=>{ if(m.a.g) m.a.g.scale.set(1,Math.max(0.05,k),1); });
      if(k>=1){ if(!glass.length){ pkEnd(d,F,false); return false; } let best=glass[0]; glass.forEach(m=>{ if(Math.hypot(m.x-d.x,m.z-d.z)<Math.hypot(best.x-d.x,best.z-d.z)) best=m; }); bm.to=best; bm.st='walkM'; bm.t=0; } return false; }
    if(bm.st==='walkM'){ const dx=bm.to.x-d.x, dz=bm.to.z-d.z, L=Math.hypot(dx,dz); d.face=Math.atan2(dx,dz); d.walking=true; if(L>0.15){ const v=Math.min(L,0.13); d.x+=dx/L*v; d.z+=dz/L*v; }
      if(L<=0.15||bm.t>200){ d.walking=false; bm.true=bm.to; bm.hide=true; d.g.userData.hidden=true; bm.st='inside'; bm.t=0; SFX.play('bossTelegraph'); } return false; }
    if(bm.st==='inside'){ // a decoy struck: it bursts in shards; his own: he's thrown out
      glass.forEach(m=>{ if(!m.done&&(!m.a.alive||m.a.hp<=0)){ m.done=true; if(m.a.g&&m.a.g.parent) m.a.g.parent.remove(m.a.g); K.dust(m.x,m.z); SFX.play('hit');
          if(m===bm.true){ bm.hide=false; d.g.userData.hidden=false; const a=Math.atan2(p.x-m.x,p.z-m.z); d.x=m.x+Math.sin(a)*0.8; d.z=m.z+Math.cos(a)*0.8; d.face=a; d.g.position.x=d.x; d.g.position.z=d.z; K.pop(m.x,lv.ground(m.x,m.z)+2.6,m.z,'His mirror shatters!','#ffe08a'); gClear(); land(d,K,PKm.outT,'Thrown from the glass — strike!'); bm.cool=now()+PKm.cool; return; }
          K.pop(m.x,lv.ground(m.x,m.z)+2.4,m.z,'Only a reflection!','#c8c8e8'); const pl=K.pl; if(Math.hypot(p.x-m.x,p.z-m.z)<2&&pl.iframes<=0) K.hurt(dmg(0.5)); } });
      if(bm.st!=='inside') return false;
      if(bm.t>=PKm.hold[ph]){ const opts=glass.filter(m=>!m.done&&m!==bm.true); const from=opts.length?opts.sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0]:bm.true; bm.from=from; d.x=from.x; d.z=from.z; d.g.position.x=d.x; d.g.position.z=d.z;
        bm.st='strikeM'; bm.t=0; const a=Math.atan2(p.x-d.x,p.z-d.z), L=Math.hypot(p.x-d.x,p.z-d.z)+1.2; bm.a=a; bm.P=BOSSFIGHT._paint(K,'thrust',{w:1.2,reach:L,un:false}); bm.P.len0=L; BOSSFIGHT._place(bm.P,d.x,d.z,a); SFX.play('bossTelegraph'); } return false; }
    if(bm.st==='strikeM'){ const tel=PKm.tel[ph], k=Math.min(1,bm.t/tel); if(k<0.6) bm.a=Math.atan2(p.x-d.x,p.z-d.z); const L=Math.hypot(p.x-d.x,p.z-d.z)+1.2; bm.P.g.scale.set(1,1,L/bm.P.len0); BOSSFIGHT._place(bm.P,d.x,d.z,bm.a); BOSSFIGHT._fill(bm.P,k);
      if(bm.t>=tel){ BOSSFIGHT._fire(bm.P); bm.P=null; bm.hide=false; d.g.userData.hidden=false; bm.st='lungeM'; bm.t=0; bm.dx=Math.sin(bm.a); bm.dz=Math.cos(bm.a); bm.hitDone=false; SFX.play('bossStrike'); } return false; }
    if(bm.st==='lungeM'){ const k=Math.min(1,bm.t/14); const nx=d.x+bm.dx*0.25, nz=d.z+bm.dz*0.25; if(k<1&&K.walk(nx,nz)){ d.x=nx; d.z=nz; } d.pose='strike';
      if(!bm.hitDone&&Math.hypot(p.x-d.x,p.z-d.z)<1.1){ bm.hitDone=true; const pl=K.pl; if(K.parryNow()){ SFX.play('parry'); K.spirit&&K.spirit(); gClear(); land(d,K,PKm.parryT,'Parried out of the glass — strike!'); bm.cool=now()+PKm.cool; return false; } if(pl.dashing>0) K.pop(p.x,lv.ground(p.x,p.z)+2,p.z,'Dodged','#8affd8'); else if(pl.iframes<=0) K.hurt(dmg(PKm.dmg)*(pl.blocking?0.45:1)); }
      if(k>=1){ bm.n--; const left=glass.filter(m=>!m.done&&m!==bm.from); if(bm.from&&bm.from.a){ bm.from.done=true; if(bm.from.a.g&&bm.from.a.g.parent) bm.from.a.g.parent.remove(bm.from.a.g); bm.from.a.alive=false; }
        if(bm.n>0&&left.length){ let best=left[0]; left.forEach(m=>{ if(Math.hypot(m.x-d.x,m.z-d.z)<Math.hypot(best.x-d.x,best.z-d.z)) best=m; }); bm.to=best; bm.st='walkM'; bm.t=0; } else pkEnd(d,F,true); } return false; }
    return true; }
  // the fight left, or won: the bolts taken up
  function reset(d){ clearBolts(); wClear(); tClear(); rClear(d); eClear(); fClear(d); cClear(); lClear(); pClear(d); vClear(d); aClear(d); gClear(); if(d&&d.bm){ if(d.bm.P) BOSSFIGHT._fade(d.bm.P); d.bm={}; } }
  return {bolts:K=>{ lastK=K; tickBolts(K); if(flames.length) tickFlames(K); tickSteam(); if(waves.length||flashes.length) tickWaves(K); },has,air,ghost,standHit,shotAt,down,settle,takeoff,WR,TD,RF,EH,FR,CD,TL,PD,VC,AB,PKm,snared,_n:()=>bolts.length,tick,reset,near:(d,x,z,r)=>air(d)&&Math.hypot(d.x-x,d.z-z)<(r||4.5),IMP};
})();
