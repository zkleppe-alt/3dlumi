// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  ASHFIELD (V388) — the town that burned. Zak's choices: walk the ruins; and once its chapel is cleansed (not before),
//  the rebuilding starts and the fields come alive.
//   · Always: the old bell tower, a burnt shell standing over the old quarter, with a stone stair round its outside up to
//     its broken top and a lookout; and the cooper's neighbour's ruin, whose west wall you can climb by a fallen beam and
//     cross to the tower's stair by another.
//   · After the chapel (GAME.S.chapels > 6): builders at work — a house going up by the square that is finished, stage by
//     stage, over the days after (GAME.S.afBuild = the day it began), a treadwheel crane, the saw-pit and the timber;
//     the ash fields golden with grain and poppies, reapers in them, a windmill turning and a granary.
//   Before the chapel the timber, the frame, the scaffold and the saw-pit are not there yet: the town is waiting.
//  ASHFIELD.decor(d) (world.js's decor chain) · ASHFIELD.attach(world,WD) (cities/luminar.js)
// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const ASHFIELD=(function(){
  const done=()=>{ try{ return (GAME.S.chapels||0)>6; }catch(e){ return false; } };
  const day=()=>{ try{ return GAME.S.day||1; }catch(e){ return 1; } };
  // the decor the rebuilding brings, kept back until the chapel is cleansed; and the ruin rebuilt here so it can be climbed
  const POST={'500,500':'scaffold','504,496':'timber','507,500':'timber','494,503':'logpile','503,504':'sawpit'}, GONE={'496,500':'frame','463,475':'ruin'};
  const REG=[];
  function decor(d){ const k=d.x+','+d.y;
    if(GONE[k]===d.kind) return ()=>{};
    if(POST[k]===d.kind) return (dd,g,an)=>{ DECOR_KINDS[d.kind](dd,g,an); g.userData.afPost=1; g.visible=done(); REG.push(g); };
    return null; }
  const M={}; const mat=c=>M[c]||(M[c]=(typeof PKIT!=='undefined'&&PKIT.mat)?PKIT.mat(c):new THREE.MeshLambertMaterial({color:c}));
  function box(par,w,h,d,c,x,y,z,ry){ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c)); m.position.set(x,y+h/2,z); if(ry) m.rotation.y=ry; m.castShadow=m.receiveShadow=true; par.add(m); return m; }
  function cyl(par,r1,r2,h,c,x,y,z,s){ const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,s||8),mat(c)); m.position.set(x,y+h/2,z); m.castShadow=m.receiveShadow=true; par.add(m); return m; }
  const hs=(a,b)=>{ const x=Math.sin(a*127.1+b*311.7)*43758.5453; return x-Math.floor(x); };
  const STONE=[0x5e5853,0x544e4a,0x67605a], DARK=[0x37322f,0x302c29,0x3c3733], SOOT=0x2e2a28, CHAR=0x2a221c, BEAM=0x3a2c22;
  // a ragged wall from (x0,z0) to (x1,z1), t thick, standing h(u) high — coursed stone, sooted toward its broken top
  function wall(par,x0,z0,x1,z1,t,hf,y0){ const L=Math.hypot(x1-x0,z1-z0), n=Math.max(2,Math.round(L/0.42)), ry=Math.atan2(x1-x0,z1-z0)+Math.PI/2;
    for(let i=0;i<n;i++){ const u=(i+0.5)/n, x=x0+(x1-x0)*u, z=z0+(z1-z0)*u, h=hf(u,i), w=L/n+0.02;
      for(let c=0,y=0;y<h-0.01;c++){ const ch=Math.min(0.42,h-y), sooty=y>h-0.9; box(par,w,ch,t,sooty?SOOT:STONE[(i+c)%3],x,y0+y,z,ry); y+=ch; } } }
  function attach(world,WD){ if(!world||!world.scene||world.ashfield||world.id!=='world') return; if(!(WD.buildings||[]).some(b=>b.id==='af_chapel')) return;
    const scene=world.scene, G0=world.ground, root=new THREE.Group(); root.name='ashfield'; scene.add(root); world.ashfield={};
    const SURF=[], RAMP=[], OBU=[], OBG=[], LAD=[];
    const ramp=(a,b,w,ya,yb,extra)=>{ const r=Object.assign({a,b,w,ya,yb},extra||{}); ROOFWALK.prep(r); RAMP.push(r); return r; };
    // ── the old bell tower: tiles 457..459 × 477..479; its door to the west, toward the road ──
    const TX0=457, TZ0=477, TX1=460, TZ1=480, tcx=(TX0+TX1)/2, tcz=(TZ0+TZ1)/2;
    const gb=Math.min(G0(TX0,TZ0),G0(TX1,TZ0),G0(TX0,TZ1),G0(TX1,TZ1),G0(tcx,tcz))-0.05, TOP=6.0, T=0.42, tw=new THREE.Group(); root.add(tw);
    box(tw,TX1-TX0+0.3,0.3,TZ1-TZ0+0.3,0x4a4440,tcx,gb-0.1,tcz);   // the footing
    const crown=(u,i,base)=>base+(hs(i,base)*0.9-0.3)+(u<0.15||u>0.85?0.6:0);   // corners stand highest
    wall(tw,TX0,TZ0+T/2,TX1,TZ0+T/2,T,(u,i)=>u<0.34?TOP-0.16:Math.min(7.4,crown(u,i,TOP+0.5)),gb);   // north (broken down to the floor at its west end: the way in from the stair)
    wall(tw,TX1-T/2,TZ0,TX1-T/2,TZ1,T,(u,i)=>Math.min(7.4,crown(u,i,TOP+0.4)),gb);                 // east
    wall(tw,TX0,TZ1-T/2,TX1,TZ1-T/2,T,(u,i)=>Math.min(7.4,crown(u,i,TOP+0.6)),gb);                 // south
    wall(tw,TX0+T/2,TZ0,TX0+T/2,tcz-0.55,T,(u,i)=>Math.min(7.4,crown(u,i,TOP+0.3)),gb);            // west, either side of the door
    wall(tw,TX0+T/2,tcz+0.55,TX0+T/2,TZ1,T,(u,i)=>Math.min(7.4,crown(u,i,TOP+0.5)),gb);
    box(tw,T+0.04,TOP-2.6,1.14,STONE[1],TX0+T/2,gb+2.6,tcz);                                     // over the door
    const lin=box(tw,T+0.1,0.16,1.4,CHAR,TX0+T/2,gb+2.45,tcz);                                    // its charred lintel
    // the belfry floor up top (burnt boards, one corner fallen through), and the bell's cracked yoke over it
    box(tw,TX1-TX0-T*2,0.14,TZ1-TZ0-T*2,0x4a3a2c,tcx,gb+TOP-0.14,tcz);
    box(tw,0.18,0.18,TZ1-TZ0-T*2+0.3,CHAR,tcx,gb+TOP+1.1,tcz).rotation.x=0.12;
    // the bell itself fell in the fire: it lies cracked at the tower's foot
    { const bell=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.55,0.75,14,1,true),mat(0x6a5a3a)); bell.material=bell.material.clone(); bell.material.side=THREE.DoubleSide; bell.rotation.z=1.25; bell.rotation.y=0.6; bell.position.set(TX0-0.9,gb+0.35,TZ1-0.4); bell.castShadow=true; tw.add(bell); }
    // the stair round the outside: up the south face west to east, the east face south to north, the north face east to west
    const SW=0.95, steps=(a,b,ya,yb,side)=>{ const n=Math.max(4,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/0.32)); for(let i=0;i<n;i++){ const u=(i+0.5)/n, x=a[0]+(b[0]-a[0])*u, z=a[1]+(b[1]-a[1])*u, y=ya+(yb-ya)*(i+1)/n;
        box(tw,Math.abs(b[0]-a[0])>0.1?Math.hypot(b[0]-a[0],b[1]-a[1])/n+0.02:SW,y-gb+0.02,Math.abs(b[0]-a[0])>0.1?SW:Math.hypot(b[0]-a[0],b[1]-a[1])/n+0.02,DARK[i%3],x,gb-0.02,z); } };
    const S1a=[TX0-0.2,TZ1+SW/2], S1b=[TX1+0.1,TZ1+SW/2], S2a=[TX1+SW/2,TZ1+0.05], S2b=[TX1+SW/2,TZ0-0.05], S3a=[TX1+0.05,TZ0-SW/2], S3b=[TX0+0.6,TZ0-SW/2];
    const y1=gb+2.0, y2=gb+4.0, y3=TOP+gb-0.1;
    steps(S1a,S1b,G0(S1a[0],S1a[1]),y1); ramp(S1a,[TX1+0.3,S1b[1]],SW,G0(S1a[0],S1a[1]),y1,{ground:true});
    box(tw,SW,y1-gb,SW+0.1,DARK[0],TX1+SW/2,gb,TZ1+SW/2); SURF.push({x0:TX1-0.3,z0:TZ1-0.1,x1:TX1+SW,z1:TZ1+SW,h:y1});           // the south-east landing
    steps(S2a,S2b,y1,y2); ramp([S2a[0],TZ1+0.3],[S2b[0],TZ0-0.3],SW,y1,y2);
    box(tw,SW,y2-gb,SW+0.1,DARK[1],TX1+SW/2,gb,TZ0-SW/2); SURF.push({x0:TX1,z0:TZ0-SW,x1:TX1+SW,z1:TZ0+0.1,h:y2});           // the north-east landing
    steps(S3a,S3b,y2,y3); ramp([TX1+0.4,S3a[1]],[TX0+0.2,S3b[1]],SW,y2,y3);
    box(tw,1.0,y3-gb,SW+0.1,DARK[2],TX0+0.1,gb,TZ0-SW/2); SURF.push({x0:TX0-0.4,z0:TZ0-SW,x1:TX0+1.0,z1:TZ0+0.45,h:y3});       // the north-west landing, at the wall's broken gap
    SURF.push({x0:TX0+0.1,z0:TZ0-0.45,x1:TX1-T,z1:TZ1-T,h:gb+TOP});                                                             // the belfry floor
    // the knight steps in over the broken north wall at its west end; elsewhere its stumps stand round him
    OBU.push({x0:TX0+1.0,z0:TZ0-0.05,x1:TX1,z1:TZ0+T,y0:gb+TOP-0.3,y1:gb+TOP+1.6},{x0:TX1-T,z0:TZ0,x1:TX1,z1:TZ1,y0:gb+TOP-0.3,y1:gb+TOP+1.6},{x0:TX0,z0:TZ1-T,x1:TX1,z1:TZ1,y0:gb+TOP-0.3,y1:gb+TOP+1.6},{x0:TX0,z0:TZ0+0.9,x1:TX0+T,z1:TZ1,y0:gb+TOP-0.3,y1:gb+TOP+1.6});
    // the tower's walls on the ground, but its door open
    OBG.push({x0:TX0,z0:TZ0,x1:TX1,z1:TZ0+T},{x0:TX1-T,z0:TZ0,x1:TX1,z1:TZ1},{x0:TX0,z0:TZ1-T,x1:TX1,z1:TZ1},{x0:TX0,z0:TZ0,x1:TX0+T,z1:tcz-0.55},{x0:TX0,z0:tcz+0.55,x1:TX0+T,z1:TZ1});
    // (the flights' open sides are left to the knight's care)
    const LOOK={x:tcx+0.1,z:tcz+0.2,y:gb+TOP,face:Math.PI*0.25,name:'The old bell tower, Ashfield',
      view:'The old quarter below you: the shells of houses, chimneys standing alone in the ash, the chapel at its edge. Beyond them the new street and the square, the fields south of the road — and the road east, out of the ash, to the sea.'};
    world.spots.push({x:LOOK.x,z:LOOK.z,r:1.0,label:'Look out',who:LOOK.name,hide:()=>Math.abs(ENGINE.P.y-LOOK.y)>0.7,action:()=>{ if(typeof IMMERSE!=='undefined'&&IMMERSE.sitLook) IMMERSE.sitLook(LOOK); }});
    world.spots.push({x:TX0-1.1,z:TZ1-0.35,r:1.0,label:'Look',who:'The old bell',hide:()=>ENGINE.P.y>gb+1.2,action:()=>ENGINE.speak('The old bell',done()
      ?['It still lies where it fell, cracked across the lip. Bellfounder Tirzah has the mould for the new one ready by the square.','“The Lord is my rock, and my fortress.” — Psalm 18:2']
      :['The bell fell when the tower burned, fifteen years ago. It is cracked across the lip, and there is soot in the cracks still.','Someone has laid a sprig of rosemary on it.'])});
    // ── the neighbour's ruin (463..465 × 475..477), climbable: its west wall stands to 2.2; a fallen beam up to it, another across to the tower's stair ──
    const RX0=463, RZ0=475, RX1=466, RZ1=478, rg=Math.min(G0(RX0,RZ0),G0(RX1,RZ0),G0(RX0,RZ1),G0(RX1,RZ1))-0.05, RW=2.2, rw=new THREE.Group(); root.add(rw);
    wall(rw,RX0+0.45,RZ0,RX0+0.45,RZ1,0.9,(u,i)=>RW-0.1+hs(i,3)*0.12,rg);                    // the west wall, walkable along its top
    wall(rw,RX0+0.9,RZ0+0.3,RX1,RZ0+0.3,0.55,(u,i)=>Math.max(0.3,1.9-u*1.7+hs(i,5)*0.3),rg);    // north, breaking down eastward
    wall(rw,RX0+0.9,RZ1-0.28,RX1-0.3,RZ1-0.28,0.55,(u,i)=>Math.max(0.2,1.4-u*1.2+hs(i,7)*0.4),rg); // south
    box(rw,0.7,0.5,0.7,SOOT,RX1-0.35,rg,RZ0+0.6); cyl(rw,0.28,0.32,3.0,STONE[2],RX1-0.5,rg,RZ0+1.4,6);   // the chimney, standing alone
    for(let i=0;i<9;i++){ const x=RX0+1+hs(i,11)*2, z=RZ0+0.8+hs(i,13)*1.6; box(rw,0.3+hs(i,1)*0.4,0.12+hs(i,2)*0.2,0.3+hs(i,3)*0.3,STONE[i%3],x,rg,z,hs(i,4)*3); }   // rubble
    SURF.push({x0:RX0+0.0,z0:RZ0+0.0,x1:RX0+0.9,z1:RZ1+0.0,h:rg+RW});
    OBG.push({x0:RX0,z0:RZ0,x1:RX0+0.9,z1:RZ1},{x0:RX0+0.9,z0:RZ0+0.02,x1:RX1,z1:RZ0+0.58},{x0:RX0+0.9,z0:RZ1-0.55,x1:RX1-0.3,z1:RZ1});
    const beam=(a,b,ya,yb,w)=>{ const L=Math.hypot(b[0]-a[0],b[1]-a[1]), dy=yb-ya, m=new THREE.Mesh(new THREE.BoxGeometry(w,0.26,Math.hypot(L,dy)),mat(BEAM)); m.position.set((a[0]+b[0])/2,(ya+yb)/2-0.13,(a[1]+b[1])/2);
      m.rotation.order='YXZ'; m.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]); m.rotation.x=-Math.atan2(dy,L); m.castShadow=m.receiveShadow=true; rw.add(m);
      for(let k=1;k<5;k++){ const u=k/5, c=box(rw,w+0.02,0.04,0.06,CHAR,a[0]+(b[0]-a[0])*u,ya+dy*u-0.02,a[1]+(b[1]-a[1])*u); c.rotation.y=m.rotation.y; } return m; };
    // beam one: fallen from the east, its foot in the rubble outside, its head on the west wall
    const BA=[RX1+1.2,RZ1+0.6], BB=[RX0+0.55,RZ1-0.55]; beam(BA,BB,G0(BA[0],BA[1])+0.05,rg+RW,0.8); ramp(BA,BB,0.8,G0(BA[0],BA[1])+0.05,rg+RW,{ground:true});
    // beam two: from the wall's south end across the gap to the tower's south-east landing
    const CA=[RX0+0.45,RZ1-0.3], CB=[TX1+SW*0.6,TZ1+0.35]; beam(CA,CB,rg+RW,y1,0.8); ramp(CA,CB,0.8,rg+RW,y1);
    const RW_=ROOFWALK.attach(world,{box:[TX0-2,TZ0-2,RX1+3,RZ1+3],SURF,RAMP,OBU,OBG,LAD,key:'afUp'});
    world.ashfield.walk=RW_;
    // ════ after the chapel: the rebuilding, and the fields ════
    let post=null;
    const S=()=>GAME.S;
    function buildPost(){ if(post) return; post=new THREE.Group(); post.name='ashfield-post'; root.add(post); const folk=[], anim=[];
      const person=(look,x,z,y,who,lines,o)=>{ try{ const f=addPerson(world,scene,look,x,z,y,who,lines,Object.assign({lazy:typeof folkWake==='function'},o||{})); f.still=true; f.idle=true; folk.push(f); return f; }catch(e){ console.warn('[ashfield]',e); return null; } };
      if(!S().afBuild) S().afBuild=day();
      // ── the house going up, on the frame's plot (496..498 × 500..502), a stage a day ──
      const HX=497.5, HZ=501.5, hg=G0(HX,HZ), house=new THREE.Group(); house.position.set(HX,hg,HZ); post.add(house); let stage=-1;
      const stageNow=()=>Math.max(0,Math.min(3,day()-(S().afBuild||day())));
      function drawHouse(){ const st=stageNow(); if(st===stage) return; stage=st; while(house.children.length) house.remove(house.children[0]);
        const W2=2.7, D2=2.7, WH=1.55, OAK=0xc8a070, OAK2=0x7a5432, PL=0xf0e8d6;
        box(house,W2+0.3,0.3,D2+0.3,0x77706a,0,-0.1,0);   // the footing
        [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>box(house,0.16,WH,0.16,OAK,a*W2/2,0.2,b*D2/2)); [-1,1].forEach(a=>{ box(house,W2,0.14,0.14,OAK2,0,0.2+WH,a*D2/2); box(house,0.14,0.14,D2,OAK2,a*W2/2,0.2+WH,0); });
        if(st>=1){ const half=st===1; [[0,-D2/2,W2,0.08],[0,D2/2,W2,0.08]].forEach(([x,z,w,d],i)=>{ box(house,w-0.1,half&&i?WH*0.5:WH,d,PL,x,0.2,z); });
          box(house,0.08,half?WH*0.6:WH,D2-0.1,PL,-W2/2,0.2,0); box(house,0.08,half?WH*0.4:WH,D2-0.1,PL,W2/2,0.2,0);
          if(!half){ box(house,0.6,1.0,0.1,0x6a4a2c,0,0.2,D2/2+0.02); box(house,0.45,0.4,0.1,0x9ec8d8,-0.8,0.85,D2/2+0.02); box(house,0.45,0.4,0.1,0x9ec8d8,0.8,0.85,D2/2+0.02); } }
        // the roof: bare rafters, then half thatched, then whole
        const ry=0.2+WH, rise=1.25, slope=Math.atan2(rise,W2/2), rl=Math.hypot(rise,W2/2)+0.25;
        for(let i=0;i<=6;i++){ const z=-D2/2+D2*i/6; [-1,1].forEach(s=>{ const r=box(house,0.09,0.09,rl,OAK,s*W2/4,ry+rise/2-0.05,z); r.rotation.order='YXZ'; r.rotation.y=Math.PI/2; r.rotation.x=s*(Math.PI/2-slope); }); }
        if(st>=2){ [-1,1].forEach(s=>{ const t=box(house,rl,0.18,st===2?D2*0.55:D2+0.4,0xb08a3c,s*W2/4,ry+rise/2-0.12,st===2?-D2*0.22:0); t.rotation.z=-s*slope; }); }
        if(st>=3){ const sh=new THREE.Shape(); sh.moveTo(-W2/2,0); sh.lineTo(W2/2,0); sh.lineTo(0,rise); sh.closePath(); const gg=new THREE.ShapeGeometry(sh);
          [-1,1].forEach(z=>{ const m=new THREE.Mesh(gg,mat(PL)); m.material=m.material.clone(); m.material.side=THREE.DoubleSide; m.position.set(0,ry,z*D2/2); house.add(m); }); box(house,0.12,0.12,D2+0.4,0x7a5432,0,ry+rise-0.04,0);
          [-W2/2+0.02,W2/2-0.02].forEach(x=>{ box(house,0.1,WH,0.1,OAK2,x,0.2,-D2/2+0.9); box(house,0.1,WH,0.1,OAK2,x,0.2,D2/2-0.9); }); box(house,W2+0.04,0.1,0.1,OAK2,0,0.2+WH*0.55,D2/2+0.05); box(house,W2+0.04,0.1,0.1,OAK2,0,0.2+WH*0.55,-D2/2-0.05); }
        if(st>=3){ box(house,0.4,1.0,0.4,0x77706a,W2/2-0.5,ry+0.6,-0.6); world.ashfield.newHome=true; }
        house.traverse(o=>{ if(o.isMesh) o.castShadow=o.receiveShadow=true; }); }
      drawHouse();
      // ── the treadwheel crane beside it, lifting a beam ──
      const CX=495.1, CZ=504.3, cg=G0(CX,CZ), crane=new THREE.Group(); crane.position.set(CX,cg,CZ); crane.rotation.y=0.5; post.add(crane);
      [-0.45,0.45].forEach(a=>{ const l=box(crane,0.14,3.4,0.14,OAK_(),a,0,0); l.rotation.z=a>0?-0.08:0.08; }); box(crane,1.2,0.14,0.14,0x8a6a42,0,3.2,0);
      const jib=new THREE.Group(); jib.position.set(0,3.3,0); crane.add(jib); const jb=box(jib,0.14,0.14,2.8,0x8a6a42,0,0,1.2); jb.rotation.x=-0.35;
      const rope=box(jib,0.03,1.6,0.03,0x8a7a5a,0,-1.4,2.4), load=box(jib,1.4,0.2,0.2,0xb08a58,0,-1.6,2.4);
      const wheel=new THREE.Mesh(new THREE.TorusGeometry(0.85,0.07,6,18),mat(0x7a5432)); wheel.position.set(0,0.95,-0.6); crane.add(wheel);
      for(let i=0;i<6;i++){ const sp=box(wheel,1.6,0.05,0.05,0x6a4a2c,0,-0.025,0); sp.position.set(0,0,0); sp.rotation.z=i*Math.PI/6; }
      anim.push(t=>{ jib.rotation.y=Math.sin(t*0.25)*0.55; wheel.rotation.z=t*0.6; const k=0.5+0.5*Math.sin(t*0.5); rope.scale.y=0.6+k*0.8; rope.position.y=-0.4-k*0.65*1.6; load.position.y=-0.9-k*1.25; load.rotation.y=Math.sin(t*0.7)*0.25; });
      function OAK_(){ return 0x9a7a50; }
      // ── the builders ──
      const sg=G0(500.5,500.5);
      person('embersmith',500.5,500.5,sg+3.05,'A builder',['Up here you can see the whole square. Mind the plank — that one’s loose.','We started the morning after the bells rang out of the chapel. Fifteen years we waited.'],{rest:Math.PI});
      person('embersmith',HX-1.9,HZ+1.6,G0(HX-1.9,HZ+1.6),'A carpenter',['Green oak, true and square. This one’s for the Widow Hagar — she’s waited longest.','Every peg in it I cut myself.'],{rest:-Math.PI*0.75});
      person('survivor',503.3,505.3,G0(503.3,505.3),'A sawyer',['Two men, one saw, all day. My arms will be thick as these beams by spring.'],{rest:Math.PI/2});
      person('survivorF',CX-0.9,CZ-1.0,G0(CX-0.9,CZ-1.0),'A woman at the treadwheel',['Round and round, and up goes the beam! My sons say I’m the strongest woman in Ashfield now.'],{rest:0.6});
      // ── the fields come alive: grain, poppies, reapers and stooks; a windmill; a granary ──
      const FIELDS=[[457.2,511.2,480.8,520.8],[492.2,510.2,505.8,519.8]], dummy=new THREE.Object3D(), sw=[];
      FIELDS.forEach(([x0,z0,x1,z1])=>{ const nx=Math.ceil((x1-x0)*2), nz=Math.ceil((z1-z0)*2), gf=new THREE.PlaneGeometry(x1-x0,z1-z0,nx,nz); gf.rotateX(-Math.PI/2); const pa=gf.attributes.position;
        for(let i=0;i<pa.count;i++){ const x=pa.getX(i)+(x0+x1)/2, z=pa.getZ(i)+(z0+z1)/2; pa.setY(i,G0(x,z)+0.04); } gf.translate((x0+x1)/2,0,(z0+z1)/2); gf.computeVertexNormals();
        const fl=new THREE.Mesh(gf,new THREE.MeshLambertMaterial({color:0xc9a24a})); fl.receiveShadow=true; post.add(fl); });
      let seed=0x2f6b1d; const rnd=()=>{ seed=(seed+0x6D2B79F5)|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };   // a real scatter (the tile hash runs on a curve)
      FIELDS.forEach(([x0,z0,x1,z1],fi)=>{ const n=Math.round((x1-x0)*(z1-z0)*20), geo=new THREE.ConeGeometry(0.045,0.42,4); geo.translate(0,0.21,0);
        const im=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:0xd9b24c}),n), col=new THREE.Color();
        for(let i=0;i<n;i++){ const x=x0+rnd()*(x1-x0), z=z0+rnd()*(z1-z0); dummy.position.set(x,G0(x,z)+0.02,z); dummy.rotation.set((rnd()-0.5)*0.3,rnd()*6,(rnd()-0.5)*0.3); const s=0.75+rnd()*0.5; dummy.scale.set(s,s,s); dummy.updateMatrix(); im.setMatrixAt(i,dummy.matrix);
          const r=rnd(); col.setHex(r<0.03?0xc8302a:(r<0.5?0xd9b24c:0xe6c25e)); im.setColorAt(i,col); }
        im.instanceMatrix.needsUpdate=true; if(im.instanceColor) im.instanceColor.needsUpdate=true; im.frustumCulled=false; im.castShadow=false; im.receiveShadow=true; post.add(im); sw.push(im); });
      [[462,513],[467,517],[473,514],[497,513],[502,517]].forEach(([x,z],i)=>{ const g=G0(x+0.5,z+0.5); for(let k=0;k<5;k++){ const a=k/5*Math.PI*2, b=box(post,0.14,0.7,0.14,0xe0bc58,x+0.5+Math.cos(a)*0.14,g,z+0.5+Math.sin(a)*0.14); b.rotation.set(Math.sin(a)*0.25,0,-Math.cos(a)*0.25); } });
      person('farmer',466.5,515.5,G0(466.5,515.5),'A reaper',['The first harvest off the ash! Ploughman Eber wept when he saw the barley stand.','“They that sow in tears shall reap in joy.” — Psalm 126:5'],{rest:0.4});
      person('peasantF',499.5,515.2,G0(499.5,515.2),'A gleaner',['Ruth gleaned in Boaz’s field, and so do I in ours. There is plenty, now.'],{rest:-0.8});
      { const mx=484.5, mz=515.5, mg=new THREE.Group(); mg.position.set(mx,G0(mx,mz),mz); mg.scale.setScalar(1.6); post.add(mg); const an=[]; try{ DECOR_KINDS.mt_windmill({x:484,y:515,w:1},mg,an); mg.position.x-=0.8; mg.position.z-=0.8; }catch(e){} an.forEach(f=>anim.push(f)); }
      { const gx=494.5, gz=522.2, gg=new THREE.Group(); gg.position.set(gx,G0(gx,gz),gz); post.add(gg); box(gg,2.4,0.4,1.8,0x77706a,0,-0.1,0); for(let i=0;i<6;i++) cyl(gg,0.12,0.12,0.5,0x77706a,-1.0+i*0.4,0.0,0,6);
        box(gg,2.3,1.3,1.7,0xc8a070,0,0.4,0); const rf=box(gg,2.6,0.12,1.2,0x8e4a36,0,1.85,-0.42); rf.rotation.x=-0.55; const rf2=box(gg,2.6,0.12,1.2,0x8e4a36,0,1.85,0.42); rf2.rotation.x=0.55;   /* V389: the right way up (it was a V) */
        { const sh=new THREE.Shape(); sh.moveTo(-0.85,0); sh.lineTo(0.85,0); sh.lineTo(0,0.62); sh.closePath(); const gg2=new THREE.ShapeGeometry(sh); [-1.15,1.15].forEach(x=>{ const m=new THREE.Mesh(gg2,mat(0xc8a070)); m.material=m.material.clone(); m.material.side=THREE.DoubleSide; m.rotation.y=Math.PI/2; m.position.set(x,1.7,0); gg.add(m); }); } box(gg,0.6,0.8,0.06,0x6a4a2c,0,0.4,0.88); }
      post.traverse(o=>{ if(o.isMesh&&!o.isInstancedMesh) o.castShadow=true; });
      const SOL=[{x0:496.05,z0:500.05,x1:498.95,z1:502.95},{x0:493.2,z0:521.25,x1:495.8,z1:523.15},{x0:483.65,z0:514.65,x1:485.35,z1:516.35},{x0:494.6,z0:503.5,x1:495.7,z1:505.1}];
      world.ashfield.solids=SOL; const CM=world.canMove; world.canMove=(fx,fz,tx,tz)=>{ if(post&&post.visible) for(const r of SOL) if(tx>r.x0&&tx<r.x1&&tz>r.z0&&tz<r.z1&&!(fx>r.x0&&fx<r.x1&&fz>r.z0&&fz<r.z1)) return false; return CM(fx,fz,tx,tz); };
      world.ashfield.post={folk,anim,drawHouse};
      if(world.anim) anim.forEach(f=>world.anim.push(f)); else { const t0=performance.now(); (function loop(){ if(!post||!post.parent) return; const t=(performance.now()-t0)/1000; anim.forEach(f=>f(t)); requestAnimationFrame(loop); })(); } }
    // look in on the chapel's state: the rebuilding starts the first time it is found cleansed, and a stage a day after
    const tick=()=>{ try{ if(ENGINE.level!==world) return; const on=done(); REG.forEach(g=>{ g.visible=on; }); for(let i=REG.length-1;i>=0;i--){ let q=REG[i]; while(q.parent) q=q.parent; if(!q.isScene) REG.splice(i,1); }
        if(on&&!post) buildPost(); if(post&&world.ashfield.post){ const P2=world.ashfield.post; if(post.visible!==on){ post.visible=on;
            P2.folk.forEach(f=>{ if(f.g) f.g.visible=on; const k=world.folk.indexOf(f); if(on&&k<0) world.folk.push(f); if(!on&&k>=0) world.folk.splice(k,1); }); }
          if(on) P2.drawHouse(); } }catch(e){ console.warn('[ashfield]',e); } };
    tick(); setInterval(tick,2000);
    world.ashfield.tower={x:tcx,z:tcz,top:gb+TOP,look:LOOK};
  }
  return {attach,decor,done};
})();
