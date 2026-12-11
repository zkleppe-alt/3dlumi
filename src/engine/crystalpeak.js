// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  CRYSTALPEAK (V378) — the mountain hold. The south face under the town is cut into three great terraces (tools/
//  crystalpeak.py lays the ground: the town · the Smiths' Terrace · Miners' Row · the low village at the foot), and:
//   • houses of heavy granite half cut into the rock — the town's own (drawn here in place of the old frost houses) and
//     new ones whose fronts are carved straight into the terrace cliffs, round-arched iron doors, crystal lamps, their
//     chimneys coming up through the terrace above; snow on every ledge, icicles under the hoods
//   • the Crystal Mine: an adit driven under the Smiths' Terrace from Miners' Row, timbered, glowing veins, rails, a cart
//     run out to the ore heap; you walk over its roof on the terrace above (Job 28: "where shall wisdom be found?")
//   • the snowmelt falls: from a spout in the town's cliff, pool to pool down the terraces, onto the mill wheel at the foot
//   • a smithy in the rock, its forge glowing; a timber gallery stair up the cliff from the foot to Miners' Row
//   • the basket lift: a winch and a jib on the town's edge, a basket hauled up the Lift Cut from the foot (ride it)
//   • the hot spring given a granite arcade; a lookout on the summit with a spyglass and a beacon (sit and look)
//   • folk at work by day (indoors at night), the lamps and the windows lit after dark, smoke from the stacks
//   CRYSTALPEAK.draw(b,g,c) (the town's houses) · CRYSTALPEAK.decor(d) · CRYSTALPEAK.attach(world,WD)
//   Walking via ROOFWALK (save key atCp).
// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const CRYSTALPEAK=(function(){
  const REG={};
  const C={gr:[0x8e8c88,0x7f7d7a,0x9a9894,0x74726f,0x878581],grD:0x5e5c58,grL:0xb2afa8,core:0x6a6864,rock:0x7a7874,rockD:0x63615e,
    iron:0x2c2e33,ironL:0x50545c,rivet:0x80848c,snow:0xf4f8fc,ice:0xd8eef8,slate:0x4a4e58,wood:0x6a4e34,woodD:0x45321f,woodL:0x9a7a52,
    plank:[0x8a6a46,0x7a5c3c,0x94744e,0x6e5236],win:0x22242c,cry:0x8fd8ff,cryN:0xd6f6ff,water:0x9ccce4,foam:0xf2f8fc,ore:0x5a5652,gold:0xd8b24a,rope:0xb89a68};
  const S_=c=>softMat(c);
  const ROCKM=new THREE.MeshPhongMaterial({color:C.rock,flatShading:true,shininess:4}), ROCKMD=new THREE.MeshPhongMaterial({color:C.rockD,flatShading:true,shininess:4});
  const CRY=new THREE.MeshBasicMaterial({color:C.cry}), FORGE=new THREE.MeshBasicMaterial({color:0xff8a3a});
  const winMat=()=>(typeof LIFE!=='undefined'?LIFE.WINLIT:glow(0xf2d27a));
  const hs=(a,b)=>{ const s=Math.sin(a*127.1+b*311.7)*43758.5453; return s-Math.floor(s); };
  // ── pieces ──
  const rockLump=(g,x,y,z,r,sx,sy,sz,k,snow)=>{ const m=new THREE.Mesh(new THREE.DodecahedronGeometry(r,0),k%2?ROCKMD:ROCKM); m.position.set(x,y,z); m.scale.set(sx||1,sy||1,sz||1); m.rotation.set(hs(k,1)*3,hs(k,2)*3,hs(k,3)*3); g.add(m);
    if(snow){ const s=Sp(r*0.8,S_(C.snow),x,y+r*(sy||1)*0.62,z,g,8,5); s.scale.set((sx||1)*1.05,0.28,(sz||1)*1.05); } return m; };
  const crystal=(g,x,y,z,s,k)=>{ const cg=group(x,y,z,g); for(let i=0;i<4;i++){ const h=(0.28+hs(k,i)*0.3)*s, m=new THREE.Mesh(new THREE.OctahedronGeometry(0.09*s,0),CRY); m.scale.set(1,h/(0.09*s)*0.5,1); m.position.set((hs(i,k)-0.5)*0.2*s,h*0.45,(hs(k+3,i)-0.5)*0.2*s); m.rotation.set((hs(i,7)-0.5)*0.7,hs(k,i+2)*3,(hs(i+5,k)-0.5)*0.7); cg.add(m); } return cg; };
  // a crystal lamp on an iron bracket out from a wall (local: the wall's face at z, out along +z)
  const lamp=(g,x,y,z)=>{ B(0.05,0.05,0.34,C.iron,x,y,z+0.17,g); B(0.05,0.24,0.05,C.iron,x,y-0.24,z+0.04,g); const q=group(x,y-0.36,z+0.34,g); B(0.22,0.04,0.22,C.iron,0,0.3,0,q); B(0.18,0.03,0.18,C.iron,0,-0.02,0,q);
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>B(0.02,0.32,0.02,C.iron,a*0.09,-0.02,b*0.09,q)); const m=new THREE.Mesh(new THREE.OctahedronGeometry(0.08,0),CRY); m.scale.y=1.6; m.position.set(0,0.14,0); q.add(m); return q; };
  const ironDoor=(g,x,y,z,w,h)=>{ B(w,h,0.07,C.iron,x,y,z,g); for(const f of [0.18,0.5,0.82]) B(w+0.02,0.05,0.03,C.ironL,x,y+h*f,z+0.05,g);
    for(const f of [0.18,0.5,0.82]) for(let i=0;i<5;i++) Sp(0.022,C.rivet,x-w/2+0.08+i*(w-0.16)/4,y+h*f,z+0.07,g,4,3); const r=new THREE.Mesh(new THREE.TorusGeometry(0.06,0.014,4,10),mt(C.ironL)); r.position.set(x+w*0.28,y+h*0.45,z+0.08); g.add(r); };
  const archTop=(g,x,y,z,r,t,c,dep)=>{ const a=new THREE.Mesh(new THREE.TorusGeometry(r,t,5,12,Math.PI),mt(c)); a.position.set(x,y,z); a.scale.z=(dep||t)/t; g.add(a); return a; };
  const icicles=(g,x0,x1,y,z,k)=>{ for(let x=x0;x<=x1;x+=0.16){ const ln=0.08+hs(Math.round(x*20),k)*0.28; const ic=Co(0.03,ln,5,S_(C.ice),x,y-ln,z,g); ic.rotation.x=Math.PI; } };
  const drift=(g,x,z,r,k)=>{ const s=Sp(r,S_(C.snow),x,0.02,z,g,8,5); s.scale.set(1.3+hs(k,1)*0.6,0.3,0.9+hs(k,2)*0.4); };
  // ═══ a hold-house of granite (local: front +z at d/2, the door at x=dx). Used for the town's houses and the foot's ═══
  function hold(g,w,d,dx,o){ o=o||{}; const h=o.h||2.25, rh=Math.min(1.05,w*0.26), k0=o.seed||0;
    B(w+0.3,0.34,d+0.3,S_(C.grD),0,0,0,g); B(w+0.42,0.06,d+0.42,S_(C.grL),0,0.3,0,g);   // a battered plinth
    B(w-0.04,h,d-0.04,S_(C.core),0,0.34,0,g);
    const wx=[w/2-0.7,-w/2+0.7].filter(x=>Math.abs(x)>0.5&&Math.abs(x-dx)>0.95);
    const holes=[['f',dx,0.34,1.75,0.62]].concat(wx.map(x=>['f',x,0.9,1.55,0.36])); if(d>2) holes.push(['r',0,0.9,1.55,0.34],['l',0,0.9,1.55,0.34]); holes.push(['b',0,0.9,1.55,0.34]);
    _stoneWalls(g,w,d,0.34,h+0.34,holes,C.gr);
    if(o.st2){ B(w+0.12,0.16,d+0.12,S_(C.grL),0,h*0.55+0.34,0,g); }
    // the door: a round arch of big voussoirs, a keystone with a cross cut in it, jambs; the leaf itself is iron
    const dy=0.34; [-1,1].forEach(s=>B(0.26,1.25,0.26,S_(C.grL),dx+s*0.58,dy,d/2+0.08,g)); archTop(g,dx,dy+1.25,d/2+0.1,0.58,0.13,S_(C.grL),0.24);
    B(0.2,0.26,0.28,S_(C.grL),dx,dy+1.72,d/2+0.12,g); B(0.035,0.16,0.04,S_(C.grD),dx,dy+1.76,d/2+0.27,g); B(0.1,0.035,0.04,S_(C.grD),dx,dy+1.85,d/2+0.27,g);
    { const ty=new THREE.Mesh(new THREE.CircleGeometry(0.45,12,0,Math.PI),mt(C.iron)); ty.position.set(dx,dy+1.25,d/2+0.02); g.add(ty); }
    if(o.door) ironDoor(g,dx,dy,d/2+0.02,0.86,1.22);
    B(1.3,0.1,0.5,S_(C.grL),dx,0.28,d/2+0.32,g);   // the step
    lamp(g,dx-0.92,dy+1.62,d/2+0.02); lamp(g,dx+0.92,dy+1.62,d/2+0.02);
    // small deep windows with iron bars
    wx.forEach(x=>{ const wn=_win2(g,x,0.98,d/2+0.08,0x4a4846,0,C.iron); wn.scale.set(0.78,0.85,0.9); [-0.07,0.07].forEach(q=>B(0.02,0.42,0.02,C.iron,x+q,1.02,d/2+0.16,g)); B(0.58,0.1,0.24,S_(C.snow),x,0.86,d/2+0.18,g); });
    if(d>2) [-1,1].forEach(sx=>{ const wn=_win2(g,sx*(w/2+0.08),0.98,0,0x4a4846,sx*Math.PI/2,C.iron); wn.scale.set(0.78,0.85,0.9); });
    // the roof: low and heavy, stone slabs under snow; stone gables
    _gable(g,w,d,h+0.34,rh,C.core,null); _stoneGable(g,w,d,h+0.34,rh,C.gr); _tiles(g,w,d,h+0.34,rh,C.slate); _snowRoof(g,w,d,h+0.34,rh);
    // a broad stack of granite at the back, smoking
    { const cx=(dx>0?-1:1)*w/4, cz=-d/4; B(0.62,h+rh+0.9-0.34,0.62,S_(C.gr[2]),cx,0.34,cz,g); B(0.76,0.12,0.76,S_(C.grL),cx,h+rh+0.9,cz,g); const sc=Sp(0.3,S_(C.snow),cx,h+rh+1.04,cz,g,8,5); sc.scale.y=0.35; if(o.smoke) o.smoke(g,cx,h+rh+1.25,cz); }
    crystal(g,(dx>0?-1:1)*(w/2+0.25),0,d/2+0.2,1.6,k0+3);
    // half cut into the rock: the mountain shoulders over the back of it (and, against a cliff, half its roof)
    if(o.rock){ const deep=o.rock==='back', n=Math.max(3,Math.round(w/1.1));
      for(let i=0;i<n;i++){ const x=-w/2+0.2+(w-0.4)*(i+0.5)/n, r=0.75+hs(i,k0)*0.5; rockLump(g,x,(deep?h+rh*0.4:h*0.55)+hs(k0,i)*0.5,-d/2-0.05+(deep?0.15:-0.1),r,1.15,deep?1.25:0.9,0.75,i+k0,true); }
      [-1,1].forEach(s=>rockLump(g,s*(w/2+0.05),h*0.45,-d/2+0.35,0.7+hs(s+3,k0)*0.3,0.7,1.2,0.9,k0+s+9,true)); }
    drift(g,(dx>0?-1:1)*(w/2-0.4),d/2+0.45,0.42,k0+1); drift(g,(dx>0?1:-1)*(w/2+0.1),-d/2+0.3,0.36,k0+2);
    return {h,rh}; }
  // the town's houses (world.js asks for the frost style's houses here)
  function draw(b,g,c){ try{ if(!b||!b.id||!/^cp_/.test(b.id)||b.style==='chapel') return false; const w=b.w-0.35, d=b.h-0.3, dx=b._dx||0;
      const inn=b.style==='inn', shop=b.style==='shop';
      hold(g,w,d,dx,{h:inn?3.3:2.3,st2:inn,seed:(b.x||0)+(b.y||0),rock:b.cave?'back':'side',smoke:(gg,x,y,z)=>_smokeAt(gg,x,y,z)});
      if(shop){ const x=dx>0?-w/2+0.55:w/2-0.55; B(0.8,0.6,0.42,S_(C.wood),x,0,d/2+0.45,g); B(0.86,0.06,0.46,S_(C.snow),x,0.6,d/2+0.45,g); crystal(g,x-0.15,0.64,d/2+0.45,1.0,11); crystal(g,x+0.18,0.64,d/2+0.42,0.8,12); }
      if(inn){ const x=dx>0?-w/2+0.7:w/2-0.7; B(0.9,0.1,0.5,S_(C.iron),x,1.9,d/2+0.25,g); for(let i=0;i<7;i++) B(0.03,0.42,0.03,C.iron,x-0.42+i*0.14,2.0,d/2+0.48,g); B(0.92,0.04,0.04,C.iron,x,2.42,d/2+0.48,g); }   // a little iron balcony
      REG[b.id]={b,g}; return true; }catch(e){ console.warn('crystalpeak draw',b&&b.id,e); return false; } }

  // the town's own houses are drawn by treetops.js (the rock-cut 'cave' houses and the fitted-stone ones): Crystalpeak's become hold-houses
  const PEND=[];
  function drawAlt(b,scene,G0){ try{ if(!b||!/^cp_/.test(b.id)||b.style==='chapel') return false; const cx=b.x+b.w/2, cz=b.y+b.h/2, gy=G0(b.door.x+0.5,b.y+b.h+0.6), w=b.w-0.35, d=b.h-0.3, dx=(b.door.x+0.5)-cx, inn=b.style==='inn', shop=b.style==='shop';
      const g=group(cx,gy,cz,scene); hold(g,w,d,dx,{h:inn?3.3:2.3,st2:inn,door:true,seed:b.x+b.y,rock:b.cave?'back':'side',smoke:(gg,x,y,z)=>PEND.push([gg,x,y,z])});
      if(shop){ const x=dx>0?-w/2+0.55:w/2-0.55; B(0.8,0.6,0.42,S_(C.wood),x,0,d/2+0.45,g); B(0.86,0.06,0.46,S_(C.snow),x,0.6,d/2+0.45,g); crystal(g,x-0.15,0.64,d/2+0.45,1.0,11); crystal(g,x+0.18,0.64,d/2+0.42,0.8,12); }
      if(inn){ const x=dx>0?-w/2+0.75:w/2-0.75; B(0.9,0.1,0.5,S_(C.iron),x,1.9,d/2+0.25,g); for(let i=0;i<7;i++) B(0.03,0.42,0.03,C.iron,x-0.42+i*0.14,2.0,d/2+0.48,g); B(0.92,0.04,0.04,C.iron,x,2.42,d/2+0.48,g); }
      if(b.cave){ const top=Math.max(gy+2.8,G0(cx,b.y-0.8)+0.2); for(let i=0;i<Math.round(b.w*1.4);i++){ const x=-b.w/2+0.4+i*(b.w-0.8)/Math.max(1,Math.round(b.w*1.4)-1), r=0.7+hs(i,b.x)*0.4; rockLump(g,x,Math.min(top-gy-r*0.5,2.6+hs(b.y,i)*(top-gy-2.4)),-d/2-0.1,r,1.1,1.3,0.8,i+b.x,true); } }
      mergeStatic(g); REG[b.id]={b,g}; return true; }catch(e){ console.warn('crystalpeak drawAlt',b&&b.id,e); return false; } }
  // ═══ the plan (world coordinates) ═══
  const FACE={town:261.0,smiths:265.0,miners:269.0};
  const FACADES=[   // houses carved into the cliffs: on which terrace, centre x, front width; who lives there
    {t:'smiths',x:462.8,w:3.2,name:'The Cutter’s House',home:'Mattan the crystal-cutter',lines:['Mattan’s wife answers the door with flour on her hands. “He’s at the mine, love. Come by at supper — there’s always bread.”']},
    {t:'smiths',x:470.2,w:3.4,name:'The Rope-Walker’s House',home:'the rope-walker',lines:['A boy opens the door a crack. “Papa makes the lift rope. He says a rope is only as strong as the hands that laid it — and the Lord’s, that hold it up.”']},
    {t:'miners',x:456.4,w:3.6,name:'The Lamplighter’s House',home:'the lamplighter',lines:['Nobody answers. A slate by the door reads: “Gone up to light the high lamps. Back by dark.”']},
    {t:'miners',x:465.0,w:3.6,name:'Naomi’s House',home:'Naomi',lines:['The door is unbarred and the hearth is warm, but Naomi is out on the step — you passed her.']},
    {t:'miners',x:471.4,w:2.4,name:'The Shaft-Wright’s House',home:'the shaft-wright',lines:['Nobody answers. Timber for the mine’s props is stacked by the door, every piece marked with a little cross.']},
    {t:'foot',x:454.6,w:3.4,name:'The Lift-Keeper’s Cell',home:'Old Asa',lines:['Nobody home — Old Asa sleeps up by his winch, as often as not.']}];
  const FT={smiths:'town',miners:'smiths',foot:'miners'};   // the cliff behind each terrace's houses is the face below that terrace
  const ADIT={x0:451.0,x1:454.0,z0:261.0,z1:265.0,rx:452.5,rz0:261.5,rz1:268.3};
  const MILL={x0:448.0,x1:452.0,z0:269.65,z1:272.85,wx:447.0,wz:270.75,wr:1.45};
  const LIFT={x:475.0,zb:262.3,d0:259.4,d1:261.55};
  const GAL={a:[459.3,270.05],b:[472.3,270.05],w:1.05,land:[[472.3,270.75],[472.3,268.35]],lw:1.2};
  const LOWH=[{x:452.4,z:275.8,w:4.0,d:3.0,name:'The Carter’s House',home:'Japheth the carter'},{x:464.6,z:274.4,w:4.2,d:3.0,name:'The Lamp-Maker’s House',home:'Bezalel the lamp-maker'},{x:470.4,z:274.4,w:3.6,d:3.0,name:'Jabez’s House',home:'Jabez the lift-man'}];
  const LOOKOUT={x:459.4,z:226.0,r:0.85};
  const SPRING={x0:462,x1:468,z0:236,z1:240};
  const RECTS=[[445.8,261.2,448.2,269.2],[ADIT.x0-0.2,ADIT.z0,ADIT.x1+0.2,ADIT.rz1+0.6],[MILL.wx-1.0,269.2,MILL.x1+0.4,275.4],[LIFT.x-1.2,258.8,LIFT.x+1.2,264.2],[459.0,269.2,473.0,271.0],[LOOKOUT.x-1.6,LOOKOUT.z-1.6,LOOKOUT.x+1.4,LOOKOUT.z+1.6],[461.0,234.6,468.6,240.2],[454.2,261.0,458.8,263.8]];
  LOWH.forEach(o=>RECTS.push([o.x-o.w/2-0.6,o.z-o.d/2-0.6,o.x+o.w/2+0.6,o.z+o.d/2+1.0]));
  FACADES.forEach(o=>{ const f=FACE[FT[o.t]]; RECTS.push([o.x-o.w/2-0.3,f,o.x+o.w/2+0.3,f+1.6]); });
  const inRects=(x,y)=>RECTS.some(r=>x>=r[0]-0.5&&x<=r[2]+0.5&&y>=r[1]-0.5&&y<=r[3]+0.5);
  function decor(d){ if(!d||d.x<436||d.x>492||d.y<215||d.y>284) return null; if(inRects(d.x+0.5,d.y+0.5)) return ()=>{}; return null; }

  function attach(world,WD){ try{ attach0(world,WD); }catch(e){ console.warn('crystalpeak',e); } }
  function attach0(world,WD){ if(!world||!world.scene||world.crystalpeak||!WD.crystalpeak) return;
    const scene=world.scene, G0=world.ground, P=ENGINE.P, SURF=[], RAMP=[], OBU=[], OBG=[], LAD=[], ANIM=[], NIGHTW=[], SG=group(0,0,0,scene), MOV=group(0,0,0,scene);
    const gy=(x,z)=>G0(x,z), box=(x0,z0,x1,z1)=>OBG.push({x0:Math.min(x0,x1),z0:Math.min(z0,z1),x1:Math.max(x0,x1),z1:Math.max(z0,z1)});
    const ramp=(a,b,w,ya,yb,kind,extra)=>{ const r=Object.assign({a,b,w,ya,yb,kind},extra||{}); ROOFWALK.prep(r); RAMP.push(r); return r; };
    const isNight=()=>{ const n=((GAME.S&&GAME.S.dayFrac)||0.5)%1; return n<0.235||n>0.79; };
    const HT={town:gy(460.5,259.5),smiths:gy(456.5,262.5),miners:gy(456.5,266.5),foot:gy(456.5,273.5)};
    const jw=(flag,txt,place)=>{ const S=GAME.S; if(S[flag]) return false; S[flag]=1; if(typeof JOURNAL!=='undefined') try{ JOURNAL.write(txt,{place}); }catch(e){} try{ GAME.gainXp(40); }catch(e){} return true; };
    const smoke=(x,y,z)=>{ const puffs=[]; for(let k=0;k<4;k++){ const pf=Sp(0.26,0xa8a8ac,x,y,z,MOV,7,5); pf.material=pf.material.clone(); pf.material.transparent=true; pf.material.depthWrite=false; puffs.push({m:pf,t:k/4}); }
      ANIM.push(dt=>puffs.forEach(p=>{ p.t=(p.t+dt*0.12)%1; p.m.position.set(x+p.t*0.9,y+p.t*3.0,z-p.t*0.3); p.m.scale.setScalar(0.5+p.t*2.2); p.m.material.opacity=0.36*(1-p.t); })); };
    const gSmoke=(g,x,y,z)=>{ g.updateMatrixWorld(true); const v=new THREE.Vector3(x,y,z).applyMatrix4(g.matrixWorld); smoke(v.x,v.y,v.z); };
    // falling water: a strip with a running texture, foam where it lands
    const wc=document.createElement('canvas'); wc.width=64; wc.height=256; { const w2=wc.getContext('2d'); w2.fillStyle='rgba(190,225,245,0.6)'; w2.fillRect(0,0,64,256); for(let i=0;i<80;i++){ w2.fillStyle=`rgba(255,255,255,${0.35+Math.random()*0.55})`; w2.fillRect(Math.random()*64,Math.random()*256,1+Math.random()*3,10+Math.random()*44); } }
    const WT=new THREE.CanvasTexture(wc); WT.wrapS=WT.wrapT=THREE.RepeatWrapping; const WTF=WT.clone(); WTF.needsUpdate=true; WTF.repeat.set(1,0.4);
    const WM=new THREE.MeshBasicMaterial({map:WT,transparent:true,opacity:0.86,side:THREE.DoubleSide,depthWrite:false}), WFM=new THREE.MeshBasicMaterial({map:WTF,transparent:true,opacity:0.8,side:THREE.DoubleSide,depthWrite:false});
    const POOLM=new THREE.MeshLambertMaterial({color:0x5a9ab8,transparent:true,opacity:0.85});
    ANIM.push(dt=>{ WT.offset.y+=dt*1.6; WTF.offset.y+=dt*0.5; });
    const FOAM=[];
    const falls=(x,z,yT,yB,w)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,yT-yB),WM); m.position.set(x,(yT+yB)/2,z); MOV.add(m); m.material=WM.clone(); m.material.map=WT.clone(); m.material.map.needsUpdate=true; m.material.map.repeat.set(1,(yT-yB)/3); const mm=m.material.map; ANIM.push(dt=>{ mm.offset.y+=dt*1.6; });
      for(let k=0;k<5;k++){ const f=Sp(0.22,S_(C.foam),x+(k-2)*w*0.22,yB+0.08,z+0.2,MOV,6,4); f.material=f.material.clone(); f.material.transparent=true; f.material.depthWrite=false; FOAM.push({m:f,y:yB,ph:k*1.3}); } return m; };
    ANIM.push((dt,t)=>FOAM.forEach(f=>{ const s=0.6+0.4*Math.sin(t*5+f.ph); f.m.scale.set(1.2*s+0.6,0.5*s+0.3,1.0*s+0.5); f.m.material.opacity=0.55+0.3*Math.sin(t*4+f.ph); }));
    const flume=(x0,z0,x1,z1,y)=>{ const w=x1-x0, d=z1-z0; B(w+0.2,0.22,d,S_(C.grD),(x0+x1)/2,y,(z0+z1)/2,SG); [-1,1].forEach(s=>B(0.12,0.34,d,S_(C.gr[1]),(x0+x1)/2+s*(w/2+0.04),y,(z0+z1)/2,SG));
      const wm=new THREE.Mesh(new THREE.PlaneGeometry(w-0.05,d),WFM); wm.rotation.x=-Math.PI/2; wm.position.set((x0+x1)/2,y+0.25,(z0+z1)/2); MOV.add(wm); box(x0-0.12,z0,x1+0.12,z1); };
    const pool=(x0,z0,x1,z1,y)=>{ B(x1-x0,0.38,0.2,S_(C.gr[0]),(x0+x1)/2,y,z1-0.1,SG); B(x1-x0,0.38,0.2,S_(C.gr[2]),(x0+x1)/2,y,z0+0.1,SG); B(0.2,0.38,z1-z0,S_(C.gr[3]),x0+0.1,y,(z0+z1)/2,SG); B(0.2,0.38,z1-z0,S_(C.gr[1]),x1-0.1,y,(z0+z1)/2,SG);
      const wm=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0-0.3,z1-z0-0.3),POOLM); wm.rotation.x=-Math.PI/2; wm.position.set((x0+x1)/2,y+0.26,(z0+z1)/2); MOV.add(wm); box(x0,z0,x1,z1); };

    // ═══ houses carved into the cliffs ═══
    function facade(o){ const f=FACE[FT[o.t]], y0=HT[o.t], yU=HT[FT[o.t]], w=o.w, H=3.5, g=group(o.x,y0,f,SG), k0=Math.round(o.x*3);
      B(w+0.5,H+0.3,1.1,S_(C.core),0,0,0.2,g);                                     // the block of it, back into the rock (over the cliff's foot)
      for(let r=0,y=0;y<H-0.05;r++){ const rh=0.36+hs(r,k0)*0.1; let p=-w/2+(r%2?0.22:0); while(p<w/2-0.05){ const bw=Math.min(w/2-p,0.45+hs(k0+r,p*7)*0.45); B(bw-0.04,rh-0.04,0.08,S_(C.gr[(r+Math.round(p*3)+k0)%5]),p+bw/2,y,0.78,g); p+=bw; } y+=rh; }
      [-1,1].forEach(s=>{ B(0.36,H+0.3,0.3,S_(C.grL),s*(w/2+0.12),0,0.8,g); for(let y=0.4;y<H;y+=0.7) B(0.42,0.08,0.34,S_(C.grD),s*(w/2+0.12),y,0.8,g); });
      B(w+0.7,0.3,0.42,S_(C.grL),0,H,0.75,g); B(w+0.8,0.14,0.62,S_(C.snow),0,H+0.3,0.7,g); icicles(g,-w/2-0.3,w/2+0.3,H,0.98,k0);
      // the door: deep, round-headed, iron; a hood on corbels over it, snow on the hood
      const dx=0;
      B(1.12,1.5,0.1,S_(0x1a1816),dx,0,0.84,g); archTop(g,dx,1.38,0.86,0.6,0.13,S_(C.grL),0.26); B(0.22,0.28,0.3,S_(C.grL),dx,1.86,0.9,g); B(0.035,0.16,0.04,S_(C.grD),dx,1.9,1.06,g); B(0.1,0.035,0.04,S_(C.grD),dx,1.99,1.06,g);
      ironDoor(g,dx,0,0.88,0.94,1.36); { const ty=new THREE.Mesh(new THREE.CircleGeometry(0.47,12,0,Math.PI),mt(C.iron)); ty.position.set(dx,1.36,0.89); g.add(ty); }
      [-1,1].forEach(s=>{ B(0.18,0.18,0.5,S_(C.grL),dx+s*0.78,2.28,1.0,g); }); { const hd=prism(2.0,0.5,0.9,S_(C.slate)); hd.position.set(dx,2.42,1.05); g.add(hd); const sn=B(1.9,0.1,0.9,S_(C.snow),dx,2.42,1.05,g); sn.scale.set(1.05,1,1); icicles(g,dx-0.9,dx+0.9,2.42,1.5,k0+1); }
      B(1.4,0.1,0.5,S_(C.grL),dx,-0.02,1.12,g); lamp(g,dx-0.95,1.75,0.86); lamp(g,dx+0.95,1.75,0.86);
      // windows either side (lit after dark), a round window over the hood
      const wxs=w>=3?[dx-(w/2-0.55),dx+(w/2-0.55)]:[];
      wxs.forEach(x=>{ B(0.52,0.62,0.06,S_(0x1a1816),x,1.0,0.83,g); const pn=B(0.42,0.52,0.02,winMat(),x,1.05,0.86,g); [-0.08,0.08].forEach(q=>B(0.025,0.56,0.025,C.iron,x+q,1.03,0.89,g)); B(0.66,0.1,0.26,S_(C.grL),x,0.94,0.92,g); B(0.62,0.08,0.24,S_(C.snow),x,1.04,0.98,g); B(0.66,0.12,0.16,S_(C.grL),x,1.64,0.88,g); });
      { const ow=new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.26,0.04,14),winMat()); ow.rotation.x=Math.PI/2; ow.position.set(dx,3.0,0.84); g.add(ow); const rr=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.06,5,14),mt(C.grL)); rr.position.set(dx,3.0,0.85); g.add(rr); B(0.5,0.03,0.03,C.iron,dx,3.0,0.88,g); B(0.03,0.5,0.03,C.iron,dx,2.75,0.88,g); }
      crystal(g,w/2+0.42,0,1.1,1.4,k0); drift(g,-w/2-0.2,1.2,0.4,k0); drift(g,w/2-0.4,1.3,0.32,k0+5);
      // its chimney comes up through the terrace above, at the cliff's lip
      const cx=o.x+(w/2-0.5), cz=f-0.5; B(0.5,1.0,0.5,S_(C.gr[2]),cx,yU,cz,SG); B(0.62,0.1,0.62,S_(C.grL),cx,yU+1.0,cz,SG); const sc=Sp(0.24,S_(C.snow),cx,yU+1.12,cz,SG,7,5); sc.scale.y=0.35; smoke(cx,yU+1.3,cz); box(cx-0.3,cz-0.3,cx+0.3,cz+0.3);
      box(o.x-w/2-0.32,f+0.05,o.x+w/2+0.32,f+1.25);
      world.spots.push({x:o.x+dx,z:f+1.75,r:1.0,label:'Knock',who:o.name,lines:o.lines,hide:()=>Math.abs(P.y-y0)>0.8});
      o.g=g; o.y0=y0; o.f=f; }
    PEND.splice(0).forEach(([g,x,y,z])=>gSmoke(g,x,y,z));
    FACADES.forEach(o=>{ try{ facade(o); }catch(e){ console.warn('cp facade',o.name,e); } });

    // ═══ the low village's own hold-houses, and the mill ═══
    LOWH.forEach((o,i)=>{ const g=group(o.x,HT.foot,o.z,SG); hold(g,o.w,o.d,0,{h:2.2,seed:i*17+5,door:true,rock:null,smoke:gSmoke}); box(o.x-o.w/2-0.2,o.z-o.d/2-0.2,o.x+o.w/2+0.2,o.z+o.d/2+0.4);
      world.spots.push({x:o.x,z:o.z+o.d/2+0.9,r:1.0,label:'Knock',who:o.name,lines:[`Nobody answers. It’s ${o.home}’s house — out at work, by the look of the cold hearth-smoke.`],hide:()=>P.y>HT.foot+1}); });
    { const m=MILL, w=m.x1-m.x0, d=m.z1-m.z0, g=group((m.x0+m.x1)/2,HT.foot,(m.z0+m.z1)/2,SG); hold(g,w,d,0.6,{h:2.6,seed:41,door:true,rock:'back',smoke:gSmoke}); box(m.x0-0.15,m.z0-0.1,m.x1+0.15,m.z1+0.3);
      world.spots.push({x:(m.x0+m.x1)/2+0.6,z:m.z1+0.9,r:1.0,label:'Knock',who:'The Snowmelt Mill',lines:['Inside the millstones grumble round. Obed the miller is out at the wheel — go round and say good day.']});
      // the wheel: an overshot wheel under the launder, turning
      const wg=group(m.wx,HT.foot+m.wr+0.25,m.wz,MOV), rim=S_(C.woodD);
      [-0.28,0.28].forEach(x=>{ const t=new THREE.Mesh(new THREE.TorusGeometry(m.wr,0.06,5,22),rim); t.rotation.y=Math.PI/2; t.position.x=x; wg.add(t); const t2=new THREE.Mesh(new THREE.TorusGeometry(m.wr*0.55,0.04,4,16),rim); t2.rotation.y=Math.PI/2; t2.position.x=x; wg.add(t2); });
      for(let i=0;i<8;i++){ const sp=B(0.06,m.wr*2,0.08,S_(C.wood),0,-m.wr,0,wg); sp.position.set(0,0,0); sp.rotation.x=i*Math.PI/8; }
      for(let i=0;i<16;i++){ const a=i*Math.PI/8, pb=B(0.62,0.05,0.34,S_(C.plank[i%4]),0,0,0,wg); pb.position.set(0,Math.cos(a)*m.wr,Math.sin(a)*m.wr); pb.rotation.x=a; }
      { const ax=Cy(0.08,0.08,1.4,8,S_(C.iron),0,0,0,wg); ax.rotation.z=Math.PI/2; ax.position.set(0.55,0,0); }
      ANIM.push(dt=>{ wg.rotation.x-=dt*0.7; });
      // the launder from the cliff's foot out over the wheel's crown; the falls drop into its head
      const ly=HT.foot+2*m.wr+0.45; [-1,1].forEach(s=>B(0.1,ly-HT.foot,0.1,S_(C.woodD),m.wx+s*0.4,HT.foot,269.55,SG)); B(0.7,0.1,1.4,S_(C.wood),m.wx,ly,269.9,SG); [-1,1].forEach(s=>B(0.06,0.22,1.4,S_(C.woodD),m.wx+s*0.33,ly+0.08,269.9,SG));
      { const wm=new THREE.Mesh(new THREE.PlaneGeometry(0.55,1.3),WFM); wm.rotation.x=-Math.PI/2; wm.position.set(m.wx,ly+0.2,269.9); MOV.add(wm); }
      falls(m.wx,270.62,ly+0.1,HT.foot+1.2,0.5).rotation.y=0;
      // the tail-race and the pool below
      flume(m.wx-0.45,271.9,m.wx+0.45,273.2,HT.foot); pool(445.4,273.2,448.6,275.4,HT.foot); box(m.wx-0.5,269.3,m.wx+0.5,271.95);
      lamp(SG,m.x0+0.2,HT.foot+2.2,m.z1+0.05); }
    // the snowmelt: out of a spout in the town's cliff, pool to pool down the terraces
    { const x=447.0, sp=HT.town-1.4; const sg=group(x,sp,FACE.town,SG); B(1.0,0.8,0.9,S_(C.grL),0,-0.2,0.35,sg); B(0.6,0.12,1.2,S_(C.gr[3]),0,0,0.6,sg); B(0.45,0.3,0.06,S_(0x14181c),0,0.08,0.82,sg); rockLump(sg,-0.7,0.6,0.2,0.7,1,1,0.8,3,true); rockLump(sg,0.7,0.7,0.1,0.6,1,1,0.8,4,true);
      falls(x,FACE.town+1.25,sp+0.05,HT.smiths+0.3,0.5);
      pool(445.95,261.35,448.05,263.0,HT.smiths); flume(446.6,263.0,447.4,265.0,HT.smiths); falls(x,FACE.smiths+0.35,HT.smiths+0.3,HT.miners+0.3,0.55);
      pool(445.95,265.15,448.05,266.8,HT.miners); flume(446.6,266.8,447.4,269.0,HT.miners); falls(x,FACE.miners+0.35,HT.miners+0.3,HT.foot+2*MILL.wr+0.55,0.55); }

    // ═══ the Crystal Mine ═══
    { const a=ADIT, yF=HT.miners, yT=HT.smiths, cx=(a.x0+a.x1)/2;
      // the headwall over the mouth, the timbered portal, the roof slab you walk over above
      B(a.x1-a.x0+0.4,yT-(yF+3.0),0.7,S_(C.gr[1]),cx,yF+3.0,a.z1-0.05,SG); B(a.x1-a.x0+0.5,0.34,0.8,S_(C.grL),cx,yF+2.86,a.z1-0.05,SG);
      for(let r=0;r<5;r++) B(a.x1-a.x0+0.42,0.03,0.04,S_(C.grD),cx,yF+3.3+r*0.85,a.z1+0.31,SG);
      B(a.x1-a.x0+0.4,0.55,a.z1-a.z0-0.3,S_(C.gr[2]),cx,yT-0.55,(a.z0+a.z1)/2-0.15,SG); B(a.x1-a.x0+0.4,0.05,a.z1-a.z0-0.1,S_(C.snow),cx,yT-0.01,(a.z0+a.z1)/2-0.05,SG);
      [a.x0+0.35,a.x1-0.35].forEach(x=>{ B(0.32,2.95,0.32,S_(C.woodD),x,yF,a.z1+0.05,SG); }); B(a.x1-a.x0-0.2,0.34,0.4,S_(C.woodD),cx,yF+2.75,a.z1+0.05,SG);
      { const bd=group(cx,yF+3.35,a.z1+0.35,SG); B(1.7,0.45,0.06,S_(C.woodL),0,0,0,bd); B(1.76,0.05,0.08,S_(C.woodD),0,0.42,0,bd); crystal(bd,-0.6,0.05,0.04,0.7,21); crystal(bd,0.6,0.05,0.04,0.7,22); B(0.05,0.24,0.03,S_(C.woodD),0,0.1,0.04,bd); B(0.16,0.05,0.03,S_(C.woodD),0,0.24,0.04,bd); }
      // inside: timber sets, a lagged ceiling, rails, veins of crystal glowing out of the walls
      for(let z=a.z0+0.6;z<a.z1-0.2;z+=1.05){ [a.x0+0.62,a.x1-0.62].forEach(x=>B(0.2,2.7,0.2,S_(C.woodD),x,yF,z,SG)); B(a.x1-a.x0-1.0,0.2,0.24,S_(C.woodD),cx,yF+2.7,z,SG); box(a.x0+0.5,z-0.12,a.x0+0.74,z+0.12); box(a.x1-0.74,z-0.12,a.x1-0.5,z+0.12); }
      for(let x=a.x0+0.55;x<a.x1-0.5;x+=0.25) B(0.22,0.06,a.z1-a.z0,S_(C.plank[Math.round(x*4)%4]),x,yF+2.9,(a.z0+a.z1)/2,SG);
      B(a.x1-a.x0,yT-yF,0.3,S_(C.rockD),cx,yF,a.z0+0.05,SG);
      [[a.x0+0.55,1],[a.x1-0.55,-1]].forEach(([x,s],i)=>{ for(let k=0;k<4;k++){ const z=a.z0+0.5+k*0.95+hs(k,i)*0.3, y=yF+0.5+hs(i,k)*1.8; const c=crystal(SG,x,y,z,1.2+hs(k+i,3)*0.8,k*5+i); c.rotation.z=-s*1.1; } });
      for(let k=0;k<5;k++) crystal(SG,cx-0.9+k*0.45,yF+0.2+hs(k,9)*1.6,a.z0+0.3,1.5+hs(k,4),k+30);
      [-0.32,0.32].forEach(q=>B(0.05,0.06,a.rz1-a.rz0,S_(C.ironL),a.rx+q,yF,(a.rz0+a.rz1)/2,SG)); for(let z=a.rz0+0.2;z<a.rz1;z+=0.45) B(0.9,0.05,0.14,S_(C.woodD),a.rx,yF-0.01,z,SG);
      B(0.8,0.6,0.2,S_(C.woodD),a.rx,yF,a.rz1+0.15,SG);   // the buffer stop
      lamp(SG,a.x0+0.62,yF+2.3,a.z1-0.6); lamp(SG,a.x1-0.62,yF+2.3,a.z1-1.8);
      // the ore heap at the rails' end, crates of cut crystal, a barrow, a windlass
      { const hx=a.rx-1.25, hz=a.rz1-0.35; for(let k=0;k<9;k++){ const s=Sp(0.32+hs(k,1)*0.25,S_(k%3?C.ore:0x6e6a64),hx+(hs(k,2)-0.5)*0.9,yF+0.1+hs(k,3)*0.3,hz+(hs(k,4)-0.5)*0.7,SG,6,4); s.scale.y=0.7; } crystal(SG,hx,yF+0.45,hz,1.0,44); box(hx-0.7,hz-0.55,hx+0.7,hz+0.55);
        [[a.rx+1.1,a.rz1-0.6],[a.rx+1.55,a.rz1-0.1]].forEach(([x,z],k)=>{ B(0.5,0.42,0.42,S_(C.plank[k+1]),x,yF,z,SG); crystal(SG,x,yF+0.42,z,0.8,50+k); box(x-0.3,z-0.25,x+0.3,z+0.25); }); }
      // the walk over its roof, on the Smiths' Terrace
      ramp([a.x0-0.15,263.0],[a.x1+0.15,263.0],3.9,yT,yT,'walk',{ground:1});
      // the cart: run out of the adit to the heap and back
      const cart=group(a.rx,yF,a.rz0+0.6,MOV), body=group(0,0.32,0,cart); B(0.74,0.46,0.92,S_(C.woodD),0,0,0,body); for(const y of [0.08,0.38]) B(0.78,0.05,0.96,S_(C.ironL),0,y,0,body); for(let k=0;k<4;k++){ const s=Sp(0.2,S_(C.ore),(k%2-0.5)*0.3,0.5,(Math.floor(k/2)-0.5)*0.35,body,5,4); s.scale.y=0.6; } crystal(body,0.05,0.46,0,0.8,61);
      [[-0.32,-0.3],[0.32,-0.3],[-0.32,0.3],[0.32,0.3]].forEach(([x,z])=>{ const wh=Cy(0.13,0.13,0.06,10,S_(C.iron),0,0,0,cart); wh.rotation.z=Math.PI/2; wh.position.set(x,0.14,z); });
      const CART={g:cart,body,u:0,ph:0,t:0,man:null};
      ANIM.push(dt=>{ const c=CART, z0=a.rz0+0.7, z1=a.rz1-0.75; c.t+=dt; let z;
        if(c.ph===0){ c.u=Math.min(1,c.u+dt/7); z=z0+(z1-z0)*c.u; if(c.u>=1){ c.ph=1; c.t=0; } }
        else if(c.ph===1){ z=z1; c.body.rotation.x=-Math.min(0.7,c.t*1.2)*(c.t<2?1:Math.max(0,1-(c.t-2)*1.5)); if(c.t>3.2){ c.ph=2; c.body.rotation.x=0; } }
        else if(c.ph===2){ c.u=Math.max(0,c.u-dt/7); z=z0+(z1-z0)*c.u; if(c.u<=0){ c.ph=3; c.t=0; } }
        else { z=z0; if(c.t>5){ c.ph=0; } }
        c.g.position.z=z; if(c.man&&c.man.g&&c.man.g.visible){ const mz=z-0.95, my=yF+0.02; c.man.x=a.rx; c.man.z=mz; c.man.y=my; c.man.g.position.set(a.rx,my,mz); c.man.g.rotation.y=c.ph===2||c.ph===3?Math.PI:0; c.man.rest=c.man.g.rotation.y; } });
      world.spots.push({x:cx,z:a.z0+1.1,r:1.3,label:'Look',who:'The crystal vein',hide:()=>Math.abs(P.y-yF)>0.8,action:()=>{ ENGINE.speak('The crystal vein',['The vein runs blue-white through the rock, lit from inside like frost with the sun behind it. The miners follow it a hand’s breadth at a time.','“Surely there is a vein for the silver… But where shall wisdom be found? …Behold, the fear of the Lord, that is wisdom; and to depart from evil is understanding.” — Job 28'],null,()=>jw('cpVein','In the Crystal Mine under Crystalpeak’s terraces the vein glows blue out of the rock. The miners can dig out every treasure in the mountain — but wisdom isn’t down there. “The fear of the Lord, that is wisdom.” (Job 28:28)','The Crystal Mine')); }});
      ATT.cart=CART; ATT.adit={yF,yT}; }

    // ═══ the smithy in the rock, on the Smiths' Terrace ═══
    { const x0=454.4, x1=458.6, f=FACE.town, y0=HT.smiths, cx=(x0+x1)/2, fr=f+1.55, g=SG, SH=3.6, ow=2.7;
      B(x1-x0,SH,0.45,S_(C.core),cx,y0,f-0.02,g); B(ow+0.1,2.4,0.04,S_(0x15120f),cx,y0,f+0.22,g);   // the back of it, and the forge-room's dark
      [-1,1].forEach(s=>{ const xa=s<0?x0:cx+ow/2, xb=s<0?cx-ow/2:x1; B(xb-xa,SH,fr-f-0.2,S_(C.core),(xa+xb)/2,y0,(f+0.2+fr)/2,g); B(xb-xa+0.06,SH,0.1,S_(C.gr[s<0?1:3]),(xa+xb)/2,y0,fr-0.02,g); });
      B(ow+0.2,SH-2.4,fr-f-0.2,S_(C.core),cx,y0+2.4,(f+0.2+fr)/2,g); B(ow+0.5,0.4,0.3,S_(C.grL),cx,y0+2.3,fr,g); archTop(g,cx,y0+2.7,fr,0.95,0.12,S_(C.grL),0.26);
      [-1,1].forEach(s=>B(0.5,SH+0.1,0.45,S_(C.grL),cx+s*((x1-x0)/2-0.1),y0,fr-0.1,g));
      B(x1-x0+0.4,0.34,0.5,S_(C.grL),cx,y0+SH,fr-0.2,g); B(x1-x0+0.5,0.12,0.8,S_(C.snow),cx,y0+SH+0.34,fr-0.35,g); icicles(g,x0-0.15,x1+0.15,y0+SH,fr+0.06,77);
      // the hearth inside the arch, its hood and bellows; the anvil out front, the quench trough, the tool rack
      const hx=cx-0.7, hz=f+0.62; B(1.1,0.7,0.6,S_(C.grD),hx,y0,hz,g); const coal=B(0.8,0.1,0.4,FORGE,hx,y0+0.7,hz,g); const hood=prism(1.2,0.9,0.7,S_(C.gr[3])); hood.position.set(hx,y0+1.55,hz); g.add(hood); B(0.4,1.0,0.4,S_(C.gr[3]),hx,y0+2.4,hz-0.1,g);
      { const bl=group(hx+0.85,y0+0.55,hz,g); B(0.5,0.08,0.6,S_(C.woodD),0,0,0,bl); B(0.5,0.3,0.5,S_(0x5a3a24),0,0.08,0,bl); B(0.5,0.08,0.6,S_(C.woodD),0,0.38,0,bl); }
      const ax=cx+0.5, az=fr+0.7; B(0.36,0.5,0.36,S_(C.woodD),ax,y0,az,g); { const an=group(ax,y0+0.5,az,g); B(0.62,0.14,0.22,S_(C.iron),0,0.08,0,an); B(0.34,0.08,0.18,S_(C.iron),0,0,0,an); Co(0.1,0.26,6,S_(C.iron),0.42,0.08,0,an).rotation.z=-Math.PI/2; }
      B(1.1,0.45,0.5,S_(C.woodD),cx-1.55,y0,fr+0.55,g); { const wm=new THREE.Mesh(new THREE.PlaneGeometry(0.95,0.38),POOLM); wm.rotation.x=-Math.PI/2; wm.position.set(cx-1.55,y0+0.43,fr+0.55); SG.add(wm); }
      { const rk=group(cx+1.6,y0,fr+0.1,g); [-0.4,0.4].forEach(q=>B(0.06,1.6,0.06,S_(C.woodD),q,0,0,rk)); B(0.9,0.06,0.06,S_(C.woodD),0,1.4,0,rk); for(let k=0;k<4;k++){ B(0.04,0.5,0.03,S_(C.iron),-0.3+k*0.2,0.85,0.03,rk); B(0.14,0.08,0.06,S_(C.iron),-0.3+k*0.2,0.82,0.03,rk); } }
      lamp(g,x0+0.3,y0+2.4,fr+0.05); lamp(g,x1-0.3,y0+2.4,fr+0.05);
      box(x0-0.3,f,cx-ow/2,fr+0.1); box(cx+ow/2,f,x1+0.3,fr+0.1); box(hx-0.6,f,hx+1.15,f+1.0); box(ax-0.25,az-0.25,ax+0.25,az+0.25); box(cx-2.15,fr+0.25,cx-1.0,fr+0.85); box(cx+1.4,fr-0.05,cx+1.9,fr+0.25);
      { const cx2=cx+1.2, cz2=f-0.5; B(0.6,1.4,0.6,S_(C.gr[1]),cx2,HT.town,cz2,SG); B(0.72,0.12,0.72,S_(C.grL),cx2,HT.town+1.4,cz2,SG); smoke(cx2,HT.town+1.7,cz2); box(cx2-0.35,cz2-0.35,cx2+0.35,cz2+0.35); }
      // sparks off the anvil, the coals breathing
      const SPK=[]; for(let k=0;k<7;k++){ const s=Sp(0.03,glow(0xffb040),ax,y0+0.7,az,MOV,4,3); SPK.push({m:s,t:k/7,a:k*0.9}); }
      ANIM.push((dt,t)=>{ const f2=0.75+0.25*Math.sin(t*7)*Math.sin(t*3.1); coal.material.color.setRGB(1,0.42+0.2*f2,0.12*f2); const beat=(t*1.25)%1;
        SPK.forEach(s=>{ const u=(beat+s.t*0.15)%1; s.m.visible=beat<0.35&&ATT.smith&&ATT.smith.g&&ATT.smith.g.visible; s.m.position.set(ax+Math.cos(s.a)*u*0.7,y0+0.72+u*0.9-u*u*1.2,az+Math.sin(s.a)*u*0.7); }); });
      ATT.anvil={x:ax,z:az,y:y0}; }

    // ═══ the gallery stair up the cliff, from the foot to Miners' Row ═══
    { const G=GAL, ya=HT.foot, yb=HT.miners, n=Math.round((G.b[0]-G.a[0])/0.32);
      ramp(G.a,G.b,G.w,ya,yb,'stair',{ground:1}); ramp(G.land[0],G.land[1],G.lw,yb,yb,'walk',{ground:1});
      for(let i=0;i<n;i++){ const u=(i+0.5)/n, x=G.a[0]+(G.b[0]-G.a[0])*u, y=ya+(yb-ya)*(i+1)/n; B((G.b[0]-G.a[0])/n+0.02,0.08,G.w,S_(C.plank[i%4]),x,y-0.08,G.a[1],SG);
        if(i%4===2){ B(0.12,0.12,0.6,S_(C.iron),x,y-0.32,G.a[1]-0.35,SG); const by=y-0.55; const br=B(0.08,0.08,0.75,S_(C.iron),x,by,G.a[1]-0.1,SG); br.rotation.x=0.6; } }
      // the outer rail on iron stanchions, lamps on every few; the landing over the lip
      const L=Math.hypot(G.b[0]-G.a[0],yb-ya), an=Math.atan2(yb-ya,G.b[0]-G.a[0]), rz=G.a[1]+G.w/2-0.04;
      { const r=B(L,0.06,0.06,S_(C.iron),0,0,0,SG); r.position.set((G.a[0]+G.b[0])/2,(ya+yb)/2+0.9,rz); r.rotation.z=an; }
      for(let i=0;i<=n;i+=3){ const u=i/n, x=G.a[0]+(G.b[0]-G.a[0])*u, y=ya+(yb-ya)*u; B(0.05,0.92,0.05,S_(C.iron),x,y,rz,SG); if(i%9===0&&i>0) lamp(SG,x,y+1.5,rz-0.3); }
      for(let i=0;i<=n;i+=6){ const u=i/n, x=G.a[0]+(G.b[0]-G.a[0])*u, y=ya+(yb-ya)*u; if(y<1.2) continue; B(0.14,y-0.1,0.14,S_(C.woodD),x,HT.foot,G.a[1]+G.w/2-0.1,SG); box(x-0.1,G.a[1]+G.w/2-0.2,x+0.1,G.a[1]+G.w/2); }
      box(G.a[0]+0.3,G.a[1]-G.w/2,G.a[0]+3.6,G.a[1]+G.w/2);   // the low end, where you'd walk into the treads
      const lx=G.land[0][0]; for(let z=G.land[1][1];z<G.land[0][1];z+=0.3) B(G.lw,0.08,0.28,S_(C.plank[Math.round(z*3)%4]),lx,yb-0.08,z+0.15,SG);
      B(0.06,0.06,G.land[0][1]-G.land[1][1]+0.2,S_(C.iron),lx+G.lw/2-0.04,yb+0.9,(G.land[0][1]+G.land[1][1])/2,SG); [G.land[1][1],G.land[0][1]].forEach(z=>B(0.05,0.92,0.05,S_(C.iron),lx+G.lw/2-0.04,yb,z,SG));
      OBU.push({x0:lx+G.lw/2-0.12,z0:G.land[1][1],x1:lx+G.lw/2+0.05,z1:G.land[0][1]+0.1,y0:yb-0.2,y1:yb+1.2}); }

    // ═══ the basket lift ═══
    const LF={at:0,ride:null}; ATT.lift=LF;
    { const x=LIFT.x, zb=LIFT.zb, yT=HT.town, yB=HT.foot, ph=yT+3.5;
      for(let z=LIFT.d0;z<LIFT.d1;z+=0.3) B(1.7,0.08,0.28,S_(C.plank[Math.round(z*3)%4]),x,yT-0.06,z+0.15,SG);
      [-0.8,0.8].forEach(q=>{ B(0.14,0.5,0.9,S_(C.woodD),x+q,yT-0.5,FACE.town+0.05,SG); B(0.12,ph-yT+0.2,0.16,S_(C.woodD),x+q,yT,LIFT.d1-0.1,SG); const br=B(0.1,0.1,2.8,S_(C.woodD),x+q,0,0,SG); br.position.set(x+q,yT+1.8,(LIFT.d0+LIFT.d1)/2-0.1); br.rotation.x=-0.85;
        B(0.06,0.06,1.6,S_(C.iron),x+q,yT+0.9,(LIFT.d0+LIFT.d1)/2+0.4,SG); });
      B(1.8,0.18,0.2,S_(C.woodD),x,ph,LIFT.d1-0.1,SG); B(0.2,0.2,zb-LIFT.d1+0.5,S_(C.woodD),x,ph,(zb+LIFT.d1)/2+0.05,SG);
      const pul=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.24,0.1,12),mt(C.iron)); pul.rotation.z=Math.PI/2; pul.position.set(x,ph-0.12,zb); MOV.add(pul);
      // the winch: a drum between two cheeks, a capstan's spokes
      const dz=LIFT.d0+0.45; [-0.62,0.62].forEach(q=>B(0.1,0.9,0.5,S_(C.woodD),x+q,yT,dz,SG)); const drum=group(x,yT+0.7,dz,MOV); { const dm=Cy(0.3,0.3,1.1,12,S_(C.wood),0,-0.55,0,drum); dm.rotation.z=Math.PI/2; dm.position.set(0,0,0); for(let i=0;i<4;i++){ const sp=B(0.06,1.5,0.06,S_(C.woodL),0,-0.75,0,drum); sp.position.set(0.72,0,0); sp.rotation.x=i*Math.PI/4; } }
      { const rl=Math.hypot(zb-dz,ph-0.12-(yT+1.0)), r2=Cy(0.025,0.025,rl,4,S_(C.rope),0,0,0,MOV); r2.position.set(x,(ph-0.12+yT+1.0)/2,(zb+dz)/2); r2.rotation.x=Math.atan2(zb-dz,ph-0.12-(yT+1.0)); }
      box(x-0.75,dz-0.3,x+0.75,dz+0.3); OBU.push({x0:x-0.75,z0:dz-0.3,x1:x+0.75,z1:dz+0.3,y0:yT-0.2,y1:yT+1.2});
      [-0.85,0.85].forEach(q=>{ B(0.05,0.9,LIFT.d1-LIFT.d0-0.6,S_(C.woodL),x+q,yT,(LIFT.d0+LIFT.d1)/2+0.3,SG); OBU.push({x0:x+q-0.06,z0:LIFT.d0+0.5,x1:x+q+0.06,z1:LIFT.d1,y0:yT-0.2,y1:yT+1.0}); });
      lamp(SG,x-0.85,yT+1.9,LIFT.d1-0.3); lamp(SG,x+0.85,yT+1.9,LIFT.d1-0.3);
      // the basket: a timber cage with wicker sides, a yoke and its chains
      const BK=group(x,yB,zb,MOV); B(1.15,0.1,1.15,S_(C.wood),0,0,0,BK); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>B(0.07,1.05,0.07,S_(C.woodD),a*0.54,0.1,b*0.54,BK));
      for(const y of [0.35,0.65,1.0]) [-1,1].forEach(s=>{ B(1.12,0.06,0.04,S_(C.woodL),0,0.1+y-0.06,s*0.55,BK); B(0.04,0.06,1.12,S_(C.woodL),s*0.55,0.1+y-0.06,0,BK); });
      for(let i=0;i<8;i++) [-1,1].forEach(s=>{ B(0.12,0.55,0.02,S_(0xa8844e),-0.48+i*0.137,0.12,s*0.56,BK); B(0.02,0.55,0.12,S_(0xa8844e),s*0.56,0.12,-0.48+i*0.137,BK); });
      B(0.2,0.12,0.2,S_(C.iron),0,1.85,0,BK); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{ const ch=B(0.02,0.95,0.02,S_(C.ironL),0,0,0,BK); ch.position.set(a*0.27,1.6,b*0.27); ch.rotation.set(b*0.5,0,-a*0.5); });
      const rope=new THREE.Mesh(new THREE.CylinderGeometry(0.028,0.028,1,4),mt(C.rope)); MOV.add(rope);
      // the foot of it: a timber frame, the bell to ring for the basket
      [[-0.85,-0.75],[0.85,-0.75],[-0.85,0.75],[0.85,0.75]].forEach(([a,b])=>{ B(0.14,2.6,0.14,S_(C.woodD),x+a,yB,zb+b,SG); }); [-0.75,0.75].forEach(b=>B(1.84,0.14,0.14,S_(C.woodD),x,yB+2.6,zb+b,SG));
      [[-0.85,-0.75],[0.85,-0.75],[-0.85,0.75],[0.85,0.75]].forEach(([a,b])=>box(x+a-0.1,zb+b-0.1,x+a+0.1,zb+b+0.1));
      { const bx=x+1.5, bz=zb+1.3; B(0.12,2.0,0.12,S_(C.woodD),bx,yB,bz,SG); B(0.5,0.08,0.08,S_(C.woodD),bx-0.2,yB+1.95,bz,SG); Co(0.14,0.24,8,S_(C.gold),bx-0.38,yB+1.62,bz,SG); box(bx-0.1,bz-0.1,bx+0.1,bz+0.1); lamp(SG,bx,yB+1.7,bz+0.05); }
      const place=y=>{ BK.position.y=y; const top=ph-0.24, bot=y+1.9, L=Math.max(0.05,top-bot); rope.scale.y=L; rope.position.set(x,(top+bot)/2,zb); };
      place(LF.at?yT-0.05:yB);
      const busy=()=>!!LF.ride;
      const go=up=>{ if(busy()||ENGINE.busy) return; if(world.mounted&&world.mounted()){ UI.toast('🐴 Leave your mount — the basket will not take a horse.',1800); return; }
        const fetch=(LF.at===1)!==up?0:3.4, dur=9.0; LF.ride={up,ph:fetch?'fetch':'go',u:0,fetch,dur}; ENGINE.hold(fetch+dur+0.4); if(ENGINE.K.sheathe) ENGINE.K.sheathe(); if(typeof SFX!=='undefined') try{ SFX.play('stairStep'); }catch(e){} };
      LF.go=go;
      world.spots.push({x,z:LIFT.d1-0.35,r:1.0,label:'Ride down',who:'The basket lift',hide:()=>busy()||Math.abs(P.y-yT)>0.8,action:()=>go(false)});
      world.spots.push({x,z:zb+1.25,r:1.3,label:'Ride up',who:'The basket lift',hide:()=>busy()||Math.abs(P.y-yB)>0.8,action:()=>go(true)});
      ANIM.push(dt=>{ const r=LF.ride; if(!r) return;
        if(r.ph==='fetch'){ r.u=Math.min(1,r.u+dt/r.fetch); const e=r.u<0.5?2*r.u*r.u:1-Math.pow(-2*r.u+2,2)/2; const from=r.up?yT-0.05:yB, to=r.up?yB:yT-0.05; place(from+(to-from)*e); drum.rotation.x+=dt*(r.up?-2.4:2.4); if(r.u>=1){ r.ph='go'; r.u=0; LF.at=r.up?0:1; } return; }
        r.u=Math.min(1,r.u+dt/r.dur); const e=r.u<0.5?2*r.u*r.u:1-Math.pow(-2*r.u+2,2)/2, from=r.up?yB:yT-0.05, to=r.up?yT-0.05:yB, y=from+(to-from)*e; place(y); drum.rotation.x+=dt*(r.up?1.6:-1.6);
        P.x=x; P.z=zb; LF.y=y+0.12; P.face=Math.PI;
        if(r.u>=1){ LF.ride=null; LF.at=r.up?1:0; if(r.up){ P.x=x; P.z=LIFT.d0+1.25; P.y=yT; } else { P.x=x; P.z=zb+1.3; P.y=yB; } P.face=r.up?Math.PI:0;
          jw('cpLift','At Crystalpeak I rode the basket lift up the Lift Cut, the whole cliff going by a hand’s breadth away, Old Asa singing at his winch. “He that keepeth thee will not slumber.”','The basket lift'); try{ GAME.save(); }catch(e){} } });
      ATT.liftY=()=>LF.ride&&LF.ride.ph==='go'?LF.y:null; }

    // ═══ the hot spring's arcade ═══
    { const y=gy(465,235.5), z=SPRING.z0-0.55, xs=[461.9,463.45,465.0,466.55,468.1], H=2.2;
      xs.forEach(x=>{ B(0.42,H,0.42,S_(C.gr[2]),x,y,z,SG); B(0.56,0.16,0.56,S_(C.grL),x,y,z,SG); B(0.54,0.14,0.54,S_(C.grL),x,y+H-0.14,z,SG); box(x-0.24,z-0.24,x+0.24,z+0.24); });
      for(let i=0;i<xs.length-1;i++){ const cx=(xs[i]+xs[i+1])/2; archTop(SG,cx,y+H-0.62,z,0.56,0.1,S_(C.grL),0.36); const hl=group(cx,y+H-0.1,z,SG); B(0.03,0.3,0.03,C.iron,0,-0.3,0,hl); const m=new THREE.Mesh(new THREE.OctahedronGeometry(0.1,0),CRY); m.scale.y=1.5; m.position.y=-0.42; hl.add(m); }
      B(xs[4]-xs[0]+0.6,0.4,0.6,S_(C.gr[1]),(xs[0]+xs[4])/2,y+H,z,SG); B(xs[4]-xs[0]+0.8,0.12,0.8,S_(C.grL),(xs[0]+xs[4])/2,y+H+0.4,z,SG);
      { const rf=B(xs[4]-xs[0]+0.8,0.12,1.6,S_(C.slate),(xs[0]+xs[4])/2,y+H+0.62,z-0.5,SG); rf.rotation.x=-0.35; const sn=B(xs[4]-xs[0]+0.8,0.1,1.5,S_(C.snow),(xs[0]+xs[4])/2,y+H+0.74,z-0.5,SG); sn.rotation.x=-0.35; icicles(SG,xs[0]-0.3,xs[4]+0.3,y+H+0.4,z+0.4,88); }
      [237.0,238.7].forEach((bz,k)=>{ const bg=group(461.25,y,bz,SG); bg.rotation.y=Math.PI/2; B(1.1,0.1,0.4,S_(C.grL),0,0.4,0,bg); [-0.4,0.4].forEach(d=>B(0.18,0.4,0.34,S_(C.gr[3]),d,0,0,bg)); box(461.0,bz-0.6,461.5,bz+0.6); });
      { const tg=group(468.4,y,239.4,SG); [-0.3,0.3].forEach(q=>B(0.05,1.2,0.05,S_(C.woodD),q,0,0,tg)); B(0.7,0.04,0.04,S_(C.woodD),0,1.15,0,tg); [0xf0ece0,0xc8d8e8].forEach((c,k)=>B(0.24,0.5,0.03,S_(c),-0.15+k*0.3,0.62,0.02,tg)); box(468.0,239.2,468.8,239.6); } }

    // ═══ the lookout on the summit ═══
    { const L0=LOOKOUT, ys=gy(L0.x,L0.z), yt=ys+0.36;
      const dais=new THREE.Mesh(new THREE.CylinderGeometry(L0.r+0.2,L0.r+0.35,yt-ys+0.3,16),S_(C.gr[2])); dais.position.set(L0.x,ys+(yt-ys-0.3)/2,L0.z); SG.add(dais); const cap=new THREE.Mesh(new THREE.CylinderGeometry(L0.r+0.22,L0.r+0.22,0.06,16),S_(C.grL)); cap.position.set(L0.x,yt-0.03,L0.z); SG.add(cap);
      for(let i=0;i<9;i++){ const a=Math.PI/2+i*Math.PI/8; B(0.26,0.55,0.26,S_(C.gr[i%5]),L0.x+Math.cos(a)*(L0.r+0.05),yt,L0.z+Math.sin(a)*(L0.r+0.05),SG); }
      ramp([L0.x-L0.r-0.2,L0.z],[L0.x+L0.r+0.2,L0.z],2*L0.r+0.3,yt,yt,'walk',{ground:1}); OBU.push({x0:L0.x-L0.r-0.3,z0:L0.z-L0.r,x1:L0.x-L0.r+0.2,z1:L0.z+L0.r,y0:yt-0.2,y1:yt+0.6});
      // the spyglass on its tripod, a bench looking west over the realm, the beacon, a pennant
      const sg=group(L0.x-0.3,yt,L0.z-0.45,SG); [0,2.1,4.2].forEach(a=>{ const l=B(0.03,1.1,0.03,S_(C.woodD),Math.cos(a)*0.18,0,Math.sin(a)*0.18,sg); l.rotation.set(Math.sin(a)*0.18,0,-Math.cos(a)*0.18); }); { const tb=Cy(0.05,0.07,0.8,8,S_(C.gold),0,0,0,sg); tb.rotation.z=Math.PI/2+0.15; tb.position.set(-0.15,1.12,0); }
      const bx=L0.x+0.2, bz=L0.z+0.25, bg=group(bx,yt,bz,SG); bg.rotation.y=Math.PI/2; B(1.0,0.08,0.34,S_(C.woodL),0,0.4,0,bg); [-0.38,0.38].forEach(d=>B(0.08,0.4,0.3,S_(C.woodD),d,0,0,bg));
      OBU.push({x0:bx-0.2,z0:bz-0.5,x1:bx+0.2,z1:bz+0.5,y0:yt-0.2,y1:yt+0.5});
      const bcx=L0.x+0.45, bcz=L0.z-0.45; Cy(0.22,0.14,0.7,8,S_(C.iron),bcx,yt,bcz,SG); const fire=Sp(0.18,glow(0xffa040),bcx,yt+0.8,bcz,MOV,6,5); OBU.push({x0:bcx-0.25,z0:bcz-0.25,x1:bcx+0.25,z1:bcz+0.25,y0:yt-0.2,y1:yt+1.0});
      { const px=L0.x+0.55, pz=L0.z+0.6; B(0.06,3.4,0.06,S_(C.woodD),px,yt,pz,SG); const pen=B(0.8,0.4,0.02,S_(0x6aa0d0),px+0.42,yt+2.9,pz,MOV); ANIM.push((dt,t)=>{ pen.rotation.y=Math.sin(t*2.2)*0.25; pen.scale.x=1+Math.sin(t*5)*0.04; }); }
      ANIM.push((dt,t)=>{ const n=isNight(); fire.visible=n; if(n) fire.scale.setScalar(0.9+0.2*Math.sin(t*9)*Math.sin(t*4.3)); });
      const LOOK={x:bx,z:bz,y:yt,face:-Math.PI/2,name:'The summit lookout',view:'The whole realm laid out below you, small and clear: the North Water and its isle to the west, the Crystal River running south through its ravine, the desert shimmering past it, the forest of the south like moss, and far off a smudge that is Hellgate. The wind is very cold and very clean. “I will lift up mine eyes unto the hills, from whence cometh my help. My help cometh from the Lord, which made heaven and earth.”',r:1.0};
      world.spots.push({x:bx,z:bz,r:1.1,label:'Sit and look',who:'The summit lookout',hide:()=>P.y<yt-0.6,action:()=>{ if(typeof IMMERSE!=='undefined'&&IMMERSE.sitLook) IMMERSE.sitLook(LOOK); jw('cpLook','I sat at the lookout on Crystalpeak’s summit and looked over the whole realm, as small as a map. “My help cometh from the Lord, which made heaven and earth.” (Psalm 121:2)','The summit lookout'); }});
      world.spots.push({x:L0.x-0.3,z:L0.z-0.45,r:0.9,label:'Look through',who:'The spyglass',hide:()=>P.y<yt-0.6,lines:['Through the glass: a cart on the high road, a hawk turning over the ravine, the Stormgate towers like needles in the south. And on the Isle of Quiet, very small, a man in a brown habit waving.']});
      // snow blown off the top in a plume
      const PL=[]; for(let k=0;k<16;k++){ const s=Sp(0.3,0xffffff,0,0,0,MOV,6,4); s.material=s.material.clone(); s.material.transparent=true; s.material.depthWrite=false; PL.push({m:s,t:k/16,o:hs(k,3)}); }
      ANIM.push(dt=>PL.forEach(p=>{ p.t=(p.t+dt*0.09)%1; p.m.position.set(461.5+p.t*16,ys+2.2+p.t*3.5+p.o*1.2,227.6+p.t*3+p.o*2); p.m.scale.setScalar(0.6+p.t*3.2); p.m.material.opacity=0.32*(1-p.t)*Math.min(1,p.t*6); })); }

    // ═══ the terraces' edges: iron rails on the high ones, snowbanks, the low village's well and the snowman ═══
    { const rail=(x0,x1,z,y,gaps)=>{ for(let x=x0;x<=x1+0.01;x+=1.0){ if(gaps.some(g=>Math.abs(x-g)<0.9)) continue; B(0.05,0.85,0.05,S_(C.iron),x,y,z,SG); if(x+1.0<=x1+0.01&&!gaps.some(g=>Math.abs(x+0.5-g)<0.9)) B(1.0,0.05,0.05,S_(C.iron),x+0.5,y+0.82,z,SG); } };
      rail(448.6,472.6,FACE.smiths-0.12,HT.smiths,[461.5,469.5]); rail(448.6,471.0,FACE.miners-0.12,HT.miners,[458.5]);
      rail(448.6,473.6,FACE.town-0.12,HT.town,[449.5,466.5,468.5]);
      [[448.2,457.8],[459.2,471.0]].forEach(([x0,x1])=>box(x0,FACE.miners-0.2,x1,FACE.miners-0.06));   // the rail along Miners' Row holds you (the higher edges are too high to step off anyway)
      for(let k=0;k<14;k++){ const x=447+hs(k,7)*25, z=[FACE.town+0.25,FACE.smiths+0.25,FACE.miners+0.3][k%3], y=[HT.smiths,HT.miners,HT.foot][k%3]; const s=Sp(0.4+hs(k,8)*0.3,S_(C.snow),x,y+0.02,z,SG,7,4); s.scale.set(1.5,0.3,0.8); }
      // the well on the foot's green, a sled and a snowman, a woodpile
      const wx=461.2, wz=272.6; { const wg=group(wx,HT.foot,wz,SG); const wl=new THREE.Mesh(new THREE.CylinderGeometry(0.62,0.66,0.7,12),S_(C.gr[2])); wl.position.y=0.35; wg.add(wl); [-0.55,0.55].forEach(q=>B(0.1,1.5,0.1,S_(C.woodD),q,0.6,0,wg)); B(1.3,0.1,0.1,S_(C.woodD),0,2.0,0,wg); const r=prism(1.5,0.5,0.9,S_(C.slate)); r.position.y=2.1; wg.add(r); const s=B(1.4,0.08,0.86,S_(C.snow),0,2.18,0,wg); s.rotation.x=0; Cy(0.15,0.13,0.25,8,S_(C.wood),0,1.2,0,wg); box(wx-0.7,wz-0.7,wx+0.7,wz+0.7); }
      { const sx=456.2, sz=275.8; Sp(0.45,S_(C.snow),sx,HT.foot+0.42,sz,SG,10,8); Sp(0.33,S_(C.snow),sx,HT.foot+1.06,sz,SG,10,8); Sp(0.23,S_(C.snow),sx,HT.foot+1.52,sz,SG,10,8); Co(0.05,0.2,5,S_(0xe0782a),sx,HT.foot+1.48,sz+0.22,SG).rotation.x=Math.PI/2;
        [-0.08,0.08].forEach(q=>Sp(0.03,0x1a1a1a,sx+q,HT.foot+1.6,sz+0.2,SG,4,3)); B(0.5,0.05,0.12,S_(0xb83a3a),sx,HT.foot+1.28,sz+0.12,SG); [-1,1].forEach(s=>{ const a=B(0.04,0.6,0.04,S_(C.woodD),sx+s*0.45,HT.foot+0.95,sz,SG); a.rotation.z=-s*0.9; }); box(sx-0.5,sz-0.5,sx+0.5,sz+0.5);
        const sl=group(sx+1.4,HT.foot,sz+0.6,SG); sl.rotation.y=0.4; B(0.5,0.06,1.2,S_(C.wood),0,0.18,0,sl); [-0.2,0.2].forEach(q=>{ B(0.04,0.06,1.3,S_(C.iron),q,0.02,0,sl); B(0.04,0.18,0.04,S_(C.woodD),q,0.02,-0.4,sl); B(0.04,0.18,0.04,S_(C.woodD),q,0.02,0.4,sl); }); }
      { const px=468.0, pz=272.0; for(let r=0;r<3;r++) for(let k=0;k<5-r;k++){ const l=Cy(0.12,0.12,1.0,6,S_(C.plank[(k+r)%4]),0,0,0,SG); l.rotation.x=Math.PI/2; l.position.set(px-0.5+k*0.25+r*0.12,HT.foot+0.12+r*0.21,pz); } B(1.4,0.08,0.4,S_(C.snow),px,HT.foot+0.72,pz,SG); box(px-0.75,pz-0.6,px+0.75,pz+0.6); } }

    // ═══ the town's doors are iron ═══
    { const IR=mt(C.iron), BAND=mt(C.ironL); Object.keys(REG).forEach(id=>{ const hs2=(world._hingeOf&&world._hingeOf[id])||[]; hs2.forEach(h=>{ h.children.forEach((m,i)=>{ if(!m.isMesh) return; if(i===0) m.material=IR; else if(i<3) m.material=BAND; }); for(let r=0;r<3;r++) for(let k=0;k<4;k++){ const rv=Sp(0.02,C.rivet,0.12+k*0.14,0.2+r*0.32,0.04,h,4,3); rv.userData.keep=true; } }); }); }

    // ═══ the folk at work (indoors at night, but for the lift's keepers and the watchman) ═══
    const FOLK=[];
    const person=(x,z,y,face,who,look,lines,o)=>{ try{ const f=addPerson(world,scene,look,x,z,y,who,lines,{rest:face}); if(!f) return null; f.still=true; f.y=y; f.rest=face; if(f.g){ f.g.position.y=y; f.g.rotation.y=face; } if(o&&o.sit) f.sit=true; f.cpNight=!!(o&&o.night); FOLK.push(f); return f; }catch(e){ console.warn('cp folk',who,e); return null; } };
    ATT.smith=person(ATT.anvil.x-0.75,ATT.anvil.z,ATT.anvil.y,Math.PI/2,'Tubal the smith','peasant',['Hammer and anvil, knight. I forge the miners’ picks and the lift’s iron, and the bands on every door in the hold.','My namesake was the first smith in the Book — “an instructer of every artificer in brass and iron”. I try to be worthy of the name.','The crystal’s pretty, but it’s iron holds this town up. Iron, and prayer.']);
    person(ADIT.rx-0.3,ADIT.z0+0.8,ATT.adit.yF,Math.PI,'Hiram the miner','peasant',['Mind your head — and your feet on the rails. Japheth runs that cart like it’s a racing chariot.','We follow the vein where it goes. Some days a hand’s breadth, some days nothing at all.','Read Job, the twenty-eighth chapter. Miners in the Bible! Digging out sapphires and gold — and still asking where wisdom’s to be found.']);
    { const f=person(ADIT.rx,ADIT.rz0+0.6,ATT.adit.yF,0,'Japheth the carter','peasant',['Out to the heap and back, out to the heap and back. A hundred times a day, and I sing all the way.','Crystal for Bezalel’s lamps, rock for the heap. Mind the rails!']); if(f&&ATT.cart) ATT.cart.man=f; }
    person(MILL.wx+0.9,272.4,HT.foot,Math.PI/2,'Obed the miller','peasant',['The snow up top melts a little every day, even in the cold — and it all comes down past my wheel. The mountain grinds our bread.','My grandmother was named Ruth, after the Ruth in the Book. I was named after her son.','Listen to the wheel. It never hurries and it never stops. That’s how to pray, my father said.']);
    person(LIFT.x+0.9,LIFT.d0+0.45,HT.town,-Math.PI/2,'Old Asa the lift-keeper','elder',['Ride the basket down? Step in when you’re ready — I’ll wind you gentle as a cradle.','Forty years I’ve turned this winch. Never dropped a soul. “He will not suffer thy foot to be moved: he that keepeth thee will not slumber.”','At night I sleep up here by the drum. Somebody might need bringing up.'],{night:1});
    person(LIFT.x-1.5,LIFT.zb+1.4,HT.foot,Math.PI,'Jabez the lift-man','peasant',['Ring the bell and Asa lets the basket down — or step in and I’ll give him the shout to wind you up.','Up the stairs is a long climb, and up the gallery stair longer. The basket’s quicker, and the view’s better.','“Oh that thou wouldest bless me indeed, and enlarge my coast.” That was the first Jabez’s prayer. Mine is just: don’t let the rope fray.'],{night:1});
    person(LOWH[1].x+1.2,LOWH[1].z+LOWH[1].d/2+0.8,HT.foot,0,'Bezalel the lamp-maker','elder',['Every crystal lamp in the hold I cut myself. They catch the day and give it back after dark — not a drop of oil.','The first Bezalel built the Tabernacle’s lampstand. “I have filled him with the spirit of God, in wisdom… and in all manner of workmanship.” I am a small workman, but the same Lord.','Come by at dusk and watch them wake, terrace by terrace.']);
    person(456.8,276.4,HT.foot,Math.PI*0.8,'Little Abigail','child',['We built a snowman! His name is Goliath. He’s going to lose.','My brother says the basket lift is scary. I’ve been up it nine times.']);
    person(FACADES[3].x+1.3,FACE.smiths+1.6,HT.miners,0,'Naomi','peasantF',['Sit with me a while, if you’ve the time. I like to watch the snow come down on the terraces.','The Lord brought me back to this mountain empty, years ago, and filled me up again. I named the step after it: “the step of the full cup”.','My son works the mine. He comes home blue with crystal dust, smiling.'],{sit:1});
    person(LOOKOUT.x+1.7,LOOKOUT.z+0.4,gy(LOOKOUT.x+1.7,LOOKOUT.z+0.4),-Math.PI/2,'Shammah the watchman','soldier',['From up here I can see weather coming two days off. And riders, and smoke, and the sea.','There was a Shammah who stood alone in a field of lentils and held it. I only have to hold a rock.','Sit on the bench and look as long as you like. It does a soul good to see how small the world is — and how wide.'],{night:1});
    let wasNight=null; const setFolk=n=>{ FOLK.forEach(f=>{ if(!f.g) return; const out=!n||f.cpNight; f.g.visible=out; const k=world.folk.indexOf(f); if(out&&k<0) world.folk.push(f); if(!out&&k>=0) world.folk.splice(k,1); }); };

    mergeStatic(SG);
    const W=ROOFWALK.attach(world,{box:[440,222,482,280],SURF,RAMP,OBU,OBG,LAD,key:'atCp',ladWho:'A ladder'});
    // the lift carries you: the ground under you is the basket's floor; nobody walks while it runs
    { const G1=world.ground, M1=world.canMove; world.ground=(x,z)=>{ if(x===P.x&&z===P.z){ const y=ATT.liftY(); if(y!==null) return y; } return G1(x,z); };
      // V379: no stepping off a ledge here — the engine lets the knight drop off any edge onto the realm's main ground, and every terrace of the
      //  hold is joined to it by its stairs, so he could walk off a terrace's lip, a stair's side, or the town's edge into the Lift Cut
      const inCp=(x,z)=>x>=438&&x<=490&&z>=218&&z<=282;
      world.canMove=(fx,fz,tx,tz)=>{ const me=fx===P.x&&fz===P.z; if(LF.ride&&me) return false; const ok=M1(fx,fz,tx,tz); if(!ok||!me||W.up||!inCp(tx,tz)) return ok;
        if(Math.floor(fx)!==Math.floor(tx)||Math.floor(fz)!==Math.floor(tz)){ const gf=G0(fx,fz), gt=G0(tx,tz); if(Math.abs(gt-gf)>1.1) return false; } return ok; };
      const OE=world.onEnter; world.onEnter=sp=>{ LF.ride=null; if(OE) OE(sp); }; }
    world.anim.push((t,dt)=>{ dt=Math.min(0.1,dt||0.016); if(Math.abs(P.x-462)>60||Math.abs(P.z-252)>60) return; const tt=performance.now()/1000;
      const n=isNight(); if(n!==wasNight){ wasNight=n; CRY.color.setHex(n?C.cryN:C.cry); setFolk(n); }
      ANIM.forEach(f=>f(dt,tt)); });
    world.crystalpeak={REG,get up(){ return W.up; },set up(v){ W.up=v; },cm:W.cm,SURF,RAMP,OBG,OBU,HT,FACE,FACADES,LIFT,LF,ADIT,MILL,GAL,LOOKOUT,FOLK,ATT}; }
  const ATT={};
  return {attach,decor,draw,drawAlt,REG,hold};
})();
