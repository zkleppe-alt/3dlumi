// ═════════════════════════════════════════════════════════════════════════════════════════════════════════
//  NORTHWILD (V399) — the Northern Reach opened up round the Scholar's Way. Zak: "hone in the seminary — the world around it
//  should be more explorable, with fishing spots, people living out there, and other features"; he chose a mountain lake to
//  fish, a hamlet of folk, open slopes to roam and quiet hidden places — "I want the beauty and scenery to be part of it".
//   · the slopes: wherever the mountain is gentle enough to walk, you may leave the trail; trees stand in your way, and the
//     crags and the high snow do not let you up
//   · Highmeadow: a hamlet on a shelf of the west meadows — shepherds and a sheepfold, the woodcutter, the beekeeper and her
//     skeps, the school's own farm and its kitchen garden, a well on the green
//   · the Tarn: a still mountain lake on the east bench, its fisher's hut and jetty and boat; fish from the jetty and the banks
//   · its stream, down to a waterfall glade (a pool, ferns, a stone to rest on), and on past the ruined chapel on its knoll
//   · the hermit's cell high on the west slope, three scripture stones, three chests, and benches where the view is best
//   · wildflower meadows, butterflies, a hawk on the wind, sheep on the slopes
//  north.js calls: shape(x,z,h,mount) in its heightfield, clear(x,z) for its woods, walkable(x,z) for where you may go, and
//  dress(lv, ctx) when the level is built.
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════
const NORTHWILD=(function(){
  const on=()=>!/[?&]reach=0\b/.test(location.search);
  const sm=(a,b,v)=>{ const t=Math.max(0,Math.min(1,(v-a)/(b-a))); return t*t*(3-2*t); };
  // the places (Reach coords: x 0–120, z 0–165; the summit at 60,20, the trail's foot at 60,158)
  const HAM={x:24,z:124,r:12}, TARN={x:94,z:78,rx:9,rz:6.5,bench:14}, GLADE={x:100,z:117,r:5}, CHAP={x:105,z:135,r:6}, HERM={x:21,z:57,r:4.5};
  const STREAM=[[95,85],[97,94],[99,104],[100,112.5],[100,117],[101.5,124],[100,131],[103,142],[106,152],[108,167]];
  const SIDE={ham:[[57,138],[48,136],[38,131],[30,127]], tarn:[[75,83],[82,82],[86,80.5]], glade:[[87,84],[90,94],[92,104],[94,112],[96,117.5]], chap:[[103.5,119.5],[104,126],[104.5,129.5]], herm:[[44,64],[36,62],[28,59],[23.5,58.5]]};
  const SEND={ham:['trail','ham'], tarn:['trail','tarn'], glade:['tarn','glade'], chap:['glade','chap'], herm:['trail','herm']};
  const dSeg=(px,pz,P)=>{ let b=1e9, bt=0, bi=0; for(let i=0;i<P.length-1;i++){ const [ax,az]=P[i], [bx,bz]=P[i+1], vx=bx-ax, vz=bz-az, l2=vx*vx+vz*vz||1, t=Math.max(0,Math.min(1,((px-ax)*vx+(pz-az)*vz)/l2)), d=Math.hypot(px-ax-vx*t,pz-az-vz*t); if(d<b){ b=d; bt=t; bi=i; } } return [b,bi,bt]; };
  const lakeR=(x,z)=>Math.hypot((x-TARN.x)/TARN.rx,(z-TARN.z)/TARN.rz);
  let HC=null, PROF=null;   // the levels the shelves are cut to; each side path's graded profile
  const avg=(mount,cx,cz,r)=>{ let s=mount(cx,cz), n=1; for(let k=0;k<12;k++){ const a=k/12*Math.PI*2; s+=mount(cx+Math.cos(a)*r,cz+Math.sin(a)*r); n++; } return s/n; };
  function prep(mount,pathAt){ HC={ham:avg(mount,HAM.x,HAM.z,8)+0.2, tarn:avg(mount,TARN.x,TARN.z,9)+0.6, chap:avg(mount,CHAP.x,CHAP.z,6)+0.4, herm:avg(mount,HERM.x,HERM.z,5)+0.3};
    HC.glade=Math.min(HC.tarn-2.5,avg(mount,GLADE.x,GLADE.z,7));
    PROF={}; for(const k in SIDE){ const P=SIDE[k], [a,b]=SEND[k]; const hs=a==='trail'?(pathAt?pathAt(P[0][0],P[0][1])[1]:avg(mount,P[0][0],P[0][1],2)):HC[a], he=HC[b]; let L=0; const segL=[]; for(let i=0;i<P.length-1;i++){ const l=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]); segL.push(l); L+=l; } PROF[k]={hs,he,L,segL}; } }
  const onPath=(x,z)=>{ for(const k in SIDE) if(dSeg(x,z,SIDE[k])[0]<1.35) return true; return false; };
  function shape(x,z,h,mount,pathAt){ if(!on()) return h;
    if(!HC) prep(mount,pathAt);
    const flat=(cx,cz,r0,r1,hc)=>{ const d=Math.hypot(x-cx,z-cz), w=1-sm(r0,r1,d); h=h*(1-w)+hc*w; };
    flat(HAM.x,HAM.z,HAM.r,HAM.r+9,HC.ham); flat(CHAP.x,CHAP.z,CHAP.r,CHAP.r+6,HC.chap); flat(HERM.x,HERM.z,HERM.r,HERM.r+5,HC.herm);
    { const r=lakeR(x,z), w=1-sm(1.4,2.3,r); h=h*(1-w)+HC.tarn*w; if(r<1.05) h=HC.tarn-0.2-1.3*(1-r*r); }
    // the stream: its bed cut a little into the slope; the glade's pool below the falls, the ledge it falls from
    const [ds,si,st]=dSeg(x,z,STREAM); if(ds<2.6){ const cut=0.45*(1-sm(0.5,2.6,ds)); h-=cut; }
    { const d=Math.hypot(x-GLADE.x,z-GLADE.z); const w=1-sm(GLADE.r,GLADE.r+5,d); h=h*(1-w)+HC.glade*w; if(d<2.6) h=HC.glade-0.35*(1-(d/2.6)**2);
      if(z<GLADE.z-2.8&&z>GLADE.z-13&&Math.abs(x-GLADE.x)<9){ const up=2.4*sm(GLADE.z-2.8,GLADE.z-4.6,z)*(1-sm(6,9,Math.abs(x-GLADE.x))); h+=up; } }
    // the side paths last: graded evenly from where they leave the trail (or the place above) to the shelf they lead to
    for(const k in SIDE){ const [d,si,st]=dSeg(x,z,SIDE[k]); if(d>3.2) continue; const pr=PROF[k]; let sl=0; for(let i=0;i<si;i++) sl+=pr.segL[i]; sl+=pr.segL[si]*st; const hp=pr.hs+(pr.he-pr.hs)*(sl/pr.L), w=1-sm(1.3,3.2,d); h=h*(1-w)+hp*w; }
    return h; }
  const inLake=(x,z)=>lakeR(x,z)<0.96;
  const clear=(x,z)=>{ if(!on()) return false; if(Math.hypot(x-HAM.x,z-HAM.z)<HAM.r+5||lakeR(x,z)<1.7||Math.hypot(x-CHAP.x,z-CHAP.z)<CHAP.r+2||Math.hypot(x-HERM.x,z-HERM.z)<HERM.r+1||Math.hypot(x-GLADE.x,z-GLADE.z)<GLADE.r+1.5) return true;
    if(dSeg(x,z,STREAM)[0]<2.2) return true; for(const k in SIDE) if(dSeg(x,z,SIDE[k])[0]<2.2) return true; return false; };
  // the trees you can't walk through (north.js passes each tree it plants)
  const TREES=new Map(); const tkey=(x,z)=>Math.floor(x/2)+','+Math.floor(z/2);
  const addTree=(x,z,r)=>{ const k=tkey(x,z); let a=TREES.get(k); if(!a) TREES.set(k,a=[]); a.push([x,z,r]); };
  const treeAt=(x,z)=>{ const cx=Math.floor(x/2), cz=Math.floor(z/2); for(let i=-1;i<=1;i++) for(let j=-1;j<=1;j++){ const a=TREES.get((cx+i)+','+(cz+j)); if(a) for(const [tx,tz,r] of a) if((x-tx)**2+(z-tz)**2<r*r) return true; } return false; };
  const SOLID=[];   // circles: [x,z,r]
  const solidAt=(x,z)=>{ for(const [sx,sz,r] of SOLID) if((x-sx)**2+(z-sz)**2<r*r) return true; return treeAt(x,z); };

  // ── what is built ──
  const M={}; const mat=c=>M[c]||(M[c]=new THREE.MeshLambertMaterial({color:c}));
  function dress(lv,C){ if(!on()) return; const {scene,gAt}=C, an=lv.anim;
    const G=(x,z)=>gAt(x,z), dummy=new THREE.Object3D(), col=new THREE.Color();
    const IM=(geo,n,each,m)=>{ const im=new THREE.InstancedMesh(geo,m||new THREE.MeshLambertMaterial({color:0xffffff}),Math.max(1,n)); im.count=n; for(let i=0;i<n;i++){ col.__set=0; dummy.rotation.set(0,0,0); dummy.scale.set(1,1,1); each(i,dummy,col); dummy.updateMatrix(); im.setMatrixAt(i,dummy.matrix); if(col.__set) im.setColorAt(i,col); } im.instanceMatrix.needsUpdate=true; if(im.instanceColor) im.instanceColor.needsUpdate=true; im.frustumCulled=false; im.receiveShadow=true; scene.add(im); return im; };
    const person=(look,x,z,who,lines,rest)=>{ try{ const f=addPerson(lv,scene,look,x,z,G(x,z),who,lines,{rest:rest||0}); return f; }catch(e){ return null; } };
    const spot=(x,z,label,who,o)=>{ const s=Object.assign({x,z,r:1.3,label,who},o); lv.spots.push(s); return s; };
    const restAt=(x,z,face,who,lines,journal)=>spot(x,z,'Sit',who,{action:()=>{ if(ENGINE.holdMode) return; const P=ENGINE.P; P.face=face; if(ENGINE.K.sheathe) ENGINE.K.sheathe(); ENGINE.hold(7,'sit');
      setTimeout(()=>{ const s=GAME.S; s.hp=s.maxHp; ENGINE.hud&&ENGINE.hud(); ENGINE.speak(who,lines); if(journal&&typeof JOURNAL!=='undefined') JOURNAL.write(journal,{once:'reach:'+who,place:'The Northern Reach'}); },7000); }});
    const RS=()=>{ const s=GAME.S; s.reach=s.reach||{}; return s.reach; };
    const chest=(x,z,face,id,gold,item,line)=>{ const g=new THREE.Group(); g.position.set(x,G(x,z),z); scene.add(g); const h=CHEST3D.make(g,0,0,{face}); if(RS()['c_'+id]) CHEST3D.set(h,true); SOLID.push([x,z,0.55]);
      spot(x-Math.sin(face)*0.9,z-Math.cos(face)*0.9,'Open','A chest',{r:1.1,action:()=>{ const r=RS(); if(r['c_'+id]){ ENGINE.speak('A chest',['Empty.']); return; } r['c_'+id]=true; CHEST3D.open(h); GAME.addGold(gold); if(item){ const inv=GAME.S.inventory; inv[item]=(inv[item]||0)+1; } GAME.save(); UI.toast(`💰 ${gold} gold${item?' and a '+((SYS.POTIONS[item]||{}).name||item):''}`,2200); if(line) setTimeout(()=>ENGINE.speak('A chest',[line]),600); }}); };
    const stone=(x,z,face,ref,txt)=>{ const g=new THREE.Group(); g.position.set(x,G(x,z)-0.1,z); g.rotation.y=face; scene.add(g); const s=new THREE.Mesh(new THREE.BoxGeometry(0.8,1.25,0.3),mat(0x8a8478)); s.position.y=0.62; g.add(s);
      const cp=new THREE.Mesh(new THREE.SphereGeometry(0.42,8,6),mat(0x8a8478)); cp.scale.set(1,0.45,0.42); cp.position.y=1.25; g.add(cp); const m=new THREE.Mesh(new THREE.SphereGeometry(0.2,6,5),mat(0x5a8a44)); m.position.set(0.3,0.1,0.15); g.add(m);
      for(let k=0;k<5;k++){ const l=new THREE.Mesh(new THREE.BoxGeometry(0.5-(k%2)*0.12,0.03,0.01),mat(0x5a5448)); l.position.set(0,0.5+k*0.13,0.16); g.add(l); } SOLID.push([x,z,0.5]);
      spot(x+Math.sin(face)*0.9,z+Math.cos(face)*0.9,'Read','A scripture stone',{r:1.1,lines:[`Cut into the stone: “${txt}” — ${ref}`]}); };
    const bench=(x,z,face)=>{ const g=new THREE.Group(); g.position.set(x,G(x,z),z); g.rotation.y=face; scene.add(g); const s=new THREE.Mesh(new THREE.BoxGeometry(1.4,0.08,0.4),mat(0x7a5432)); s.position.y=0.42; g.add(s); [-0.55,0.55].forEach(q=>{ const l=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.42,0.36),mat(0x5a3c22)); l.position.set(q,0.21,0); g.add(l); }); const b=new THREE.Mesh(new THREE.BoxGeometry(1.4,0.36,0.06),mat(0x7a5432)); b.position.set(0,0.62,-0.18); g.add(b); };
    // ── side paths: beaten earth, worn through the grass ──
    Object.values(SIDE).forEach(P=>{ const pos=[], cl=[], c=new THREE.Color(); for(let i=0;i<P.length-1;i++){ const [ax,az]=P[i], [bx,bz]=P[i+1], L=Math.hypot(bx-ax,bz-az), n=Math.ceil(L/0.8);
        for(let k=0;k<n;k++){ const t0=k/n, t1=(k+1)/n, x0=ax+(bx-ax)*t0, z0=az+(bz-az)*t0, x1=ax+(bx-ax)*t1, z1=az+(bz-az)*t1, nx=-(bz-az)/L, nz=(bx-ax)/L, w=0.75+Math.sin((i*7+k)*0.9)*0.1;
          const v=(x,z,s)=>[x+nx*w*s,G(x+nx*w*s,z+nz*w*s)+0.045,z+nz*w*s]; const A=v(x0,z0,-1), B2=v(x0,z0,1), C2=v(x1,z1,1), D=v(x1,z1,-1); c.setHex(0x8e7656).offsetHSL(0,0,(hsh(i,k)-0.5)*0.05); for(const q of [A,B2,C2,A,C2,D]){ pos.push(...q); cl.push(c.r,c.g,c.b); } } }
      const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(cl,3)); g.computeVertexNormals(); const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})); m.receiveShadow=true; scene.add(m); });
    // ── wildflower meadows: the gentle low slopes are full of them ──
    { const pts=[], cols=[0xf4f0e8,0xf2d040,0xe86a8a,0x9a7ae8,0x6aa0f0,0xf4a040,0xffffff]; for(let i=0;i<9000&&pts.length<5200;i++){ const x=3+hsh(i,71)*114, z=3+hsh(73,i)*158; if(C.pdAt(x,z)<1.6||inLake(x,z)||Math.hypot(x-60,z-20)<16) continue; const h=G(x,z); if(h>24) continue;
        const sl=Math.abs(G(x+0.6,z)-G(x-0.6,z))+Math.abs(G(x,z+0.6)-G(x,z-0.6)); if(sl>1.6) continue; const cl=hsh(Math.floor(x/9),Math.floor(z/9)); if(hsh(i,3)>0.35+cl*0.6) continue; pts.push([x,h,z,cols[Math.floor(hsh(Math.floor(x/5)+i%3,Math.floor(z/5))*cols.length)]]); }
      IM(new THREE.SphereGeometry(0.06,5,4),pts.length,(i,d,c)=>{ const [x,h,z,k]=pts[i]; d.position.set(x,h+0.14+hsh(i,5)*0.12,z); d.scale.set(1,0.7,1); c.setHex(k); c.__set=1; });
      const st=pts.filter((_,i)=>i%2===0); IM(new THREE.CylinderGeometry(0.008,0.01,0.22,3),st.length,(i,d)=>{ const [x,h,z]=st[i]; d.position.set(x,h+0.06,z); },mat(0x4a8a3a));
      const tufts=[]; for(let i=0;i<6000&&tufts.length<3200;i++){ const x=3+hsh(i,91)*114, z=3+hsh(93,i)*158; if(C.pdAt(x,z)<1.6||inLake(x,z)) continue; const h=G(x,z); if(h>26||hsh(i,8)<0.4) continue; tufts.push([x,h,z]); }
      IM(new THREE.ConeGeometry(0.12,0.42,4),tufts.length,(i,d,c)=>{ const [x,h,z]=tufts[i]; d.position.set(x,h+0.18,z); d.rotation.set((hsh(i,1)-0.5)*0.4,hsh(i,2)*6,(hsh(i,3)-0.5)*0.4); const s=0.7+hsh(i,4)*0.7; d.scale.set(s,s,s); c.setHex(h>18?0x7e8a5a:0x5e9a44).offsetHSL(0,0,(hsh(i,6)-0.5)*0.06); c.__set=1; }); }
    // butterflies over the flowers, and a hawk riding the wind high over the slopes
    { const bm=[0xf2d040,0xffffff,0xe88a4a,0x8ab0f0]; for(let k=0;k<14;k++){ const cx=8+hsh(k,1)*104, cz=60+hsh(1,k)*96, g=new THREE.Group(); scene.add(g); const w1=new THREE.Mesh(new THREE.PlaneGeometry(0.16,0.12),new THREE.MeshBasicMaterial({color:bm[k%4],side:THREE.DoubleSide})); const w2=w1.clone(); w1.position.x=0.08; w2.position.x=-0.08; g.add(w1,w2); const ph=k*1.7;
        an.push(t=>{ const a=t*0.4+ph; const x=cx+Math.sin(a)*3+Math.sin(a*2.3)*1.2, z=cz+Math.cos(a*0.8)*3; g.position.set(x,G(x,z)+0.7+Math.sin(t*2+ph)*0.25,z); g.rotation.y=-a; const f=Math.sin(t*22+ph)*0.9; w1.rotation.y=f; w2.rotation.y=-f; }); }
      const hk=new THREE.Group(); scene.add(hk); const hb=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.12,0.6),mat(0x5a4030)); hk.add(hb); const wg=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.03,0.34),mat(0x6a4a34)); hk.add(wg);
      an.push(t=>{ const a=t*0.12; hk.position.set(70+Math.cos(a)*30,44+Math.sin(t*0.3)*2,95+Math.sin(a)*24); hk.rotation.set(0,-a,0.35); wg.rotation.z=Math.sin(t*0.9)*0.08; }); }

    // ═══ HIGHMEADOW, the hamlet ═══
    { const H=HAM, hc=G(H.x,H.z);
      const cottage=(x,z,face,w,d,wall,roof,name)=>{ const g=new THREE.Group(); g.position.set(x,G(x,z),z); g.rotation.y=face; scene.add(g);
        const b=new THREE.Mesh(new THREE.BoxGeometry(w,2.0,d),mat(wall)); b.position.y=1.0; b.castShadow=b.receiveShadow=true; g.add(b); const base=new THREE.Mesh(new THREE.BoxGeometry(w+0.2,0.3,d+0.2),mat(0x8a8478)); base.position.y=0.12; g.add(base);
        const r=prism(d+0.7,1.35,w+0.5,mat(roof)); r.rotation.y=Math.PI/2; r.position.y=2.0; r.castShadow=true; g.add(r);
        const ch=new THREE.Mesh(new THREE.BoxGeometry(0.45,1.3,0.45),mat(0x7a7468)); ch.position.set(w/2-0.5,2.7,0.1); g.add(ch);
        const dr=new THREE.Mesh(new THREE.BoxGeometry(0.7,1.25,0.06),mat(0x5a3a22)); dr.position.set(-w/4,0.65,d/2+0.02); g.add(dr);
        [[w/4,1.15]].forEach(([wx,wy])=>{ const wn=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.5,0.06),typeof LIFE!=='undefined'?LIFE.WINLIT:mat(0xf2d27a)); wn.position.set(wx,wy,d/2+0.02); g.add(wn); const sh=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.08,0.1),mat(0x6a4a2e)); sh.position.set(wx,wy-0.3,d/2+0.06); g.add(sh); for(let k=0;k<4;k++){ const f=new THREE.Mesh(new THREE.SphereGeometry(0.07,5,4),mat([0xe85a6a,0xf2d040,0xb08ae8,0xffffff][k])); f.position.set(wx-0.24+k*0.16,wy-0.22,d/2+0.1); g.add(f); } });
        // smoke from the chimney
        const puffs=[]; for(let k=0;k<4;k++){ const p=new THREE.Mesh(new THREE.SphereGeometry(0.22,6,5),new THREE.MeshBasicMaterial({color:0xe8e8ec,transparent:true,opacity:0.3,depthWrite:false})); g.add(p); puffs.push(p); }
        an.push(t=>{ puffs.forEach((p,k)=>{ const u=((t*0.25)+k/4)%1; p.position.set(w/2-0.5+u*0.5,3.4+u*2.2,0.1+u*0.3); p.scale.setScalar(0.6+u*1.6); p.material.opacity=0.32*(1-u); }); });
        const R=Math.max(w,d)/2+0.2; SOLID.push([x,z,R*0.95]); return g; };
      cottage(H.x-7,H.z-5,0.3,3.6,3.0,0xe8e0cc,0x5a5e6a,'Shepherds'); cottage(H.x+6.5,H.z-6.5,-0.35,3.4,3.0,0xded4bc,0x6a4a34); cottage(H.x-8.5,H.z+5,1.9,3.2,2.8,0xe4dcc8,0x5a5e6a); cottage(H.x+8,H.z+4.5,-1.9,3.8,3.0,0xe0d6c0,0x6a4a34);
      // the school's farm: a long barn
      { const x=H.x-1, z=H.z-10.5, g=new THREE.Group(); g.position.set(x,G(x,z),z); scene.add(g); const b=new THREE.Mesh(new THREE.BoxGeometry(6.4,2.6,3.6),mat(0x9a5a3a)); b.position.y=1.3; b.castShadow=true; g.add(b);
        const r=prism(4.2,1.7,7.0,mat(0x4a4e5a)); r.rotation.y=Math.PI/2; r.position.y=2.6; g.add(r); const dr=new THREE.Mesh(new THREE.BoxGeometry(1.8,2.0,0.06),mat(0x6a3a22)); dr.position.set(0,1.0,1.82); g.add(dr);
        const xx=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.08,0.04),mat(0xe8dcc0)); xx.rotation.z=0.8; xx.position.set(0,1.0,1.86); g.add(xx); const x2=xx.clone(); x2.rotation.z=-0.8; g.add(x2); SOLID.push([x-1.6,z,2.0],[x+1.6,z,2.0]); }
      // the green and its well
      { const x=H.x, z=H.z, g=new THREE.Group(); g.position.set(x,G(x,z),z); scene.add(g); for(let i=0;i<12;i++){ const a=i/12*Math.PI*2, s=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.55,0.18),mat(i%2?0x9a9488:0x8a8478)); s.position.set(Math.cos(a)*0.55,0.28,Math.sin(a)*0.55); s.rotation.y=-a+Math.PI/2; g.add(s); }
        [-0.62,0.62].forEach(q=>{ const p=new THREE.Mesh(new THREE.BoxGeometry(0.1,1.6,0.1),mat(0x5a3c22)); p.position.set(q,0.8,0); g.add(p); }); const rf=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.95,0.6,4),mat(0x5a5e6a)); rf.position.y=1.85; rf.rotation.y=Math.PI/4; g.add(rf); SOLID.push([x,z,0.8]);
        spot(x,z+1.3,'Drink','The well',{lines:['Cold, and tasting of the rock it came through.','“Whosoever drinketh of the water that I shall give him shall never thirst.” — John 4:14']}); }
      // a kitchen garden with a wattle fence, a sheepfold of dry stone, a woodpile and the beekeeper's skeps
      { const gx=H.x+8, gz=H.z-1, rows=[]; for(let i=0;i<5;i++) for(let k=0;k<9;k++) rows.push([gx-2.2+k*0.55,gz-1.1+i*0.55,i]);
        IM(new THREE.SphereGeometry(0.17,6,5),rows.length,(i,d,c)=>{ const [x,z,r]=rows[i]; d.position.set(x,G(x,z)+0.12,z); d.scale.set(1,0.7,1); c.setHex([0x5a9a3a,0x7ab04a,0x3a7a3a,0x8aa04a,0x5a8a3a][r]); c.__set=1; });
        const bed=new THREE.Mesh(new THREE.BoxGeometry(5.4,0.06,3.2),mat(0x6a4a2e)); bed.position.set(gx,G(gx,gz)+0.03,gz); scene.add(bed); SOLID.push([gx-1.5,gz,1.6],[gx+1.5,gz,1.6]);
        for(let k=0;k<22;k++){ const a=k/22*Math.PI*2, x=gx+Math.cos(a)*3.1, z=gz+Math.sin(a)*1.9, p=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.05,0.7,4),mat(0x6a4a2e)); p.position.set(x,G(x,z)+0.35,z); scene.add(p); } }
      { const fx=H.x-12, fz=H.z+11, st=[]; for(let k=0;k<44;k++){ const a=k/44*Math.PI*2; if(Math.abs(Math.atan2(Math.sin(a-0.9),Math.cos(a-0.9)))<0.22) continue; st.push([fx+Math.cos(a)*4.2,fz+Math.sin(a)*3.4,0]); if(k%2===0) st.push([fx+Math.cos(a)*4.2,fz+Math.sin(a)*3.4,1]); }
        IM(new THREE.DodecahedronGeometry(0.24,0),st.length,(i,d,c)=>{ const [x,z,l]=st[i]; d.position.set(x,G(x,z)+0.18+l*0.3,z); d.rotation.set(hsh(i,1)*3,hsh(i,2)*3,0); d.scale.set(1.2,0.8,1); c.setHex([0x9a958a,0x8a857a,0xa8a296][i%3]); c.__set=1; });
        for(let k=0;k<6;k++){ const a=k/6*Math.PI*2+0.3, x=fx+Math.cos(a)*(1+k%3*0.8), z=fz+Math.sin(a)*(0.8+k%2), g=new THREE.Group(); g.position.set(x,G(x,z),z); g.rotation.y=hsh(k,3)*6; scene.add(g); const b=new THREE.Mesh(new THREE.SphereGeometry(0.3,8,6),mat(0xeeeae0)); b.scale.set(1,0.85,1.4); b.position.y=0.45; g.add(b); if(typeof ANIM3!=='undefined') try{ ANIM3.dress(g,'sheep',{}); }catch(e){} } }
      { const x=H.x-3, z=H.z+9; for(let k=0;k<12;k++){ const l=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,1.6,7),mat(k%3?0x8a6440:0x7a5634)); l.rotation.z=Math.PI/2; l.position.set(x,G(x,z)+0.17+Math.floor(k/4)*0.3,z-0.5+(k%4)*0.33); scene.add(l); } const blk=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.36,0.5,10),mat(0x7a5634)); blk.position.set(x+1.4,G(x+1.4,z)+0.25,z); scene.add(blk); SOLID.push([x,z,1.0]); }
      [[H.x+3,H.z+9],[H.x+4.2,H.z+9.6],[H.x+5.4,H.z+9]].forEach(([x,z])=>{ const g=new THREE.Group(); g.position.set(x,G(x,z),z); scene.add(g); try{ DECOR_KINDS.hsSkep({x,y:z,w:1},g,an); }catch(e){ const s=new THREE.Mesh(new THREE.SphereGeometry(0.35,8,6),mat(0xc8a050)); s.scale.y=1.2; s.position.y=0.4; g.add(s); } SOLID.push([x,z,0.45]); });
      // the folk
      person('peasantF',H.x-11,H.z+6.5,'Abigail the shepherdess',['Six ewes in the fold and forty on the hill. I know every one by her face.','“He shall feed his flock like a shepherd: he shall gather the lambs with his arm, and carry them in his bosom.” — Isaiah 40:11'],0.6);
      person('woodcutter',H.x-3.6,H.z+7.3,'Amos the woodcutter',['The school burns a cord a month in winter — Greek is cold work, Mario says.','Mind the birches. The old ones up the slope fall if you look at them.'],2.6);
      person('peasantF',H.x+4.4,H.z+8,'Hannah the beekeeper',['Heather honey, from the slopes up there. The bees go further than you’d think.','“How sweet are thy words unto my taste! yea, sweeter than honey to my mouth!” — Psalm 119:103'],3.0);
      person('monk',H.x+8,H.z+2.6,'Brother Silas',['I keep the school’s garden. Cabbages, leeks, beans — and the students when they need fresh air.','A scholar who never weeds forgets that the Word is a seed. Matthew thirteen.'],3.2);
      person('child',H.x+1.5,H.z+2.5,'Little Phoebe',['Have you been up to the tarn? Old Jonah lets me hold the net sometimes!'],-0.4);
      person('peasant',H.x-6,H.z-1.6,'Old Ezra',['Seventy winters on this mountain. I’ve watched the lamp at the top of the tower come back on — took me back to when Lucan was alive.','Sit on the bench a while, son. The view is free.'],-1.2);
      bench(H.x-3,H.z-2.2,0); restAt(H.x-3,H.z-1.2,Math.PI,'Highmeadow green',['Sheep crying on the hill, smoke going up straight from four chimneys, the tower far above in the sun.','“The lines are fallen unto me in pleasant places; yea, I have a goodly heritage.” — Psalm 16:6'],'I sat on the green at Highmeadow, a hamlet on the mountain under Mario’s tower: shepherds, a woodcutter, a beekeeper, the school’s farm. "The lines are fallen unto me in pleasant places."');
      { const sg=new THREE.Group(); const x=H.x+5.5, z=H.z+11.5; sg.position.set(x,G(x,z),z); scene.add(sg); const p=new THREE.Mesh(new THREE.BoxGeometry(0.1,1.5,0.1),mat(0x5a3c22)); p.position.y=0.75; sg.add(p); const bd=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.5,0.06),mat(0x7a5432)); bd.position.y=1.35; sg.add(bd);
        spot(x,z+0.8,'Read','A signpost',{r:1.1,lines:['HIGHMEADOW','← the tower  ·  the tarn →  ·  the hermit ↑']}); } }

    // ═══ THE TARN ═══
    { const T=TARN, wl=G(T.x+T.rx*1.15,T.z)-0.02;
      const lg=new THREE.CircleGeometry(1,48); lg.rotateX(-Math.PI/2); const lw=new THREE.Mesh(lg,new THREE.MeshPhongMaterial({color:0x3a7aa0,specular:0xbfdfff,shininess:80,transparent:true,opacity:0.88}));
      lw.scale.set(T.rx*1.04,1,T.rz*1.04); lw.position.set(T.x,HC_lake(),T.z); scene.add(lw); an.push(t=>{ lw.material.color.setHSL(0.55,0.45,0.42+0.02*Math.sin(t*0.3)); });
      function HC_lake(){ return G(T.x+T.rx*1.0,T.z)-0.12; }
      // reeds and stones round the shore
      const rd=[]; for(let k=0;k<160;k++){ const a=hsh(k,3)*6.283, r=0.95+hsh(k,5)*0.12, x=T.x+Math.cos(a)*T.rx*r, z=T.z+Math.sin(a)*T.rz*r; if(hsh(k,7)<0.4) continue; rd.push([x,z]); }
      IM(new THREE.CylinderGeometry(0.015,0.02,0.9,3),rd.length*2,(i,d,c)=>{ const [x,z]=rd[i>>1]; d.position.set(x+(i&1)*0.1,G(x,z)+0.35,z+(i&1)*0.08); d.rotation.set((hsh(i,1)-0.5)*0.3,0,(hsh(i,2)-0.5)*0.3); c.setHex(0x6a8a3a); c.__set=1; });
      const rk=[]; for(let k=0;k<40;k++){ const a=hsh(k,13)*6.283, r=1.02+hsh(k,15)*0.25, x=T.x+Math.cos(a)*T.rx*r, z=T.z+Math.sin(a)*T.rz*r; rk.push([x,z,0.25+hsh(k,17)*0.5]); }
      IM(new THREE.DodecahedronGeometry(1,0),rk.length,(i,d,c)=>{ const [x,z,s]=rk[i]; d.position.set(x,G(x,z)+s*0.3,z); d.scale.set(s,s*0.6,s*1.1); d.rotation.set(hsh(i,1)*3,hsh(i,2)*3,0); c.setHex([0x8a8a92,0x7a7a82,0x9a9a9e][i%3]); c.__set=1; });
      // lily pads
      for(let k=0;k<14;k++){ const a=hsh(k,21)*6.283, r=0.55+hsh(k,22)*0.35, x=T.x+Math.cos(a)*T.rx*r, z=T.z+Math.sin(a)*T.rz*r, p=new THREE.Mesh(new THREE.CircleGeometry(0.28,10,0.3,5.7),mat(0x4a8a3a)); p.rotation.x=-Math.PI/2; p.position.set(x,HC_lake()+0.03,z); scene.add(p); if(k%3===0){ const f=new THREE.Mesh(new THREE.SphereGeometry(0.08,6,5),mat(k%2?0xffffff:0xf0b0c8)); f.position.set(x+0.06,HC_lake()+0.08,z); scene.add(f); } }
      // the fisher's hut on the south-west shore, the jetty out over the water, the boat
      const hx=T.x-T.rx-2.6, hz=T.z+3.5;
      { const g=new THREE.Group(); g.position.set(hx,G(hx,hz),hz); g.rotation.y=0.9; scene.add(g); const b=new THREE.Mesh(new THREE.BoxGeometry(2.6,1.8,2.2),mat(0x8a6a48)); b.position.y=0.9; b.castShadow=true; g.add(b); for(let k=0;k<6;k++){ const pl=new THREE.Mesh(new THREE.BoxGeometry(2.62,0.04,2.22),mat(0x6a4a30)); pl.position.y=0.3+k*0.28; g.add(pl); }
        const r=prism(2.8,1.0,3.0,mat(0x5a4e3e)); r.rotation.y=Math.PI/2; r.position.y=1.8; g.add(r); const dr=new THREE.Mesh(new THREE.BoxGeometry(0.7,1.2,0.05),mat(0x4a3420)); dr.position.set(0,0.6,1.12); g.add(dr);
        // nets drying on a pole rack
        [-1.7,1.7].forEach(q=>{ const p=new THREE.Mesh(new THREE.BoxGeometry(0.08,1.5,0.08),mat(0x5a3c22)); p.position.set(q,0.75,1.9); g.add(p); }); const nt=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.0),new THREE.MeshLambertMaterial({color:0x8a7a5a,transparent:true,opacity:0.7,side:THREE.DoubleSide})); nt.position.set(0,1.0,1.9); g.add(nt);
        SOLID.push([hx,hz,1.7]); }
      const jx0=T.x-T.rx*0.98, jz=T.z+1.0, jx1=T.x-T.rx*0.45, jy=HC_lake()+0.3;
      { const L=jx1-jx0+1.2, g=new THREE.Group(); g.position.set((jx0+jx1)/2-0.3,jy,jz); scene.add(g); for(let k=0;k<Math.round(L/0.3);k++){ const pl=new THREE.Mesh(new THREE.BoxGeometry(0.26,0.06,1.2),mat(k%2?0x8a6440:0x7a5634)); pl.position.set(-L/2+0.15+k*0.3,0,0); g.add(pl); }
        for(let k=0;k<=Math.round(L/1.6);k++) [-0.55,0.55].forEach(q=>{ const p=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,1.6,6),mat(0x5a3c22)); p.position.set(-L/2+k*1.6,-0.7,q); g.add(p); });
        lv._jetty={x0:jx0-0.8,x1:jx1+0.3,z:jz,y:jy}; }
      { const bx=jx1-0.4, bz=jz+1.3, g=new THREE.Group(); g.position.set(bx,HC_lake()+0.05,bz); scene.add(g); const hl=new THREE.Mesh(new THREE.SphereGeometry(0.5,10,6,0,Math.PI*2,0,Math.PI/2),mat(0x7a5434)); hl.rotation.x=Math.PI; hl.scale.set(0.8,0.5,2.0); g.add(hl); const in1=new THREE.Mesh(new THREE.BoxGeometry(0.66,0.03,1.6),mat(0x9a7450)); in1.position.y=-0.04; g.add(in1);
        an.push(t=>{ g.rotation.z=Math.sin(t*1.1)*0.03; g.position.y=HC_lake()+0.05+Math.sin(t*0.9)*0.02; }); }
      person('fisher',hx+1.6,hz+1.8,'Old Jonah of the Tarn',['Brown trout and char, and the char come up only in the evening. Sit on the jetty and wait. Waiting is the whole art.','I was a fisher of men once, in the old chapel down the stream — Lucan’s curate. Now I am only a fisher of fish, and I talk to the students who come to sit with me.','“Be still, and know that I am God.” The water says it better than I do.'],0.9);
      bench(T.x+T.rx+1.6,T.z-1.5,-Math.PI/2); restAt(T.x+T.rx+1.0,T.z-1.5,-Math.PI/2,'The tarn',['The whole mountain stands upside down in the water: the tower, the pines, the snow, the sky.','“He leadeth me beside the still waters. He restoreth my soul.” — Psalm 23:2–3'],'I rested by the tarn on the Northern Reach — a still lake on the mountain’s shoulder, the tower upside down in it.');
      // fishing: from the end of the jetty and two places on the banks
      const fishSpots=[[jx1-0.1,jz,-Math.PI/2*-1],[T.x+T.rx*0.98,T.z+2.6,-Math.PI/2],[T.x-1.5,T.z-T.rz*1.0,0]];
      const CATCH=[['trout',5],['perch',3]];
      fishSpots.forEach(([x,z,face],i)=>{ let st=null; const s=spot(x,z,'Fish','The tarn',{r:1.2,action:()=>{
          if(!st){ if(ENGINE.holdMode) return; const P=ENGINE.P; P.x=x; P.z=z; P.face=i===0?Math.PI/2:face; ENGINE.hold(9999,'fish'); st={t0:performance.now(),bite:3500+Math.random()*7000,ph:'wait'}; s.label='Stand'; UI.toast('🎣 You sit down and cast your line into the tarn.',1600); return; }
          if(st.ph==='bite'){ let tot=CATCH.reduce((a,e)=>a+e[1],0), r=Math.random()*tot, pick=CATCH[0][0]; for(const [k,w] of CATCH){ if(r<w){ pick=k; break; } r-=w; } const inv=GAME.S.inventory; inv[pick]=(inv[pick]||0)+1; GAME.changed&&GAME.changed(); GAME.save();
            const g=(typeof PASTIME_DATA!=='undefined'&&PASTIME_DATA.goods&&PASTIME_DATA.goods[pick])||{emoji:'🐟',name:pick}; UI.toast(`${g.emoji||'🐟'} You caught a ${g.name||pick} from the tarn!`,1800); st={t0:performance.now(),bite:4000+Math.random()*8000,ph:'wait'}; s.label='Stand'; return; }
          ENGINE.hold(0); st=null; s.label='Fish'; UI.toast('🎣 You reel in and stand up.',1000); }});
        an.push(()=>{ if(!st) return; if(ENGINE.level!==lv||ENGINE.holdMode!=='fish'){ if(ENGINE.holdMode==='fish') ENGINE.hold(0); st=null; s.label='Fish'; return; } const t=performance.now()-st.t0;
          if(st.ph==='wait'&&t>st.bite){ st.ph='bite'; st.t0=performance.now(); s.label='Reel!'; UI.toast('❗ A bite! Reel it in!',1000); }
          else if(st.ph==='bite'&&t>1400){ st.ph='wait'; st.t0=performance.now(); st.bite=3500+Math.random()*8000; s.label='Stand'; UI.toast('🎣 It got away… wait for the next.',1300); }
          if(st.ph==='wait'){ const S0=GAME.S; if(S0.hp<S0.maxHp&&Math.random()<0.01){ S0.hp=Math.min(S0.maxHp,S0.hp+1); ENGINE.hud&&ENGINE.hud(); } } }); }); }

    // ═══ the stream, the waterfall glade, the ruined chapel ═══
    { const pos=[], cl=[], c=new THREE.Color(); const P=STREAM; for(let i=0;i<P.length-1;i++){ const [ax,az]=P[i], [bx,bz]=P[i+1], L=Math.hypot(bx-ax,bz-az), n=Math.ceil(L/0.6);
        for(let k=0;k<n;k++){ const t0=k/n, t1=(k+1)/n, x0=ax+(bx-ax)*t0, z0=az+(bz-az)*t0, x1=ax+(bx-ax)*t1, z1=az+(bz-az)*t1, nx=-(bz-az)/L, nz=(bx-ax)/L, w=0.55;
          if(Math.hypot(x0-GLADE.x,z0-GLADE.z)<2.4||(z0>GLADE.z-3.2&&z0<GLADE.z-1.4&&Math.abs(x0-GLADE.x)<1.5)) continue;
          const v=(x,z,s)=>[x+nx*w*s,G(x,z)+0.12,z+nz*w*s]; const A=v(x0,z0,-1), B2=v(x0,z0,1), C2=v(x1,z1,1), D=v(x1,z1,-1); c.setHex(0x5aa0c8); for(const q of [A,B2,C2,A,C2,D]){ pos.push(...q); cl.push(c.r,c.g,c.b); } } }
      const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(cl,3)); g.computeVertexNormals();
      const sm2=new THREE.MeshPhongMaterial({vertexColors:true,shininess:90,specular:0xffffff,transparent:true,opacity:0.85,side:THREE.DoubleSide}); scene.add(new THREE.Mesh(g,sm2));
      const pebbles=[]; for(let i=0;i<P.length-1;i++){ const [ax,az]=P[i], [bx,bz]=P[i+1], L=Math.hypot(bx-ax,bz-az); for(let k=0;k<L*1.4;k++){ const t=hsh(i,k), x=ax+(bx-ax)*t, z=az+(bz-az)*t, nx=-(bz-az)/L, nz=(bx-ax)/L, sd=hsh(k,i)<0.5?-1:1; pebbles.push([x+nx*(0.7+hsh(k,9)*0.4)*sd,z+nz*(0.7+hsh(9,k)*0.4)*sd]); } }
      IM(new THREE.DodecahedronGeometry(0.16,0),pebbles.length,(i,d,c2)=>{ const [x,z]=pebbles[i]; d.position.set(x,G(x,z)+0.06,z); d.scale.set(1.2,0.6,1); d.rotation.y=hsh(i,4)*6; c2.setHex([0x9a9a92,0x8a8a82,0xa8a4a0][i%3]); c2.__set=1; });
      // footbridges where the paths cross
      [[96.5,99.5,1.25],[101.0,127.5,0.0]].forEach(([x,z,r])=>{ const g2=new THREE.Group(); g2.position.set(x,G(x,z)+0.15,z); g2.rotation.y=r; scene.add(g2); for(let k=0;k<6;k++){ const pl=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.06,0.24),mat(k%2?0x8a6440:0x7a5634)); pl.position.set(0,0.08+Math.sin(k/5*Math.PI)*0.08,-0.65+k*0.26); g2.add(pl); } }); }
    { const gx=GLADE.x, gz=GLADE.z, py=G(gx,gz)+0.12, top=G(gx,gz-4.2)+0.1;
      const pool=new THREE.Mesh(new THREE.CircleGeometry(2.4,28),new THREE.MeshPhongMaterial({color:0x3a8ab0,specular:0xdff4ff,shininess:90,transparent:true,opacity:0.88})); pool.rotation.x=-Math.PI/2; pool.position.set(gx,py-0.05,gz); scene.add(pool);
      // the ledge: grey rocks, mossy, the water leaving the lip and falling into the pool
      const rk=[[-2.6,-3.6,1.2],[2.6,-3.5,1.2],[-1.6,-4.6,1.0],[1.7,-4.7,1.0],[-3.6,-2.6,0.9],[3.6,-2.5,0.9],[0,-5.2,1.1],[-4.4,-4,0.9],[4.4,-4,0.9]];
      rk.forEach(([dx,dz,s],k)=>{ const m=new THREE.Mesh(new THREE.IcosahedronGeometry(s,1),mat(k<2?0x6a8a4a:[0x7a766c,0x6e6a62,0x858076][k%3])); const x=gx+dx, z=gz+dz; m.position.set(x,G(x,z)+s*0.35,z); m.scale.set(1.1,0.9,1); m.rotation.set(hsh(k,1)*3,hsh(k,2)*3,0); m.castShadow=true; scene.add(m); SOLID.push([x,z,s*0.95]); });
      const c=document.createElement('canvas'); c.width=32; c.height=128; const x2=c.getContext('2d'); x2.fillStyle='rgba(210,236,248,0.8)'; x2.fillRect(0,0,32,128); for(let i=0;i<36;i++){ x2.fillStyle=`rgba(255,255,255,${0.3+Math.random()*0.5})`; x2.fillRect(Math.random()*32,Math.random()*128,1+Math.random()*2,10+Math.random()*30); }
      const tx=new THREE.CanvasTexture(c); tx.wrapS=tx.wrapT=THREE.RepeatWrapping; const fall=new THREE.Mesh(new THREE.PlaneGeometry(1.1,Math.max(1.2,top-py+0.2)),new THREE.MeshBasicMaterial({map:tx,transparent:true,opacity:0.9,side:THREE.DoubleSide,depthWrite:false}));
      fall.position.set(gx,(top+py)/2,gz-2.85); scene.add(fall); an.push(t=>{ tx.offset.y=(t*1.4)%1; });
      for(let k=0;k<5;k++){ const p=new THREE.Mesh(new THREE.SphereGeometry(0.3,6,5),new THREE.MeshBasicMaterial({color:0xf4fbff,transparent:true,opacity:0.3,depthWrite:false})); scene.add(p); const ph=k/5; an.push(t=>{ const u=((t*0.4)+ph)%1; p.position.set(gx+(hsh(k,3)-0.5)*1.2,py+0.1+u*1.2,gz-2.4+u*0.9); p.scale.setScalar(0.6+u*1.4); p.material.opacity=0.3*(1-u); }); }
      // ferns
      const fr=[]; for(let k=0;k<60;k++){ const a=hsh(k,31)*6.283, r=2.8+hsh(k,32)*2.6, x=gx+Math.cos(a)*r, z=gz+Math.sin(a)*r; fr.push([x,z]); }
      IM(new THREE.ConeGeometry(0.22,0.6,5),fr.length,(i,d,c2)=>{ const [x,z]=fr[i]; d.position.set(x,G(x,z)+0.25,z); d.rotation.set((hsh(i,1)-0.5)*0.8,hsh(i,2)*6,(hsh(i,3)-0.5)*0.8); d.scale.set(1.3,1,1.3); c2.setHex(i%2?0x4a8a3a:0x3a7a34); c2.__set=1; });
      const L=new THREE.PointLight(0xe0f4ff,0.4,6,1.6); L.position.set(gx,py+1.4,gz-1); scene.add(L);
      bench(gx+3.0,gz+2.2,-2.4); restAt(gx+2.6,gz+1.6,-2.4,'The waterfall glade',['The little fall talks to itself without stopping. Ferns, moss, the cold breath of the water. Nobody knows you are here.','“Ho, every one that thirsteth, come ye to the waters.” — Isaiah 55:1'],'I found a hidden glade on the Reach where the tarn’s stream falls into a pool among ferns, and I sat there a long time.');
      stone(gx-3.4,gz+2.4,0.6,'Psalm 104:10','He sendeth the springs into the valleys, which run among the hills.');
      chest(gx+0.6,gz-4.4,Math.PI,'glade',120,'potion','Tucked behind the falling water, a little dry chest someone left for the next one to find.'); }
    { const cx=CHAP.x, cz=CHAP.z, hy=G(cx,cz), g=new THREE.Group(); g.position.set(cx,hy,cz); scene.add(g); const st=[0xa8a296,0x9a958a,0xb2ac9e];
      const wall=(x,z,w,d,h)=>{ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(st[Math.floor(hsh(x*7,z*3)*3)])); m.position.set(x,h/2,z); m.castShadow=m.receiveShadow=true; g.add(m); SOLID.push([cx+x,cz+z,Math.max(w,d)*0.5]); };
      // the nave's broken walls, the east end still standing to its window, the arch of the door
      [[-2.2,-2.6,0.5,1.8,2.4],[-2.2,-0.4,0.5,1.4,1.3],[-2.2,1.7,0.5,1.6,0.8],[2.2,-2.4,0.5,2.2,2.8],[2.2,0.6,0.5,1.2,1.0],[2.2,2.4,0.5,0.8,0.6]].forEach(a=>wall(...a));
      { const e=new THREE.Group(); e.position.set(0,0,-3.7); g.add(e); [[-1.5,3.6],[1.5,3.6]].forEach(([x,h])=>{ const m=new THREE.Mesh(new THREE.BoxGeometry(1.4,h,0.5),mat(0xa8a296)); m.position.set(x,h/2,0); e.add(m); }); const top=new THREE.Mesh(new THREE.BoxGeometry(4.4,0.8,0.5),mat(0x9a958a)); top.position.set(0,3.9,0); e.add(top);
        const ar=new THREE.Mesh(new THREE.TorusGeometry(0.8,0.16,6,14,Math.PI),mat(0xb2ac9e)); ar.position.set(0,2.4,0); e.add(ar); SOLID.push([cx-1.5,cz-3.7,0.75],[cx+1.5,cz-3.7,0.75],[cx,cz-3.7,0.7]); }
      [-1,1].forEach(sd=>{ const p=new THREE.Mesh(new THREE.BoxGeometry(0.45,2.2,0.45),mat(0xa8a296)); p.position.set(sd*0.9,1.1,3.6); g.add(p); SOLID.push([cx+sd*0.9,cz+3.6,0.35]); }); { const ar=new THREE.Mesh(new THREE.TorusGeometry(0.9,0.14,6,14,Math.PI),mat(0xb2ac9e)); ar.position.set(0,2.2,3.6); g.add(ar); }
      // the altar, its stone cross still up; wildflowers grown through the floor; a fallen stone
      const al=new THREE.Mesh(new THREE.BoxGeometry(1.4,0.9,0.7),mat(0xb8b2a4)); al.position.set(0,0.45,-2.8); g.add(al); SOLID.push([cx,cz-2.8,0.7]);
      const cr1=new THREE.Mesh(new THREE.BoxGeometry(0.14,1.0,0.12),mat(0xc8c2b4)); cr1.position.set(0,1.4,-2.85); g.add(cr1); const cr2=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.12,0.12),mat(0xc8c2b4)); cr2.position.set(0,1.6,-2.85); g.add(cr2);
      const fl=[]; for(let k=0;k<90;k++) fl.push([(hsh(k,41)-0.5)*3.8,(hsh(41,k)-0.5)*6.2]); IM(new THREE.SphereGeometry(0.06,5,4),fl.length,(i,d,c2)=>{ const [x,z]=fl[i]; d.position.set(cx+x,hy+0.16+hsh(i,3)*0.1,cz+z); c2.setHex([0xf4f0e8,0xf2d040,0xe86a8a,0x9a7ae8][i%4]); c2.__set=1; });
      const fs=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.5,0.6),mat(0x9a958a)); fs.position.set(-1.0,0.25,0.8); fs.rotation.y=0.5; g.add(fs);
      spot(cx,cz-1.7,'Kneel','The ruined chapel',{action:()=>{ if(ENGINE.holdMode) return; const P=ENGINE.P; P.face=Math.PI; if(ENGINE.K.sheathe) ENGINE.K.sheathe(); ENGINE.hold(8,'kneel');
        setTimeout(()=>{ const s=GAME.S; s.hp=s.maxHp; ENGINE.hud&&ENGINE.hud(); ENGINE.speak('The ruined chapel',['No roof, and the walls fallen to your knee in places, and flowers growing up through the floor — and still the cross on the altar, and still the sense that this is a place where people have prayed.','“For where two or three are gathered together in my name, there am I in the midst of them.” — Matthew 18:20','(Rested: your strength is full.)']);
          if(typeof JOURNAL!=='undefined') JOURNAL.write('Down the stream from the tarn there is a ruined chapel on a knoll — open to the sky, flowers in the nave, the stone cross still on its altar. I knelt there. A ruin, and still a house of prayer.',{once:'reach:chapel',place:'The Northern Reach'}); },8000); }});
      chest(cx+1.4,cz-2.4,-Math.PI/2,'chapel',200,'greaterPotion','In the dust under a fallen stone, a box the old curate must have hidden when the chapel was given up.');
      stone(cx-3.8,cz+3.9,0.9,'Isaiah 55:12','The mountains and the hills shall break forth before you into singing, and all the trees of the field shall clap their hands.'); }

    // ═══ the hermit's cell, high on the west slope ═══
    { const hx=HERM.x, hz=HERM.z, g=new THREE.Group(); g.position.set(hx,G(hx,hz),hz); g.rotation.y=0.9; scene.add(g);
      const b=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.7,2.0,10),mat(0x8a8478)); b.position.y=1.0; b.castShadow=true; g.add(b); const r=new THREE.Mesh(new THREE.ConeGeometry(1.9,1.4,10),mat(0x6a7a4a)); r.position.y=2.65; g.add(r);
      const dr=new THREE.Mesh(new THREE.BoxGeometry(0.7,1.3,0.06),mat(0x4a3420)); dr.position.set(0,0.65,1.62); g.add(dr); const cr=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.4,0.04),mat(0xe8dcc0)); cr.position.set(0,1.7,1.6); g.add(cr); const cr2=new THREE.Mesh(new THREE.BoxGeometry(0.26,0.06,0.04),mat(0xe8dcc0)); cr2.position.set(0,1.78,1.6); g.add(cr2);
      for(let k=0;k<4;k++){ const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1.0+hsh(k,1)*0.6,1),mat(0x7a766c)); const a=-1.2+k*0.8; m.position.set(Math.sin(a)*2.3,0.5,-Math.cos(a)*2.3); g.add(m); }
      SOLID.push([hx,hz,1.9]);
      const ga=[]; for(let k=0;k<12;k++){ const x=hx+2.2+(k%4)*0.4, z=hz+1.2+Math.floor(k/4)*0.4; ga.push([x,z]); } IM(new THREE.SphereGeometry(0.15,6,5),ga.length,(i,d,c2)=>{ const [x,z]=ga[i]; d.position.set(x,G(x,z)+0.1,z); c2.setHex(0x5a9a3a); c2.__set=1; });
      person('monk',hx+1.8,hz+2.4,'Brother Anselm, the hermit',['I came up here to be quiet, forty years ago. Then the students found me. Now I am quiet in the mornings.','“Pray without ceasing.” Not words without ceasing — a heart turned toward Him, the way a sunflower turns.','The view from my door is the best on the mountain. Sit, if you like. I will say nothing at all.'],2.2);
      bench(hx+0.6,hz+3.6,2.6); restAt(hx+0.9,hz+3.2,2.6,'The hermit’s door',['From here the whole west falls away: the pines, Highmeadow’s smoke, the realm blue and far beyond, the sea a line of light.','“I will lift up mine eyes unto the hills, from whence cometh my help.” — Psalm 121:1'],'I sat at the door of the hermit’s cell, high on the west slope of the Reach. Brother Anselm said nothing at all, and it was the best conversation I have had in weeks.');
      chest(hx-1.6,hz+1.8,0.3,'hermit',80,'potion','A plain box with a note: “For whoever climbs this far — the Lord bless thee and keep thee.”'); }

    // ═══ scripture stones and benches at the views ═══
    stone(84,50,-0.8,'Psalm 36:6','Thy righteousness is like the great mountains; thy judgments are a great deep.');
    stone(12,100,1.2,'Psalm 95:4','In his hand are the deep places of the earth: the strength of the hills is his also.');
    bench(86,52,-0.9);
    restAt(86.6,52.5,-0.9,'The east shoulder',['The tarn below like a dropped coin, the stream a silver thread to the chapel and on down to the realm.','“The heavens declare the glory of God; and the firmament sheweth his handywork.” — Psalm 19:1']);
    // a chest hidden in the west woods
    chest(9,142,1.4,'woods',60,'potion','Under the roots of a great pine — someone’s secret, kept for you.');
    // sheep grazing on the open slopes
    for(let k=0;k<10;k++){ const x=14+hsh(k,61)*30, z=88+hsh(61,k)*28; const g=new THREE.Group(); g.position.set(x,G(x,z),z); g.rotation.y=hsh(k,62)*6; scene.add(g); const b=new THREE.Mesh(new THREE.SphereGeometry(0.3,8,6),mat(0xeeeae0)); b.scale.set(1,0.85,1.4); b.position.y=0.45; g.add(b); if(typeof ANIM3!=='undefined') try{ ANIM3.dress(g,'sheep',{}); }catch(e){} }
  }
  function zone(p,base){ const x=p.x, z=p.z; if(Math.hypot(x-HAM.x,z-HAM.z)<HAM.r+6) return 'Highmeadow'; if(lakeR(x,z)<2.2) return 'The Tarn'; if(Math.hypot(x-GLADE.x,z-GLADE.z)<GLADE.r+4) return 'The Waterfall Glade';
    if(Math.hypot(x-CHAP.x,z-CHAP.z)<CHAP.r+5) return 'The Ruined Chapel'; if(Math.hypot(x-HERM.x,z-HERM.z)<HERM.r+5) return 'The Hermit’s Cell'; return base; }
  return {on,shape,clear,inLake,onPath,addTree,solidAt,dress,zone};
})();
