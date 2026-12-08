// ════════════════════════════════════════════════════════════════
//  BRIDGES (V336), after Zak's pictures: the realm's river bridges built as real bridges, each after its country.
//   · 'town'   — a cobbled stone bridge: a deck of cobbles humped over one round arch, low parapets with a lighter coping
//                and square pillars with caps at the ends and the crown, voussoirs ringing the arch.
//   · 'moss'   — the old bridge of the woods and fields: rough stone, one arch or a run of arches on piers, a rubble
//                parapet, moss over everything and ivy hanging down to the water.
//   · 'timber' — the covered timber bridge of the hill country: plank deck on timber arch-ribs and a stone pier, posts and
//                rails, a shingled gable roof with carved horns at its ends.
//  BRIDGES.build(scene, {a:[x,z], b:[x,z], w, deck:u=>y (0..1 along), style, water}) → the group. world.js builds the
//  plank bridges over rivers with it (and humps their walk), treetops.js the river bridges V330 laid.
// ════════════════════════════════════════════════════════════════
const BRIDGES=(function(){
  const MC={}; const mat=c=>MC[c]||(MC[c]=new THREE.MeshLambertMaterial({color:c}));
  const H=(i,j)=>{ const s=Math.sin(i*127.1+j*311.7)*43758.5453; return s-Math.floor(s); };
  function bx(g,w,h,d,c,x,y,z,rz,ry){ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c)); m.position.set(x,y,z); if(rz) m.rotation.z=rz; if(ry) m.rotation.y=ry; g.add(m); return m; }
  const PAL={ town:{st:[0xd0c4a8,0xc2b69a,0xdccfb2],cap:0xeee4cc,deck:[0xa89c86,0xb8aa90,0x968a76],ring:[0xe2d6ba,0xa89a80],dark:0x3a3a36},
              moss:{st:[0x8a8676,0x7e7a6a,0x969282],cap:0x6a7a4a,deck:[0x6a7448,0x7a7a5a,0x5e6a40],ring:[0x9a9686,0x6e6a5c],dark:0x2a2e24,moss:[0x5a7a3a,0x4a6a2e,0x6a8a42]},
              timber:{st:[0x8a8676,0x7e7a6a,0x969282],wood:[0x8a5a32,0x7a4e2a,0x9a6a3a],roof:[0x9a4a2a,0x8a3e22,0xa8562e],dark:0x3a2618} };
  function build(scene,o){
    const style=o.style||'moss', C=PAL[style]||PAL.moss, ax=o.a[0], az=o.a[1], dx=o.b[0]-ax, dz=o.b[1]-az, L=Math.hypot(dx,dz), w=o.w||1.4, wl=o.water===undefined?-0.3:o.water;
    const g=new THREE.Group(); g.position.set(ax,0,az); g.rotation.y=-Math.atan2(dz,dx); const n=Math.max(10,Math.round(L/0.18)), dk=o.deck, seg=L/n;
    const yAt=x=>dk(Math.max(0,Math.min(1,x/L)));
    // the openings: one arch, or a run of them on piers for a long bridge of the old kind
    const na=style==='moss'&&L>5?(L>7.5?3:2):1, pierW=0.35, x0=Math.min(0.35,L*0.12), x1=L-x0, sp=(x1-x0-(na-1)*pierW)/na, ops=[];
    for(let i=0;i<na;i++){ const p=x0+i*(sp+pierW); ops.push([p,p+sp]); }
    const crown=Math.min(...ops.map(([p,q])=>yAt((p+q)/2)))-0.22, spring=wl-0.45;
    const soffit=x=>{ for(const [p,q] of ops){ if(x>p&&x<q){ const t=(x-p)/(q-p), rise=Math.max(0.15,Math.min(crown-spring,(q-p)*0.62)); return spring+rise*Math.sqrt(Math.max(0,1-(2*t-1)*(2*t-1))); } } return -1.2; };
    const wood=style==='timber';
    // body: the barrel of each arch and the spandrels, slice by slice (a timber bridge has a light plank deck instead)
    for(let i=0;i<n;i++){ const x=(i+0.5)*seg, y=yAt(x), y2=yAt(Math.min(L,x+seg/2)), y1=yAt(Math.max(0,x-seg/2)), rz=Math.atan2(y2-y1,seg);
      if(!wood){ const sb=soffit(x), top=y-0.15; if(top>sb+0.02) bx(g,seg+0.012,top-sb,w,C.st[i%3],x,(top+sb)/2,0);
        bx(g,seg+0.012,0.15,w,C.deck[(i+(i>>1))%3],x,y-0.075,0,rz); }
      else { bx(g,seg+0.01,0.06,w,C.wood[i%3],x,y-0.03,0,rz); if(i%3===0) bx(g,0.05,0.1,w+0.06,C.dark,x,y-0.11,0,rz); } }
    // the arch rings on both faces
    if(!wood) for(const [p,q] of ops){ const rise=Math.max(0.15,Math.min(crown-spring,(q-p)*0.62)), m=Math.max(7,Math.round((q-p)/0.14));
      for(let j=0;j<=m;j++){ const a=Math.PI*j/m, x=(p+q)/2-Math.cos(a)*(q-p)/2, y=spring+Math.sin(a)*rise; if(y<wl-0.05) continue; const tg=Math.atan2(Math.cos(a)*rise,Math.sin(a)*(q-p)/2);
        for(const sd of [-1,1]) bx(g,0.07,0.11,0.05,C.ring[j%2],x-Math.sin(tg)*0.0,y+0.03,sd*(w/2+0.012),-tg+Math.PI/2); } }
    // piers between arches, cutwaters
    if(!wood) for(let i=1;i<ops.length;i++){ const x=(ops[i-1][1]+ops[i][0])/2; for(const sd of [-1,1]){ const c=bx(g,0.28,0.6,0.28,C.st[1],x,wl-0.2,sd*(w/2+0.1),0,Math.PI/4); } }
    // parapets / rails
    if(style==='town'){ for(let i=0;i<n;i++){ const x=(i+0.5)*seg, y=yAt(x), y2=yAt(Math.min(L,x+seg/2)), y1=yAt(Math.max(0,x-seg/2)), rz=Math.atan2(y2-y1,seg);
        for(const sd of [-1,1]){ bx(g,seg+0.01,0.56,0.12,C.st[(i+1)%3],x,y+0.28,sd*(w/2-0.06),rz); bx(g,seg+0.012,0.06,0.17,C.cap,x,y+0.59,sd*(w/2-0.06),rz); } }
      const posts=[0.05,L/2,L-0.05].concat(L>4?[L*0.25,L*0.75]:[]); for(const x of posts) for(const sd of [-1,1]){ const y=yAt(x); bx(g,0.22,0.86,0.22,C.st[2],x,y+0.43,sd*(w/2-0.06)); bx(g,0.27,0.06,0.27,C.cap,x,y+0.89,sd*(w/2-0.06)); bx(g,0.12,0.1,0.12,C.cap,x,y+0.97,sd*(w/2-0.06)); }
      // cobbles on the deck
      const cb=[]; for(let i=0;i<L/0.11;i++) for(let j=0;j<(w-0.25)/0.11;j++){ const x=0.06+i*0.11+(j%2)*0.05+(H(i,j)-0.5)*0.03; if(x>L-0.04) continue; cb.push([x,yAt(x)+0.003,-(w-0.25)/2+0.05+j*0.11,H(j,i)]); }
      if(cb.length){ const geo=new THREE.CylinderGeometry(0.05,0.052,0.02,6), im=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:0xffffff}),cb.length), M=new THREE.Matrix4(), Q=new THREE.Quaternion(), E=new THREE.Euler(), V=new THREE.Vector3(), S=new THREE.Vector3(), col=new THREE.Color();
        cb.forEach((c,i)=>{ V.set(c[0],c[1],c[2]); Q.setFromEuler(E.set(0,c[3]*3,0)); S.set(0.8+c[3]*0.4,1,0.8+H(c[3]*9,i)*0.4); im.setMatrixAt(i,M.compose(V,Q,S)); col.setHex(C.deck[i%3]).offsetHSL(0,0,(c[3]-0.5)*0.08); im.setColorAt(i,col); });
        im.instanceMatrix.needsUpdate=true; if(im.instanceColor) im.instanceColor.needsUpdate=true; im.userData.keep=true; g.add(im); } }
    else if(style==='moss'){ for(let i=0;i<n;i++){ const x=(i+0.5)*seg, y=yAt(x), y2=yAt(Math.min(L,x+seg/2)), y1=yAt(Math.max(0,x-seg/2)), rz=Math.atan2(y2-y1,seg);
        for(const sd of [-1,1]){ const h=0.38+H(i,sd)*0.1; bx(g,seg+0.01,h,0.12,C.st[(i+2)%3],x,y+h/2,sd*(w/2-0.06),rz); if(H(i*3,sd)<0.7) bx(g,seg+0.02,0.03,0.15,C.moss[i%3],x,y+h+0.01,sd*(w/2-0.06),rz); } }
      // moss along the deck's edges, ivy hanging to the water
      for(let i=0;i<n;i+=2){ const x=(i+0.5)*seg, y=yAt(x); for(const sd of [-1,1]){ if(H(i,sd*7)<0.55) bx(g,seg*2,0.012,0.18,C.moss[(i>>1)%3],x,y+0.006,sd*(w/2-0.2));
          if(H(i*5,sd)<0.35){ const len=Math.max(0.2,y-wl-0.05)*(0.5+H(i,3)*0.5); bx(g,0.05,len,0.02,C.moss[1],x,y-0.02-len/2,sd*(w/2+0.03)); } } } }
    else { // timber: arch ribs, a stone pier, posts, rails, a roof
      for(const [p,q] of ops){ const rise=Math.max(0.2,Math.min(crown+0.1-spring,(q-p)*0.5)), m=10; for(const sd of [-1,1]) for(let j=0;j<m;j++){ const a0=Math.PI*j/m, a1=Math.PI*(j+1)/m, X0=(p+q)/2-Math.cos(a0)*(q-p)/2, Y0=spring+Math.sin(a0)*rise, X1=(p+q)/2-Math.cos(a1)*(q-p)/2, Y1=spring+Math.sin(a1)*rise;
          bx(g,Math.hypot(X1-X0,Y1-Y0)+0.02,0.07,0.08,C.wood[j%3],(X0+X1)/2,(Y0+Y1)/2,sd*(w/2-0.04),Math.atan2(Y1-Y0,X1-X0)); if(j%2===1){ const yd=yAt((X0+X1)/2); if(yd-0.06>(Y0+Y1)/2) bx(g,0.05,yd-0.06-(Y0+Y1)/2,0.05,C.wood[2],(X0+X1)/2,((Y0+Y1)/2+yd-0.06)/2,sd*(w/2-0.04)); } } }
      for(const x of [0.1,L-0.1]) bx(g,0.4,0.9,w+0.1,C.st[0],x,-0.3,0);
      const RH=1.9, step=Math.max(0.45,L/Math.round(L/0.55)); for(let x=0.05;x<=L+0.001;x+=step){ const y=yAt(Math.min(L,x)); for(const sd of [-1,1]){ bx(g,0.07,RH,0.07,C.wood[0],x,y+RH/2,sd*(w/2-0.04)); } }
      for(let i=0;i<n;i++){ const x=(i+0.5)*seg, y=yAt(x), y2=yAt(Math.min(L,x+seg/2)), y1=yAt(Math.max(0,x-seg/2)), rz=Math.atan2(y2-y1,seg);
        for(const sd of [-1,1]){ bx(g,seg+0.01,0.04,0.04,C.wood[1],x,y+0.32,sd*(w/2-0.04),rz); bx(g,seg+0.01,0.05,0.06,C.wood[2],x,y+0.62,sd*(w/2-0.04),rz); bx(g,seg+0.01,0.05,0.06,C.wood[2],x,y+RH,sd*(w/2-0.04),rz);
          // the roof: shingled planes from the eaves up to the ridge
          const rw=w/2+0.2, rh=0.6, sl=Math.hypot(rw,rh), ang=Math.atan2(rh,rw); const r=bx(g,seg+0.012,0.035,sl,C.roof[(i+(sd>0?1:0))%3],x,y+RH+rh/2+0.02,sd*(rw/2-0.02),rz); r.rotation.x=sd*ang; }
        bx(g,seg+0.012,0.05,0.06,C.dark,x,y+RH+0.62,0,rz); }
      // carved horns at the gable ends
      for(const x of [-0.02,L+0.02]){ const y=yAt(Math.max(0,Math.min(L,x)))+RH+0.62; for(const sd of [-1,1]){ const h=new THREE.Mesh(new THREE.ConeGeometry(0.035,0.32,5),mat(C.wood[2])); h.position.set(x,y+0.1,sd*0.08); h.rotation.set(sd*0.5,0,x<1?0.35:-0.35); g.add(h); } } }
    g.traverse(m=>{ if(m.isMesh){ m.castShadow=true; m.receiveShadow=true; } });
    g.updateMatrixWorld(true); if(typeof mergeByMat==='function') try{ mergeByMat(g); }catch(e){} if(typeof freezeStill==='function') freezeStill(g);
    scene.add(g); return g; }
  return {build};
})();
