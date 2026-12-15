// ════════════════════════════════════════════════════════════════
//  STORMGATE, THE KING'S CITY (V391) — the capital on a map of its own, behind its main gate. In the open world the city
//  stands as it always has, walls, towers, keep and cathedral against the sky, but its gates are shut but one: walk in at
//  the main gate (the west gate) and the fade under the arch brings you out inside, in the Gate Square of a far bigger city
//  (tools/capital_city.py → data/capital_city.json → CAPCITY_DATA). It is drawn by the engine's own buildWorld
//  (land 'stormgate'): the same houses, doors and folk as everywhere, the old city's buildings by the same ids, so every
//  door, room, shop and inn is the one it always was.
//  CAPCITY.on() — whether the capital has its own map (?capital / ?capital=0, localStorage klk3d_capital, else DEFAULT)
//  CAPCITY.build(o) → the level · o = {enter(b), chapelLight(b), out:{x,z,face}}
//  CAPCITY.map(x,z) → where a spot in the old city is now: [x,z,face] (doors by id, then the old landmarks)
// ════════════════════════════════════════════════════════════════
const CAPCITY=(function(){
  const D=typeof CAPCITY_DATA!=='undefined'?CAPCITY_DATA:null, DEFAULT=true;
  const on=()=>{ if(!D) return false; try{ const q=location.search; if(/[?&]capital=0\b/.test(q)) return false; if(/[?&]capital\b/.test(q)) return true; const v=localStorage.getItem('klk3d_capital'); if(v==='1') return true; if(v==='0') return false; }catch(e){} return DEFAULT; };
  // the old city in the realm, inside its walls (its west, east and harbour gates on the edges)
  const BOX=[458.5,658.5,521.5,707.5], inOld=(x,z)=>x>BOX[0]&&x<BOX[2]&&z>BOX[1]&&z<BOX[3];
  const SP=D?D.spots:{};

  // ── the capital's own decor ──
  const K=typeof DECOR_KINDS!=='undefined'?DECOR_KINDS:{};
  const STONE=0xc9c6be, STONE_D=0x9a968c, BRONZE=0x6e5a3a, ROYAL=0x2c4c9e, GOLD=0xf2c14e, WOOD=0x6b4a2e;
  Object.assign(K,{
    cap_target(d,g){ Cy(0.04,0.05,0.9,6,WOOD,0,0,0,g); const f=Cy(0.32,0.32,0.06,14,0xf3ead6,0,0.95,0,g); f.rotation.x=Math.PI/2; [0.24,0.14,0.05].forEach((r,i)=>{ const c=Cy(r,r,0.07,14,i%2?0xf3ead6:0xb8402e,0,0.95,0.005*(i+1),g); c.rotation.x=Math.PI/2; }); },
    cap_column(d,g){ B(0.7,0.3,0.7,STONE_D,0,0,0,g); Cy(0.22,0.25,3.0,12,STONE,0,0.3,0,g); B(0.6,0.2,0.6,STONE_D,0,3.3,0,g); Sp(0.18,GOLD,0,3.75,0,g,10,8); const f=B(0.02,0.5,0.7,ROYAL,0,2.6,0.4,g); f.userData.flag=true; },
    cap_statue(d,g){ B(0.8,0.7,0.8,STONE_D,0,0,0,g); B(0.9,0.1,0.9,STONE,0,0.7,0,g);   // a robed figure with an open book: "the Word"
      const s=group(0,0.8,0,g); Cy(0.16,0.3,1.0,10,STONE,0,0,0,s); Sp(0.13,STONE,0,1.15,0,s,10,8); B(0.34,0.05,0.26,STONE,0,0.72,0.2,s).rotation.x=-0.5; [-0.18,0.18].forEach(x=>{ const a=Cy(0.05,0.05,0.45,6,STONE,x,0.45,0.1,s); a.rotation.x=-0.9; }); },
    cap_topiary(d,g){ Cy(0.3,0.25,0.35,10,0x9a6a48,0,0,0,g); Sp(0.42,0x3e7a3e,0,0.8,0,g,12,10); Sp(0.3,0x467e44,0,1.3,0,g,10,8); Sp(0.18,0x4e8a4a,0,1.65,0,g,8,6); },
    cap_bench(d,g){ B(1.1,0.07,0.36,WOOD,0,0.4,0,g); B(1.1,0.3,0.05,WOOD,0,0.5,-0.17,g); [-0.45,0.45].forEach(x=>B(0.08,0.4,0.3,0x3a3a40,x,0,0,g)); },
    cap_arch(d,g){ [-0.42,0.42].forEach(x=>Cy(0.08,0.09,1.5,8,STONE,x,0,0,g)); const a=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.08,6,12,Math.PI),flat(STONE)); a.position.y=1.5; g.add(a); B(1.0,0.14,0.3,STONE_D,0,1.9,0,g); },
    cap_crane(d,g,an){ B(0.9,0.25,0.9,0x6a6e78,0,0,0,g); const m=group(0,0.25,0,g); Cy(0.1,0.12,3.0,8,WOOD,0,0,0,m); const jib=B(0.1,0.1,2.6,WOOD,0,2.9,0.9,m); jib.rotation.x=-0.3; B(0.03,1.4,0.03,0x2a2a2e,0,1.6,2.1,m); B(0.4,0.3,0.4,0x8a6a42,0,1.3,2.1,m);
      an.push(t=>{ m.rotation.y=Math.sin(t*0.15+d.x)*0.9; }); },
    cap_bollard(d,g){ Cy(0.1,0.12,0.4,8,0x2e2e34,0,0,0,g); Sp(0.12,0x2e2e34,0,0.42,0,g,8,6); }
  });

  function build(o){ o=o||{};
    const CD={W:D.W,H:D.H,raw:D.raw,buildings:D.buildings.map(b=>Object.assign({},b)),decor:D.decor.slice(),signs:Object.assign({},D.signs),villagers:D.villagers.map(v=>Object.assign({},v)),
      barriers:[],barrierSets:{},themes:{},zones:[],towns:D.towns};
    const lv=buildWorld(CD,{id:'capital',name:'Stormgate',land:'stormgate',lift:1.25,viewMin:150,sealed:()=>false,chapelLight:b=>o.chapelLight?o.chapelLight(b):false,enter:b=>o.enter?o.enter(b):null,hollow:()=>null});
    lv.speed=5.0; lv.capital=true; lv.scene.fog.near=70; lv.scene.fog.far=190; lv.spots0=lv.spots.length;
    const G=(x,z)=>lv.ground(x,z), scene=lv.scene;
    // ── the towers on the walls, the gatehouse, the bunting up the Avenue ──
    { const g=new THREE.Group(); g.name='capital-walls'; const ROOF=0x2c4c9e, STN=0xb3b4b8, DK=0x8a8c94, LT=0xd0d2d6, IRON=0x3a3a40, M={}, m=c=>M[c]||(M[c]=new THREE.MeshLambertMaterial({color:c}));
      const mesh=(geo,c,x,y,z,ry,par)=>{ const q=new THREE.Mesh(geo,m(c)); q.position.set(x,y,z); if(ry) q.rotation.y=ry; q.castShadow=true; q.receiveShadow=true; (par||g).add(q); return q; };
      const CB=[];
      const tower=(tx,tz,r,h,flag)=>{ const base=G(tx,tz)-0.6, t=new THREE.Group(); t.position.set(tx,base,tz); g.add(t); CB.push([tx,tz,r*1.15,base+h+r*2]);
        mesh(new THREE.CylinderGeometry(r,r*1.08,h,16),STN,0,h/2,0,0,t); for(let y=0.6;y<h-0.4;y+=0.9) mesh(new THREE.CylinderGeometry(r*1.01,r*1.01,0.06,16),DK,0,y,0,0,t);
        mesh(new THREE.CylinderGeometry(r*1.16,r,0.3,16),DK,0,h+0.15,0,0,t); const n=Math.round(r*7); for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; mesh(new THREE.BoxGeometry(0.28,0.38,0.2),LT,Math.cos(a)*r*1.12,h+0.49,Math.sin(a)*r*1.12,-a,t); }
        mesh(new THREE.ConeGeometry(r*1.05,r*2.0,16),ROOF,0,h+0.3+r,0,0,t);
        if(flag){ mesh(new THREE.CylinderGeometry(0.025,0.025,0.9,5),IRON,0,h+0.3+r*2+0.4,0,0,t); const f=mesh(new THREE.BoxGeometry(0.5,0.3,0.02),GOLD,0.27,h+0.3+r*2+0.7,0,0,t); f.userData.flag=true; }
        for(let i=0;i<4;i++){ const a=i/4*Math.PI*2+0.4; mesh(new THREE.BoxGeometry(0.08,0.55,0.05),0x1a1a20,Math.cos(a)*r,h*0.55,Math.sin(a)*r,-a+Math.PI/2,t); } };
      D.towers.forEach(([x,z,r])=>tower(x,z,r,r>1.3?5.2:4.4,r>1.3));
      const GH=D.gatehouse; GH.towers.forEach(([x,z])=>tower(x,z,1.3,5.6,true));
      { const mx=GH.x+0.5, mz=GH.y+GH.n/2, gy=G(mx+1,mz), gg=new THREE.Group(); gg.position.set(mx,0,mz); gg.rotation.y=Math.PI/2; g.add(gg); const span=GH.n+0.2, wt=gy+3.6;
        mesh(new THREE.BoxGeometry(span+1.8,1.0,1.3),STN,0,wt-0.5,0,0,gg); const ar=new THREE.Mesh(new THREE.TorusGeometry(span/2,0.16,6,14,Math.PI),m(LT)); ar.position.set(0,gy+2.2,0.66); gg.add(ar); ar.castShadow=true;
        for(let i=0;i<=GH.n*3;i++) mesh(new THREE.BoxGeometry(0.06,0.9,0.06),IRON,-span/2+0.1+i*(span-0.2)/(GH.n*3),gy+2.45,0.55,0,gg);
        for(const s2 of [-1,1]){ mesh(new THREE.BoxGeometry(0.55,1.5,0.03),ROOF,s2*(span/2+0.55),wt-1.6,0.68,0,gg); mesh(new THREE.BoxGeometry(0.2,0.2,0.04),GOLD,s2*(span/2+0.55),wt-1.4,0.7,0,gg); } }
      const pen=[], cols=[0x2c4c9e,0xf2c14e,0xf4eede,0xb8402e], V=new THREE.Vector3(), Q=new THREE.Quaternion(), S3=new THREE.Vector3(1,1,1), M4=new THREE.Matrix4(), Eu=new THREE.Euler();
      for(const [x0,z0,x1,z1] of D.bunting){ const L=Math.hypot(x1-x0,z1-z0), n=Math.floor(L/0.45), y0=Math.max(G(x0,z0),G(x1,z1))+2.6, ry=-Math.atan2(z1-z0,x1-x0); for(let i=0;i<n;i++){ const u=(i+0.5)/n; pen.push([x0+(x1-x0)*u,y0-Math.sin(u*Math.PI)*0.5,z0+(z1-z0)*u,ry,cols[i%4]]); } }
      if(pen.length){ const tri=new THREE.BufferGeometry(); tri.setAttribute('position',new THREE.Float32BufferAttribute([-0.13,0,0, 0.13,0,0, 0,-0.3,0],3)); tri.computeVertexNormals();
        const im=new THREE.InstancedMesh(tri,new THREE.MeshLambertMaterial({side:THREE.DoubleSide}),pen.length), col=new THREE.Color(); pen.forEach((p,i)=>{ V.set(p[0],p[1],p[2]); Q.setFromEuler(Eu.set(0,p[3],0)); im.setMatrixAt(i,M4.compose(V,Q,S3)); im.setColorAt(i,col.setHex(p[4])); }); im.instanceMatrix.needsUpdate=true; if(im.instanceColor) im.instanceColor.needsUpdate=true; im.frustumCulled=false; g.add(im); }
      scene.add(g); const flags=[]; g.traverse(q=>{ if(q.userData&&q.userData.flag) flags.push(q); }); lv.anim.push(t=>{ flags.forEach((f,i)=>{ f.rotation.y=Math.sin(t*2+i)*0.4; }); });
      const cb0=lv.camBlock; lv.camBlock=(fx,fz,y)=>{ for(const c of CB){ if(Math.hypot(fx-c[0],fz-c[1])<c[2]&&y<c[3]) return true; } return cb0?cb0(fx,fz,y):false; }; }
    // ── the way out: back through the main gate into the realm ──
    const out=o.out||{x:456.5,z:694.0,face:-Math.PI/2};
    lv.spots.push({x:2.2,z:93.5,r:1.5,ar:1.1,label:'Leave',who:'Out through the main gate',auto:[-1,0],action:()=>ENGINE.go('world',Object.assign({},out,{yaw:-Math.PI/2}))});
    lv.spawn={x:SP.arrive[0],z:SP.arrive[1],face:SP.arrive[2]};
    lv.arrive=()=>({x:SP.arrive[0],z:SP.arrive[1],face:SP.arrive[2],yaw:Math.PI/2});
    // ── the names of the places ──
    // the whole city is built as you come in (under the fade), so every street and roof is there from the first look
    { const oe=lv.onEnter; lv.onEnter=sp=>{ if(oe) oe(sp); if(lv.prime) try{ lv.prime(ENGINE.P,999); }catch(e){ console.warn('[capital] prime',e); } }; }
    lv.zone=p=>{ for(const [n,x0,y0,x1,y1] of D.zones) if(p.x>=x0&&p.x<=x1+1&&p.z>=y0&&p.z<=y1+1) return 'Stormgate · '+n; return 'Stormgate'; };
    lv.spotAt=k=>SP[k]?{x:SP[k][0],z:SP[k][1]}:null;
    return lv; }

  // where a place in the old city is now: a door by its building's id, else the nearest of the old landmarks
  const OLD=[['race',491.5,707.7],['pett',475.5,703.7],['stylist',473.5,703.7],['keep_court',489.5,670],['cathedral_close',498.5,691],['market',488.5,697],['harbour',488.5,709],['fountain_court',505,690],['gardens',470,668],['market',475,700],['arrive',461,694]];
  function map(x,z,doorOf){ if(doorOf){ const d=doorOf(x,z); if(d) return d; }
    let best=null, bd=1e9; for(const [k,ox,oz] of OLD){ const dd=Math.hypot(x-ox,z-oz); if(dd<bd){ bd=dd; best=k; } }
    const s=SP[best]||SP.arrive; return {x:s[0],z:s[1],face:s[2]!==undefined?s[2]:Math.PI}; }
  return {on,build,map,inOld,BOX,get D(){ return D; },SP};
})();
