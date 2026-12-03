// ════════════════════════════════════════════════════════════════
//  ROOTLEGS (V316) — the Root Fiend walks on a tangle of wild roots. Zak: "its legs are a bunch of wild roots that it walks
//  on around, allowing it to cling to the walls and roof".
//  ROOTLEGS.fit(g, art, B, s, TL) (bosses3d.js, the Root Fiend's sculpt): the sculpt's own legs and root-feet are cut away
//  below the hips, and eight roots are grown from a ring under its body. Each root is two tapering lengths of bark and a
//  claw of rootlets, planted on whatever it stands on — the floor, a wall, the roof — and steps like a spider's leg when it
//  falls too far behind (two sets, by turns). g.userData.rootLegs.tick(dt, pose, sink) every frame (bosses3d animate).
//  What it stands on comes from the fight: foe.rootSurf = null (the floor) | {kind:'wall', x,z (a point on the wall face),
//  nx,nz (out of the wall)} | {kind:'roof', y} (bossmove.js). Roots live in the level's scene and go with the model.
// ════════════════════════════════════════════════════════════════
const ROOTLEGS=(function(){
  const V=THREE.Vector3, UP=new V(0,1,0), N=8, CUT=0.8;
  let geoSeg=null, geoTip=null, matBark=null, matDark=null;
  function mats(){ if(matBark) return; const toon=typeof BOSSART!=='undefined'&&BOSSART.toonMap&&!(typeof LOOK2!=='undefined'&&!LOOK2);
    matBark=toon?new THREE.MeshToonMaterial({color:0x3a2a18,gradientMap:BOSSART.toonMap()}):new THREE.MeshLambertMaterial({color:0x3a2a18});
    matDark=toon?new THREE.MeshToonMaterial({color:0x2a1e12,gradientMap:BOSSART.toonMap()}):new THREE.MeshLambertMaterial({color:0x2a1e12});
    geoSeg=new THREE.CylinderGeometry(0.62,1,1,7,3); geoSeg.translate(0,0.5,0);   // unit length up +y, tapering to its end
    // a little gnarl: the rings pushed in and out
    const p=geoSeg.attributes.position; for(let i=0;i<p.count;i++){ const y=p.getY(i), x=p.getX(i), z=p.getZ(i), a=Math.atan2(x,z), w=1+Math.sin(a*3+y*9)*0.12; p.setX(i,x*w); p.setZ(i,z*w); } geoSeg.computeVertexNormals();
    geoTip=new THREE.ConeGeometry(0.5,1,6); geoTip.translate(0,0.5,0); }
  // cut the sculpt's legs off: every triangle of the body mesh wholly under the hips
  function cut(B){ const body=B.body, m=body&&body.children.find(c=>c.isMesh&&c.geometry&&c.geometry.attributes.position); if(!m) return;
    const g0=m.geometry, g=g0.index?g0.toNonIndexed():g0.clone(), P=g.attributes.position, keep=[];
    // the mesh sits at -pivot inside its bone, so the buffer holds the art's own heights
    for(let t=0;t<P.count;t+=3){ if(Math.max(P.getY(t),P.getY(t+1),P.getY(t+2))>=CUT) keep.push(t); }
    const out=new THREE.BufferGeometry(); Object.keys(g.attributes).forEach(k=>{ const A=g.attributes[k], it=A.itemSize, arr=new A.array.constructor(keep.length*3*it); keep.forEach((t,j)=>{ for(let v=0;v<3;v++) for(let c=0;c<it;c++) arr[(j*3+v)*it+c]=A.array[(t+v)*it+c]; }); out.setAttribute(k,new THREE.BufferAttribute(arr,it,A.normalized)); });
    out.computeBoundingSphere(); m.geometry=out; return m; }
  function fit(g,art,B,s,TL){ mats(); const bm=cut(B); if(!bm) return null; const grp=new THREE.Group(); grp.name='rootLegs';
    const legs=[]; for(let i=0;i<N;i++){ const a=(i+0.5)/N*Math.PI*2, L={a,set:i%2,F:null,lift:null, segA:new THREE.Mesh(geoSeg,matBark), segB:new THREE.Mesh(geoSeg,matBark), tips:[]};
      L.segA.castShadow=L.segB.castShadow=true; grp.add(L.segA,L.segB); for(let k=0;k<3;k++){ const tp=new THREE.Mesh(geoTip,matDark); grp.add(tp); L.tips.push(tp); } legs.push(L); }
    let turn=0, tt=0; const tmp=new V(), hip=new V(), mid=new V(), kn=new V(), dir=new V(), I=new V(), nrm=new V();
    const R={ grp, legs,
      tick(dt,pose,sink){ const sc=g.parent; if(!sc||!g.visible||(sink||0)>0.4||g.userData.disguised){ grp.visible=false; if(grp.parent&&!sc) grp.parent.remove(grp); legs.forEach(L=>L.F=null); return; }
        if(grp.parent!==sc) sc.add(grp); grp.visible=true; tt+=dt; g.updateMatrixWorld(true);
        const f=g.userData.foe||{}, S=f.rootSurf||null, lv=ENGINE.level, H=TL*g.scale.y, th=H*0.034, reach=H*0.36;
        g.getWorldPosition(tmp); const gx=tmp.x, gz=tmp.z, gy=tmp.y;
        nrm.set(0,1,0); if(S&&S.kind==='wall') nrm.set(S.nx,0,S.nz); else if(S&&S.kind==='roof') nrm.set(0,-1,0);
        let lifting=legs.filter(L=>L.lift).length;
        legs.forEach((L,i)=>{ hip.set(Math.sin(L.a)*0.27,CUT+0.03,Math.cos(L.a)*0.22-0.02); bm.localToWorld(hip);
          // where this root wants to stand
          const ox=Math.sin(L.a), oz=Math.cos(L.a);
          if(!S){ I.set(hip.x+ox*reach*(0.75+0.25*Math.abs(oz)),0,hip.z+oz*reach); I.y=lv.ground(I.x,I.z); }
          else if(S.kind==='wall'){ const tx=-S.nz, tz=S.nx, dd=(hip.x-S.x)*S.nx+(hip.z-S.z)*S.nz; I.set(hip.x-S.nx*dd+tx*ox*reach*1.1,hip.y+oz*reach*0.9-H*0.05,hip.z-S.nz*dd+tz*ox*reach*1.1); }
          else { I.set(hip.x+ox*reach*0.9,S.y,hip.z+oz*reach*0.9); }
          if(!L.F||L.F.distanceTo(I)>H*2.5){ L.F=I.clone(); L.lift=null; }
          if(L.lift){ L.lift.k=Math.min(1,L.lift.k+dt*7.5); const e=L.lift.k<0.5?2*L.lift.k*L.lift.k:1-Math.pow(-2*L.lift.k+2,2)/2; L.F.lerpVectors(L.lift.from,L.lift.to,e).addScaledVector(L.lift.n,Math.sin(L.lift.k*Math.PI)*H*0.12); if(L.lift.k>=1){ L.F.copy(L.lift.to); L.lift=null; lifting--; } }
          else if(L.set===turn&&lifting<4&&L.F.distanceTo(I)>reach*0.55){ const v=I.clone().sub(L.F); if(!S) v.y=0; const to=I.clone(); if(v.lengthSq()>1e-6) to.addScaledVector(v.normalize(),reach*0.25); if(!S) to.y=lv.ground(to.x,to.z); L.lift={from:L.F.clone(),to,k:0,n:nrm.clone()}; lifting++; }
          // the knee: out from the body and away from the surface
          mid.addVectors(hip,L.F).multiplyScalar(0.5); dir.set(hip.x-gx,0,hip.z-gz); if(dir.lengthSq()<1e-6) dir.set(ox,0,oz); dir.normalize();
          kn.copy(hip).lerp(L.F,0.38).addScaledVector(dir,reach*0.42).addScaledVector(nrm,H*0.1+Math.sin(tt*2+i)*H*0.008);   // a spider's knee: up and out
          seg(L.segA,hip,kn,th*1.25,th*0.85); seg(L.segB,kn,L.F,th*0.85,th*0.5);
          // three rootlets clawing into what it stands on
          L.tips.forEach((tp,k)=>{ const sp=(k-1)*0.7, tx=Math.cos(L.a+sp), tz=-Math.sin(L.a+sp); tmp.copy(L.F).addScaledVector(nrm,-th*0.2); const end=tmp.clone().add(new V(tx*th*3,0,tz*th*3)).addScaledVector(nrm,-th*0.4); seg(tp,tmp,end,th*0.45,th*0.45); }); });
        // the two sets take turns stepping
        if(!legs.some(L=>L.lift&&L.set===turn)) turn=1-turn; },
      dispose(){ if(grp.parent) grp.parent.remove(grp); } };
    function seg(m,a,b,r0,r1){ dir.subVectors(b,a); const l=Math.max(0.001,dir.length()); m.position.copy(a); m.quaternion.setFromUnitVectors(UP,dir.multiplyScalar(1/l)); m.scale.set(r0,l,r0); }
    g.userData.rootLegs=R; return R; }
  return {fit};
})();
