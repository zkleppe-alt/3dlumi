// ════════════════════════════════════════════════════════════════
//  TREES2 (V337): the realm's trees in the game's own painted, cel-shaded look — as the BotW/Ghibli trees are done.
//   · Shading: a toon ramp of three hard bands and a warm rim on the edges (as the knight, the houses and the creatures),
//     instead of smooth Lambert.
//   · Each crown is lit as ONE soft mass: the leaf-clumps' normals are bent out from the crown's middle (a pine's from
//     its axis), so light falls across the whole crown in broad bands, not ball by ball; the leaves darken toward the
//     underside and the inside and lighten at the sunlit top.
//   · Leafy edges: a ring of leaf-cluster cards (a leaf texture painted in code, alpha-cut, tinted by the crown's own
//     colours, lit with the crown's normals) breaks every broadleaf crown's outline into a ragged, leafy silhouette.
//     Only near trees carry them (the far twins and low graphics don't).
//  Cheap: all of it rides the same instanced batches (one draw per kind per chunk, the cards a second); nothing loads.
//  Off: the classic look, or window.NO_TREES2 (for side-by-side tests).
// ════════════════════════════════════════════════════════════════
const TREES2=(function(){
  const on=()=>typeof LOOK2!=='undefined'&&LOOK2&&!window.NO_TREES2;
  const LEAFY={oak:1,oakT:1,birch:1,birchT:1,pine:2,pineT:2,snow:2,mere:1};
  const isLeaf=(r,g,b)=>g>r*1.12&&g>b*0.9;   // a leaf colour (the trunks are brown, birch bark white)
  // ── the crown lit as one mass ──
  function restyle(geo,kind){ kind=kind.split('#')[0]; const lk=LEAFY[kind]; if(!lk||geo.userData.t2) return geo; geo.userData.t2=true;
    const p=geo.attributes.position, n=geo.attributes.normal, c=geo.attributes.color; if(!c) return geo;
    let cx=0,cy=0,cz=0,m=0,y0=1e9,y1=-1e9; for(let i=0;i<p.count;i++){ if(!isLeaf(c.getX(i),c.getY(i),c.getZ(i))) continue; cx+=p.getX(i); cy+=p.getY(i); cz+=p.getZ(i); m++; y0=Math.min(y0,p.getY(i)); y1=Math.max(y1,p.getY(i)); }
    if(!m) return geo; cx/=m; cy/=m; cz/=m; const v=new THREE.Vector3(), nn=new THREE.Vector3();
    for(let i=0;i<p.count;i++){ if(!isLeaf(c.getX(i),c.getY(i),c.getZ(i))) continue; const x=p.getX(i), y=p.getY(i), z=p.getZ(i);
      if(lk===2) v.set(x-cx,(y-cy)*0.35+0.25,z-cz); else v.set(x-cx,(y-cy)*1.1,z-cz); v.normalize(); const CL=geo.userData.clumps; if(CL){ let best=null, bd=1e9; for(const q of CL){ const d=Math.hypot(x-q[0],y-q[1],z-q[2])-q[3]; if(d<bd){ bd=d; best=q; } } nn.set(x-best[0],y-best[1],z-best[2]).normalize(); nn.lerp(v,0.62).normalize(); } else { nn.set(n.getX(i),n.getY(i),n.getZ(i)); nn.lerp(v,0.95).normalize(); } n.setXYZ(i,nn.x,nn.y,nn.z);
      const t=(y-y0)/Math.max(0.01,y1-y0), out=Math.min(1,Math.hypot(x-cx,z-cz)/Math.max(0.3,(y1-y0)*0.55)), k=0.74+0.42*t+0.1*out; c.setXYZ(i,c.getX(i)*k,c.getY(i)*k,c.getZ(i)*k*0.97); }
    n.needsUpdate=true; c.needsUpdate=true; geo.userData.crown=[cx,cy,cz,y0,y1]; return geo; }
  // ── leaf-cluster cards round a broadleaf crown ──
  let LTEX=null; function leafTex(){ if(LTEX) return LTEX; const S=128, cv=document.createElement('canvas'); cv.width=cv.height=S; const x=cv.getContext('2d');
    let s=11; const r=()=>((s=(s*16807)%2147483647)/2147483647);
    for(let i=0;i<26;i++){ const a=r()*Math.PI*2, d=Math.sqrt(r())*S*0.36, px=S/2+Math.cos(a)*d, py=S/2+Math.sin(a)*d*0.9, rot=r()*Math.PI*2, L=S*(0.11+r()*0.06), l=200+Math.floor(r()*55);
      x.save(); x.translate(px,py); x.rotate(rot); x.fillStyle=`rgb(${l},${l},${l})`; x.beginPath(); x.ellipse(0,0,L,L*0.48,0,0,Math.PI*2); x.fill();
      x.strokeStyle='rgba(120,120,120,0.55)'; x.lineWidth=1.4; x.beginPath(); x.moveTo(-L*0.8,0); x.lineTo(L*0.8,0); x.stroke(); x.restore(); }
    LTEX=new THREE.CanvasTexture(cv); LTEX.anisotropy=4; return LTEX; }
  const CARDS={};
  function cards(kind0,geo){ const kind=kind0.split('#')[0]; if(LEAFY[kind]!==1||!geo.userData.crown) return null; if(CARDS[kind0]!==undefined) return CARDS[kind0];
    const p=geo.attributes.position, c=geo.attributes.color, [cx,cy,cz,y0,y1]=geo.userData.crown, leaf=[]; for(let i=0;i<p.count;i+=3) if(isLeaf(c.getX(i),c.getY(i),c.getZ(i))) leaf.push(i);
    const N=kind==='oakT'?64:kind==='oak'?46:kind==='mere'?16:34, sz=kind==='oakT'?0.92:kind.startsWith('birch')?0.6:0.76; let s=kind.length*97+13; const r=()=>((s=(s*16807)%2147483647)/2147483647);
    const pos=[],nor=[],col=[],uv=[],idx=[]; const v=new THREE.Vector3(), o=new THREE.Vector3(), u=new THREE.Vector3(), w=new THREE.Vector3(), up=new THREE.Vector3(0,1,0);
    for(let j=0;j<N;j++){ const i=leaf[Math.floor(r()*leaf.length)]; const x=p.getX(i), y=p.getY(i), z=p.getZ(i); o.set(x-cx,(y-cy)*1.1,z-cz).normalize(); if(o.y<-0.55) { j--; if(r()<0.02) break; continue; }
      v.set(x,y,z).addScaledVector(o,0.05+r()*0.06); u.crossVectors(up,o); if(u.lengthSq()<1e-4) u.set(1,0,0); u.normalize(); w.crossVectors(o,u).normalize(); const a=r()*Math.PI*2, ca=Math.cos(a), sa=Math.sin(a);
      const U=u.clone().multiplyScalar(ca).addScaledVector(w,sa).multiplyScalar(sz*(0.8+r()*0.4)/2), Wv=w.clone().multiplyScalar(ca).addScaledVector(u,-sa).multiplyScalar(sz*(0.8+r()*0.4)/2);
      // tilt the card a little toward facing out, so it reads from the side as well as from above
      const base=pos.length/3, t=(y-y0)/Math.max(0.01,y1-y0), k=0.8+0.38*t, cr=c.getX(i)*k, cg=c.getY(i)*k, cb=c.getZ(i)*k*0.97;
      [[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([a1,b1,uu,vv])=>{ pos.push(v.x+U.x*a1+Wv.x*b1,v.y+U.y*a1+Wv.y*b1,v.z+U.z*a1+Wv.z*b1); nor.push(o.x,o.y,o.z); col.push(cr,cg,cb); uv.push(uu,vv); });
      idx.push(base,base+1,base+2,base,base+2,base+3); }
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(col,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); g.setIndex(idx); g.computeBoundingSphere();
    return CARDS[kind0]=g; }
  // ── the toon materials ──
  let RAMP=null; const ramp=()=>RAMP||(RAMP=(()=>{ const d=new Uint8Array([138,138,138,255, 196,196,196,255, 248,248,248,255]), t=new THREE.DataTexture(d,3,1,THREE.RGBAFormat); t.minFilter=t.magFilter=THREE.NearestFilter; t.needsUpdate=true; return t; })());
  const rim=m=>{ const prev=m.onBeforeCompile; m.onBeforeCompile=(sh,r)=>{ if(prev) prev(sh,r); sh.fragmentShader=sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n { float r=pow(1.0-clamp(dot(normalize(vViewPosition),normalize(vNormal)),0.0,1.0),2.6); gl_FragColor.rgb+=vec3(1.0,0.9,0.62)*r*0.2; }'); }; return m; };
  function mat(){ return rim(new THREE.MeshToonMaterial({vertexColors:true,gradientMap:ramp()})); }
  function cardMat(){ return rim(new THREE.MeshToonMaterial({vertexColors:true,gradientMap:ramp(),map:leafTex(),alphaTest:0.5,side:THREE.DoubleSide})); }
  // ── V337b: the trees rebuilt, three of each: a gnarled trunk that bends as it climbs, roots spreading at its foot, boughs
  //  reaching up into the crown, and a crown of rounded leaf-clumps laid a little differently each time. The clumps'
  //  middles are kept (geo.userData.clumps) so restyle() can light each one softly within the crown's one mass. ──
  function register(TG,merge,tg){ if(TG['oak#0']) return; const C=THREE;
    const R=seed=>{ let v=seed*9301+49297; return ()=>((v=(v*16807)%2147483647)/2147483647); };
    const trunk=(r,P,h,r0,r1,c,bend)=>{ let x=0,z=0,y=0; const n=4, top=[0,0,0];
      for(let i=0;i<n;i++){ const sh=h/n, ra=r0+(r1-r0)*(i/n), rb=r0+(r1-r0)*((i+1)/n), dx=(r()-0.5)*bend, dz=(r()-0.5)*bend, g=new C.CylinderGeometry(rb,ra,sh*1.04,8);
        const tilt=Math.atan2(Math.hypot(dx,dz),sh); g.translate(0,sh/2,0); g.rotateZ(-Math.atan2(dx,sh)); g.rotateX(Math.atan2(dz,sh)); P.push([tg(g,x,y,z),c,0.3]); x+=dx; z+=dz; y+=sh; }
      top[0]=x; top[1]=y; top[2]=z;
      P.push([tg(new C.CylinderGeometry(r0*1.15,r0*1.75,0.14,8),0,0.07,0),c,0.2]);   // the flare
      const nr=4+Math.floor(r()*2); for(let i=0;i<nr;i++){ const a=i/nr*Math.PI*2+r()*0.6, L=0.26+r()*0.2, g=new C.CylinderGeometry(0.012,r0*0.55,L,5); g.translate(0,L/2,0); g.rotateZ(-1.25-r()*0.2); g.rotateY(a); P.push([tg(g,Math.cos(a)*r0*0.4,0.1,-Math.sin(a)*r0*0.4),c,0.25]); }   // the roots
      return top; };
    const bough=(r,P,from,to,rad,c)=>{ const dx=to[0]-from[0], dy=to[1]-from[1], dz=to[2]-from[2], L=Math.hypot(dx,dy,dz), g=new C.CylinderGeometry(rad*0.45,rad,L,5); g.translate(0,L/2,0);
      const q=new C.Quaternion().setFromUnitVectors(new C.Vector3(0,1,0),new C.Vector3(dx/L,dy/L,dz/L)); g.applyMatrix4(new C.Matrix4().makeRotationFromQuaternion(q)); P.push([tg(g,from[0],from[1],from[2]),c,0.25]); };
    const clump=(P,cl,rr,x,y,z,c,sq)=>{ const g=new C.IcosahedronGeometry(rr,1); g.scale(1,sq||0.82,1); P.push([tg(g,x,y,z),c,0.55]); cl.push([x,y,z,rr]); };
    const GR=[0x478e44,0x3f8640,0x4c9448,0x418a42,0x3c823f,0x438c43,0x58a24f,0x55a04e,0x62aa56,0x4a9246];
    const broad=(v,tall)=>{ const r=R((tall?71:31)+v*17), P=[], cl=[], bark=[0x5e3e24,0x664428,0x56381f][v];
      const top=trunk(r,P,tall?2.0:1.1,tall?0.12:0.19,tall?0.065:0.1,bark,tall?0.22:0.16), cy=tall?2.7:1.85, rad=tall?0.95:0.62, n=(tall?9:7)+Math.floor(r()*3);
      clump(P,cl,(tall?0.78:0.66)*(0.9+r()*0.2),top[0]*0.6,cy,top[2]*0.6,GR[0]);
      for(let i=0;i<n;i++){ const a=i/n*Math.PI*2+r()*0.5, d=rad*(0.75+r()*0.35), y=cy-0.25+r()*0.45+(i%3===0?0.35:0), rr=(tall?0.5:0.4)*(0.85+r()*0.35);
        clump(P,cl,rr,Math.cos(a)*d,y,Math.sin(a)*d,GR[(i+v)%GR.length]); if(i%2===0) bough(r,P,[top[0]*0.7,top[1]*0.85,top[2]*0.7],[Math.cos(a)*d*0.8,y-0.15,Math.sin(a)*d*0.8],tall?0.05:0.045,bark); }
      clump(P,cl,(tall?0.45:0.36)*(0.9+r()*0.2),(r()-0.5)*0.2,cy+(tall?0.62:0.5),(r()-0.5)*0.2,0x62aa56);
      const g=merge(P); g.userData.clumps=cl; return g; };
    const birch=(v,tall)=>{ const r=R((tall?53:23)+v*29), P=[], cl=[]; const h=tall?2.7:1.9, lean=(r()-0.5)*0.12;
      const g0=new C.CylinderGeometry(tall?0.06:0.07,tall?0.1:0.11,h,7); g0.translate(0,h/2,0); g0.rotateZ(lean); P.push([g0,0xe8e4da,0.15]);
      for(let i=0;i<(tall?8:6);i++){ const y=0.25+i*(h-0.5)/(tall?8:6)+r()*0.08, g=new C.CylinderGeometry(0.105-i*0.004,0.105-i*0.004,0.03+r()*0.03,7); g.translate(-Math.sin(lean)*y,y,0); P.push([g,0x3a3430]); }
      P.push([tg(new C.CylinderGeometry(0.11,0.16,0.12,7),0,0.06,0),0xd8d4ca,0.2]);
      const cx=-Math.sin(lean)*h, cy=tall?2.8:2.0, n=5+Math.floor(r()*3), BG=[0x8ab84e,0x7eb046,0x92c054,0x9ac85a,0x86b44a,0x8cba50];
      for(let i=0;i<n;i++){ const a=i/n*Math.PI*2+r()*0.6, d=(tall?0.42:0.32)*(0.7+r()*0.5); clump(P,cl,(tall?0.4:0.32)*(0.85+r()*0.3),cx+Math.cos(a)*d,cy-0.2+r()*0.4,Math.sin(a)*d,BG[(i+v)%6],0.9); }
      clump(P,cl,tall?0.42:0.34,cx,cy+0.3,0,0x9ac85a,0.95); const g=merge(P); g.userData.clumps=cl; return g; };
    const pine=(v,tall)=>{ const r=R((tall?97:61)+v*13), P=[], cl=[]; const top=trunk(r,P,tall?1.75:0.9,tall?0.1:0.15,tall?0.055:0.09,0x5b3a1f,0.06);
      const T=tall?[[0.72,0.8,1.98],[0.6,0.75,2.38],[0.48,0.7,2.74],[0.34,0.6,3.06],[0.19,0.45,3.34]]:[[0.78,0.9,0.95],[0.64,0.85,1.45],[0.5,0.78,1.9],[0.36,0.7,2.3],[0.2,0.5,2.65]], PC=[0x2a5e34,0x2e6838,0x34703e,0x3a7a44,0x428448];
      T.forEach(([rr,h,y],i)=>{ const k=0.9+r()*0.22, g=new C.ConeGeometry(rr*k,h,11,2); const pa=g.attributes.position; for(let j=0;j<pa.count;j++){ const yy=pa.getY(j); if(yy<-h/2+0.01){ const a=Math.atan2(pa.getZ(j),pa.getX(j)); pa.setY(j,yy-0.07*Math.abs(Math.sin(a*(5+v)))-0.03*r()); } }
        g.rotateY(i*0.5+r()); P.push([tg(g,top[0]*(y/(T[4][2]+0.3)),y,top[2]*(y/(T[4][2]+0.3))),PC[i],0.45]); });
      return merge(P); };
    for(let v=0;v<3;v++){ TG['oak#'+v]=()=>broad(v,false); TG['oakT#'+v]=()=>broad(v,true); TG['birch#'+v]=()=>birch(v,false); TG['birchT#'+v]=()=>birch(v,true); TG['pine#'+v]=()=>pine(v,false); TG['pineT#'+v]=()=>pine(v,true); } }
  const VARIED={oak:1,oakT:1,birch:1,birchT:1,pine:1,pineT:1};
  return {on,restyle,cards,mat,cardMat,LEAFY,register,VARIED};
})();
