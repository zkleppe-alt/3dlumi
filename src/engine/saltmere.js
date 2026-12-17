// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  SALTMERE (V372) — the fishing town made a real port, with ships come in from other lands:
//   • walkable: a stone harbour wall along the rocks from the quay out to the breakwater; the lighthouse on the breakwater,
//     a stair winding round it to the lamp gallery; a boardwalk on stilts along the shore to the long pier; a T-head jetty at
//     the pier's end; gangplanks up onto four visiting ships, whose decks (and raised stern- and fore-decks) you can walk;
//     three tall tarred net lofts with an outside stair to a balcony along their fronts
//   • the ships: a carrack of Tarshish, a junk of the land of Sinim, a longship of the North Isles, a dhow of Sheba — each
//     with its merchant aboard
//   • the town: a treadwheel crane and foreign cargo on the traders' quay, a covered fish market, a smokehouse and drying
//     racks, a boatyard with a half-built hull on the slipway, the fishing fleet moored in the basin, bobbing
//   SALTMERE.attach(world,WD) · SALTMERE.decor(d) (the old lighthouse prop gives way; the sandcastle by the slip is a capstan)
//   Walking via ROOFWALK (save key atSm).
// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const SALTMERE=(function(){
  const C={st:[0x9a968e,0x8a867e,0xa8a49c,0x7e7a72],cap:0xb8b4aa,wood:0x7a5a3a,woodD:0x4e3826,woodL:0x9a7a52,tar:0x2a2622,tarL:0x3a342e,rope:0xb8a070,plank:[0x8a6a44,0x7a5c3a,0x947450,0x6e5236],
    red:0xb8402e,white:0xece6da,sail:0xe8dcc0,gold:0xe0b84a,iron:0x2e3034,fish:[0xb8c0c8,0xc89a8a,0x8a9aa8,0xd8c8b0]};
  const sm=c=>softMat(c);
  const inTown=d=>d&&d.x>=44&&d.x<=160&&d.y>=660&&d.y<=740;
  // V379: the waterfront spread out — the cargo by the crane, the market hall toward the water, the smokehouse and the net lofts and the
  //  boatyard moved east along the beach (the boatyard by the boatwright's own house), the cottages' fronts left open; decor under them gives way
  const SPREAD=[[46.5,694.6,53.2,698.8],[61.9,693.8,71.0,698.5],[99.4,693.8,107.4,699.6],[121.4,694.4,135.2,699.2],[136.4,693.4,148.4,702.0]];
  function decor(d){ if(!inTown(d)) return null; if(d.kind==='lighthouse') return ()=>{};   // the new lighthouse stands here
    if(SPREAD.some(r=>d.x+0.5>=r[0]&&d.x+0.5<=r[2]&&d.y+0.5>=r[1]&&d.y+0.5<=r[3])) return ()=>{};
    if(d.kind==='sandcastle'&&false) return (d2,g)=>{ g.position.x+=0.5; g.position.z+=0.5; Cy(0.35,0.4,0.5,10,C.woodD,0,0,0,g); Cy(0.22,0.22,0.5,10,C.wood,0,0.5,0,g); for(let i=0;i<4;i++){ const b=B(1.3,0.08,0.08,C.woodL,0,0.8,0,g); b.rotation.y=i*Math.PI/4; } };   // a capstan for the slip
    return null; }
  // V401: the harbour wall and its breakwater were laid over a ridge of rock tiles, and the rocks are drawn as a crag that buried
  //  the walkway (Zak: "the walkway to the lighthouse is covered by rocks"). Under the wall: sea, and sand where it meets the beach.
  function patch(WD){ if(!WD||!WD.raw||WD._saltWall) return; WD._saltWall=1; const W=WD.W, H=WD.H, N=W*H, bin=atob(WD.raw), A=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) A[i]=bin.charCodeAt(i);
    const set=(x,y,t,walk)=>{ const k=y*W+x; if(A[k]!==33) return; A[k]=t; A[N+k]=(A[N+k]&15)|((walk?1:0)<<4); };
    for(let y=694;y<=718;y++) for(let x=76;x<=79;x++) set(x,y,y<700?19:3,y<700);
    for(let y=715;y<=718;y++) for(let x=58;x<=79;x++) set(x,y,3,false);
    let s=''; const CH=0x8000; for(let i=0;i<A.length;i+=CH) s+=String.fromCharCode.apply(null,A.subarray(i,i+CH)); WD.raw=btoa(s); }
  function attach(world,WD){ try{ attach0(world,WD); }catch(e){ console.warn('saltmere',e); } }
  function attach0(world,WD){ if(!world||!world.scene||world.saltmere) return; if(!(WD.buildings||[]).some(b=>b.id==='sm_market')) return;
    const scene=world.scene, G0=world.ground, SURF=[], RAMP=[], OBU=[], OBG=[], LAD=[], ANIM=[], SG=group(0,0,0,scene), BOB=group(0,0,0,scene);
    const gy=(x,z)=>G0(x,z), box=(x0,z0,x1,z1)=>OBG.push({x0:Math.min(x0,x1),z0:Math.min(z0,z1),x1:Math.max(x0,x1),z1:Math.max(z0,z1)});
    const ramp=(a,b,w,ya,yb,kind,extra)=>{ const r=Object.assign({a,b,w,ya,yb,kind},extra||{}); ROOFWALK.prep(r); RAMP.push(r); return r; };
    const WL=-0.06, HW=0.9, PLAT=gy(112.5,726);
    const planks=(g,x0,z0,x1,z1,y,alongX)=>{ const n=Math.max(1,Math.round((alongX?x1-x0:z1-z0)/0.32)); for(let i=0;i<n;i++){ const u=(i+0.5)/n; const m=alongX?B((x1-x0)/n-0.02,0.08,z1-z0,sm(C.plank[i%4]),x0+(x1-x0)*u,y-0.08,(z0+z1)/2,g):B(x1-x0,0.08,(z1-z0)/n-0.02,sm(C.plank[i%4]),(x0+x1)/2,y-0.08,z0+(z1-z0)*u,g); } };
    const piles=(g,x,z,top)=>{ Cy(0.11,0.13,top-WL+0.9,6,sm(C.woodD),x,WL-0.9,z,g); };
    const railLine=(g,ax,az,bx,bz,y)=>{ const L=Math.hypot(bx-ax,bz-az), r=Cy(0.035,0.035,L,5,sm(C.rope),0,0,0,g); r.rotation.z=Math.PI/2; r.rotation.y=-Math.atan2(bz-az,bx-ax); r.position.set((ax+bx)/2,y,(az+bz)/2); };
    const lamp=(g,x,y,z)=>{ Cy(0.05,0.06,1.9,6,C.iron,x,y,z,g); B(0.2,0.28,0.2,C.iron,x,y+1.9,z,g); Sp(0.09,glow(0xffd080),x,y+2.02,z,g,7,5); };
    // ═══ the harbour wall: up from the quay, out along the rocks to the breakwater, west along it to the lighthouse ═══
    const HX=77.5, H0=694.9, H1=698.3, HZ=716.5, LX=60.5, LZ=716.5;
    ramp([HX,H0],[HX,H1],1.3,gy(HX,H0),HW,'stair',{ground:1,stone:1});
    ramp([HX,H1],[HX,HZ],1.6,HW,HW,'walk'); ramp([HX,HZ],[LX+1.2,HZ],1.6,HW,HW,'walk');   // V373: on through the lighthouse door to its floor
    { const g=group(0,0,0,SG);
      const wallRun=(ax,az,bx,bz)=>{ const alongX=Math.abs(bx-ax)>Math.abs(bz-az), L=Math.hypot(bx-ax,bz-az), n=Math.ceil(L/1.4);
        for(let i=0;i<n;i++){ const u=(i+0.5)/n, x=ax+(bx-ax)*u, z=az+(bz-az)*u, l=L/n+0.02; B(alongX?l:2.0,HW+1.4,alongX?2.0:l,sm(C.st[i%2?1:3]),x,-1.4,z,g); B(alongX?l-0.04:1.8,0.1,alongX?1.8:l-0.04,sm(C.st[i%2?2:0]),x,HW-0.085,z,g);
          [-1,1].forEach(s=>{ const px=alongX?x:x+s*0.9, pz=alongX?z+s*0.9:z; B(alongX?l:0.25,0.4,alongX?0.25:l,sm(C.cap),px,HW,pz,g); });
          if(i%3===0) [-1,1].forEach(s=>{ Cy(0.14,0.16,0.4,8,C.iron,alongX?x:x+s*0.7,HW,alongX?z+s*0.7:z,g); }); } };
      wallRun(HX,H1,HX,HZ+1.0); wallRun(HX+1.0,HZ,LX+2.5,HZ);
      // the steps up from the quay
      const n=Math.round((HW-gy(HX,H0))/0.2); for(let i=0;i<n;i++){ const u=(i+0.5)/n, z=H0+(H1-H0)*u, t=gy(HX,H0)+(HW-gy(HX,H0))*(i+1)/n; B(1.6,t+0.3,(H1-H0)/n+0.02,sm(C.st[i%2]),HX,-0.3,z,g); }
      lamp(g,HX+0.7,HW,705); lamp(g,HX-0.7,HW,712); lamp(g,70,HW,HZ+0.7);
      shade(g); box(HX-0.75,H0+1.4,HX+0.75,H1+0.3); }
    // ═══ V373: THE LIGHTHOUSE, a building you go into — a hollow tower in red and white, a door off the harbour wall, a stair winding up
    //     the inside wall to the lamp floor, the lamp in its glass lantern, a railed gallery round the top. The walls fade while you're inside.
    //     It has been dark since the autumn storms; relighting it is the keeper's errand (S.lh), and the ships come in once it burns. ═══
    const LH=11.5, LR0=2.6, LR1=2.2, RS=1.72, TOP=HW+LH, TURNS=2.5, A0=Math.PI/2, DOORW=0.62;
    const LHS=()=>{ const s=GAME.S; return s.lh||(s.lh={s:0}); };
    const SHELL=group(LX,HW,LZ,scene), shellMats=[];
    { const g=group(LX,HW,LZ,SG); Cy(LR0+0.6,LR0+0.9,HW+1.6,18,sm(C.st[3]),0,-HW-1.6,0,g);
      // the shell: banded outside, whitewashed within; its own group so it can fade
      const shellMat=c=>{ const m=new THREE.MeshLambertMaterial({color:c,transparent:true,opacity:1,side:THREE.FrontSide}); shellMats.push(m); return m; };
      for(let k=0;k<6;k++){ const y0=k*LH/6, r0=LR0+(LR1-LR0)*k/6, r1=LR0+(LR1-LR0)*(k+1)/6, gap=k===0?DOORW/r0:0;
        const ge=new THREE.CylinderGeometry(r1,r0,LH/6+0.01,26,1,true,Math.PI/2+gap,Math.PI*2-2*gap); const m=new THREE.Mesh(ge,shellMat(k%2?C.red:C.white)); m.position.y=y0+LH/12; SHELL.add(m);
        const gi=new THREE.CylinderGeometry(r1-0.3,r0-0.3,LH/6+0.01,26,1,true,Math.PI/2+gap*1.1,Math.PI*2-2*gap*1.1); const mi=new THREE.Mesh(gi,shellMat(0xe8e2d4)); mi.material.side=THREE.BackSide; mi.position.y=y0+LH/12; SHELL.add(mi); }
      // windows up the stair, the door's arch and the door itself standing open
      for(let k=0;k<4;k++){ const a=A0+(k+0.6)*Math.PI*0.62, y=2.0+k*2.6, r=LR0+(LR1-LR0)*y/LH; const w=B(0.34,0.7,0.08,0x1a2a3a,Math.cos(a)*(r+0.02),y,Math.sin(a)*(r+0.02),SHELL); w.rotation.y=-a+Math.PI/2; w.material=shellMat(0x2a4a6a); }
      const da=new THREE.Mesh(new THREE.TorusGeometry(DOORW+0.06,0.1,6,12,Math.PI),sm(C.st[2])); da.position.set(LR0+0.02,2.05,0); da.rotation.y=Math.PI/2; g.add(da);
      [-1,1].forEach(s=>B(0.25,2.05,0.18,sm(C.st[2]),LR0+0.02,0,s*(DOORW+0.06),g)); const dr=B(0.08,2.0,1.1,sm(0x2a4a6a),LR0+0.4,0,DOORW+0.6,g); dr.rotation.y=0.9;
      B(2*LR0-0.7,0.06,2*LR0-0.7,sm(0x8a7a62),0,-0.04,0,g);   // the floor, flagged
      // a central post and a hanging chain (the lamp's weight), lamps on the wall
      Cy(0.09,0.12,LH-0.2,8,sm(C.woodD),0,0,0,g); Cy(0.02,0.02,LH-2,3,0x3a3a3e,0.3,1.0,0,g); B(0.22,0.4,0.22,sm(C.iron),0.3,0.8,0,g);
      [[0.0,3.0],[2.4,6.5],[4.6,9.6]].forEach(([a,y])=>{ const r=LR0-0.4-(LR0-LR1)*y/LH; Sp(0.08,glow(0xffd080),Math.cos(a)*r,y,Math.sin(a)*r,g,6,5); });
      // the stair: stone treads on the inside wall, two and a half turns, an iron rail on the open side
      const n=Math.round(TURNS*24);
      for(let i=0;i<n;i++){ const a0=A0+i/n*TURNS*Math.PI*2, a1=A0+(i+1)/n*TURNS*Math.PI*2, y0=HW+LH*i/n, y1=HW+LH*(i+1)/n;
        ramp([LX+Math.cos(a0)*RS,LZ+Math.sin(a0)*RS],[LX+Math.cos(a1)*RS,LZ+Math.sin(a1)*RS],0.9,y0,y1,'stair',{spiral:1});
        const am=(a0+a1)/2, st=B(0.58,0.14,1.0,sm(C.st[i%2?1:2]),Math.cos(am)*RS,y1-HW-0.14,Math.sin(am)*RS,g); st.rotation.y=-am;
        if(i%2===0) Cy(0.022,0.022,0.9,4,C.iron,Math.cos(am)*(RS-0.42),y1-HW,Math.sin(am)*(RS-0.42),g); }
      // the lamp floor (a hatch where the stair comes up), the gallery ring outside, the railing
      const aTop=A0+TURNS*Math.PI*2, fl=new THREE.Mesh(new THREE.RingGeometry(0.2,LR1+1.1,30,1,-aTop+0.55,Math.PI*2-0.9),sm(C.st[1])); fl.rotation.x=-Math.PI/2; fl.position.y=LH+0.01; g.add(fl);
      Cy(LR1+1.15,LR1+0.2,0.35,30,sm(C.st[1]),0,LH-0.35,0,g);
      for(let k=0;k<14;k++){ const a=k/14*Math.PI*2; B(0.2,0.5,0.2,sm(C.st[2]),Math.cos(a)*(LR1+0.4),LH-0.85,Math.sin(a)*(LR1+0.4),g); }
      for(let k=0;k<28;k++){ const a=k/28*Math.PI*2; Cy(0.03,0.03,1.0,4,C.iron,Math.cos(a)*(LR1+1.05),LH,Math.sin(a)*(LR1+1.05),g); }
      const rail=new THREE.Mesh(new THREE.TorusGeometry(LR1+1.05,0.04,4,36),sm(C.iron)); rail.rotation.x=Math.PI/2; rail.position.y=LH+1.0; g.add(rail);
      // the lantern: a low wall, glazing on iron bars, a red dome with a vane
      Cy(1.0,1.0,0.5,16,sm(C.white),0,LH,0,g); for(let k=0;k<8;k++){ const a=k/8*Math.PI*2; Cy(0.03,0.03,1.6,4,C.iron,Math.cos(a)*0.96,LH+0.5,Math.sin(a)*0.96,g); }
      const lr=Cy(0.95,0.95,1.6,16,0xc8e4f0,0,LH+0.5,0,g); lr.material=new THREE.MeshLambertMaterial({color:0xc8e4f0,transparent:true,opacity:0.35});
      const dm=new THREE.Mesh(new THREE.SphereGeometry(1.08,16,8,0,Math.PI*2,0,Math.PI/2),sm(C.red)); dm.position.y=LH+2.1; g.add(dm); Cy(0.04,0.04,0.8,4,C.iron,0,LH+3.1,0,g); B(0.5,0.05,0.05,C.iron,0.15,LH+3.7,0,g);
      shade(g); }
    // the lamp itself (dark until relit) and the beam
    const LAMP=group(LX,TOP,LZ,BOB); B(0.5,0.35,0.5,sm(0x8a6a2a),0,0.5,0,LAMP); Cy(0.12,0.18,0.3,10,sm(0xc8a040),0,0.85,0,LAMP);
    const flame=Sp(0.42,glow(0xfff0b0),0,1.3,0,LAMP,10,8), halo=Sp(0.9,new THREE.MeshBasicMaterial({color:0xffe8a0,transparent:true,opacity:0.18,depthWrite:false}),0,1.3,0,LAMP,12,8);
    const beam=group(LX,TOP+1.3,LZ,BOB); const bm=new THREE.Mesh(new THREE.ConeGeometry(1.6,16,10,1,true),new THREE.MeshBasicMaterial({color:0xfff4c0,transparent:true,opacity:0.12,depthWrite:false,side:THREE.DoubleSide})); bm.rotation.z=Math.PI/2; bm.position.x=8; beam.add(bm);
    ANIM.push((dt,t)=>{ const lit=!!LHS().lit, n=GAME.S.dayFrac%1, night=n<0.25||n>0.78; flame.visible=halo.visible=lit; beam.visible=lit; if(lit){ beam.rotation.y+=dt*0.6; bm.material.opacity=night?0.24:0.05; flame.scale.setScalar(1+Math.sin(t*9)*0.05); }
      // the walls fade while you're inside the tower, so you can see your way up
      const P=ENGINE.P, inside=Math.hypot(P.x-LX,P.z-LZ)<LR0-0.15&&P.y>HW-0.4&&P.y<TOP-0.6, o=inside?0.16:1; shellMats.forEach(m=>{ m.opacity+=(o-m.opacity)*Math.min(1,dt*6); m.depthWrite=m.opacity>0.9; }); });
    SURF.push({x0:LX-1.45,z0:LZ-1.45,x1:LX+1.45,z1:LZ+1.45,h:HW},{x0:LX-1.0,z0:LZ-1.95,x1:LX+1.0,z1:LZ+1.95,h:HW},{x0:LX-1.95,z0:LZ-1.0,x1:LX+1.95,z1:LZ+1.0,h:HW}); // the floor inside (a rough round, so the foot of the stair is reached)
    SURF.push({x0:LX-LR1-0.9,z0:LZ-LR1-0.9,x1:LX+LR1+0.9,z1:LZ+LR1+0.9,h:TOP});                   // the lamp floor and the gallery
    OBU.push({x0:LX-1.05,z0:LZ-1.05,x1:LX+1.05,z1:LZ+1.05,y0:TOP-0.5,y1:TOP+3});                  // the lantern
    OBU.push({x0:LX-0.2,z0:LZ-0.2,x1:LX+0.2,z1:LZ+0.2,y0:HW-1,y1:TOP-0.2});                       // the post up the middle
    // ── the errand: the keeper, the oil, the wick, the flint, the lighting ──
    const KX=LX-0.95, KZ=LZ-0.55;
    const keeperLines=()=>{ const L2=LHS(), need=[!L2.oil&&'lamp oil — the fishwife at the market renders it from the livers',!L2.wick&&'a new wick from the Chandlery',!L2.flint&&'a flint — the boatwright always has one'].filter(Boolean);
      if(L2.lit) return ['Look at her shine. Ships will find us again — from Tarshish, from Sinim, from Sheba and the North.','“Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.” — Matthew 5:16','Go up any time you like. The view from the gallery is the best in Saltmere.'];
      if(!L2.s) return ['She’s been dark since the autumn storms. The oil ran out, the wick burnt through, and my flint went over the rail into the sea.','Without the light, no ship from abroad will risk our harbour, and the fishing boats come home blind.','Bring me lamp oil, a new wick and a flint, and we’ll light her together. Would you do that for us?'];
      if(need.length) return ['Still wanting: '+need.join('; ')+'.','“Thy word is a lamp unto my feet, and a light unto my path.” — Psalm 119:105'];
      return ['You have it all! Up the stair with you — fill the lamp, trim the wick, strike the flint.','Two and a half turns and a hundred steps. Mind your head on the hatch.']; };
    const keeperTalk=()=>{ const L2=LHS(); const lines=keeperLines(); ENGINE.speak('The lighthouse keeper',lines);
      if(!L2.s){ setTimeout(()=>UI.toast('🕯️ For the lighthouse: 🫙 lamp oil from the fishwife at the market · 🧵 a wick from the Chandlery · 🪨 a flint from the boatwright. (☰ Quests keeps the list.)',6000),900); }
      if(!L2.s){ L2.s=1; if(typeof JOURNAL!=='undefined') try{ JOURNAL.write('Saltmere’s lighthouse has been dark since the autumn storms. The keeper needs lamp oil (the fishwife), a wick (the Chandlery) and a flint (the boatwright) to relight it.',{place:'Saltmere'}); }catch(e){} GAME.save&&GAME.save(); } };
    const buy=(key,price,who,line)=>{ const L2=LHS(), S0=GAME.S; if(price&&(S0.gold|0)<price){ UI.toast(`You need ${price}g.`,1800); return; } if(price){ if(GAME.addGold) GAME.addGold(-price); else S0.gold-=price; }
      L2[key]=1; ENGINE.speak(who,[line]); UI.toast({oil:'🫙 Lamp oil',wick:'🧵 A lamp wick',flint:'🪨 A flint'}[key]+(price?` — ${price}g`:'')+' for the lighthouse.',2200);
      if(L2.oil&&L2.wick&&L2.flint) setTimeout(()=>UI.toast('🕯️ You have everything. Climb the lighthouse and light the lamp.',2800),2400); GAME.save&&GAME.save(); };
    const P0=ENGINE.P, errand=k=>()=>{ const L2=LHS(); return !(L2.s>=1&&!L2.lit&&!L2[k]); };
    world.spots.push({x:KX+0.6,z:KZ+0.3,r:1.3,label:'Talk',who:'The lighthouse keeper',hide:()=>Math.abs(P0.y-HW)>0.6||Math.hypot(P0.x-LX,P0.z-LZ)>LR0,action:keeperTalk});
    world.spots.push({x:66.4,z:696.6,r:1.4,label:'Buy lamp oil · 10g',who:'The fishwife',hide:errand('oil'),action:()=>buy('oil',10,'The fishwife','For the lighthouse? Then it’s the good oil — clear as honey, from this morning’s cod. God bless the keeper.')});
    world.spots.push({x:71.8,z:687.5,r:1.4,label:'Buy a lamp wick · 5g',who:'The Chandlery',hide:errand('wick'),action:()=>buy('wick',5,'The chandler','A lighthouse wick — the broad flat kind, woven cotton. I’ve kept one by for when the keeper came asking.')});
    world.spots.push({x:141.0,z:695.2,r:1.4,label:'Ask for a flint',who:'The boatwright',hide:errand('flint'),action:()=>buy('flint',0,'The boatwright','A flint and a steel, for the light? Take them and welcome. I won’t take a coin for that.')});
    const lightIt=()=>{ const L2=LHS(); if(L2.lit) return; if(!(L2.oil&&L2.wick&&L2.flint)){ UI.toast('The lamp is cold. You’ll need oil, a wick and a flint — ask the keeper below.',2600); return; }
      if(ENGINE.hold) ENGINE.hold(2.2,'kneel'); setTimeout(()=>{ L2.lit=1; L2.t0=(GAME.S.day||1)+((GAME.S.dayFrac%1)+1)%1; GAME.gainXp&&GAME.gainXp(60);
        if(typeof SFX!=='undefined') try{ SFX.play('chest'); }catch(e){} if(typeof PAD!=='undefined'&&PAD.rumble) try{ PAD.rumble(0.4,0.3,300); }catch(e){}
        ENGINE.speak('The light of Saltmere',['The wick takes the spark, the oil catches, and the great lamp blooms behind its glass. Far out on the water, a sail turns toward the light.','“Ye are the light of the world. A city that is set on an hill cannot be hid.” — Matthew 5:14']);
        if(typeof JOURNAL!=='undefined') try{ JOURNAL.write('I relit the Saltmere lighthouse. The keeper says ships from abroad will come in again now.',{place:'Saltmere'}); }catch(e){} GAME.save&&GAME.save(); },2200); };
    world.spots.push({x:LX+1.35,z:LZ+0.2,r:1.1,label:'Light the lamp',who:'The great lamp',hide:()=>{ const L2=LHS(); return L2.lit||!L2.s||Math.abs(P0.y-TOP)>0.7; },action:lightIt});
    const LOOK={x:LX,z:LZ-LR1-0.55,y:TOP,face:-Math.PI/2,name:'The Saltmere light',view:'The whole coast at your feet: the harbour and its fleet, the long pier and the ships from far countries, the sea running out to meet the sky.',r:1.0};
    world.spots.push({x:LOOK.x,z:LOOK.z,r:1.0,label:'Look out',who:LOOK.name,hide:()=>!LHS().lit||Math.abs(P0.y-TOP)>0.7,action:()=>{ if(typeof IMMERSE!=='undefined'&&IMMERSE.sitLook) IMMERSE.sitLook(LOOK); }});
    // a word on arrival, once
    ANIM.push(()=>{ const S0=GAME.S, L2=LHS(); if(L2.hint||L2.s||L2.lit) return; if(P0.x>46&&P0.x<150&&P0.z>676&&P0.z<700){ L2.hint=1; setTimeout(()=>UI.toast('🕯️ Saltmere’s lighthouse has gone dark. The keeper waits inside it, at the end of the harbour wall.',4200),1500); } });
    // ═══ the boardwalk on stilts: from the harbour wall along the shore to the long pier ═══
    const BZ=702.2, BX0=HX+0.9, BX1=110.2;
    ramp([HX,BZ],[BX1,BZ],1.4,HW,HW,'walk'); ramp([BX1,BZ],[112.1,BZ],1.4,HW,gy(112.5,BZ),'walk',{ground:1});
    { const g=group(0,0,0,SG); planks(g,BX0,BZ-0.7,112.1,BZ+0.7,HW,true); for(let x=BX0+0.4;x<BX1;x+=2.2){ [-0.6,0.6].forEach(o=>piles(g,x,BZ+o,HW)); }
      [-0.7,0.7].forEach(o=>{ for(let x=BX0;x<BX1-0.5;x+=2.2){ Cy(0.05,0.05,0.9,5,sm(C.woodD),x,HW,BZ+o,g); } railLine(g,BX0,BZ+o,BX1,BZ+o,HW+0.85); });
      for(let x=BX0+5;x<BX1;x+=11) lamp(g,x,HW,BZ-0.65); shade(g); box(BX0,BZ-0.75,112.0,BZ+0.75); }
    // ═══ the T-head jetty at the pier's end, where the ships come in ═══
    const JZ0=725.6, JZ1=727.4, JW=[89.4,109.0], JE=[116.0,137.6];
    SURF.push({x0:JW[0],z0:JZ0,x1:JW[1],z1:JZ1,h:PLAT}); SURF.push({x0:JE[0],z0:JZ0,x1:JE[1],z1:JZ1,h:PLAT});
    ramp([109.8,726.5],[108.6,726.5],1.8,PLAT,PLAT,'walk',{ground:1}); ramp([115.2,726.5],[116.4,726.5],1.8,PLAT,PLAT,'walk',{ground:1});
    { const g=group(0,0,0,SG); [JW,JE].forEach(([x0,x1])=>{ planks(g,x0,JZ0,x1,JZ1,PLAT,true); B(x1-x0,0.22,0.22,sm(C.woodD),(x0+x1)/2,PLAT-0.3,JZ0,g); B(x1-x0,0.22,0.22,sm(C.woodD),(x0+x1)/2,PLAT-0.3,JZ1,g);
        for(let x=x0+0.3;x<x1;x+=1.9){ [JZ0,JZ1].forEach(z=>piles(g,x,z,PLAT+0.25)); }
        for(let x=x0+1.2;x<x1;x+=3.8){ [JZ0+0.15,JZ1-0.15].forEach(z=>{ Cy(0.12,0.15,0.4,8,C.iron,x,PLAT,z,g); Sp(0.13,C.iron,x,PLAT+0.42,z,g,7,5); }); }
        lamp(g,x0+0.4,PLAT,JZ0+0.2); lamp(g,x0+0.4,PLAT,JZ1-0.2); }); shade(g); }
    // ═══ the ships ═══
    // a hull: the plan (top view) extruded up, narrowed toward the keel, its ends sprung up (sheer)
    function hull(g,L,beam,hh,keel,opt){ const sh=new THREE.Shape(), hb=beam/2, bowL=opt.bow||L*0.28, sternW=opt.sternW!==undefined?opt.sternW:hb*0.75;
      sh.moveTo(-L/2,-sternW); sh.lineTo(L/2-bowL,-hb); sh.quadraticCurveTo(L/2-bowL*0.25,-hb*0.85,L/2,0); sh.quadraticCurveTo(L/2-bowL*0.25,hb*0.85,L/2-bowL,hb); sh.lineTo(-L/2,sternW);
      if(opt.roundStern) sh.quadraticCurveTo(-L/2-hb*0.5,0,-L/2,-sternW); else sh.lineTo(-L/2,-sternW);
      const geo=new THREE.ExtrudeGeometry(sh,{depth:hh,bevelEnabled:false,curveSegments:8}); geo.rotateX(-Math.PI/2);   // extruded along +y; the plan's y is now -z
      const pa=geo.attributes.position; for(let i=0;i<pa.count;i++){ const x=pa.getX(i), y=pa.getY(i), z=pa.getZ(i), t=Math.max(0,Math.min(1,y/hh)), f=0.45+0.55*Math.pow(t,0.6), e=Math.pow(Math.abs(x)/(L/2),2);
        pa.setZ(i,z*f); pa.setY(i,y+(opt.sheer||0.5)*e*(0.3+t)); } geo.computeVertexNormals();
      const sd=sm(opt.col).clone(); sd.side=THREE.DoubleSide;   // V402: no lid — its top was the deck and flickered with it; the sides rise as bulwarks round the boards
      const m=new THREE.Mesh(geo,[new THREE.MeshBasicMaterial({visible:false}),sd]); m.position.y=keel; g.add(m); m.userData.shape=sh; return m; }
    const sail=(g,w,h,col,x,y,z,ry,belly)=>{ const geo=new THREE.PlaneGeometry(w,h,6,4), pa=geo.attributes.position; for(let i=0;i<pa.count;i++){ const u=pa.getX(i)/(w/2), v=pa.getY(i)/(h/2); pa.setZ(i,(belly||0.35)*(1-u*u)*(1-v*v*0.6)); } geo.computeVertexNormals();
      const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide})); m.position.set(x,y,z); m.rotation.y=ry||0; g.add(m); return m; };
    const mast=(g,x,z,y0,h,r)=>Cy(r||0.12,(r||0.12)*1.3,h,7,sm(C.woodD),x,y0,z,g);
    const shroud=(g,ax,ay,az,bx,by,bz)=>{ const L=Math.hypot(bx-ax,by-ay,bz-az), m=Cy(0.015,0.015,L,3,0x2a2622,0,0,0,g); m.position.set((ax+bx)/2,(ay+by)/2,(az+bz)/2); m.lookAt(bx,by,bz); m.rotateX(Math.PI/2); };
    const flag=(g,x,y,z,cols)=>{ Cy(0.02,0.02,0.9,4,C.iron,x,y,z,g); cols.forEach((c,i)=>B(0.9,0.5/cols.length,0.02,c,x+0.45,y+0.85-(i+1)*0.5/cols.length,z,g)); };
    const deckRail=(g,x0,z0,x1,z1,y,gaps)=>{ [[x0,z0,x1,z0,'z0'],[x0,z1,x1,z1,'z1'],[x0,z0,x0,z1,'x0'],[x1,z0,x1,z1,'x1']].forEach(([ax,az,bx,bz,s])=>{ const alongX=s[0]==='z', L=alongX?bx-ax:bz-az;
        for(let t=0.2;t<L;t+=0.6){ const x=alongX?ax+t:ax, z=alongX?az:az+t; if((gaps||[]).some(q=>q.s===s&&Math.abs((alongX?x:z)-q.c)<q.h)) continue; Cy(0.03,0.03,0.7,4,sm(C.woodL),x,y,z,g); }
        const segs=[[0,L]]; (gaps||[]).filter(q=>q.s===s).forEach(q=>{ const c=q.c-(alongX?ax:az); segs.splice(0,1,[0,c-q.h],[c+q.h,L]); });
        segs.forEach(([a,c])=>{ if(c-a<0.1) return; const m=B(alongX?c-a:0.07,0.07,alongX?0.07:c-a,sm(C.woodL),(alongX?ax+(a+c)/2:ax),y+0.7,(alongX?az:az+(a+c)/2),g); }); }); };
    const SHIPS=[];
    // V373: every ship is its own group (merged in itself, so it can sail), moored facing east (dir 1) or west (dir −1); what you can walk on
    //       aboard (decks, stairs, masts, the gangplank) joins the walking lists only while she's alongside
    const SHIPG=group(0,0,0,scene);
    function ship(o){ o.dir=o.dir||1; const D=o.dir, g=group(o.x,0,o.z,SHIPG); g.rotation.y=D>0?0:Math.PI; o.g=g; SHIPS.push(o); const L=o.L, hb=o.beam/2;
      const hm=hull(g,L,o.beam,o.deck-WL+1.0,WL-1.0,{col:o.hull,bow:o.bow,sternW:o.sternW,roundStern:o.roundStern,sheer:o.sheer});
      { const dg=new THREE.ShapeGeometry(hm.userData.shape,10); dg.rotateX(-Math.PI/2); dg.scale(0.97,1,0.94); const dm=new THREE.Mesh(dg,new THREE.MeshLambertMaterial({map:deckTex(),side:THREE.DoubleSide})); dm.position.y=o.deck+0.012; dm.receiveShadow=true; dm.userData.keep=true; g.add(dm); }   // V402: the deck, boards and all, cut to the hull
      B(L*0.84,0.16,o.beam*0.98,sm(o.band),0,o.deck-0.55,0,g); 
      o.build(g,o);
      const E=o.E={surf:[],ramp:[],obu:[]}, wx=lx=>o.x+D*lx, xr=(a,b)=>[Math.min(wx(a),wx(b)),Math.max(wx(a),wx(b))], dz0=o.z-hb+0.35, dz1=o.z+hb-0.35;
      { const [x0,x1]=xr(o.main[0],o.main[1]); E.surf.push({x0,z0:dz0,x1,z1:dz1,h:o.deck}); o.deckBox=[Math.min(x0,wx(-L/2)),dz0-0.3,Math.max(x1,wx(L/2)),dz1+0.3]; }
      (o.raised||[]).forEach(r=>{ const [x0,x1]=xr(r.x0,r.x1); E.surf.push({x0,z0:dz0,x1,z1:dz1,h:r.h}); E.obu.push({x0,z0:dz0-0.4,x1,z1:dz1+0.4,y0:o.deck-0.2,y1:r.h-0.35});
        const sx=r.x0<0?r.x1:r.x0, dr=r.x0<0?1:-1, sz=hb-0.9, len=(r.h-o.deck)/0.62, a=[sx+dr*len,sz], b=[sx-dr*0.3,sz];
        const rp=Object.assign({a:[wx(a[0]),o.z+D*a[1]],b:[wx(b[0]),o.z+D*b[1]],w:0.7,ya:o.deck,yb:r.h,kind:'stair',ship:1}); ROOFWALK.prep(rp); E.ramp.push(rp);
        const n=Math.max(2,Math.round((r.h-o.deck)/0.24)); for(let i=0;i<n;i++){ const u=(i+0.5)/n, x=a[0]+(b[0]-a[0])*u; B(Math.abs(len+0.3)/n+0.02,0.08,0.7,sm(C.woodL),x,o.deck+(r.h-o.deck)*(i+1)/n-0.08,sz,g); } });
      (o.masts||[]).forEach(([mx])=>E.obu.push({x0:wx(mx)-0.3,z0:o.z-0.3,x1:wx(mx)+0.3,z1:o.z+0.3,y0:-5,y1:50}));
      shade(g); mergeStatic(g);
      // the gangplank, from the jetty up over her side (shown only while she's alongside)
      const side=o.z>726.5?1:-1, gx=o.x+o.gang, gz0=side>0?JZ1-0.15:JZ0+0.15, gz1=o.z-side*(hb-0.95); o.gang3=[gx,gz0,gz1];
      const rp=Object.assign({a:[gx,gz0],b:[gx,gz1],w:0.8,ya:PLAT,yb:o.deck,kind:'plank',ship:1}); ROOFWALK.prep(rp); E.ramp.push(rp);
      const gp=group(0,0,0,scene), L2=Math.abs(gz1-gz0), n=Math.max(3,Math.round(L2/0.3)); for(let i=0;i<n;i++){ const u=(i+0.5)/n, z=gz0+(gz1-gz0)*u, y=PLAT+(o.deck-PLAT)*u; B(0.8,0.06,L2/n+0.01,sm(C.plank[i%4]),gx,y-0.06,z,gp); if(i%2===0) B(0.85,0.03,0.05,sm(C.woodD),gx,y,z,gp); }
      [-0.42,0.42].forEach(o2=>{ shroud(gp,gx+o2,PLAT+0.8,gz0,gx+o2,o.deck+0.8,gz1); }); shade(gp); mergeStatic(gp); gp.visible=false; o.gp=gp;
      // cargo stacked on the jetty beside her: it grows as she unloads, and goes aboard again before she sails
      const cz=side>0?JZ0+0.55:JZ1-0.55, pile=group(0,0,0,scene); o.pile=[]; for(let k=0;k<6;k++){ const cx=gx+(k<3?-1.6:1.6)+((k%3)-1)*0.62; const c=group(cx,PLAT,cz+((k%2)?0.1:-0.1),pile); B(0.56,0.5,0.56,sm(o.cargo[k%o.cargo.length]),0,(k>=3&&k%3===1)?0:0,0,c); B(0.58,0.05,0.58,sm(C.woodD),0,0.25,0,c); c.visible=false; o.pile.push(c); }
      o.cz=cz; }
    // the carrack of Tarshish: high castles fore and aft, three masts, square sails on the fore and main, a lateen on the mizzen
    ship({key:'carrack',cargo:[0x5a4a3a,0x8a6a44,0x9a9aa2],x:127,z:731.6,L:16,beam:4.6,deck:2.1,hull:0x6a4a2e,band:0x2a4a8a,bow:4.2,sternW:1.9,sheer:0.9,gang:0,main:[-4.6,4.8],raised:[{x0:-7.6,x1:-4.6,h:3.7},{x0:4.8,x1:7.2,h:3.3}],masts:[[0.5],[6.0],[-6.0]],
      build:(g,o)=>{ const hb=o.beam/2;
        [[-7.6,-4.6,3.7],[4.8,7.2,3.3]].forEach(([a,c,h])=>{ B(c-a,h-o.deck+0.1,o.beam*0.9,sm(0x7a5634),(a+c)/2,o.deck-0.1,0,g); deckBoards(g,(a+c)/2,0,c-a,o.beam*0.86,h+0.012,true,{cols:[0x9a7850,0x8a6a44,0xa48256,0x7e6040,0x947450]}); B(c-a+0.04,0.14,o.beam*0.92,sm(o.band),(a+c)/2,h-0.6,0,g); deckRail(g,a,-hb+0.3,c,hb-0.3,h,[]); });
        for(let i=0;i<5;i++){ B(0.04,0.4,0.55,glow(0xffd890),-7.62,3.0,-1.2+i*0.6,g); }
        deckRail(g,-4.6,-hb+0.3,4.8,hb-0.3,o.deck,[{s:'z0',c:0,h:0.55}]);
        mast(g,0.5,0,o.deck,11.5,0.16); mast(g,6.0,0,3.3,8,0.12); mast(g,-6.0,0,3.7,7,0.1); const bs=Cy(0.08,0.1,4.5,6,sm(C.woodD),0,0,0,g); bs.rotation.z=-1.1; bs.position.set(9.0,4.2,0);
        [[0.5,o.deck+4.2,4.6,3.2],[0.5,o.deck+8.0,3.6,2.4],[6.0,3.3+3.4,3.6,2.6]].forEach(([x,y,w,h])=>{ const yd=Cy(0.06,0.06,w+0.6,5,sm(C.woodD),0,0,0,g); yd.rotation.x=Math.PI/2; yd.position.set(x,y+h/2,0); sail(g,w,h,C.sail,x+0.15,y,0,Math.PI/2,0.45); });
        const r=B(0.06,0.5,0.5,C.red,0.5,o.deck+4.3,0,g); r.position.x=0.62; B(0.06,1.2,0.12,C.red,0.62,o.deck+4.3,0,g); B(0.06,0.12,0.9,C.red,0.62,o.deck+4.55,0,g);   // a red cross on the mainsail
        const ly=Cy(0.05,0.05,5.0,5,sm(C.woodD),0,0,0,g); ly.rotation.z=0.9; ly.position.set(-6.0,3.7+4.0,0); const ls=new THREE.Shape(); ls.moveTo(0,0); ls.lineTo(3.6,2.9); ls.lineTo(0.4,-0.3); const lm=new THREE.Mesh(new THREE.ShapeGeometry(ls),new THREE.MeshLambertMaterial({color:C.sail,side:THREE.DoubleSide})); lm.position.set(-7.8,3.7+2.0,0.05); g.add(lm);
        [[0.5,11.5+o.deck],[6.0,11.3],[-6.0,10.7]].forEach(([x,top])=>[-1,1].forEach(s=>{ shroud(g,x,top-0.4,0,x-0.6,o.deck+0.6,s*(hb-0.15)); shroud(g,x,top-0.4,0,x+0.6,o.deck+0.6,s*(hb-0.15)); }));
        flag(g,0.5,o.deck+11.4,0,[0x2a4a8a,C.gold,0x2a4a8a]); flag(g,-6.0,10.6,0,[C.red]);
        for(let i=0;i<4;i++){ B(0.5,0.5,0.5,sm(0x8a6a44),-2.5+i*1.1,o.deck,0.9-(i%2)*1.6,g); } Cy(0.25,0.25,0.6,8,sm(0x7a5a3a),2.6,o.deck,1.0,g); } });
    // the junk of Sinim: a red hull with a high square stern, three masts of battened sails
    ship({key:'junk',dir:-1,cargo:[0x8a5a2a,0xc8402e,0xe8dcc0],x:126.5,z:721.4,L:13,beam:4.2,deck:1.8,hull:0x8a2a22,band:0x1a1a1a,bow:2.6,sternW:1.9,sheer:1.1,gang:0,main:[-3.8,6.0],raised:[{x0:-6.6,x1:-3.8,h:2.9}],masts:[[-2.5],[1.6],[4.6]],
      build:(g,o)=>{ const hb=o.beam/2; B(2.8,1.2,o.beam*0.92,sm(0x9a3a2a),-5.2,o.deck-0.1,0,g); B(0.12,2.2,o.beam*0.9,sm(0x8a2a22),-6.55,o.deck,0,g); const eye=Cy(0.25,0.25,0.06,10,0xf0e0a0,0,0,0,g); eye.rotation.x=Math.PI/2; eye.position.set(5.0,o.deck-0.3,hb*0.75);
        deckRail(g,-3.8,-hb+0.3,6.0,hb-0.3,o.deck,[{s:'z0',c:0,h:0.55}]); deckRail(g,-6.6,-hb+0.3,-3.8,hb-0.3,2.9,[]);
        [[-2.5,9.0,4.0,6.0],[1.6,10.5,4.6,7.2],[4.6,7.5,3.2,4.6]].forEach(([x,h,w,sh])=>{ mast(g,x,0,o.deck,h,0.13); const sl=sail(g,w,sh,0xc8783a,x+0.2,o.deck+1.2+sh/2,0,Math.PI/2,0.18);
          for(let k=0;k<=6;k++){ const bt=Cy(0.035,0.035,w+0.2,4,sm(C.woodD),0,0,0,g); bt.rotation.x=Math.PI/2; bt.position.set(x+0.25,o.deck+1.2+k*sh/6,0); } });
        flag(g,1.6,o.deck+10.4,0,[0xe8c040]); for(let i=0;i<3;i++) Cy(0.3,0.32,0.7,10,sm(0x6a4a2a),-1.0+i*0.9,o.deck,-0.9,g); B(0.06,1.1,0.06,C.iron,-6.7,o.deck+1.6,0,g); } });
    // the longship of the North Isles: low, clinker-built, a dragon at the prow, shields along the side, a striped square sail
    ship({key:'longship',cargo:[0xc8b890,0x6a5a4a,0xe8e0d0],x:99,z:730.3,L:13,beam:3.0,deck:0.75,hull:0x7a5838,band:0x5a3e26,bow:3.2,sternW:0.15,sheer:1.4,gang:0,main:[-4.6,4.6],raised:[],masts:[[0.2]],
      build:(g,o)=>{ const hb=o.beam/2; for(let k=0;k<3;k++) B(o.L*0.82,0.06,o.beam*(1.0-k*0.08),sm(k%2?0x6a4a2e:0x8a6a44),0,o.deck-0.25-k*0.3,0,g);
        [1,-1].forEach(e=>{ const n=new THREE.Mesh(new THREE.TorusGeometry(0.75,0.12,6,10,Math.PI*1.3),sm(0x6a4a2e)); n.position.set(e*(o.L/2+0.1),o.deck+1.1,0); n.rotation.y=e>0?0:Math.PI; g.add(n);
          if(e>0){ const hd=group(o.L/2+0.6,o.deck+1.85,0,g); B(0.5,0.32,0.26,sm(0x5a3e26),0.2,0,0,hd); Co(0.1,0.35,5,0x5a3e26,0.5,0.1,0,hd).rotation.z=-Math.PI/2; Sp(0.05,0xe8c040,0.25,0.12,0.13,hd,5,4); Sp(0.05,0xe8c040,0.25,0.12,-0.13,hd,5,4); } });
        [-1,1].forEach(s=>{ for(let i=0;i<9;i++){ const sh=Cy(0.28,0.28,0.05,12,sm([C.red,0xe8c040,0x2a4a8a,C.white][i%4]),0,0,0,g); sh.rotation.x=Math.PI/2; sh.position.set(-3.8+i*0.95,o.deck+0.15,s*(hb+0.02)); Sp(0.06,C.iron,-3.8+i*0.95,o.deck+0.15,s*(hb+0.06),g,5,4); }
          for(let i=0;i<5;i++){ const oar=Cy(0.03,0.03,3.0,4,sm(C.woodL),0,0,0,g); oar.rotation.x=s*1.25; oar.position.set(-3.2+i*1.6,o.deck-0.2,s*(hb+1.2)); } });
        mast(g,0.2,0,o.deck,8.0,0.13); const yd=Cy(0.06,0.06,5.0,5,sm(C.woodD),0,0,0,g); yd.rotation.x=Math.PI/2; yd.position.set(0.2,o.deck+7.1,0);
        const sl=sail(g,4.6,3.8,C.white,0.35,o.deck+5.1,0,Math.PI/2,0.5); for(let k=0;k<4;k++) sail(g,0.55,3.8,C.red,0.36,o.deck+5.1,-1.7+k*1.15,Math.PI/2,0.5);
        for(let i=0;i<4;i++) B(o.beam-0.4,0.1,0.25,sm(C.woodL),-3.0+i*2.0,o.deck+0.25,0,g).rotation.y=Math.PI/2; } });
    // the dhow of Sheba: a light hull, a raised poop with a carved rail, one great raked lateen sail and a little one aft
    ship({key:'dhow',cargo:[0xc8402e,0xe8b84a,0x8a6a3a],x:99.5,z:721.7,L:12,beam:3.4,deck:1.5,hull:0xb08a5a,band:0xe8dcc0,bow:3.6,sternW:1.3,sheer:1.2,gang:1.2,main:[-3.2,5.0],raised:[{x0:-6.0,x1:-3.2,h:2.5}],masts:[[1.4],[-4.6]],
      build:(g,o)=>{ const hb=o.beam/2; B(2.8,1.0,o.beam*0.9,sm(0xa07a4a),-4.6,o.deck-0.1,0,g); for(let i=0;i<6;i++) B(0.04,0.3,0.3,sm(0x2a8a8a),-6.02,o.deck+0.4,-1.0+i*0.4,g);
        deckRail(g,-3.2,-hb+0.3,5.0,hb-0.3,o.deck,[{s:'z1',c:1.2,h:0.55}]); deckRail(g,-6.0,-hb+0.3,-3.2,hb-0.3,2.5,[]);
        const m1=mast(g,1.4,0,o.deck,8.5,0.14); m1.rotation.z=-0.15; const yd=Cy(0.07,0.09,11,6,sm(C.woodD),0,0,0,g); yd.rotation.z=1.05; yd.position.set(1.6,o.deck+6.2,0);
        const ls=new THREE.Shape(); ls.moveTo(-4.6,-2.6); ls.lineTo(4.2,2.4); ls.lineTo(-2.4,-4.4); const lm=new THREE.Mesh(new THREE.ShapeGeometry(ls),new THREE.MeshLambertMaterial({color:C.white,side:THREE.DoubleSide})); lm.position.set(1.7,o.deck+6.0,0.12); g.add(lm);
        const m2=mast(g,-4.6,0,2.5,4.5,0.09); const ls2=new THREE.Shape(); ls2.moveTo(-1.6,-1.0); ls2.lineTo(1.4,1.8); ls2.lineTo(-0.6,-2.4); const lm2=new THREE.Mesh(new THREE.ShapeGeometry(ls2),new THREE.MeshLambertMaterial({color:C.white,side:THREE.DoubleSide})); lm2.position.set(-4.5,4.9,0.1); g.add(lm2);
        flag(g,1.0,o.deck+8.3,0,[0x2a8a5a,C.white]); for(let i=0;i<3;i++) B(0.5,0.45,0.5,sm([0xc84a2e,0xe8b84a,0x6a3a2a][i]),2.6+i*0.6,o.deck,-0.8,g); for(let i=0;i<2;i++) jarS(g,-1.5+i*0.7,o.deck,0.9); } });
    function jarS(g,x,y,z){ const j=Sp(0.22,sm(0xb8643a),x,y+0.24,z,g,8,6); j.scale.y=1.3; Cy(0.08,0.11,0.14,8,0xb8643a,x,y+0.5,z,g); }
    // ═══ V373: THE SHIPS COME AND GO — on the game's own clock, once the light burns again. Each sails in from over the horizon, lies alongside
    //     a day or so while her crew carry cargo down the gangplank and the town's goods back up, then sails away and comes back in time.
    //     She never leaves with you aboard. ═══
    const MAPH=(typeof WORLD_DATA!=='undefined'&&WORLD_DATA.H)||800, MAPW=(typeof WORLD_DATA!=='undefined'&&WORLD_DATA.W)||800, cl=(p)=>[Math.max(4,Math.min(MAPW-4,p[0])),Math.max(4,Math.min(MAPH-4,p[1]))];
    const SCHED={ carrack:{first:0.01,stay:1.3,away:0.8, arr:[[40,812],[68,770],[96,742],[114,733.6],[127,731.6]], dep:[[127,731.6],[142,732.2],[165,748],[205,790],[250,830]],
        who:'A merchant of Tarshish',look:'merchant',at:[127,731.0],lines:['We came round by the western sea with silver, iron, tin and lead — the ships of Tarshish, as the old book says.','“They that go down to the sea in ships, that do business in great waters; these see the works of the LORD.” — Psalm 107:23–24','Your Saltmere herring is the best on this coast. We take it home salted, barrel on barrel.']},
      junk:{first:0.42,stay:1.5,away:0.9, arr:[[250,812],[200,775],[162,742],[143,724.2],[126.5,721.4]], dep:[[126.5,721.4],[119,719.4],[117.4,714],[121,709.6],[129,709.2],[137,713],[152,725],[185,760],[250,812]],
        who:'A trader from the land of Sinim',look:'merchant',at:[126.5,722.0],lines:['From the far east — tea, silk and fine porcelain, a year’s sailing.','“Behold, these shall come from far… and these from the land of Sinim.” — Isaiah 49:12. I like to think it was written of us.','We saw your light from far out. A lighthouse is a kindness to strangers.']},
      longship:{first:0.12,stay:1.0,away:0.7, arr:[[20,815],[55,775],[80,742],[90,731.6],[99,730.3]], dep:[[99,730.3],[108,731.6],[116,738],[135,765],[175,800],[230,830]],
        who:'A seafarer of the North Isles',look:'guard',at:[99,730.1],lines:['We row when the wind fails. My arms are thicker than your mast.','We trade walrus ivory and furs for your salt and grain. Cold seas make good friends of warm harbours.']},
      dhow:{first:0.24,stay:1.2,away:0.8, arr:[[20,812],[50,775],[72,748],[83,728],[90,722.2],[99.5,721.7]], dep:[[99.5,721.7],[106,719.2],[106.5,713],[100,709.6],[91,711],[84,720],[76,742],[50,780],[20,815]],
        who:'A merchant of Sheba',look:'merchant',at:[99.0,721.4],lines:['Frankincense, myrrh and spices from the south, where the desert meets the sea.','“The kings of Sheba and Seba shall offer gifts.” — Psalm 72:10. We still carry the same cargo the old queens did.']} };
    const ARR=0.045, DEP=0.045;   // ≈3 real minutes to sail in or out
    const polyAt=(pts,u)=>{ const P2=pts.map(cl); let L=0; const seg=[]; for(let i=0;i<P2.length-1;i++){ const l=Math.hypot(P2[i+1][0]-P2[i][0],P2[i+1][1]-P2[i][1]); seg.push(l); L+=l; }
      let d=u*L; for(let i=0;i<seg.length;i++){ if(d<=seg[i]||i===seg.length-1){ const f=Math.min(1,d/(seg[i]||1)), a=P2[i], b=P2[i+1]; return {x:a[0]+(b[0]-a[0])*f,z:a[1]+(b[1]-a[1])*f,h:Math.atan2(b[1]-a[1],b[0]-a[0])}; } d-=seg[i]; } };
    const ease=u=>u<0?0:u>1?1:u*u*(3-2*u);
    const inBox=(b,x,z)=>x>=b[0]&&x<=b[2]&&z>=b[1]&&z<=b[3];
    // the crews: two hands to a ship, carrying crates between the pile on the jetty and the hatch
    const sailor=(col)=>{ const g=group(0,0,0,scene); Cy(0.09,0.1,0.55,6,sm(0x3a3a4a),-0.08,0,0,g); Cy(0.09,0.1,0.55,6,sm(0x3a3a4a),0.08,0,0,g); Cy(0.2,0.17,0.6,8,sm(col),0,0.55,0,g); Sp(0.14,sm(0xd8a888),0,1.3,0,g,8,6); Cy(0.15,0.15,0.08,8,sm(0x2a2a3a),0,1.42,0,g);
      const cr=B(0.42,0.36,0.42,sm(0x8a6a44),0,1.2,0.2,g); g.userData.crate=cr; shade(g); g.visible=false; return g; };
    const ships=SHIPS.slice(); ships.forEach(o=>{ const sc=SCHED[o.key]; Object.assign(o,sc); o.stage='away'; o.g.visible=false; o.docked=false;
      o.crew=[sailor(0x8a3a2a),sailor(0x2a4a6a)];
      try{ const f=addPerson(world,scene,sc.look,sc.at[0],sc.at[1],o.deck,sc.who,sc.lines); if(f){ f.still=true; f.y=o.deck; if(f.g){ f.g.position.y=o.deck; f.g.visible=false; } o.folk=f; const k=world.folk.indexOf(f); if(k>=0) world.folk.splice(k,1); } }catch(e){} });
    const dock=o=>{ if(o.docked) return; o.docked=true; o.E.surf.forEach(q=>SURF.push(q)); o.E.ramp.forEach(q=>RAMP.push(q)); o.E.obu.forEach(q=>OBU.push(q)); o.gp.visible=true; o.crew.forEach(c=>c.visible=true); if(o.folk){ o.folk.g.visible=true; if(world.folk.indexOf(o.folk)<0) world.folk.push(o.folk); } };
    const undock=o=>{ if(!o.docked) return; o.docked=false; const rm=(arr,q)=>{ const k=arr.indexOf(q); if(k>=0) arr.splice(k,1); }; o.E.surf.forEach(q=>rm(SURF,q)); o.E.ramp.forEach(q=>rm(RAMP,q)); o.E.obu.forEach(q=>rm(OBU,q)); o.gp.visible=false; o.crew.forEach(c=>c.visible=false); o.pile.forEach(c=>c.visible=false); if(o.folk){ o.folk.g.visible=false; rm(world.folk,o.folk); } };
    let shipW=null;   // set once the walking is attached
    const aboard=o=>shipW&&shipW.up&&inBox(o.deckBox,P0.x,P0.z)||(shipW&&shipW.up&&Math.abs(P0.x-o.gang3[0])<0.6&&P0.z>Math.min(o.gang3[1],o.gang3[2])-0.2&&P0.z<Math.max(o.gang3[1],o.gang3[2])+0.2);
    ANIM.push((dt,tt)=>{ const L2=LHS(), S0=GAME.S, T=(S0.day||1)+((S0.dayFrac%1)+1)%1;
      ships.forEach((o,si)=>{ let ph='away', u=0; if(L2.lit&&L2.t0!==undefined){ const rel=T-L2.t0, cyc=ARR+o.stay+DEP+o.away;
          if(rel>=o.first){ const q=(rel-o.first)%cyc; if(q<ARR){ ph='arr'; u=q/ARR; } else if(q<ARR+o.stay){ ph='moor'; u=(q-ARR)/o.stay; } else if(q<ARR+o.stay+DEP){ ph='dep'; u=(q-ARR-o.stay)/DEP; } } }
        // what she actually does, given what the clock says (and that she waits for you to step ashore)
        const held=o.stage==='moor'&&aboard(o);
        if(held){ o.stage='moor'; o.mu=1; }
        else if(ph==='moor'){ if(o.stage!=='gone'||u<0.98) { o.stage='moor'; o.mu=u; } }
        else if(ph==='arr'){ if(o.stage!=='moor'){ o.stage='arr'; o.au=u; } }
        else if(ph==='dep'||ph==='away'){ if(o.stage==='moor'){ o.stage='dep'; o.dT0=T-(ph==='dep'?Math.min(u,0.2)*DEP:0); } else if(o.stage==='arr') o.stage=ph==='dep'?'gone':'away'; }
        if(o.stage==='dep'){ o.du=(T-o.dT0)/DEP; if(o.du>=1||o.du<0) o.stage='gone'; }
        if(o.stage==='gone'&&(ph==='arr'||ph==='moor')&&!(ph==='moor'&&u>0.98)){ o.stage=ph==='arr'?'arr':'moor'; o.au=u; o.mu=u; }
        // where she is
        let x=o.x, z=o.z, h=o.dir>0?0:Math.PI, sail=0;
        if(o.stage==='arr'){ const p=polyAt(o.arr,ease(o.au)); x=p.x; z=p.z; h=p.h; sail=1; }
        else if(o.stage==='dep'){ const p=polyAt(o.dep,ease(o.du)); x=p.x; z=p.z; h=p.h; sail=1; }
        const show=o.stage==='arr'||o.stage==='moor'||o.stage==='dep'; o.g.visible=show&&Math.hypot(x-P0.x,z-P0.z)<230;
        if(show){ o.g.position.set(x,Math.sin(tt*0.9+si)*(sail?0.08:0.03),z); o.g.rotation.y=-h; o.g.rotation.z=sail?Math.sin(tt*0.7+si)*0.025:0; o.g.rotation.x=Math.sin(tt*0.8+si*2)*(sail?0.02:0.008); if(o.stage==='moor'){ o.g.position.x=o.x; o.g.position.z=o.z; o.g.rotation.y=o.dir>0?0:Math.PI; o.g.rotation.x=0; o.g.rotation.z=0; o.g.position.y=0; } }
        if(o.stage==='moor') dock(o); else undock(o);
        // the crew and the pile while she's alongside
        if(o.docked){ const mu=o.mu||0, full=Math.round(6*Math.sin(Math.PI*Math.min(1,Math.max(0,mu)))); o.pile.forEach((c,k)=>c.visible=k<full);
          const [gx,gz0,gz1]=o.gang3, hx=o.x, hz=o.z, unloading=mu<0.5;
          o.crew.forEach((c,ci)=>{ const per=14, f=((tt/per)+ci*0.5)%1, legs=[[gx+(ci?1.4:-1.4),o.cz,PLAT],[gx,gz0,PLAT],[gx,gz1,o.deck],[hx+(ci?0.8:-0.8),hz,o.deck]];
            const out=f<0.5, v=out?f*2:(1-f)*2, pos=v*3, k=Math.min(2,Math.floor(pos)), w=pos-k, A=legs[k], B2=legs[k+1];
            const px=A[0]+(B2[0]-A[0])*w, pz=A[1]+(B2[1]-A[1])*w, py=A[2]+(B2[2]-A[2])*w; c.position.set(px,py+Math.abs(Math.sin(tt*8+ci))*0.04,pz);
            const nx=(out?B2[0]-A[0]:A[0]-B2[0]), nz=(out?B2[1]-A[1]:A[1]-B2[1]); if(Math.hypot(nx,nz)>0.01) c.rotation.y=Math.atan2(nx,nz);
            c.userData.crate.visible=unloading?!out:out; }); } }); });
    // ═══ the fishing fleet: small boats moored in the basin between the piers, bobbing; a few drawn up on the sand ═══
    const smallBoat=(par,x,y,z,ry,col,mastH)=>{ const g=group(x,y,z,par); g.rotation.y=ry; hull(g,3.6,1.3,0.75,-0.25,{col,bow:1.2,sternW:0.45,sheer:0.35});
      B(2.6,0.05,1.0,sm(C.plank[2]),0,0.42,0,g); [-0.6,0.5].forEach(x2=>B(0.18,0.06,1.0,sm(C.woodL),x2,0.42,0,g)); if(mastH){ Cy(0.05,0.06,mastH,5,sm(C.woodD),0.4,0.4,0,g); sail(g,1.2,1.4,0xd8c8a8,0.45,0.4+mastH*0.55,0,Math.PI/2,0.15); }
      for(let k=0;k<3;k++) Sp(0.07,C.fish[k],-0.8+k*0.2,0.5,0.1,g,5,4); const nt=B(0.6,0.12,0.5,sm(0x6a7a6a),-0.9,0.45,-0.2,g); return g; };
    [[60,704,0.1,0x2a5a8a,2.2],[60.2,710.5,-0.1,0xb8402e,0],[67,703.5,0.05,0x3a6a4a,2.0],[66.8,709.8,-0.06,0xe8b84a,0],[73.8,705.5,0.08,0x2a4a6a,2.4]].forEach(([x,z,r,col,mh],i)=>{
      const b=smallBoat(BOB,x,WL,z,Math.PI/2+r,col,mh); const ph=i*1.7; ANIM.push((dt,t)=>{ b.position.y=WL+Math.sin(t*1.3+ph)*0.05; b.rotation.z=Math.sin(t*0.9+ph)*0.04; b.rotation.x=Math.sin(t*1.1+ph*0.7)*0.03; }); });
    [[95.4,699.6,0.3,0x3a6a8a],[137.6,699.6,-0.2,0xb8402e],[112.0,699.4,0.15,0x4a7a4a]].forEach(([x,z,r,col])=>{ const b=smallBoat(SG,x,gy(x,z)+0.18,z,r,col,0); b.rotation.z=0.12; box(x-1.4,z-0.8,x+1.4,z+0.8); });
    // ═══ the traders' quay: a treadwheel crane over the water, cargo from abroad, the customs table ═══
    { const g=group(0,0,0,SG), x=55.5, z=698.6, y=gy(x,z);
      B(2.0,0.4,2.0,sm(C.st[1]),x,y,z,g); Cy(0.18,0.22,3.8,8,sm(C.woodD),x,y+0.4,z,g);
      const wh=new THREE.Mesh(new THREE.TorusGeometry(1.1,0.1,6,18),sm(C.wood)); wh.position.set(x-1.2,y+1.6,z); wh.rotation.y=Math.PI/2; g.add(wh); for(let k=0;k<6;k++){ const sp=B(0.06,2.2,0.06,sm(C.woodD),x-1.2,y+0.5,z,g); sp.rotation.x=k/6*Math.PI; sp.position.y=y+1.6; } B(0.8,0.06,1.0,sm(C.woodD),x-1.2,y+0.5,z,g);
      const jib=Cy(0.1,0.12,5.2,6,sm(C.wood),0,0,0,g); jib.rotation.x=1.0; jib.position.set(x,y+5.0,z+2.1); shroud(g,x,y+4.2,z,x,y+7.2,z+4.3);
      Cy(0.015,0.015,3.2,3,0x2a2622,x,y+3.9,z+4.3,g); B(0.9,0.7,0.9,sm(0x8a6a44),x,y+3.2,z+4.3,g); B(0.92,0.08,0.92,sm(C.iron),x,y+3.5,z+4.3,g);
      box(x-1.0,z-1.0,x+1.0,z+1.0); box(x-1.8,z-0.6,x-0.6,z+0.6);
      // cargo: bales of the North, Tarshish silver in iron-bound chests, Sinim's tea chests and silk, Sheba's spice sacks and frankincense
      [[49.0,695.8,'chest',0x5a4a3a],[50.0,695.8,'chest',0x5a4a3a],[49.3,696.8,'tea',0x8a5a2a],[50.3,696.8,'tea',0x8a5a2a],[49.7,696.1,'tea2',0x8a5a2a],[47.4,696.8,'bale',0xc8b890],[48.0,697.7,'bale',0xc8b890],[51.2,697.3,'sack',0xc8402e],[51.7,697.8,'sack',0xe8b84a],[52.0,696.8,'sack',0x8a6a3a]].forEach(([cx,cz,k,col])=>{ const cy=gy(cx,cz);
        if(k==='chest'){ B(0.8,0.5,0.55,sm(col),cx,cy,cz,g); B(0.84,0.06,0.58,sm(C.iron),cx,cy+0.25,cz,g); }
        else if(k==='tea'){ B(0.6,0.6,0.6,sm(col),cx,cy,cz,g); B(0.62,0.05,0.62,sm(0xc8402e),cx,cy+0.3,cz,g); } else if(k==='tea2'){ B(0.6,0.6,0.6,sm(col),cx,cy+0.6,cz,g); }
        else if(k==='bale'){ const b=B(0.9,0.6,0.6,sm(col),cx,cy,cz,g); B(0.92,0.04,0.62,sm(C.rope),cx,cy+0.3,cz,g); } else { const s=Sp(0.32,sm(col),cx,cy+0.3,cz,g,7,5); s.scale.y=1.2; } });
      box(46.9,695.3,52.5,698.3);
      B(1.6,0.08,0.8,sm(C.wood),50.0,gy(50.0,694.4)+0.78,694.4,g); [-0.7,0.7].forEach(o=>[-0.3,0.3].forEach(q=>B(0.08,0.78,0.08,sm(C.woodD),50.0+o,gy(50.0,694.4),694.4+q,g))); B(0.5,0.04,0.35,0xe8dcc0,49.8,gy(50.0,694.4)+0.86,694.4,g); Sp(0.06,C.gold,50.4,gy(50.0,694.4)+0.9,694.4,g,6,5);
      box(49.1,693.9,50.9,694.9); shade(g); }
    // ═══ the fish market: an open hall on posts, a slate roof, slabs of the catch on ice ═══
    { const g=group(0,0,0,SG), x0=62.4, z0=694.5, x1=70.4, z1=698.0, y=gy(66,696.2), H=2.6;
      for(let x=x0;x<=x1+0.01;x+=(x1-x0)/4) [z0,z1].forEach(z=>{ Cy(0.12,0.14,H,8,sm(C.white),x,y,z,g); box(x-0.16,z-0.16,x+0.16,z+0.16); });
      B(x1-x0+0.6,0.2,z1-z0+0.6,sm(C.woodD),(x0+x1)/2,y+H,(z0+z1)/2,g);
      const rh=1.1, half=(z1-z0)/2+0.5, sl=Math.hypot(half,rh), a=Math.atan2(rh,half); [-1,1].forEach(s=>{ const p=B(x1-x0+0.9,0.12,sl,sm(0x4a5a6a),(x0+x1)/2,0,(z0+z1)/2+s*half/2,g); p.position.y=y+H+0.2+rh/2; p.rotation.x=s*a; });
      B(1.2,0.7,0.06,sm(0x2a4a6a),(x0+x1)/2,y+H+0.5,z1+0.28,g); const fs=Sp(0.18,sm(C.fish[0]),(x0+x1)/2,y+H+0.85,z1+0.33,g,8,6); fs.scale.set(2.2,0.8,0.4);
      [z0+0.9,z1-0.9].forEach(z=>{ for(let k=0;k<3;k++){ const cx=x0+1.45+k*2.55; B(2.0,0.8,0.8,sm(0x6a6a6a),cx,y,z,g); B(1.9,0.06,0.72,0xd8eaf0,cx,y+0.8,z,g);
        for(let f=0;f<6;f++){ const fi=Sp(0.11,sm(C.fish[(f+k)%4]),cx-0.85+f*0.33,y+0.9,z+((f%2)-0.5)*0.25,g,6,4); fi.scale.set(2.0,0.6,0.7); } box(cx-1.0,z-0.42,cx+1.0,z+0.42); } });
      shade(g); }
    // ═══ the smokehouse and the drying racks ═══
    { const g=group(0,0,0,SG), x=104.0, z=695.4, y=gy(x,z);
      B(2.2,2.0,2.0,sm(C.tar),x,y,z,g); for(let k=0;k<6;k++) B(0.03,2.0,2.02,sm(C.tarL),x-1.0+k*0.4,y,z,g); B(0.7,1.5,0.04,0x1a1612,x,y,z+1.01,g);
      const rh=0.8, half=1.25, sl=Math.hypot(half,rh), a=Math.atan2(rh,half); [-1,1].forEach(s=>{ const p=B(2.4,0.1,sl,sm(C.tarL),x,0,z+s*half/2,g); p.position.y=y+2.0+rh/2; p.rotation.x=s*a; });
      B(0.9,0.5,0.6,sm(C.tar),x,y+2.6,z,g); B(1.1,0.08,0.8,sm(C.tarL),x,y+3.1,z,g);
      const puffs=[]; for(let k=0;k<4;k++){ const pf=Sp(0.3,0x9a9a9e,x,y+3,z,BOB,7,5); pf.material=pf.material.clone(); pf.material.transparent=true; pf.material.depthWrite=false; puffs.push({m:pf,t:k/4}); }
      ANIM.push(dt=>puffs.forEach(p=>{ p.t=(p.t+dt*0.15)%1; p.m.position.set(x+p.t*1.0,y+3.2+p.t*3,z-p.t*0.5); p.m.scale.setScalar(0.6+p.t*2); p.m.material.opacity=0.4*(1-p.t); }));
      box(x-1.15,z-1.05,x+1.15,z+1.05);
      // racks of fish hung to dry
      [[100.0,103.0],[103.6,106.6]].forEach(([a,c])=>{ const rz=698.4, ry=gy((a+c)/2,rz); [a,c].forEach(px=>{ Cy(0.05,0.06,1.7,5,sm(C.woodD),px,ry,rz,g); box(px-0.1,rz-0.1,px+0.1,rz+0.1); });
        [1.0,1.5].forEach(h=>{ const bar=Cy(0.03,0.03,c-a,4,sm(C.woodL),0,0,0,g); bar.rotation.z=Math.PI/2; bar.position.set((a+c)/2,ry+h+0.15,rz); for(let f=0;f<9;f++){ const fi=Sp(0.08,sm(f%2?0xb89a6a:0xa8885a),a+0.25+f*(c-a-0.5)/8,ry+h-0.05,rz,g,5,4); fi.scale.set(0.6,2.4,0.4); } }); });
      shade(g); }
    // ═══ the net lofts: three tall tarred sheds, a stair up the east end to a balcony along their fronts ═══
    const NL=[[122.7,124.9],[125.3,127.5],[127.9,130.1]], NZ0=695.2, NZ1=697.4, NBY=gy(126.4,696.3)+2.4;
    { const g=group(0,0,0,SG); NL.forEach(([a,c],i)=>{ const y=gy((a+c)/2,696.3), H=6.2+i*0.35, x=(a+c)/2;
        B(c-a,H,NZ1-NZ0,sm(C.tar),x,y,(NZ0+NZ1)/2,g); for(let k=0;k<6;k++) B(0.03,H,NZ1-NZ0+0.02,sm(C.tarL),a+0.18+k*(c-a-0.36)/5,y,(NZ0+NZ1)/2,g);
        const rh=1.0, half=(c-a)/2+0.2, sl=Math.hypot(half,rh), an=Math.atan2(rh,half); [-1,1].forEach(s=>{ const p=B(sl,0.1,NZ1-NZ0+0.4,sm(C.tarL),x+s*half/2,0,(NZ0+NZ1)/2,g); p.position.y=y+H+rh/2; p.rotation.z=-s*an; });
        B(0.7,1.6,0.05,0x6a2a1a,x,y,NZ1+0.01,g); B(0.65,1.3,0.05,0x6a2a1a,x,y+2.45,NZ1+0.01,g); B(0.55,0.7,0.05,0x1a1612,x,y+4.6,NZ1+0.01,g);
        const hb=B(0.08,0.08,0.7,sm(C.woodD),x,y+H-0.2,NZ1+0.3,g); Cy(0.01,0.01,1.4,3,0x2a2622,x,y+H-1.6,NZ1+0.62,g);
        for(let k=0;k<5;k++){ const nt=B(0.9,1.4,0.04,sm(k%2?0x5a6a5a:0x6a7a6a),a+0.2+k*0.08,y+3.0,NZ0-0.04,g); nt.rotation.y=0.1; }
        box(a-0.05,NZ0-0.1,c+0.05,NZ1+0.05); });
      // the balcony and its posts
      planks(g,122.7,NZ1,130.1,NZ1+1.0,NBY,true); for(let x=122.9;x<130.1;x+=1.8){ Cy(0.07,0.08,NBY-gy(x,NZ1+0.9),6,sm(C.woodD),x,gy(x,NZ1+0.9),NZ1+0.92,g); box(x-0.12,NZ1+0.8,x+0.12,NZ1+1.04); }
      for(let x=122.8;x<130.1;x+=0.6) Cy(0.025,0.025,0.85,4,sm(C.woodL),x,NBY,NZ1+0.95,g); B(7.4,0.06,0.06,sm(C.woodL),126.4,NBY+0.85,NZ1+0.95,g);
      shade(g); SURF.push({x0:122.75,z0:NZ1+0.1,x1:130.1,z1:NZ1+0.92,h:NBY}); OBU.push({x0:121.5,z0:NZ0-0.2,x1:130.5,z1:NZ1+0.02,y0:-5,y1:50}); }
    { const sx0=134.1, sx1=129.7, sz=NZ1+0.5; ramp([sx0,sz],[sx1,sz],0.85,gy(sx0,sz),NBY,'stair',{ground:1});
      const g=group(0,0,0,SG), n=Math.round((NBY-gy(sx0,sz))/0.22); for(let i=0;i<n;i++){ const u=(i+0.5)/n, x=sx0+(sx1-sx0)*u, t=gy(sx0,sz)+(NBY-gy(sx0,sz))*(i+1)/n; B(Math.abs(sx1-sx0)/n+0.02,0.08,0.85,sm(C.plank[i%4]),x,t-0.08,sz,g); }
      [sx0-0.1,(sx0+sx1)/2,sx1+0.1].forEach(x=>Cy(0.05,0.06,NBY-gy(x,sz),5,sm(C.woodD),x,gy(x,sz),sz+0.43,g)); railLine(g,sx0,sz+0.43,sx1,sz+0.43,0); g.children[g.children.length-1].position.y=(gy(sx0,sz)+NBY)/2+0.85; g.children[g.children.length-1].rotation.z=Math.PI/2+Math.atan2(NBY-gy(sx0,sz),sx0-sx1);
      shade(g); box(sx1-0.05,sz-0.45,sx1+(sx0-sx1)*0.55,sz+0.45); }
    // ═══ the boatyard: a hull half-planked on the stocks, scaffold, the slipway down to the water, timber ═══
    { const g=group(0,0,0,SG), x=143.0, z=696.0, y=gy(x,z);
      for(let i=0;i<5;i++) B(0.4,0.5,0.6,sm(C.woodD),x-3.2+i*1.6,y,z,g); B(8.4,0.22,0.22,sm(C.woodD),x,y+0.5,z,g);
      B(0.2,2.4,0.2,sm(C.wood),x+4.1,y+0.5,z,g); B(0.2,2.2,0.2,sm(C.wood),x-4.1,y+0.5,z,g);
      for(let i=0;i<9;i++){ const rx=x-3.6+i*0.9, w=1.3*Math.sin(Math.PI*(i+0.5)/9)+0.4; [-1,1].forEach(s=>{ const rb=new THREE.Mesh(new THREE.TorusGeometry(w,0.06,4,8,Math.PI/2),sm(C.woodL)); rb.position.set(rx,y+0.6+w,z); rb.rotation.set(0,Math.PI/2,s>0?Math.PI:Math.PI*1.5); g.add(rb); }); }
      for(let k=0;k<3;k++) [-1,1].forEach(s=>{ const p=B(6.0-k*0.8,0.08,0.18,sm(C.plank[k]),x-0.6,y+0.75+k*0.22,z+s*(0.5+k*0.28),g); });
      [[x-4.6,z-1.6],[x+4.6,z-1.6],[x-4.6,z+1.6],[x+4.6,z+1.6]].forEach(([px,pz])=>{ Cy(0.05,0.06,2.6,5,sm(C.woodD),px,y,pz,g); box(px-0.1,pz-0.1,px+0.1,pz+0.1); }); [-1.6,1.6].forEach(o=>{ B(9.3,0.06,0.3,sm(C.plank[1]),x,y+1.6,z+o,g); });
      [-1.2,1.2].forEach(o=>{ for(let k=0;k<6;k++) B(0.25,0.12,0.5,sm(C.woodD),x+o,gy(x+o,697.6+k*0.7)+0.02,697.6+k*0.7,g); const rl=B(0.12,0.1,4.4,sm(C.woodL),x+o,gy(x+o,699.6)+0.1,699.6,g); rl.rotation.x=0.05; });
      [[137.6,694.3],[138.0,695.2]].forEach(([tx,tz],i)=>{ for(let k=0;k<4-i;k++){ const lg=Cy(0.12,0.12,3.0,6,sm(C.woodL),0,0,0,g); lg.rotation.z=Math.PI/2; lg.position.set(tx,gy(tx,tz)+0.12+k*0.22,tz+((k%2)-0.5)*0.15); } box(tx-1.5,tz-0.35,tx+1.5,tz+0.35); });
      box(x-4.2,z-1.3,x+4.2,z+1.3); shade(g); }
    mergeStatic(SG);
    world.anim.push((t,dt)=>{ dt=Math.min(0.1,dt||0.016); const P=ENGINE.P; if(Math.abs(P.x-100)>90||Math.abs(P.z-705)>70) return; const tt=performance.now()/1000; ANIM.forEach(f=>f(dt,tt)); });
    // ═══ people: the merchants aboard, traders on the quay, the fishwife, the keeper, the boatwright ═══
    const FOLK=[
      [53.4,696.8,gy(53.4,696.8),'The harbourmaster’s clerk','merchant',['Four ships in from four corners of the world. Every bale counted, every chest weighed.','Tarshish silver, Sinim tea, Sheba spice, furs from the North. Saltmere is a crossroads of the sea.']],
      [66.4,696.25,gy(66.4,696.25),'A fishwife','fisher',['Fresh this morning — herring, mackerel, a fine cod. Eat it today, it won’t keep.','“Simon, Andrew, James and John — fishermen all, before they were called.” Our trade’s in good company.']],
      [141.0,694.4,gy(141.0,694.4),'The boatwright','fisher',['She’ll be the finest smack in Saltmere when she’s planked. Oak keel, larch strakes.','Noah had the plans given him. I work from my father’s.']]];
    if(typeof addPerson==='function') FOLK.forEach(([x,z,y,who,look,lines])=>{ try{ const f=addPerson(world,scene,look,x,z,y,who,lines); if(f){ f.still=true; f.y=y; if(f.g) f.g.position.y=y; } }catch(e){} });
    // the keeper, at the foot of his stair (his talk is the errand's own)
    try{ const f=addPerson(world,scene,'elder',KX,KZ,HW,'The lighthouse keeper',['…'],{mute:true}); if(f){ f.still=true; f.y=HW; if(f.g) f.g.position.y=HW; const k=world.folk.indexOf(f); if(k>=0) world.folk.splice(k,1); scene.add(f.g); } }catch(e){}
    const W=ROOFWALK.attach(world,{box:[44,660,160,740],SURF,RAMP,OBU,OBG,LAD,key:'atSm',ladWho:'A ladder'}); shipW=W;
    world.saltmere={get up(){ return W.up; },set up(v){ W.up=v; },surf:W.surf,SURF,RAMP,OBG,OBU,SHIPS,HW,PLAT,TOP,NBY,LX,LZ,LHS,aboard}; }
  return {attach,decor,patch};
})();
