// ════════════════════════════════════════════════════════════════
//  THE WHOLE ARMOUR OF GOD (V339) — the quest line: six divine pieces hidden in quiet places across the realm, each opened by the
//   late chapel whose truth it answers, each worn on its own, and together the Stand Firm set (Ephesians 6:13–17).
//   · the Sword of the Spirit stands in a stone in a glade in the Forest of Disillusionment (forest.js, V338)
//   · the Shoes of the Gospel of Peace wait at a ruined waystation at the end of the old pilgrim road, which runs west from
//     Dusthaven's road across the desert, round the long ridge and down to the lake. Six waystones stand along it, each with a
//     lamp: walk past one and its lamp is lit. When all six burn and Dusthaven's chapel is cleansed (Josiah: Christ preached
//     again), the shoes are yours: white and gold, winged at the heel, and where you walk in them, light lingers a moment.
//  AOG.attach(world) puts the road on the realm. State: GAME.S.aog = {sword, swordSeen, road:[…6], shoes, shoesSeen}.
// ════════════════════════════════════════════════════════════════
const AOG=(function(){
  const S=()=>GAME.S, st=()=>{ const s=S(); s.aog=s.aog||{}; s.aog.road=s.aog.road||[0,0,0,0,0,0]; return s.aog; };
  const jw=(t,o)=>{ if(typeof JOURNAL!=='undefined') JOURNAL.write(t,o); };
  const say=(who,lines,then)=>ENGINE.speak(who,lines,null,then);
  const PLACE='The old pilgrim road';
  // the road, in the realm's tiles: from beside Dusthaven's west road, past the little pool, round the end of the long ridge, to the lake
  const START=[254.0,293.6], WAY=[199.5,321.5], SUMMIT=[463.2,227.6], GROVE=[431.0,459.5], HALL=[630.5,489.5], BELT=[657.5,53.6];   // V349: the court of the ten lamps, the top tier of Hellgate before the old keep   // V342: the hall of mirrors, in the valley west of Shadowmere   // V341: the unburnt grove, in a hollow of the burnt country NW of Ashfield   // V340: the summit shrine, beside Crystalpeak's summit cross
  const STONES=[
    {x:250.5,z:292.6, v:['“Go ye into all the world, and preach the gospel to every creature.”','— Mark 16:15']},
    {x:237.5,z:293.8, v:['“Thy word is a lamp unto my feet, and a light unto my path.”','— Psalm 119:105']},
    {x:222.5,z:296.0, v:['“Blessed are the peacemakers: for they shall be called the children of God.”','— Matthew 5:9']},
    {x:210.5,z:302.6, v:['“Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you.”','— John 14:27']},
    {x:214.0,z:309.6, v:['“How then shall they call on him in whom they have not believed? and how shall they hear without a preacher?”','— Romans 10:14']},
    {x:217.0,z:315.4, v:['“Therefore being justified by faith, we have peace with God through our Lord Jesus Christ.”','— Romans 5:1']} ];
  const lit=()=>st().road.reduce((a,b)=>a+(b?1:0),0), ready=()=>(S().chapels||0)>=5, have=()=>!!st().shoes;

  // ── a shoe of the Gospel of Peace: white-gold plate, gold lames, a gold wing at the heel (used at the waystation and on the knight) ──
  const M={ white:()=>new THREE.MeshPhongMaterial({color:0xf6f1e4,shininess:110,specular:0xfff4d0,flatShading:true,emissive:0x3a3424}),
    gold:()=>new THREE.MeshPhongMaterial({color:0xe8b93a,shininess:90,specular:0xfff0c0,flatShading:true,emissive:0x2a1c04}),
    wing:()=>new THREE.MeshPhongMaterial({color:0xfff3d2,shininess:60,flatShading:true,emissive:0x5a4a20,side:THREE.DoubleSide}) };
  function wingFan(sd,mw){ const g=new THREE.Group();
    for(let i=0;i<4;i++){ const L=0.07+i*0.025, f=new THREE.Mesh(new THREE.ConeGeometry(0.014,L,4),mw); f.scale.set(1,1,0.25);
      const p=new THREE.Group(); p.rotation.x=-0.35-i*0.32; f.position.y=L/2; p.add(f); g.add(p); }   // feathers fanned back and up from the heel
    g.rotation.z=sd*0.25; return g; }
  function shoe(sd,mats){ const g=new THREE.Group(), mw=mats||{w:M.white(),g:M.gold(),f:M.wing()};
    const sole=new THREE.Mesh(new THREE.BoxGeometry(0.13,0.03,0.27),mw.g); sole.position.set(0,0.015,0.06); g.add(sole);
    const body=new THREE.Mesh(new THREE.SphereGeometry(0.075,10,6,0,Math.PI*2,0,Math.PI/2),mw.w); body.scale.set(0.95,1.0,1.9); body.position.set(0,0.03,0.06); g.add(body);
    [0.0,0.06,0.12].forEach(z=>{ const l=new THREE.Mesh(new THREE.TorusGeometry(0.066,0.006,4,12,Math.PI),mw.g); l.position.set(0,0.03,z+0.02); g.add(l); });   // the lames' gold edges
    { const gw=greek('ΕΙΡΗΝΗ',0.11,0.028,{ink:'#6a4a10',edge:'rgba(255,240,190,0.9)'}); gw.position.set(0,0.097,0.108); gw.rotation.x=-1.15; g.add(gw); }   // V349: peace, across the instep
    const cuff=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.066,0.07,10),mw.w); cuff.position.set(0,0.07,-0.03); g.add(cuff);
    const band=new THREE.Mesh(new THREE.TorusGeometry(0.063,0.007,4,14),mw.g); band.rotation.x=Math.PI/2; band.position.set(0,0.1,-0.03); g.add(band);
    const w=wingFan(sd,mw.f); w.position.set(sd*0.06,0.08,-0.07); g.add(w); return g; }

  // V344: THE HELMET OF SALVATION — a Corinthian helm, as the Greeks wore at Marathon and Thermopylae, all of gold: a high round bowl
  //  drawn down into long cheek-pieces that close to points beside the chin, a narrow slot between them, angular eyes under a brow
  //  ridge that sweeps back over the temples, a nose-guard, the ear cut away, a flared neck-guard; across the forehead, cut into
  //  the gold, ΣΩΤΗΡΙΑ (salvation); and on a gold stand a tall white horsehair crest from brow to nape.
  //  corinth(opts) → a Group, its base (the cheek points) near y = −0.07, the crown near 0.37; opts.refl for the mirrors' ghost.
  const HLM={}; const GR=0.15, GZ=1.12, YB=0.2, HB=0.17;
  function hR(th,y){ const a=Math.abs(th); if(y>=YB) return GR*Math.sqrt(Math.max(0,1-Math.pow((y-YB)/HB,2)))+0.0001;
    const u=Math.max(0,(YB-y)/0.27); let r=GR*(1-0.3*Math.pow(u,1.2)*Math.max(0,Math.cos(Math.min(a,Math.PI/2))));   // the cheeks draw in toward the chin
    if(a>2.0&&y<0.06) r+=0.028*(0.06-y)/0.13*Math.min(1,(a-2.0)/0.4);   // the neck-guard flares
    return r; }
  function hBot(th){ const a=Math.abs(th);
    if(a<EYE0) return 0.118+0.03*Math.pow(a/EYE0,2);                              // V346: the nose-guard, drawn to a blunt point
    if(a<0.17) return 0.135;                                                       // the slot between the cheeks (V345: wider)
    if(a<0.36) return -0.07+0.05*(0.36-a)/0.19;                                      // the cheek points
    if(a<1.05) return -0.07+0.14*Math.pow((a-0.36)/0.69,1.3);                       // the cheek's lower edge sweeping back up
    if(a<1.75) return 0.07+0.025*Math.sin((a-1.05)/0.7*Math.PI);                     // the ear cut away
    return 0.07-0.08*Math.min(1,(a-1.75)/0.5); }                                   // the nape
  const EYE0=0.075, EYE1=0.64, eyeC=t=>0.166+0.034*Math.pow(t,0.9), eyeH=t=>0.04*Math.sin(Math.PI*Math.pow(0.15+0.85*t,0.8)), eyeHi=t=>eyeC(t)+eyeH(t)*0.75, eyeLo=t=>eyeC(t)-eyeH(t);   /* V347: slanted — low by the nose, rising to the point at the temple */   // V346: eye-shaped — rounded by the nose, widest a third of the way out, drawn to a point at the temple   // V345: big almond eyes, tall by the nose, running to a point at the temple, open into the slot below
  function hHole(th,y){ const a=Math.abs(th); if(a>=EYE0&&a<=EYE1){ const t=(a-EYE0)/(EYE1-EYE0); if(y>eyeLo(t)&&y<eyeHi(t)) return true; } return false; }   // the eyes, angular, narrowing to the temple
  function hPos(th,y,k){ const r=hR(th,y)*(k||1); return new THREE.Vector3(r*Math.sin(th),y,r*Math.cos(th)*GZ); }
  function shellGeo(k,holes){ const NT=120, NY=56, Y0=-0.075, Y1=YB+HB, pos=[];
    for(let a=0;a<NT;a++) for(let b=0;b<NY;b++){ const t0=-Math.PI+a/NT*Math.PI*2, t1=-Math.PI+(a+1)/NT*Math.PI*2, y0=Y0+b/NY*(Y1-Y0), y1=Y0+(b+1)/NY*(Y1-Y0), tc=(t0+t1)/2, yc=(y0+y1)/2;
      if(yc<hBot(tc)) continue; if(holes&&hHole(tc,yc)) continue;
      const cl=(th,y)=>hPos(th,Math.max(y,hBot(th)),k), p00=cl(t0,y0), p10=cl(t1,y0), p01=cl(t0,y1), p11=cl(t1,y1);
      [p00,p10,p11,p00,p11,p01].forEach(v=>pos.push(v.x,v.y,v.z)); }
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.computeVertexNormals(); return g; }
  function ridge(pts,rad,mat){ return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,rad,5,false),mat); }
  function greekTex(){ if(HLM.tex) return HLM.tex; const c=document.createElement('canvas'); c.width=512; c.height=64; const x=c.getContext('2d');
    x.clearRect(0,0,512,64); x.font='bold 46px Georgia, "Times New Roman", serif'; x.textAlign='center'; x.textBaseline='middle';
    x.fillStyle='rgba(255,236,170,0.9)'; x.fillText('ΣΩΤΗΡΙΑ',257,35); x.fillStyle='#5a3a0c'; x.fillText('ΣΩΤΗΡΙΑ',256,33);   // cut into the gold, a light edge below each stroke
    HLM.tex=new THREE.CanvasTexture(c); return HLM.tex; }
  // V349: each piece carries its own word in the old Greek capitals of the Koine texts, as the helm carries ΣΩΤΗΡΙΑ
  //  (Ephesians 6:14–17): ΑΛΗΘΕΙΑ truth · ΔΙΚΑΙΟΣΥΝΗ righteousness · ΕΙΡΗΝΗ peace · ΠΙΣΤΙΣ faith · ΣΩΤΗΡΙΑ salvation · ΠΝΕΥΜΑ spirit.
  //  greek(text,w,h,{ink,edge,glow}) → a flat plane w×h with the word on it, facing +z (two-sided off by default).
  const GK={};
  function greek(text,w,h,o){ o=o||{}; const key=text+'|'+(o.ink||'')+'|'+(o.edge||''); let tex=GK[key];
    if(!tex&&typeof document!=='undefined'){ const c=document.createElement('canvas'); c.width=512; c.height=Math.max(32,Math.round(512*h/w)); const x=c.getContext('2d'); const fs=Math.min(c.height*0.8,512/(text.length*0.72));
      x.font='bold '+Math.round(fs)+'px Georgia, "Times New Roman", serif'; x.textAlign='center'; x.textBaseline='middle';
      if(o.edge){ x.fillStyle=o.edge; x.fillText(text,257,c.height/2+2); } x.fillStyle=o.ink||'#5a3a0c'; x.fillText(text,256,c.height/2);
      tex=GK[key]=new THREE.CanvasTexture(c); }
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex||null,transparent:true,depthWrite:false,side:o.two?THREE.DoubleSide:THREE.FrontSide,visible:!!tex})); m.renderOrder=2; return m; }
  function corinth(opt){ opt=opt||{}; const g=new THREE.Group(), R=!!opt.refl;
    const gold=R?new THREE.MeshLambertMaterial({color:0xd8c080,transparent:true,opacity:0.85,emissive:0x3a3010}):new THREE.MeshPhongMaterial({color:0xc89430,shininess:90,specular:0xffe7a0,emissive:0x2a1a02,side:THREE.DoubleSide});
    const dark=new THREE.MeshLambertMaterial({color:0x2e2008,side:THREE.BackSide});
    const hair=R?new THREE.MeshLambertMaterial({color:0xe8ecf4,transparent:true,opacity:0.8,emissive:0x40444c}):new THREE.MeshLambertMaterial({color:0xf2eee4,emissive:0x2a2822});
    if(!HLM.outer){ HLM.outer=shellGeo(1,true); HLM.inner=shellGeo(0.955,false); }
    const sh=new THREE.Mesh(HLM.outer,gold); sh.castShadow=true; g.add(sh); g.add(new THREE.Mesh(HLM.inner,dark));
    // the raised edges: round the eyes and down the slot, and the brow ridge sweeping back over each temple
    [-1,1].forEach(sd=>{ const eye=[]; for(let k=0;k<=14;k++){ const t=k/14, a=EYE0+(EYE1-EYE0)*t; eye.push(hPos(sd*a,eyeHi(t)+0.004,1.012)); } for(let k=14;k>=0;k--){ const t=k/14, a=EYE0+(EYE1-EYE0)*t; eye.push(hPos(sd*a,eyeLo(t)-0.004,1.012)); }
      g.add(ridge(eye,0.004,gold));
      const br=[]; for(let k=0;k<=14;k++){ const a=0.6+1.4*k/14; br.push(hPos(sd*a,0.215+0.045*Math.pow(k/14,0.7),1.025)); } g.add(ridge(br,0.007,gold));
      const sl=[]; for(let k=0;k<=8;k++){ const y=0.135-0.2*k/8; const a=0.17+(y<-0.02?0.19*(-0.02-y)/0.18:0); if(y<hBot(a)) break; sl.push(hPos(sd*a,y,1.01)); } if(sl.length>1) g.add(ridge(sl,0.004,gold)); });
    { const ns=[]; for(let k=0;k<=10;k++){ const y=0.245-0.12*k/10; ns.push(hPos(-(EYE0-0.004),y,1.012)); } for(let k=0;k<=6;k++){ const a=-(EYE0-0.004)+2*(EYE0-0.004)*k/6; ns.push(hPos(a,hBot(a)+0.003,1.012)); } for(let k=10;k>=0;k--){ const y=0.245-0.12*k/10; ns.push(hPos(EYE0-0.004,y,1.012)); } g.add(ridge(ns,0.0035,gold)); }   // V346: the nose-guard is the helm's own plate between the eyes, edged in a raised line
    // ΣΩΤΗΡΙΑ across the forehead, following the curve of the bowl
    if(!R&&typeof document!=='undefined'){ const NS=24, pos=[], uv=[], ya=0.238, yb=0.272, T0=-0.78, T1=0.78;
      for(let a=0;a<NS;a++){ const t0=T0+(T1-T0)*a/NS, t1=T0+(T1-T0)*(a+1)/NS, u0=a/NS, u1=(a+1)/NS, p=(t,y)=>hPos(t,y,1.03), q=[p(t0,ya),p(t1,ya),p(t1,yb),p(t0,yb)];
        [[q[0],u0,0],[q[1],u1,0],[q[2],u1,1],[q[0],u0,0],[q[2],u1,1],[q[3],u0,1]].forEach(([v,uu,vv])=>{ pos.push(v.x,v.y,v.z); uv.push(uu,vv); }); }
      const gg=new THREE.BufferGeometry(); gg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); gg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
      g.add(new THREE.Mesh(gg,new THREE.MeshBasicMaterial({map:greekTex(),transparent:true,depthWrite:false}))); }
    // the crest: a gold stand along the crown, and on it the white horsehair, tall over the crown and falling long behind
    const stand=new THREE.Mesh(new THREE.BoxGeometry(0.032,0.05,0.24),gold); stand.position.set(0,YB+HB-0.01,-0.02); g.add(stand);
    const cs=new THREE.Shape(); cs.moveTo(0.11,0); cs.quadraticCurveTo(0.17,0.2,0.0,0.24); cs.quadraticCurveTo(-0.2,0.26,-0.27,0.06); cs.quadraticCurveTo(-0.3,-0.06,-0.28,-0.3); cs.lineTo(-0.2,-0.26); cs.quadraticCurveTo(-0.18,-0.08,-0.13,0); cs.lineTo(0.11,0);
    const core=new THREE.Mesh(new THREE.ExtrudeGeometry(cs,{depth:0.05,bevelEnabled:true,bevelSize:0.015,bevelThickness:0.015,bevelSegments:2}),hair); core.rotation.y=-Math.PI/2; core.position.set(-0.025,YB+HB+0.01,0.0); g.add(core);
    const sg=R?null:new THREE.ConeGeometry(0.009,1,3);
    if(sg) for(let k=0;k<70;k++){ const u=k/69, ang=-0.35+u*2.9, L=0.2+0.1*Math.sin(Math.min(1,u*1.3)*Math.PI)+(u>0.75?0.08:0), side=(hsh(k,3)-0.5)*0.05;
      const st=new THREE.Mesh(sg,hair); st.scale.set(1,L,1); const bz=0.1-u*0.22; st.position.set(side,YB+HB+0.02+Math.cos(ang)*L/2,bz-Math.sin(ang)*L/2); st.rotation.x=-ang; st.rotation.z=side*2; g.add(st); }
    return g; }
  // ── the road on the realm ──
  function attach(world){
    if(world.id!=='world') return null;
    const scene=world.scene, gy=(x,z)=>world.ground(x,z), P=ENGINE.P;
    // the worn track: a smooth line through the stones, a little darker than the sand, with pale pebbles at its edges
    const pts=[START].concat(STONES.map(s=>[s.x,s.z])).concat([[210.0,319.4],[204.0,321.0],WAY]).map(([x,z])=>new THREE.Vector3(x,0,z));
    const curve=new THREE.CatmullRomCurve3(pts), len=curve.getLength(), n=Math.round(len/0.7);
    const trackM=new THREE.MeshLambertMaterial({color:0xb89a68,transparent:true,opacity:0.55,depthWrite:false}), dotG=new THREE.CircleGeometry(0.62,10), pebG=new THREE.IcosahedronGeometry(0.07,0);
    for(let i=0;i<=n;i++){ const p=curve.getPointAt(i/n), x=p.x+(hsh(i,3)-0.5)*0.25, z=p.z+(hsh(5,i)-0.5)*0.25;
      const d=new THREE.Mesh(dotG,trackM); d.rotation.x=-Math.PI/2; d.scale.set(1,0.75+hsh(i,9)*0.4,1); d.rotation.z=hsh(i,1)*3; d.position.set(x,gy(x,z)+0.025+(i%3)*0.002,z); d.renderOrder=1; scene.add(d);
      if(i%3===0){ const t=curve.getTangentAt(i/n), sd=hsh(i,7)<0.5?-1:1, px=x-t.z*sd*0.85, pz=z+t.x*sd*0.85, pb=new THREE.Mesh(pebG,mt([0xe6dcc6,0xcfc2a6,0xbfb08e][i%3])); pb.position.set(px,gy(px,pz)+0.03,pz); pb.rotation.set(i,i*2,0); scene.add(pb); } }
    // the waystones: a weathered pillar, a verse cut in its face, and on top a lamp in a little stone house — dark until you pass
    const flame=[];
    STONES.forEach((s,i)=>{ const y=gy(s.x,s.z), g=group(s.x,y,s.z,scene); g.rotation.y=hsh(i,4)*0.6-0.3;
      B(0.62,0.16,0.62,0xc9b896,0,0,0,g); B(0.42,1.0,0.3,0xd8c8a4,0,0.16,0,g); B(0.5,0.08,0.38,0xc9b896,0,1.16,0,g);
      for(let k=0;k<3;k++) B(0.3-k*0.06,0.02,0.01,0x7a6a4e,0,0.62+k*0.1,0.155,g);
      const lh=group(0,1.24,0,g); [[-0.11,-0.08],[0.11,-0.08],[-0.11,0.08],[0.11,0.08]].forEach(([a,b])=>B(0.04,0.22,0.04,0xc9b896,a,0,b,lh)); const rf=Co(0.2,0.16,4,0xb8a684,0,0.22,0,lh); rf.rotation.y=Math.PI/4;
      const fl=Sp(0.055,0x3a3226,0,0.09,0,lh,8,6); fl.scale.y=1.4; const halo=new THREE.Mesh(new THREE.SphereGeometry(0.22,10,8),new THREE.MeshBasicMaterial({color:0xffc860,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending})); halo.position.y=0.09; lh.add(halo);
      flame.push({fl,halo,i});
      world.spots.push({x:s.x,z:s.z+0.7,r:1.2,label:'Read',who:'A pilgrims’ waystone',action:()=>say('A pilgrims’ waystone',s.v.concat([st().road[i]?'Its little lamp burns.':'Its little lamp is dark.']))}); });
    const setLamp=(f,on)=>{ f.fl.material=on?glow(0xffd070):mt(0x3a3226); f.halo.material.opacity=on?0.35:0; };
    flame.forEach(f=>setLamp(f,!!st().road[f.i]));
    // the ruined waystation by the lake: three broken walls of a little stone chapel, a fallen arch, an altar-stone under the open sky
    // the dunes roll here, so every stone of it is set down on the sand where it stands (W turns; its y is the world's)
    const W=group(WAY[0],0,WAY[1],scene); W.rotation.y=-0.65;
    const wp=(x,z)=>{ const v=new THREE.Vector3(x,0,z).applyAxisAngle(new THREE.Vector3(0,1,0),W.rotation.y); return [WAY[0]+v.x,WAY[1]+v.z]; };
    const lg=(x,z)=>{ const [a,b]=wp(x,z); return gy(a,b); }, FL=Math.min(lg(0,-1.1),lg(-1.2,0),lg(1.2,0),lg(0,1.2))+0.06;   // the floor: let into the dune
    const stone=[0xb79f78,0xa88f68,0xc2ab82,0x9c8460,0xb0966c];
    const blk=(w,h,d,c,x,y,z)=>{ const m=B(w,h,d,c,x,y,z,W); m.castShadow=true; m.receiveShadow=true; return m; };
    { const fl=blk(4.6,0.5,3.8,0xa8946e,0,FL-0.42,0); for(let k=0;k<10;k++) blk(0.7+hsh(k,2)*0.4,0.04,0.5+hsh(2,k)*0.3,stone[k%5],-1.8+(k%5)*0.9,FL+0.08,-1.2+Math.floor(k/5)*1.6); }   // flagstones
    // the walls: courses of stone, the tops broken away; north wall highest (behind the altar), east and west lower
    const wall=(x0,z0,x1,z1,h,seed)=>{ const L=Math.hypot(x1-x0,z1-z0), n=Math.round(L/0.5), ang=Math.atan2(x1-x0,z1-z0);
      for(let i=0;i<n;i++){ const u=(i+0.5)/n, x=x0+(x1-x0)*u, z=z0+(z1-z0)*u, top=h*(0.35+0.65*hsh(seed+i,7)), base=Math.min(FL,lg(x,z))-0.2; let y=base;
        for(let r=0;y<FL+top;r++){ const ch=0.26+hsh(seed+i,r)*0.08, b=blk(0.46,ch,0.34,stone[(seed+i+r)%5],x+(r%2?0.03:-0.03),y,z); b.rotation.y=ang; y+=ch; } } };
    wall(-1.95,-1.75,1.95,-1.75,2.5,1); wall(-2.1,-1.55,-2.1,1.5,1.7,20); wall(2.1,-1.55,2.1,0.9,1.3,40);
    [[-1.3,0.9],[1.2,2.1],[3.0,0.6],[-2.9,1.8],[0.5,2.8],[2.6,-2.3]].forEach(([x,z],k)=>{ const b=blk(0.5,0.3,0.36,stone[k%5],x,lg(x,z)-0.08,z); b.rotation.set(0.12*(k%2?1:-1),k,0.15*(k%2?-1:1)); });   // fallen stones
    { [-0.85,0.85].forEach(x=>{ let y=Math.min(FL,lg(x,1.75))-0.15; for(let r=0;r<6;r++){ blk(0.36,0.3,0.36,stone[(r+(x>0?2:0))%5],x,y,1.75); y+=0.3; } });   // the arch's jambs, standing
      const ar=blk(0.5,0.28,1.9,stone[2],1.6,lg(1.6,2.4)-0.05,2.4); ar.rotation.y=1.2; ar.rotation.z=0.1; }                                    // its lintel, fallen
    blk(1.2,0.75,0.6,0xd8c8a0,0,FL,-1.1); blk(1.36,0.08,0.72,0xc9b48a,0,FL+0.75,-1.1);   // the altar-stone
    const cloth=blk(0.82,0.025,0.46,0xfaf6ec,0,FL+0.83,-1.1);
    const sh=group(0,FL+0.855,-1.1,W), SHY=FL+0.855, mats={w:M.white(),g:M.gold(),f:M.wing()}; [-1,1].forEach(sd=>{ const s1=shoe(sd,mats); s1.position.set(sd*0.13,0,0); s1.scale.setScalar(1.15); s1.rotation.y=sd*0.12; sh.add(s1); });
    const shG=new THREE.Mesh(new THREE.SphereGeometry(0.55,12,10),new THREE.MeshBasicMaterial({color:0xfff0c8,transparent:true,opacity:0.12,depthWrite:false,blending:THREE.AdditiveBlending})); shG.position.set(0,FL+0.96,-1.1); W.add(shG);
    const shL=new THREE.PointLight(0xffe6a8,0.8,5,1.6); shL.position.set(0,FL+1.5,-0.8); W.add(shL);
    // reeds by the water, a palm by the wall; a bench to sit on in the shade of the west wall
    [[-3.3,-0.4],[-3.5,0.8],[-3.1,1.6]].forEach(([x,z],k)=>{ for(let r=0;r<5;r++){ const xx=x+(hsh(r,k)-0.5)*0.5, zz=z+(hsh(k,r*3)-0.5)*0.5, rd=Cy(0.012,0.012,0.7+hsh(k,r)*0.4,4,0x7a8a4a,xx,lg(xx,zz),zz,W); rd.rotation.z=(hsh(r,k*5)-0.5)*0.3; } });
    if(typeof TREE_GEO!=='undefined'&&TREE_GEO.palm){ const m=new THREE.Mesh(TREE_GEO.palm(),new THREE.MeshLambertMaterial({vertexColors:true})); m.scale.setScalar(1.2); m.position.set(3.4,lg(3.4,-2.4)-0.1,-2.4); m.castShadow=true; W.add(m); }
    blk(1.3,0.42,0.42,0xb79f78,-1.45,FL,0.4);
    const [ax,az]=wp(0,-0.15), [bx,bz]=wp(-1.35,1.0);
    let anim=0, t0=null;
    world.anim.push(t=>{ const on=!have()||anim>0; sh.visible=on; shG.visible=on; shL.intensity=on?0.7+0.15*Math.sin(t*2.2):0; shG.material.opacity=0.1+0.05*Math.sin(t*2.2)+(anim>0?0.3*Math.sin(Math.min(1,(t-(t0||t))/1.6)*Math.PI):0);
      sh.position.y=SHY+(anim>0?Math.min(1,(t-(t0||t))/1.6)*0.5:0.02*Math.sin(t*1.5)); if(anim>0&&t0===null) t0=t;
      flame.forEach(f=>{ if(st().road[f.i]){ f.halo.material.opacity=0.28+0.08*Math.sin(t*7+f.i); f.fl.scale.y=1.4+0.2*Math.sin(t*11+f.i); } });
      // passing a waystone lights its lamp
      if(ENGINE.level!==world) return; STONES.forEach((s,i)=>{ if(st().road[i]) return; if(Math.hypot(P.x-s.x,P.z-s.z)<2.6){ st().road[i]=1; setLamp(flame[i],true); GAME.save(); const n=lit();
        UI.toast(n<6?`🕯 A pilgrims’ lamp is lit — ${n} of 6`:'🕯 The sixth lamp is lit — the whole road burns behind you',2400);
        if(n===1) jw('West of Dusthaven an old pilgrim road runs out into the desert, with waystones along it. As I passed the first, its little lamp caught and burned.',{place:PLACE});
        if(n===6) jw('All six lamps on the old pilgrim road are burning. The road runs round the end of the long ridge and down to a ruined waystation by the lake.',{place:PLACE}); } }); });
    function take(){ const P=ENGINE.P; P.x=ax; P.z=az+0.0; const [tx,tz]=wp(0,-1.1); P.face=Math.atan2(tx-P.x,tz-P.z); if(ENGINE.K.sheathe) ENGINE.K.sheathe();
      ENGINE.hold(2.2,'kneel'); anim=1; t0=null; UI.toast('🙏 You kneel, unlace your old boots, and set them by the altar.',2200);
      setTimeout(()=>{ const s=S(); st().shoes=1; s.ownedGear=s.ownedGear||{}; s.ownedGear.shoes_peace=true; if(s.equip&&s.equip.legs!=='shoes_peace') GAME.wear('shoes_peace'); GAME.recalc&&GAME.recalc(); GAME.changed(); GAME.save(); anim=0;
        if(typeof SFX!=='undefined') try{ SFX.play('levelUp'); }catch(e){}
        say('✨ The Shoes of the Gospel of Peace',['They fit as if they were made for you. Light gathers at the heels, and when you take a step it stays behind you a moment in the sand.',
          '🥾 Shoes of the Gospel of Peace — +7 defence, +9 health, and you go a little swifter on foot.',
          '“How beautiful upon the mountains are the feet of him that bringeth good tidings, that publisheth peace.” — Isaiah 52:7']);
        jw('At the end of the old pilgrim road, in a ruined waystation by the lake, I found the Shoes of the Gospel of Peace on the altar-stone, and put them on. The second piece of the whole armour of God.',{place:'The pilgrims’ waystation'}); },2300); }
    world.spots.push({x:ax,z:az,r:1.3,get label(){ return have()?'Read':(ready()&&lit()===6)?'Take':'Look'; },who:'The pilgrims’ waystation',action:()=>{ if(anim) return;
      if(have()){ say('The pilgrims’ waystation',['Only the folded white cloth is left on the altar-stone, and your old boots beside it.','“How beautiful upon the mountains are the feet of him that bringeth good tidings, that publisheth peace.” — Isaiah 52:7']); return; }
      const first=!st().shoesSeen; st().shoesSeen=1; GAME.save();
      const intro='On the altar-stone, on a folded white cloth, a pair of shoes: white plate edged with gold, a little gold wing at each heel. They shine softly though the sun is behind the wall.', verse='Cut into the altar: “How beautiful upon the mountains are the feet of him that bringeth good tidings, that publisheth peace.” — Isaiah 52:7';
      if(!ready()){ say('The pilgrims’ waystation',[intro,verse,'You reach for them, and your hand will not close. They are for one who brings good tidings, and in Dusthaven the good news goes unpreached.','(Come back when Dusthaven’s chapel is cleansed.)'],()=>{ if(first) jw('At the end of an old road in the desert there is a ruined waystation with a pair of shining shoes on its altar. They would not come to me. Not yet.',{place:'The pilgrims’ waystation'}); }); return; }
      if(lit()<6){ say('The pilgrims’ waystation',[intro,verse,`They are a pilgrim’s shoes, for one who has walked the road. Of the six lamps along it, ${lit()} burn${lit()===1?'s':''}.`,'(Walk the old road from beside Dusthaven’s west road, past every waystone, and light all six lamps.)']); return; }
      say('The pilgrims’ waystation',[intro,verse,'Behind you all six lamps are burning along the road you came.'],take); }});
    world.spots.push({x:bx,z:bz,r:1.1,label:'Rest',who:'A bench in the shade',action:()=>{ if(world.combat&&world.combat.foes.some(d=>d.alive&&Math.hypot(d.x-P.x,d.z-P.z)<8)){ UI.toast('⚔ Not with demons so close.',1600); return; }
      const s=S(); s.hp=s.maxHp; ENGINE.hud&&ENGINE.hud(); GAME.changed(); GAME.save(); say('A bench in the shade',['You sit in the shade of the old wall and look out over the water. The wind off the desert drops. An hour passes; you rise mended.','“And my people shall dwell in a peaceable habitation, and in quiet resting places.” — Isaiah 32:18']); }});
    // the road and the waystation have names
    const zone0=world.zone; world.zone=p=>{ if(Math.hypot(p.x-WAY[0],p.z-WAY[1])<7) return '⛪ The pilgrims’ waystation'; if(Math.hypot(p.x-SUMMIT[0],p.z-SUMMIT[1])<4) return '⛪ The summit shrine'; if(Math.hypot(p.x-GROVE[0],p.z-GROVE[1])<6) return '🌳 The unburnt grove'; if(Math.hypot(p.x-HALL[0],p.z-HALL[1])<6) return '🪞 The hall of mirrors'; if(Math.hypot(p.x-BELT[0],p.z-BELT[1])<5) return '🕯 The court of the ten lamps'; for(let i=0;i<=40;i++){ const q=curve.getPointAt(i/40); if(Math.hypot(p.x-q.x,p.z-q.z)<3.2) return '🥾 The old pilgrim road'; } return zone0?zone0(p):null; };
    if(world.landmarks) world.landmarks.push({x:WAY[0],z:WAY[1],r:7,name:'⛪ The pilgrims’ waystation'});

    // ── the Breastplate of Righteousness: a little shrine on Crystalpeak's summit, beside the summit cross. There is no trial
    //  here and no guardian. It is simply given — once Crystalpeak's chapel is cleansed (Lydia: justification, the pardon given). ──
    { const SX0=SUMMIT[0], SZ0=SUMMIT[1], sy=gy(SX0,SZ0)-0.35, G=group(SX0,sy,SZ0,scene);   /* the summit's top step, square to the cross */
      const readyB=()=>(S().chapels||0)>=6, haveB=()=>!!st().breast;
      const wS=[0xeef0f4,0xe2e6ee,0xf6f7fa], gl=new THREE.MeshPhongMaterial({color:0xe8b93a,shininess:90,specular:0xfff0c0,flatShading:true,emissive:0x2a1c04});
      const sb=(w,h,d,c,x,y,z,par)=>{ const m=B(w,h,d,c,x,y,z,par||G); m.castShadow=true; m.receiveShadow=true; return m; };
      sb(2.6,0.75,2.2,0xb8bcc6,0,-0.63,0); sb(2.3,0.08,1.9,0xd8dce4,0,0.12,0);                                         // the plinth, let into the rock
      [[-0.95,-0.75],[0.95,-0.75],[-0.95,0.75],[0.95,0.75]].forEach(([x,z],k)=>{ Cy(0.11,0.13,1.9,8,wS[k%3],x,0.2,z,G); sb(0.32,0.12,0.32,0xd8dce4,x,2.08,z); });   // four slender pillars
      { const rf=prism(2.6,0.75,2.2,0xc8ccd6); rf.position.y=2.2; rf.rotation.y=Math.PI/2; G.add(rf); const sn=prism(2.64,0.3,2.24,0xffffff); sn.position.y=2.62; sn.rotation.y=Math.PI/2; G.add(sn);
        const cr=group(0,2.95,1.12,G); B(0.06,0.42,0.06,gl,0,0,0,cr); B(0.26,0.06,0.06,gl,0,0.26,0,cr); }                     // its roof, snow on its ridge, a gold cross on the gable
      sb(1.0,0.82,0.5,0xe6e9f0,0,0.2,-0.45); sb(1.14,0.07,0.62,0xd8dce4,0,1.02,-0.45);                                     // the altar
      for(let i=0;i<3;i++) B(0.7-i*0.14,0.02,0.01,0x6a7080,0,0.45+i*0.12,-0.195,G);                                          // the words cut in its face
      // the breastplate on its stand: white plate, gold at every edge, a sunburst cross over the heart
      const bp=group(0,1.09,-0.45,G), wM=M.white();
      Cy(0.03,0.04,0.5,6,0x6a5a44,0,0,0,bp);
      const shell=new THREE.Mesh(new THREE.LatheGeometry([[0.0,0.0],[0.17,0.0],[0.21,0.12],[0.23,0.26],[0.21,0.4],[0.15,0.48],[0.0,0.5]].map(([r,y])=>new THREE.Vector2(r,y)),14,-Math.PI/2,Math.PI),wM); shell.scale.set(1,1,0.7); shell.position.y=0.32; shell.castShadow=true; bp.add(shell);
      [0.32,0.8].forEach((y,k)=>{ const r=new THREE.Mesh(new THREE.TorusGeometry(k?0.155:0.172,0.012,4,16,Math.PI),gl); r.rotation.set(Math.PI/2,0,0); r.scale.set(1,0.7,1); r.position.y=y; r.rotation.z=Math.PI; bp.add(r); });
      [-1,1].forEach(sd=>{ const pa=new THREE.Mesh(new THREE.SphereGeometry(0.12,12,6,0,Math.PI*2,0,Math.PI/2),wM); pa.scale.set(1.05,0.75,0.9); pa.position.set(sd*0.24,0.76,0); pa.rotation.z=-sd*0.45; pa.castShadow=true; bp.add(pa);   // the pauldrons
        const pr=new THREE.Mesh(new THREE.TorusGeometry(0.12,0.012,4,16),gl); pr.rotation.x=Math.PI/2; pa.add(pr); });
      { const gg=new THREE.Mesh(new THREE.TorusGeometry(0.1,0.022,6,16),wM); gg.rotation.x=Math.PI/2; gg.position.y=0.83; bp.add(gg); const gr=new THREE.Mesh(new THREE.TorusGeometry(0.11,0.008,4,16),gl); gr.rotation.x=Math.PI/2; gr.position.y=0.85; bp.add(gr); }   // the gorget
      for(let k=0;k<2;k++){ const l=new THREE.Mesh(new THREE.CylinderGeometry(0.19-k*0.01,0.2-k*0.01,0.06,14,1,true,-Math.PI/2,Math.PI),wM); l.scale.z=0.7; l.position.y=0.28-k*0.065; bp.add(l); const e=new THREE.Mesh(new THREE.TorusGeometry(0.2-k*0.01,0.006,4,14,Math.PI),gl); e.rotation.set(Math.PI/2,0,Math.PI); e.scale.set(1,0.7,1); e.position.y=0.25-k*0.065; bp.add(e); }   // the fauld's lames
      { const gw=greek('ΔΙΚΑΙΟΣΥΝΗ',0.3,0.04,{ink:'#7a5a14',edge:'rgba(255,255,255,0.9)'}); gw.position.set(0,0.44,0.158); bp.add(gw); }   // V349: righteousness
      const sun=group(0,0.6,0.15,bp), sunM=new THREE.MeshBasicMaterial({color:0xffe08a});
      B(0.035,0.2,0.02,sunM,0,-0.1,0,sun); B(0.14,0.035,0.02,sunM,0,0.02,0,sun);
      for(let i=0;i<12;i++){ const a=i/12*Math.PI*2, r=new THREE.Mesh(new THREE.BoxGeometry(0.012,0.06,0.01),sunM); r.position.set(Math.sin(a)*0.11,0.035+Math.cos(a)*0.11,-0.004); r.rotation.z=-a; sun.add(r); }
      const halo=new THREE.Mesh(new THREE.SphereGeometry(0.42,12,10),new THREE.MeshBasicMaterial({color:0xfff2c8,transparent:true,opacity:0.08,depthWrite:false,blending:THREE.AdditiveBlending})); halo.position.y=0.6; bp.add(halo);
      const bL=new THREE.PointLight(0xffe8b0,0.9,6,1.5); bL.position.set(0,1.9,0.4); G.add(bL);
      // round it no snow lies: the stone is warm
      const warm=new THREE.Mesh(new THREE.CircleGeometry(2.0,24),new THREE.MeshLambertMaterial({color:0x8a8c92})); warm.rotation.x=-Math.PI/2; warm.position.y=0.17; G.add(warm);
      const sp=(x,z)=>{ const v=new THREE.Vector3(x,0,z).applyAxisAngle(new THREE.Vector3(0,1,0),G.rotation.y); return [SX0+v.x,SZ0+v.z]; }, [ex,ez]=sp(0,0.55), [fx,fz]=sp(0,-0.45);
      let lift=0, t1=null;
      world.anim.push(t=>{ const on=!haveB()||lift>0; bp.visible=on; bL.intensity=on?0.8+0.15*Math.sin(t*2):0.2; halo.material.opacity=0.07+0.03*Math.sin(t*2)+(lift>0?0.4*Math.sin(Math.min(1,(t-(t1===null?(t1=t):t1))/1.8)*Math.PI):0);
        sun.rotation.z=Math.sin(t*0.8)*0.05; bp.position.y=1.09+(lift>0&&t1!==null?Math.min(1,(t-t1)/1.8)*0.6:0); if(lift===0) t1=null; });
      function give(){ const P=ENGINE.P; P.x=ex; P.z=ez; P.face=Math.atan2(fx-P.x,fz-P.z); if(ENGINE.K.sheathe) ENGINE.K.sheathe(); ENGINE.hold(2.0); lift=1;
        setTimeout(()=>{ const s=S(); st().breast=1; s.ownedGear=s.ownedGear||{}; s.ownedGear.breast_right=true; if(s.equip&&s.equip.body!=='breast_right') GAME.wear('breast_right'); GAME.recalc&&GAME.recalc(); GAME.changed(); GAME.save(); lift=0;
          if(typeof SFX!=='undefined') try{ SFX.play('levelUp'); }catch(e){}
          say('✨ The Breastplate of Righteousness',['It is lighter than it looks, and warm, as if someone had worn it a moment ago to keep it warm for you. The sunburst over your heart catches the light off the snow.',
            '🛡 Breastplate of Righteousness — +20 defence, +25 health.',
            '“For he hath made him to be sin for us, who knew no sin; that we might be made the righteousness of God in him.” — 2 Corinthians 5:21']);
          jw('On the summit of Crystalpeak, beside the summit cross, a little shrine kept the Breastplate of Righteousness. There was no trial. I looked for one. Then I took it, because it was given. The third piece of the whole armour of God.',{place:'The summit shrine'}); },2000); }
      world.spots.push({x:ex,z:ez,r:1.2,get label(){ return haveB()?'Read':readyB()?'Take':'Look'; },who:'The summit shrine',action:()=>{ if(lift) return;
        const verse='Cut into the altar: “For by grace are ye saved through faith; and that not of yourselves: it is the gift of God: not of works, lest any man should boast.” — Ephesians 2:8–9';
        if(haveB()){ say('The summit shrine',['The stand on the altar is empty. The snow still does not lie in the shrine.',verse]); return; }
        const first=!st().breastSeen; st().breastSeen=1; GAME.save();
        const intro='On the altar, on a plain wooden stand, a breastplate: white plate edged with gold, and over the heart a sunburst cross that glows. No snow lies anywhere in the shrine.';
        if(!readyB()){ say('The summit shrine',[intro,verse,'There is no lock, and no guardian, and no trial. You reach for it, and stop. Something in you wants to have deserved it first.','(Come back when Crystalpeak’s chapel is cleansed.)'],()=>{ if(first) jw('On Crystalpeak’s summit a little shrine keeps a white breastplate, free for the taking. I could not bring myself to take it. Not yet.',{place:'The summit shrine'}); }); return; }
        say('The summit shrine',[intro,verse,'There is no lock, and no guardian, and no trial. You look for one anyway. Then you stop looking.'],give); }});
      if(world.landmarks) world.landmarks.push({x:SX0,z:SZ0,r:4,name:'⛪ The summit shrine'}); }

    // ── the Shield of Faith: in Ashfield's burnt country, one green hollow the fire never touched — a ring of living trees round
    //  grass and flowers, and on the oldest tree the shield, untouched by soot. Given once Ashfield's chapel is cleansed (Gideon:
    //  the Spirit's fire, not his own). ──
    { const [cx,cz]=GROVE, readyS=()=>(S().chapels||0)>=7, haveS=()=>!!st().shield, g0=group(0,0,0,scene);
      const at=(x,z)=>gy(x,z);
      // the green: grass laid patch by patch over the hollow (it follows the ground), tufts, flowers; charred stumps beyond it
      const grassM=[0x6a9a3a,0x5f8f34,0x78a844].map(c=>new THREE.MeshLambertMaterial({color:c})), pg=new THREE.CircleGeometry(0.6,9);
      for(let i=0;i<190;i++){ const a=hsh(i,11)*Math.PI*2, r=Math.sqrt(hsh(13,i))*5.2, x=cx+Math.cos(a)*r, z=cz+Math.sin(a)*r*1.1, d=new THREE.Mesh(pg,grassM[i%3]); d.rotation.x=-Math.PI/2; d.rotation.z=i; d.position.set(x,at(x,z)+0.03+(i%4)*0.003,z); d.receiveShadow=true; g0.add(d); }
      for(let i=0;i<70;i++){ const a=hsh(i,21)*Math.PI*2, r=Math.sqrt(hsh(23,i))*4.8, x=cx+Math.cos(a)*r, z=cz+Math.sin(a)*r*1.1, y=at(x,z);
        const tf=Co(0.06,0.28+hsh(i,2)*0.2,4,grassM[(i+1)%3],x,y,z,g0); tf.rotation.y=i;
        if(i%3===0){ Cy(0.01,0.01,0.22,4,0x4a7a34,x+0.12,y,z+0.05,g0); Sp(0.05,[0xfff4f0,0xf2c14e,0xe85a6a,0xc8a0e8,0xbfe0ff][i%5],x+0.12,y+0.24,z+0.05,g0,6,4); } }
      for(let i=0;i<9;i++){ const a=i/9*Math.PI*2+0.3, r=6.6+hsh(i,5)*1.6, x=cx+Math.cos(a)*r, z=cz+Math.sin(a)*r*1.1, st0=Cy(0.14+hsh(i,7)*0.08,0.2,0.4+hsh(i,8)*0.6,6,0x2a2420,x,at(x,z)-0.05,z,g0); st0.rotation.z=(hsh(i,9)-0.5)*0.3; }
      // the ring of living trees, and the oldest of them at the north, the shield on its trunk
      const tree=(kind,x,z,sc)=>{ if(typeof TREE_GEO==='undefined'||!TREE_GEO[kind]) return null; const m=new THREE.Mesh(TREE_GEO[kind](),new THREE.MeshLambertMaterial({vertexColors:true})); m.scale.setScalar(sc); m.position.set(x,at(x,z)-0.05,z); m.castShadow=true; m.rotation.y=hsh(x|0,z|0)*6; g0.add(m); return m; };
      [[3.8,0.6,'birch',1.3],[4.2,1.5,'oak',1.6],[4.0,2.6,'birch',1.2],[4.4,3.5,'oak',1.5],[3.9,4.4,'birch',1.35],[4.3,5.3,'oak',1.4]].forEach(([r,a,k,s])=>tree(k,cx+Math.cos(a)*r,cz+Math.sin(a)*r*1.1,s));
      const ox=cx, oz=cz-2.6; tree('oak',ox,oz,2.6);
      const oy=at(ox,oz);
      // the shield: a tall kite, pearl-white, gold-rimmed, a raised gold cross, hung by a strap from a peg in the trunk
      const sg=group(ox,oy+1.25,oz+0.42,g0); sg.rotation.x=-0.08;
      const kite=new THREE.Shape(); kite.moveTo(0,0.42); kite.quadraticCurveTo(0.3,0.42,0.3,0.12); kite.quadraticCurveTo(0.28,-0.22,0,-0.5); kite.quadraticCurveTo(-0.28,-0.22,-0.3,0.12); kite.quadraticCurveTo(-0.3,0.42,0,0.42);
      const pearl=new THREE.MeshPhongMaterial({color:0xf8f5ee,shininess:120,specular:0xffffff,flatShading:false,emissive:0x2a2820}), gold=M.gold();
      const face=new THREE.Mesh(new THREE.ExtrudeGeometry(kite,{depth:0.04,bevelEnabled:true,bevelSize:0.012,bevelThickness:0.01,bevelSegments:2}),pearl); face.castShadow=true; sg.add(face);
            const rimT=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(kite.getPoints(40).map(p=>new THREE.Vector3(p.x*1.03,p.y*1.03,0.05)),true),60,0.016,5,true),gold); sg.add(rimT);
      B(0.06,0.62,0.035,gold,0,-0.34,0.06,sg); B(0.42,0.06,0.035,gold,0,0.12,0.06,sg); const boss=Sp(0.045,0xf2c14e,0,0.15,0.09,sg,10,8); boss.visible=false; { const gw=greek('ΠΙΣΤΙΣ',0.36,0.05,{ink:'#5a3a08',edge:'rgba(255,240,180,0.8)'}); gw.position.set(0,0.15,0.081); sg.add(gw); }   // V349: faith, on the crossbar
      B(0.04,0.22,0.02,0x5a3a1e,0,0.4,-0.01,sg); Cy(0.03,0.03,0.12,6,0x4a3020,0,0.58,-0.07,sg).rotation.x=Math.PI/2;   // the strap and the peg
      const halo=new THREE.Mesh(new THREE.SphereGeometry(0.6,12,10),new THREE.MeshBasicMaterial({color:0xfff4d8,transparent:true,opacity:0.08,depthWrite:false,blending:THREE.AdditiveBlending})); sg.add(halo);
      const sL=new THREE.PointLight(0xfff0d0,0.7,6,1.6); sL.position.set(ox,oy+2.2,oz+1.6); scene.add(sL);
      // a slow drift of light motes in the hollow, like seed on the wind
      const N=16, mp=new Float32Array(N*3), mg=new THREE.BufferGeometry(); mg.setAttribute('position',new THREE.BufferAttribute(mp,3)); const motes=new THREE.Points(mg,new THREE.PointsMaterial({color:0xf4ffd0,size:0.07,transparent:true,opacity:0.8,depthWrite:false})); g0.add(motes);
      const spotX=ox, spotZ=oz+1.35; let lift=0, t2=null;
      world.anim.push(t=>{ const on=!haveS()||lift>0; sg.visible=on; sL.intensity=on?0.6+0.12*Math.sin(t*1.8):0.15; halo.material.opacity=0.07+0.03*Math.sin(t*1.8)+(lift>0?0.3:0);
        if(lift>0){ if(t2===null) t2=t; const u=Math.min(1,(t-t2)/1.6); sg.position.z=oz+0.42+u*0.6; sg.position.y=oy+1.25-u*0.2; } else { t2=null; sg.position.set(ox,oy+1.25,oz+0.42); }
        for(let i=0;i<N;i++){ const ph=(t*0.05+i/N)%1; mp[i*3]=cx+Math.sin(i*2.1+t*0.3)*3.2; mp[i*3+1]=at(cx,cz)+0.4+ph*2.4; mp[i*3+2]=cz+Math.cos(i*1.3+t*0.25)*3.4; } mg.attributes.position.needsUpdate=true; });
      function takeS(){ const P=ENGINE.P; P.x=spotX; P.z=spotZ; P.face=Math.PI; if(ENGINE.K.sheathe) ENGINE.K.sheathe(); ENGINE.hold(2.0); lift=1; UI.toast('You lift the strap from the peg.',1800);
        setTimeout(()=>{ const s=S(); st().shield=1; s.ownedGear=s.ownedGear||{}; s.ownedGear.shield_faith=true; if(s.equip&&s.equip.shield!=='shield_faith') GAME.wear('shield_faith'); GAME.recalc&&GAME.recalc(); GAME.changed(); GAME.save(); lift=0;
          if(typeof SFX!=='undefined') try{ SFX.play('levelUp'); }catch(e){}
          say('✨ The Shield of Faith',['Not a mark of soot on it, though the whole country round has burned. It is cool to the touch.',
            '🛡 Shield of Faith — +8 defence, +10 health. Raise it against a fiery dart and the dart goes out: shots that strike your guard do you no harm.',
            '“Above all, taking the shield of faith, wherewith ye shall be able to quench all the fiery darts of the wicked.” — Ephesians 6:16']);
          jw('In the burnt country by Ashfield there is a hollow the fire never touched, with living trees and grass and flowers, and on the oldest tree hung the Shield of Faith. I took it down. The fourth piece of the whole armour of God.',{place:'The unburnt grove'}); },1700); }
      world.spots.push({x:spotX,z:spotZ,r:1.3,get label(){ return haveS()?'Look':readyS()?'Take':'Look'; },who:'The oldest tree',action:()=>{ if(lift) return;
        const verse='“When thou walkest through the fire, thou shalt not be burned; neither shall the flame kindle upon thee.” — Isaiah 43:2';
        if(haveS()){ say('The oldest tree',['Only the peg in the bark now, and a pale shape where the shield hung.',verse]); return; }
        const first=!st().shieldSeen; st().shieldSeen=1; GAME.save();
        const intro='All round, the country is ash. Here the grass is green and the trees are alive, and on the oldest of them, from a peg in the bark, hangs a tall white shield with a gold cross. There is no soot on it at all.';
        if(!readyS()){ say('The oldest tree',[intro,verse,'You reach up for the strap, and your hand stops. Ashfield still burns with a fire that is not the Spirit’s.','(Come back when Ashfield’s chapel is cleansed.)'],()=>{ if(first) jw('North-west of Ashfield, in the burnt country, there is a green hollow the fire never touched. A white shield hangs on its oldest tree. It would not come down for me. Not yet.',{place:'The unburnt grove'}); }); return; }
        say('The oldest tree',[intro,verse],takeS); }});
      world.spots.push({x:cx+1.2,z:cz+1.0,r:1.2,label:'Rest',who:'The unburnt grove',action:()=>{ if(world.combat&&world.combat.foes.some(d=>d.alive&&Math.hypot(d.x-P.x,d.z-P.z)<8)){ UI.toast('⚔ Not with demons so close.',1600); return; }
        const s=S(); s.hp=s.maxHp; ENGINE.hud&&ENGINE.hud(); GAME.changed(); GAME.save(); say('The unburnt grove',['You lie back in the green grass. The smell of ash is gone here; there are birds. An hour passes; you rise mended.','“He maketh me to lie down in green pastures.” — Psalm 23:2']); }});
      if(world.landmarks) world.landmarks.push({x:cx,z:cz,r:6,name:'🌳 The unburnt grove'}); }

    // ── the Helmet of Salvation: the hall of mirrors, an old roofless court half-sunk in the fen west of Shadowmere. Five black
    //  mirrors in a half ring, and before each a helm on a pedestal, all five alike. Four are false. Until Shadowmere's chapel is
    //  cleansed (Samuel, who admired what deceived him) every mirror shows its helm; afterwards one mirror shows nothing, and the
    //  helm before it is the true one: it has no reflection, because it is no lie. ──
    { const [hx,hz]=HALL, hy=Math.min(gy(hx,hz),gy(hx-3,hz-3),gy(hx+3,hz-3),gy(hx,hz+3))-0.12, H0=group(hx,hy,hz,scene), TRUE=3;
      const readyH=()=>(S().chapels||0)>=9, haveH=()=>!!st().helm;
      const stoneC=[0x5a5e66,0x4e525a,0x666a72];
      { const fl=new THREE.Mesh(new THREE.CylinderGeometry(4.4,4.6,0.5,28),mt(0x55595f)); fl.position.y=-0.18; fl.receiveShadow=true; H0.add(fl);
        for(let i=0;i<22;i++){ const a=i/22*Math.PI*2; if(Math.sin(a)>0.55) continue; const h=0.3+hsh(i,4)*0.9, b=B(0.9,h,0.4,stoneC[i%3],Math.cos(a)*4.5,0,Math.sin(a)*4.5,H0); b.rotation.y=-a+Math.PI/2; b.castShadow=true; } }   // the low broken wall, open to the south
      const helmM={w:M.white(),g:M.gold()};
      function helm(par,refl){ const g=corinth({refl}); par.add(g); return g; }
      const N=5, pads=[];
      for(let i=0;i<N;i++){ const a=Math.PI+0.35+i/(N-1)*(Math.PI-0.7), mx=Math.cos(a)*3.3, mz=Math.sin(a)*3.3, rot=Math.atan2(-mx,-mz);
        const mg=group(mx,0,mz,H0); mg.rotation.y=rot;                       // the mirror faces the middle of the court (+z is toward it)
        [[0,1.35,-0.95,1.2,2.7,0.12],[-0.62,1.35,-0.45,0.12,2.7,1.0],[0.62,1.35,-0.45,0.12,2.7,1.0],[0,2.72,-0.45,1.36,0.14,1.0],[0,0.05,-0.45,1.36,0.1,1.0]].forEach(([x,y,z,w2,h2,d2],k)=>{ const b=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),mt(k?0x3e424a:0x1c1e24)); b.position.set(x,y,z); b.castShadow=true; mg.add(b); });   // its frame, deep like a cabinet: the reflection lives inside
        const glass=new THREE.Mesh(new THREE.PlaneGeometry(1.12,2.56),new THREE.MeshPhongMaterial({color:0x182028,shininess:140,specular:0x8899aa,transparent:true,opacity:0.28,depthWrite:false})); glass.position.set(0,1.38,0.06); mg.add(glass);
        const pg=group(0,0,1.15,mg); Cy(0.2,0.24,0.95,8,0x6a6e76,0,0,0,pg); B(0.5,0.06,0.5,0x7a7e86,0,0.95,0,pg);
        const real=helm(pg,false); real.position.y=1.01;   // faces you as you stand before it (its face toward the middle)
        const ref=helm(mg,true); ref.position.set(0,1.5,-0.7); ref.scale.set(1.35,1.35,-1.35);   /* the mirror shows it high and larger than life — the lie flatters */ const rl=new THREE.PointLight(0xbfd0ff,0.35,1.6,2); rl.position.set(0,1.5,-0.5); mg.add(rl);   // its reflection, as far behind the glass as the helm is before it
        const v=new THREE.Vector3(0,0,1.65).applyAxisAngle(new THREE.Vector3(0,1,0),rot); pads.push({i,real,ref,x:hx+mx+v.x,z:hz+mz+v.z,gone:0}); }
      const hL=new THREE.PointLight(0xcfd8ff,0.6,9,1.4); hL.position.set(hx,hy+3,hz); scene.add(hL);
      let halo=null;
      world.anim.push(t=>{ const S0=readyH(); pads.forEach(p=>{ const isTrue=p.i===TRUE; p.real.visible=!haveH()&&!(p.gone>performance.now()/1000); p.ref.visible=p.real.visible&&!(isTrue&&S0); p.real.position.y=1.01+0.015*Math.sin(t*1.3+p.i); p.ref.position.y=1.5+0.015*Math.sin(t*1.3+p.i); }); });
      const lies=['Its weight is gone from your hands like breath off a glass. It was never there. Somewhere a voice you almost admire says: “You see? Nothing is what it seems. Trust nothing.”',
        'It goes to smoke as you lift it. A pleasant voice: “Why should the true one be different from the others? They are all so beautiful.”',
        'Your fingers close on nothing. A soft voice: “You are clever. Clever men do not need saving.”',
        'It is gone. A low voice: “Look at it a little longer. Look at me a little longer.”'];
      function takeH(p){ const P=ENGINE.P; if(ENGINE.K.sheathe) ENGINE.K.sheathe(); P.face=Math.atan2(p.real.getWorldPosition(new THREE.Vector3()).x-P.x,p.real.getWorldPosition(new THREE.Vector3()).z-P.z); ENGINE.hold(1.6);
        setTimeout(()=>{ const s=S(); st().helm=1; s.ownedGear=s.ownedGear||{}; s.ownedGear.helm_salv=true; if(s.equip&&s.equip.helm!=='helm_salv') GAME.wear('helm_salv'); GAME.recalc&&GAME.recalc(); GAME.changed(); GAME.save();
          if(typeof SFX!=='undefined') try{ SFX.play('levelUp'); }catch(e){}
          say('✨ The Helmet of Salvation',['It is real: cool and heavy, the gold warm under the light, and across the brow one word cut in the old letters: ΣΩΤΗΡΙΑ — salvation. When you look up from it, the four other helms are gone, and the mirrors are only black glass.',
            '⛑ Helmet of Salvation — +7 defence, +10 health.',
            '“But let us, who are of the day, be sober, putting on the breastplate of faith and love; and for an helmet, the hope of salvation.” — 1 Thessalonians 5:8']);
          jw('In the hall of mirrors west of Shadowmere there were five helms, all alike, and four were lies. The true one had no reflection. I took it. The Helmet of Salvation, the fifth piece of the whole armour of God.',{place:'The hall of mirrors'}); },1600); }
      pads.forEach(p=>world.spots.push({x:p.x,z:p.z,r:0.6,get label(){ return haveH()?'Look':readyH()?'Take':'Look'; },who:'A helm before a mirror',action:()=>{
        if(haveH()){ say('The hall of mirrors',['Black glass, and your own shape in it, and nothing else.','“For now we see through a glass, darkly; but then face to face.” — 1 Corinthians 13:12']); return; }
        const first=!st().helmSeen; st().helmSeen=1; GAME.save();
        if(!readyH()){ say('The hall of mirrors',['Five black mirrors, and before each a helm of the old Greek kind, all of gold, a tall white crest on it — all five alike. In every mirror its helm shines back at you.','One of them must be real. You look from one to the next until your eyes ache, and every one of them is beautiful, and you cannot tell.','(Come back when Shadowmere’s chapel is cleansed.)'],()=>{ if(first) jw('West of Shadowmere there is a court of black mirrors with five white helms, all alike. I could not tell which was real. Not yet.',{place:'The hall of mirrors'}); }); return; }
        if(p.gone>performance.now()/1000) return;
        if(p.i!==TRUE){ p.gone=performance.now()/1000+10; say('The hall of mirrors',[lies[(p.i+(p.i>TRUE?-1:0))%lies.length],'(It will be back in a moment. Look again at the mirrors.)']); return; }
        say('The hall of mirrors',['This helm’s mirror is empty. The black glass shows the court behind you, and you, and nothing on the pedestal at all.','“The helmet of salvation” — Ephesians 6:17. It has no reflection because it is no lie.'],()=>takeH(p)); }}));
      world.spots.push({x:hx,z:hz+3.2,r:1.2,label:'Read',who:'A stone in the court',action:()=>say('A stone in the court',['Cut into the threshold stone: “Be sober, be vigilant; because your adversary the devil, as a roaring lion, walketh about, seeking whom he may devour.” — 1 Peter 5:8'])});
      if(world.landmarks) world.landmarks.push({x:hx,z:hz,r:6,name:'🪞 The hall of mirrors'}); }

    // ── the Belt of Truth: the highest court of the old kingdom at Hellgate, before the keep. Ten lamps stand round a stone, one for
    //  each of the ten truths the generals were given to keep; a lamp burns for every chapel cleansed. When all ten burn, the belt
    //  on the stone is yours — the last piece, the one the others are girded with (Ephesians 6:14). ──
    { const [bx,bz]=BELT, by=gy(bx,bz), C0=group(bx,0,bz,scene), haveT=()=>!!st().belt, nLit=()=>Math.min(10,S().chapels||0), readyT=()=>nLit()>=10;
      const KT=SYS.TOWN_DATA.map(t=>[t.general.replace(/^General /,''),t.name,t.truth,t.trust]);
      const KEEP0=[['Aiden','Hearthvale','Scripture'],['Miriam','Ironhold','God himself'],['Caleb','Saltmere','the image of God in man'],['Deborah','Thornwood','sin, and where it lives'],['Josiah','Dusthaven','Christ'],
                  ['Lydia','Crystalpeak','the pardon given'],['Gideon','Ashfield','the Spirit'],['Ruth','Stormgate','the Church'],['Samuel','Shadowmere','the enemy, and his lies'],['Michael','Hellgate','the last things, and the hope']], KEEP=KT.every(k=>k[3])?KT:KEEP0;
      const charges=()=>KEEP.map(k=>`🕯 ${k[0]} of ${k[1]} kept ${k[2]}: “${k[3]||''}”`);
      // the stone in the middle, and on it the belt upright on a little stand: white-gold links, a clasp like a closed book
      B(1.0,0.7,0.8,0x8a8478,0,by-0.05,0,C0); B(1.12,0.07,0.92,0x9a948a,0,by+0.65,0,C0);
      const bt=group(0,by+0.72,0,C0); Cy(0.025,0.03,0.18,6,0x6a5a44,0,0,0,bt);
      const ring=group(0,0.42,0,bt), wM=M.white(), gM=M.gold();
      { const band=new THREE.Mesh(new THREE.TorusGeometry(0.24,0.03,6,48),wM); band.scale.z=0.45; ring.add(band); [-1,1].forEach(sd=>{ const ed=new THREE.Mesh(new THREE.TorusGeometry(0.24,0.006,4,48),gM); ed.position.z=sd*0.014; ring.add(ed); }); }   // a band of white-gold, its edges gold
      for(let i=0;i<14;i++){ const a=i/14*Math.PI*2; if(Math.abs(Math.sin(a/2))<0.14) continue; const l=new THREE.Mesh(new THREE.BoxGeometry(0.04,0.05,0.03),gM); l.position.set(Math.sin(a)*0.24,-Math.cos(a)*0.24,0); l.rotation.z=a; ring.add(l); }   // gold plaques along it
      const clasp=group(0,-0.24,0.0,ring); B(0.14,0.1,0.05,gM,0,-0.05,0,clasp); B(0.12,0.08,0.056,wM,0,-0.04,0,clasp); B(0.02,0.1,0.058,gM,-0.06,-0.05,0,clasp);   // the book: gold covers, white leaves, its spine
      { const gw=greek('ΑΛΗΘΕΙΑ',0.13,0.03,{ink:'#5a3a08',edge:'rgba(255,240,180,0.9)'}); gw.position.set(0.005,-0.0,0.031); clasp.add(gw); }   // truth, on the cover
      const bG=new THREE.Mesh(new THREE.SphereGeometry(0.42,12,10),new THREE.MeshBasicMaterial({color:0xfff2cc,transparent:true,opacity:0.1,depthWrite:false,blending:THREE.AdditiveBlending})); bG.position.y=0.42; bt.add(bG);
      // the ten lamps, round the stone
      const lamps=KEEP.map((k,i)=>{ const a=Math.PI/2+i/10*Math.PI*2, lx=Math.cos(a)*4.3, lz=Math.sin(a)*1.55, y=gy(bx+lx,bz+lz), g=group(lx,y,lz,C0);
        B(0.26,0.9,0.26,0x7e786c,0,0,0,g); B(0.36,0.08,0.36,0x8e887c,0,0.9,0,g); const fl=Sp(0.07,0x3a3226,0,1.05,0,g,8,6); fl.scale.y=1.4;
        const halo=new THREE.Mesh(new THREE.SphereGeometry(0.28,10,8),new THREE.MeshBasicMaterial({color:0xffc860,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending})); halo.position.y=1.05; g.add(halo);
        return {fl,halo,on:false,t:0}; });
      const tL=new THREE.PointLight(0xffe0a0,0,10,1.5); tL.position.set(bx,by+2.4,bz); scene.add(tL);
      let seq=null, take=0, t3=null;
      world.anim.push(t=>{ if(ENGINE.level===world&&readyT()&&!seq&&!lamps.every(l=>l.on)&&Math.hypot(P.x-bx,P.z-bz)<7) seq={t0:t};   // when all ten are kept, the lamps catch one after another as you come up
        const n=nLit(); lamps.forEach((l,i)=>{ const want=seq?(t-seq.t0>i*0.9):(i<n&&!readyT())||(readyT()&&haveT()); if(want&&!l.on){ l.on=true; l.fl.material=glow(0xffd070); if(seq&&ENGINE.level===world) UI.toast(`🕯 ${KEEP[i][0]}’s lamp: “${KEEP[i][3]||KEEP[i][2]}”`,1100); }
          if(l.on){ l.halo.material.opacity=0.3+0.08*Math.sin(t*7+i); l.fl.scale.y=1.4+0.2*Math.sin(t*11+i); } });
        const all=lamps.every(l=>l.on); tL.intensity=all?0.9:0.15*lamps.filter(l=>l.on).length/10; bt.visible=!haveT()||take>0; bG.material.opacity=all?0.14+0.05*Math.sin(t*2):0.05;
        if(take>0){ if(t3===null) t3=t; ring.position.y=0.42+Math.min(1,(t-t3)/1.6)*0.5; } else { t3=null; ring.position.y=0.42+0.01*Math.sin(t*1.4); } });
      const [ex,ez]=[bx,bz+1.05];
      function takeT(){ const P=ENGINE.P; P.x=ex; P.z=ez; P.face=Math.PI; if(ENGINE.K.sheathe) ENGINE.K.sheathe(); ENGINE.hold(1.8); take=1;
        setTimeout(()=>{ const s=S(); st().belt=1; s.ownedGear=s.ownedGear||{}; s.ownedGear.belt_truth=true; if(s.equip&&s.equip.belt!=='belt_truth') GAME.wear('belt_truth'); GAME.recalc&&GAME.recalc(); GAME.changed(); GAME.save(); take=0;
          if(typeof SFX!=='undefined') try{ SFX.play('levelUp'); }catch(e){}
          const six=SYS.AOG_SET.every(id=>s.ownedGear[id]);
          say('✨ The Belt of Truth',['You gird it on. It is light, and it holds everything else in its place: the plate over your heart, the sword at your side.',
            '🎗 Belt of Truth — +5 defence, +10 health.'+(six?' All six pieces are yours: wear them together and stand firm.':''),
            '“Stand therefore, having your loins girt about with truth, and having on the breastplate of righteousness.” — Ephesians 6:14']);
          jw('In the highest court of the old kingdom at Hellgate ten lamps burn now, one for each truth the generals kept, and in the middle of them I found the Belt of Truth.'+(six?' The whole armour of God is mine.':' The sixth piece of the whole armour of God.'),{place:'The court of the ten lamps'}); },1700); }
      world.spots.push({x:ex,z:ez,r:1.1,get label(){ return haveT()?'Look':readyT()?'Take':'Look'; },who:'The court of the ten lamps',action:()=>{ if(take) return;
        const verse='“Thy word is truth.” — John 17:17';
        if(haveT()){ say('The court of the ten lamps',['All ten lamps burn. The stone where the belt lay is bare, and warm. Under each lamp, cut in the post, the charge its keeper gave:',...charges(),verse]); return; }
        const first=!st().beltSeen; st().beltSeen=1; GAME.save(); const n=nLit();
        const intro='Ten lamps stand round a stone in the highest court of the old kingdom, each with a name cut in its post: Aiden, Miriam, Caleb, Deborah, Josiah, Lydia, Gideon, Ruth, Samuel, Michael. On the stone, upright on a little stand, a belt of white-gold links, its clasp shaped like a closed book.';
        if(!readyT()){ say('The court of the ten lamps',[intro,`${n} of the ten lamps burn${n===1?'s':''}: one for every truth restored.`,...charges().slice(0,n),'You reach for the belt, and it is like reaching for something not yet finished. (It waits for all ten truths to be kept again.)'],()=>{ if(first) jw('At the top of Hellgate, in a court before the old keep, ten lamps stand round a stone with a belt on it. Some of the lamps burn. The belt would not come to me. Not yet.',{place:'The court of the ten lamps'}); }); return; }
        say('The court of the ten lamps',[intro,'All ten lamps burn now, every truth kept. Under each one, cut in the post, its keeper’s charge:',...charges(),verse],takeT); }});
      if(world.landmarks) world.landmarks.push({x:bx,z:bz,r:5,name:'🕯 The court of the ten lamps'}); }
    return {stones:STONES,way:WAY};
  }

  // ── on the knight: a gold wing at each heel, and where he walks in them the light stays behind a moment ──
  const glory=()=>{ const s=typeof GAME!=='undefined'&&GAME.S; return !!(s&&s.livery==='glory'); };   // V350: the Armour of God livery wears all six pieces' looks
  const wearing=()=>{ const s=typeof GAME!=='undefined'&&GAME.S; return !!(s&&s.equip&&s.equip.legs==='shoes_peace')||glory(); };
  const hidH=new Set(), isAog=o=>{ for(let q=o;q;q=q.parent) if(q.userData&&q.userData.aogHelm) return true; return false; };
  let wingP=null, wingPK=null, claspE=null, claspK=null, haloE=null, haloK=null, sunE=null, sunK=null, wings=null, wingK=null; const prints=[], _wv=new THREE.Vector3(); let lastX=null, lastZ=null, acc=0, side=1, lastT=0, lastLv=null;
  const printG=()=>{ const s=new THREE.Shape(); s.absellipse(0,0,0.034,0.07,0,Math.PI*2); return new THREE.ShapeGeometry(s,10); };
  function tick(now){ requestAnimationFrame(tick); if(typeof ENGINE==='undefined'||!ENGINE.K||!ENGINE.level) return; const K=ENGINE.K, on=wearing(), t=now/1000, dt=Math.min(0.1,lastT?t-lastT:0.016); lastT=t;
    // the wings: at each heel, following the skinned foot (its bone, foot_l / foot_r), turned with the way he faces
    const L0=ENGINE.level; if(!wings||!wings[0].parent||wings[0].parent!==L0.scene||wingK!==K||(!wings[0].b&&((wings.tries=(wings.tries||0)+1)%60===0))){ if(wings) wings.forEach(w=>w.g.parent&&w.g.parent.remove(w.g)); const mw=M.wing(), bones={};
      K.traverse(o=>{ if(o.isBone&&(o.name==='foot_l'||o.name==='foot_r')) bones[o.name]=o; });
      wings=[['foot_l',1],['foot_r',-1]].map(([n,sd])=>{ const g=new THREE.Group(), f=wingFan(sd,mw); f.scale.setScalar(0.65); g.add(f); if(L0.scene) L0.scene.add(g); return {g,sd,b:bones[n],get parent(){ return g.parent; }}; }); wingK=K; }
    if(wings){ const f=ENGINE.P.face||0, fx=Math.sin(f), fz=Math.cos(f), sxv=Math.cos(f), szv=-Math.sin(f);
      wings.forEach((w,i)=>{ const show=on&&!K.bare&&!!w.b&&K.visible!==false; w.g.visible=show; if(!show) return; w.b.getWorldPosition(_wv);
        w.g.position.set(_wv.x-fx*0.028+sxv*w.sd*0.03,_wv.y+0.012,_wv.z-fz*0.028+szv*w.sd*0.03); w.g.rotation.set(0,f,0);
        w.g.children[0].children.forEach((q,k)=>{ q.rotation.x=-0.35-k*0.32+Math.sin(t*3+i)*0.06; }); }); }
    // the footprints of light
    const L=ENGINE.level, P=ENGINE.P; if(L!==lastLv){ prints.forEach(p=>{ p.parent&&p.parent.remove(p); p.userData.life=0; }); lastLv=L; lastX=null; }
    if(on&&L.scene&&!(L.mounted&&L.mounted())&&!K.swimming){ if(lastX!==null){ const d=Math.hypot(P.x-lastX,P.z-lastZ); if(d<1.5) acc+=d; }
      lastX=P.x; lastZ=P.z;
      if(acc>0.3){ acc=0; side=-side; let p=prints.find(q=>q.userData.life<=0); if(!p&&prints.length<18){ p=new THREE.Mesh(printG(),new THREE.MeshBasicMaterial({color:0xfff0a8,transparent:true,opacity:0,depthWrite:false,fog:false})); p.rotation.x=-Math.PI/2; prints.push(p); }
        if(p){ const f=P.face||0, ox=Math.cos(f)*0.045*side, oz=-Math.sin(f)*0.045*side; p.position.set(P.x+ox,(L.ground?L.ground(P.x+ox,P.z+oz):(P.y||0))+0.05,P.z+oz); p.rotation.z=f; p.userData.life=1; if(p.parent!==L.scene) L.scene.add(p); } } }
    // the Corinthian helm itself on his head while the Helmet of Salvation is worn: his own helm and its plume are set aside for it
    { const onH=(!!(GAME.S.equip&&GAME.S.equip.helm==='helm_salv')||glory())&&!K.bare; if(K.rig&&K.rig.head&&(haloK!==K||!haloE||haloE.parent!==K.rig.head)){ if(haloE&&haloE.parent) haloE.parent.remove(haloE);
        haloE=corinth({});
        haloE.scale.setScalar(0.93); haloE.position.set(0,-0.17,0.006); haloE.userData.aogHelm=true; K.rig.head.add(haloE); haloK=K; hidH.clear(); }
      if(haloE){ haloE.visible=onH; const hide=o=>{ if(o!==haloE&&o.userData&&/^(helm|plume|cowl)$/.test(o.userData.armor||'')&&o.parent&&!(o.parent.userData&&o.parent.userData.armor)){ if(onH){ if(o.visible){ o.visible=false; hidH.add(o); } } else if(hidH.has(o)){ o.visible=true; hidH.delete(o); } } };
        if(onH||hidH.size){ K.rig.head.children.forEach(hide); const pl=K.rig.plume; if(pl){ if(onH&&pl.visible){ pl.visible=false; hidH.add(pl); } else if(!onH&&hidH.has(pl)){ pl.visible=true; hidH.delete(pl); } }
          K.rig.head.traverse(o=>{ if(o.isMesh&&!o.userData.armor&&/^(helm2|gold2|helm|visor|gold)$/.test(o.userData.part||'')&&!isAog(o)){ if(onH&&o.visible){ o.visible=false; hidH.add(o); } else if(!onH&&hidH.has(o)){ o.visible=true; hidH.delete(o); } } }); } } }
    // a little gold book-clasp at his waist while the Belt of Truth is worn
    { const onT=(!!(GAME.S.equip&&GAME.S.equip.belt==='belt_truth')||glory())&&!K.bare; if(K.rig&&K.rig.torso&&(claspK!==K||!claspE||claspE.parent!==K.rig.torso)){ if(claspE&&claspE.parent) claspE.parent.remove(claspE); claspE=new THREE.Group(); const gM=M.gold(), wM=M.white();
        const c1=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.055,0.02),gM); claspE.add(c1); const c2=new THREE.Mesh(new THREE.BoxGeometry(0.065,0.045,0.024),wM); claspE.add(c2); claspE.position.set(0,0.065,0.235); K.rig.torso.add(claspE); claspK=K; }
      if(claspE) claspE.visible=onT; }
    // V351: the Armour of God's pauldrons are winged — a fan of gold feathers rising from each shoulder, swept back
    { const onW=glory()&&!K.bare; if(K.rig&&K.rig.AL&&K.rig.AR&&K.rig.AL.sh&&(wingPK!==K||!wingP||!wingP[0].parent)){ if(wingP) wingP.forEach(w=>w.parent&&w.parent.remove(w)); const gM=M.gold();
        const fs=new THREE.Shape(); fs.moveTo(0,0); fs.quadraticCurveTo(0.05,0.08,0.035,0.24); fs.quadraticCurveTo(0.02,0.3,0.0,0.32); fs.quadraticCurveTo(-0.025,0.22,-0.03,0.1); fs.quadraticCurveTo(-0.025,0.03,0,0);   // a long primary feather
        const fg=new THREE.ExtrudeGeometry(fs,{depth:0.012,bevelEnabled:true,bevelSize:0.004,bevelThickness:0.004,bevelSegments:1}); fg.translate(0,0,-0.006);
        wingP=[K.rig.AL,K.rig.AR].map(A=>{ const sd=Math.sign(A.sh.position.x)||1, g=new THREE.Group();
          // two rows of feathers fanned out from the top of the pauldron, sweeping up and back like a raised wing, the longest outermost
          [[5,1.0,0.0,0.0],[4,0.7,0.02,-0.02]].forEach(([n,sc,dy,dz],row)=>{ for(let k=0;k<n;k++){ const f=new THREE.Mesh(fg,gM); const pv=new THREE.Group(); pv.add(f);
              const u=k/(n-1); f.scale.setScalar(sc*(0.75+0.45*u)); pv.rotation.set(-0.35-0.25*u, 0, -sd*(0.35+1.0*u)); pv.position.set(sd*(0.02+0.03*u),dy,dz-0.02*u); g.add(pv); } });
          g.position.set(sd*0.08,0.06,-0.02); A.sh.add(g); return g; }); wingPK=K; }
      if(wingP) wingP.forEach(w=>w.visible=onW); }
    // the sunburst over his heart, while the Breastplate of Righteousness is worn (on the torso joint, out in front of whatever he wears there)
    { const onB=(!!(GAME.S.equip&&GAME.S.equip.body==='breast_right')||glory())&&!K.bare; if(K.rig&&K.rig.torso&&(sunK!==K||!sunE||sunE.parent!==K.rig.torso)){ if(sunE&&sunE.parent) sunE.parent.remove(sunE); sunE=new THREE.Group(); const sm=new THREE.MeshBasicMaterial({color:0xffe08a});
        const bx=(w,h,x,y)=>{ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.01),sm); m.position.set(x,y,0); sunE.add(m); }; bx(0.03,0.16,0,-0.01); bx(0.11,0.03,0,0.03);
        for(let i=0;i<12;i++){ const a=i/12*Math.PI*2, r=new THREE.Mesh(new THREE.BoxGeometry(0.01,0.045,0.008),sm); r.position.set(Math.sin(a)*0.09,0.03+Math.cos(a)*0.09,-0.003); r.rotation.z=-a; sunE.add(r); }
        const hg=new THREE.Mesh(new THREE.CircleGeometry(0.13,16),new THREE.MeshBasicMaterial({color:0xfff2c8,transparent:true,opacity:0.25,depthWrite:false,blending:THREE.AdditiveBlending})); hg.position.set(0,0.03,-0.005); sunE.add(hg);
        sunE.position.set(0,0.37,0.215); K.rig.torso.add(sunE); sunK=K; }
      if(sunE){ sunE.visible=onB; if(onB) sunE.children[sunE.children.length-1].material.opacity=0.2+0.08*Math.sin(t*2); } }
    prints.forEach(p=>{ if(p.userData.life>0){ p.userData.life-=dt/2.2; p.material.opacity=Math.min(1,p.userData.life*1.4)*0.85; if(p.userData.life<=0&&p.parent) p.parent.remove(p); } }); }
  if(typeof requestAnimationFrame!=='undefined') requestAnimationFrame(tick);
  return {attach, STONES, WAY, shoe, greek, dbg:()=>({wings:!!wings&&wings.map(w=>w.g.visible&&!!w.b), prints:prints.filter(p=>p.userData.life>0).length, made:prints.length})};
})();
