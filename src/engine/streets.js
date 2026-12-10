// ════════════════════════════════════════════════════════════════════════════
//  STREETS (V360): the towns' bunting (and, if WD.streets.signs lists any, bracket signs: the shops' own come from storefront.js),
//  laid down by tools/streets.py (WD.streets). Instanced pennants; small sign groups that swing a little.
// ════════════════════════════════════════════════════════════════════════════
const STREETS=(()=>{
  const PAL={Hearthvale:[0xc8452f,0xf2c14e,0xf4eede,0x4f7a3a],Ironhold:[0x8a2a22,0x9aa0a8,0xf2c14e,0x3a3e46],Saltmere:[0x2c5c9e,0xf4eede,0xc8452f,0x6fb6d0],
    Thornwood:[0x4f7a3a,0xd9a441,0x8a5a3a,0xe8dcb8],Dusthaven:[0xd9772f,0xf2d38e,0xa33a2a,0x3f8a8a],Crystalpeak:[0x6fb6e0,0xf4f6fa,0x3a5ca8,0xb8d8f0],
    Ashfield:[0xc85a2a,0x3a3230,0xf2c14e,0xe8dcc8],Shadowmere:[0x6a4a9a,0xd8c8f0,0x3a6a6a,0xf2c14e],Stormgate:[0x2c4c9e,0xf2c14e,0xf4eede,0xb8402e]};
  const M={}; const mat=c=>M[c]||(M[c]=new THREE.MeshLambertMaterial({color:c}));
  const IRON=0x2e2a26, BOARD=0x6a4a2c, GOLD=0xd8a838, PAINT=0x1f3550;
  function attach(world,S){ if(!S||world.id!=='world') return null; const G=(x,z)=>world.ground(x,z), g=new THREE.Group(); g.name='streets';
    const V=new THREE.Vector3(), Q=new THREE.Quaternion(), Eu=new THREE.Euler(), SC=new THREE.Vector3(1,1,1), M4=new THREE.Matrix4(), col=new THREE.Color();
    // ── bunting ──
    const pen=[], rods=[];
    // V363: fewer strings — three to a town; and in Thornwood no bunting at all but garlands of ivy and leaves with little lamp-jars
    const per={}, lines=(S.bunting||[]).filter(l=>{ per[l[4]]=(per[l[4]]||0)+1; return per[l[4]]<=3; }), leaves=[], jars=[];
    for(const [x0,z0,x1,z1,town,post] of lines){ const pal=PAL[town]||PAL.Stormgate, L=Math.hypot(x1-x0,z1-z0), n=Math.max(3,Math.floor(L/0.42)), ry=-Math.atan2(z1-z0,x1-x0);
      const ux=(x1-x0)/L, uz=(z1-z0)/L, inset=post?0:0.35;   // read the ground a step out from the walls, in the lane
      const ya=G(x0+ux*inset,z0+uz*inset)+2.45, yb=G(x1-ux*inset,z1-uz*inset)+2.45;
      if(post){ rods.push([x0,ya-0.45,z0],[x1,yb-0.45,z1]); }
      if(town==='Thornwood'){ const m=Math.round(L*7); for(let i=0;i<=m;i++){ const u=i/m, sag=Math.sin(u*Math.PI)*Math.min(0.5,L*0.06), x=x0+(x1-x0)*u, z=z0+(z1-z0)*u, y=ya+(yb-ya)*u-sag, h=Math.abs(Math.sin(i*12.9898+x0*78.233)*43758.5453)%1;
          leaves.push([x+(h-0.5)*0.08,y+(h*7%1-0.5)*0.08,z+(h*13%1-0.5)*0.08,h*6.28,(h*3%1-0.5)*1.6,i%5]); if(h<0.5) leaves.push([x,y-0.07,z,h*9,(h-0.25)*2,(i+2)%5]); if(i%6===3) jars.push([x,y-0.16,z]); } continue; }
      for(let i=0;i<n;i++){ const u=(i+0.5)/n, sag=Math.sin(u*Math.PI)*Math.min(0.45,L*0.05); pen.push([x0+(x1-x0)*u,ya+(yb-ya)*u-sag,z0+(z1-z0)*u,ry,pal[i%pal.length]]); } }
    if(leaves.length){ const lg=new THREE.BufferGeometry(); lg.setAttribute('position',new THREE.Float32BufferAttribute([0,0.075,0, 0.05,0,0, 0,-0.075,0, 0,0.075,0, 0,-0.075,0, -0.05,0,0],3)); lg.computeVertexNormals();
      const LC=[0x3e6a30,0x4f7f38,0x2f5a2a,0x5e8a3e,0x6a8a30], im=new THREE.InstancedMesh(lg,new THREE.MeshLambertMaterial({side:THREE.DoubleSide}),leaves.length);
      leaves.forEach((l,i)=>{ V.set(l[0],l[1],l[2]); Q.setFromEuler(Eu.set(l[4],l[3],0.6)); im.setMatrixAt(i,M4.compose(V,Q,SC.set(1.4,1.4,1.4))); im.setColorAt(i,col.setHex(LC[l[5]])); }); SC.set(1,1,1);
      im.instanceMatrix.needsUpdate=true; im.instanceColor.needsUpdate=true; g.add(im);
      if(jars.length&&typeof glow==='function'){ const jm=new THREE.InstancedMesh(new THREE.SphereGeometry(0.055,8,6),glow(0xffd27a),jars.length); jars.forEach((j,i)=>{ V.set(j[0],j[1],j[2]); jm.setMatrixAt(i,M4.compose(V,Q.identity(),SC.set(1,1.3,1))); }); SC.set(1,1,1); jm.instanceMatrix.needsUpdate=true; g.add(jm); } }
    if(pen.length){ const tri=new THREE.BufferGeometry(); tri.setAttribute('position',new THREE.Float32BufferAttribute([-0.12,0,0, 0.12,0,0, 0,-0.28,0],3)); tri.computeVertexNormals();
      const im=new THREE.InstancedMesh(tri,new THREE.MeshLambertMaterial({side:THREE.DoubleSide}),pen.length);
      pen.forEach((p,i)=>{ V.set(p[0],p[1],p[2]); Q.setFromEuler(Eu.set(0,p[3],0)); im.setMatrixAt(i,M4.compose(V,Q,SC)); im.setColorAt(i,col.setHex(p[4])); });
      im.instanceMatrix.needsUpdate=true; if(im.instanceColor) im.instanceColor.needsUpdate=true; g.add(im); }
    for(const [x,y,z] of rods){ const r=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.9,6),mat(IRON)); r.position.set(x,y,z); g.add(r); }
    // ── hanging signs ──
    const boards=[];
    const box=(w,h,d,c,x,y,z,par)=>{ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c)); m.position.set(x,y,z); m.castShadow=true; par.add(m); return m; };
    const cyl=(r,h,c,x,y,z,par,rx,rz)=>{ const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,12),mat(c)); m.position.set(x,y,z); if(rx) m.rotation.x=rx; if(rz) m.rotation.z=rz; par.add(m); return m; };
    for(const [x,z,ry,em] of S.signs||[]){ const sg=new THREE.Group(), ox=Math.sin(ry), oz=Math.cos(ry);
      sg.position.set(x,G(x+ox*0.7,z+oz*0.7),z); sg.rotation.y=ry;
      box(0.05,0.05,0.95,IRON,0,2.6,0.47,sg); const st=box(0.035,0.035,0.62,IRON,0,2.38,0.22,sg); st.rotation.x=-0.72;   // the arm and its strut
      box(0.1,0.16,0.04,IRON,0,2.6,0.02,sg);                                                                              // the wall plate
      const hang=new THREE.Group(); hang.position.set(0,2.58,0.6); sg.add(hang);
      for(const zz of [-0.22,0.22]) box(0.02,0.16,0.02,IRON,0,-0.08,zz,hang);                                             // the chains
      box(0.05,0.44,0.58,BOARD,0,-0.4,0,hang); box(0.06,0.04,0.62,GOLD,0,-0.17,0,hang); box(0.06,0.04,0.62,GOLD,0,-0.63,0,hang);
      for(const s2 of [-1,1]){ const fx=s2*0.034;                                                                         // the emblem, painted both sides
        box(0.01,0.36,0.5,PAINT,fx,-0.4,0,hang);
        if(em==='mug'){ cyl(0.07,0.18,GOLD,fx*1.3,-0.42,0.02,hang,0,Math.PI/2); box(0.012,0.1,0.04,GOLD,fx*1.3,-0.4,-0.1,hang); }
        else if(em==='anvil'){ box(0.012,0.06,0.26,0xb8c0c8,fx*1.3,-0.34,0,hang); box(0.012,0.1,0.1,0xb8c0c8,fx*1.3,-0.42,0,hang); box(0.012,0.04,0.2,0xb8c0c8,fx*1.3,-0.49,0,hang); }
        else if(em==='fish'){ box(0.012,0.08,0.26,0x9ac0d8,fx*1.3,-0.4,0.02,hang); const t=box(0.012,0.1,0.07,0x9ac0d8,fx*1.3,-0.4,-0.14,hang); t.rotation.x=0.78; }
        else if(em==='axe'){ const h2=box(0.012,0.3,0.03,0x9a7448,fx*1.3,-0.4,0,hang); h2.rotation.x=0.5; box(0.012,0.1,0.1,0xb8c0c8,fx*1.3,-0.31,0.06,hang); }
        else { cyl(0.1,0.012,GOLD,fx*1.3,-0.4,0,hang,0,Math.PI/2); cyl(0.06,0.014,0xf2d878,fx*1.35,-0.4,0,hang,0,Math.PI/2); } }
      boards.push(hang); g.add(sg); }
    world.scene.add(g);
    if(world.anim) world.anim.push(t=>{ boards.forEach((b,i)=>{ b.rotation.z=Math.sin(t*1.3+i*1.7)*0.06; }); });
    return {group:g}; }
  return {attach};
})();
