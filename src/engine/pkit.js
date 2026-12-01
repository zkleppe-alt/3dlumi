// ════════════════════════════════════════════════════════════════
//  PKIT (V293) — the painted, cel-shaded look of the throne hall, as a kit for any room: MeshToonMaterial in three bands of
//  light with a warm rim (as VILLAGE3), and textures painted on canvases in code — lime plaster, oak beams and boards, wide floor
//  planks, fieldstone, leaded glass, a patchwork quilt, a braided rug. Boxes take world-sized texture coordinates (PKIT.box),
//  so a plank or a stone keeps one size however long the piece.
//    PKIT.mat(col, tex, {ds})   PKIT.box(w,h,d,mat,x,y,z,par,tileSize)   PKIT.tex.<name>   PKIT.rnd(seed)
// ════════════════════════════════════════════════════════════════
const PKIT=(()=>{
  const SRGB=()=>typeof ENGINE!=='undefined'&&ENGINE.renderer&&ENGINE.renderer.outputEncoding===THREE.sRGBEncoding;
  const lin=c=>{ c=new THREE.Color(c); return SRGB()?c.convertSRGBToLinear():c; };
  const RAMP=(()=>{ const d=new Uint8Array([118,118,118,255, 188,188,188,255, 245,245,245,255]), t=new THREE.DataTexture(d,3,1,THREE.RGBAFormat); t.minFilter=t.magFilter=THREE.NearestFilter; t.needsUpdate=true; return t; })();
  const MC={}; function mat(col,map,o){ o=o||{}; const key=col+'|'+(map?map.uuid:'-')+'|'+!!o.ds+'|'+(o.em||0); if(MC[key]) return MC[key];
    const m=new THREE.MeshToonMaterial({color:lin(col),gradientMap:RAMP,map:map||null,side:o.ds?THREE.DoubleSide:THREE.FrontSide,emissive:o.em?lin(o.em):0x000000});
    m.onBeforeCompile=sh=>{ sh.fragmentShader=sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n { float r=pow(1.0-clamp(dot(normalize(vViewPosition),normalize(vNormal)),0.0,1.0),3.0); gl_FragColor.rgb+=vec3(1.0,0.86,0.62)*r*0.16; }'); };
    m.customProgramCacheKey=()=>'thtoon'; return MC[key]=m; }
  const rnd=s=>{ let v=s||7; return ()=>((v=(v*16807)%2147483647)/2147483647); };
  const TX={}; const canvasTex=(key,w,h,paint)=>{ if(TX[key]) return TX[key]; const c=document.createElement('canvas'); c.width=w; c.height=h; paint(c.getContext('2d'),w,h); const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.anisotropy=8; if(SRGB()) t.encoding=THREE.sRGBEncoding; return TX[key]=t; };
  // a box whose texture coordinates are in metres over ts, so the pattern keeps its size
  function box(w,h,d,m,x,y,z,par,ts){ ts=ts||1; const g=new THREE.BoxGeometry(w,h,d), uv=g.attributes.uv; const dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
    for(let f=0;f<6;f++) for(let k=0;k<4;k++){ const i=f*4+k; uv.setXY(i,uv.getX(i)*dims[f][0]/ts,uv.getY(i)*dims[f][1]/ts); }
    const me=new THREE.Mesh(g,m); me.position.set(x,y+h/2,z); me.castShadow=me.receiveShadow=true; if(par) par.add(me); return me; }
  // the same, but the grain runs along the box's longest side (a beam, a board)
  function beam(w,h,d,m,x,y,z,par,ts){ ts=ts||1; const g=new THREE.BoxGeometry(w,h,d), uv=g.attributes.uv; const L=Math.max(w,h,d), along=L===w?0:L===h?1:2;
    // faces: +x,-x (d×h), +y,-y (w×d), +z,-z (w×h); u is the face's first dim, v its second
    const fd=[[d,h,2,1],[d,h,2,1],[w,d,0,2],[w,d,0,2],[w,h,0,1],[w,h,0,1]];
    for(let f=0;f<6;f++){ const [a,b,ax,bx]=fd[f]; const swap=bx===along; for(let k=0;k<4;k++){ const i=f*4+k, u=uv.getX(i), v=uv.getY(i); if(swap) uv.setXY(i,v*b/ts,u*a/ts*0.25); else uv.setXY(i,u*a/ts,v*b/ts*0.25); } }
    const me=new THREE.Mesh(g,m); me.position.set(x,y+h/2,z); me.castShadow=me.receiveShadow=true; if(par) par.add(me); return me; }
  const T={
    // warm lime plaster: a cream ground, soft cloudy mottling, faint trowel arcs, a few hairline cracks
    plaster:()=>canvasTex('plaster',256,256,(x,w,h)=>{ const r=rnd(11); x.fillStyle='#ece0c6'; x.fillRect(0,0,w,h);
      for(let k=0;k<70;k++){ const cx=r()*w, cy=r()*h, rr=20+r()*60, g=x.createRadialGradient(cx,cy,2,cx,cy,rr), a=0.05+r()*0.06; g.addColorStop(0,r()<0.5?`rgba(255,250,235,${a})`:`rgba(150,120,80,${a})`); g.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=g; x.fillRect(cx-rr,cy-rr,rr*2,rr*2); }
      x.strokeStyle='rgba(120,95,60,0.03)'; x.lineWidth=2; for(let k=0;k<18;k++){ x.beginPath(); const cx=r()*w, cy=r()*h; x.arc(cx,cy,18+r()*30,r()*6,r()*6+1.2); x.stroke(); }
      x.strokeStyle='rgba(90,70,45,0.18)'; x.lineWidth=1; for(let k=0;k<4;k++){ x.beginPath(); let px=r()*w, py=r()*h; x.moveTo(px,py); for(let s=0;s<6;s++){ px+=(r()-0.5)*18; py+=6+r()*8; x.lineTo(px,py); } x.stroke(); }
      for(let k=0;k<900;k++){ x.fillStyle=r()<0.5?'rgba(110,85,50,0.07)':'rgba(255,255,245,0.08)'; x.fillRect(r()*w,r()*h,1,1); } }),
    // oak, grain running down the texture (v): dark heartwood streaks, a knot or two, an adze's faceting
    oak:()=>canvasTex('oak',128,512,(x,w,h)=>{ const r=rnd(23); x.fillStyle='#6e4828'; x.fillRect(0,0,w,h);
      for(let k=0;k<60;k++){ const sx=r()*w, a=0.08+r()*0.18; x.strokeStyle=r()<0.7?`rgba(40,22,10,${a})`:`rgba(170,120,70,${a*0.7})`; x.lineWidth=0.6+r()*1.6; x.beginPath(); x.moveTo(sx,0); for(let y=0;y<=h;y+=16) x.lineTo(sx+Math.sin(y*0.02+k)*3+Math.sin(y*0.07+k*2)*1.2,y); x.stroke(); }
      for(let k=0;k<3;k++){ const cx=r()*w, cy=r()*h; x.fillStyle='rgba(40,22,10,0.55)'; x.beginPath(); x.ellipse(cx,cy,4,9,0,0,6.3); x.fill(); x.strokeStyle='rgba(40,22,10,0.3)'; x.beginPath(); x.ellipse(cx,cy,9,20,0,0,6.3); x.stroke(); }
      for(let y=0;y<h;y+=40){ x.fillStyle=`rgba(255,220,170,${0.03+r()*0.04})`; x.fillRect(0,y,w,18); } }),
    // floor: wide boards running along x, each its own shade, dark seams, nail heads at the joists, worn paler down the middle
    planks:()=>canvasTex('planks',256,256,(x,w,h)=>{ const r=rnd(31); const n=5, bh=h/n;
      for(let i=0;i<n;i++){ const v=0.82+r()*0.26; x.fillStyle=`rgb(${(150*v)|0},${(104*v)|0},${(62*v)|0})`; x.fillRect(0,i*bh,w,bh);
        for(let k=0;k<22;k++){ const sy=i*bh+2+r()*(bh-4), a=0.06+r()*0.12; x.strokeStyle=`rgba(50,28,12,${a})`; x.lineWidth=0.5+r()*1.2; x.beginPath(); x.moveTo(0,sy); for(let px=0;px<=w;px+=16) x.lineTo(px,sy+Math.sin(px*0.03+k)*1.6); x.stroke(); }
        const end=r()*w; x.fillStyle='rgba(30,16,8,0.6)'; x.fillRect(end,i*bh,2,bh);
        x.fillStyle='rgba(30,30,34,0.6)'; [16,w/2+16].forEach(px=>{ x.fillRect(px,i*bh+6,3,3); x.fillRect(px,i*bh+bh-9,3,3); }); }
      x.fillStyle='rgba(25,12,4,0.7)'; for(let i=0;i<=n;i++) x.fillRect(0,i*bh-1,w,2);
      const g=x.createLinearGradient(0,0,0,h); g.addColorStop(0,'rgba(255,230,190,0)'); g.addColorStop(0.5,'rgba(255,230,190,0.07)'); g.addColorStop(1,'rgba(255,230,190,0)'); x.fillStyle=g; x.fillRect(0,0,w,h); }),
    // fieldstone: rounded river stones in a warm grey, set in pale mortar
    field:()=>canvasTex('field',256,256,(x,w,h)=>{ const r=rnd(41); x.fillStyle='#b8ab94'; x.fillRect(0,0,w,h);
      const rows=7, rh=h/rows; for(let j=0;j<rows;j++){ let px=-(j%2)*18; while(px<w+30){ const sw=28+r()*30, v=0.7+r()*0.35, c=[118,112,104].map(q=>Math.min(255,q*v+(r()-0.5)*20)|0);
          x.fillStyle=`rgb(${c[0]},${c[1]},${c[2]})`; x.beginPath(); x.ellipse(px+sw/2,j*rh+rh/2,sw/2-2,rh/2-2,(r()-0.5)*0.3,0,6.3); x.fill();
          const g=x.createRadialGradient(px+sw*0.4,j*rh+rh*0.35,2,px+sw/2,j*rh+rh/2,sw/2); g.addColorStop(0,'rgba(255,245,225,0.18)'); g.addColorStop(1,'rgba(30,25,20,0.2)'); x.fillStyle=g; x.beginPath(); x.ellipse(px+sw/2,j*rh+rh/2,sw/2-2,rh/2-2,0,0,6.3); x.fill(); px+=sw; } }
      for(let k=0;k<600;k++){ x.fillStyle=r()<0.5?'rgba(40,35,30,0.12)':'rgba(255,250,235,0.08)'; x.fillRect(r()*w,r()*h,1+r()*2,1); } }),
    // V296: dressed stone in courses (ashlar), and flagstones / square tiles for floors
    ashlar:()=>canvasTex('ashlar',256,256,(x,w,h)=>{ const r=rnd(53); x.fillStyle='#a89c88'; x.fillRect(0,0,w,h); const rows=6, rh=h/rows;
      for(let j=0;j<rows;j++){ let px=(j%2)*-40; while(px<w){ const sw=60+r()*40, v=0.82+r()*0.24, c=[200,190,172].map(q=>Math.min(255,q*v+(r()-0.5)*14)|0); x.fillStyle=`rgb(${c[0]},${c[1]},${c[2]})`; x.fillRect(px+2,j*rh+2,sw-4,rh-4);
        x.fillStyle='rgba(255,250,235,0.14)'; x.fillRect(px+2,j*rh+2,sw-4,3); x.fillStyle='rgba(40,32,24,0.14)'; x.fillRect(px+2,j*rh+rh-5,sw-4,3); px+=sw; } }
      for(let k=0;k<700;k++){ x.fillStyle=r()<0.5?'rgba(40,35,30,0.1)':'rgba(255,250,235,0.07)'; x.fillRect(r()*w,r()*h,1+r()*2,1); } }),
    flags:()=>canvasTex('flags',256,256,(x,w,h)=>{ const r=rnd(61); x.fillStyle='#8a8070'; x.fillRect(0,0,w,h); const cells=[[0,0,128,96],[128,0,128,96],[0,96,96,80],[96,96,160,80],[0,176,140,80],[140,176,116,80]];
      cells.forEach(([a,b,c,d])=>{ const v=0.84+r()*0.22, col=[196,188,170].map(q=>Math.min(255,q*v)|0); x.fillStyle=`rgb(${col[0]},${col[1]},${col[2]})`; x.fillRect(a+3,b+3,c-6,d-6); const g=x.createLinearGradient(a,b,a+c,b+d); g.addColorStop(0,'rgba(255,250,235,0.12)'); g.addColorStop(1,'rgba(30,25,20,0.12)'); x.fillStyle=g; x.fillRect(a+3,b+3,c-6,d-6); });
      for(let k=0;k<500;k++){ x.fillStyle=r()<0.5?'rgba(40,35,30,0.1)':'rgba(255,250,235,0.07)'; x.fillRect(r()*w,r()*h,1+r()*2,1); } }),
    tiles:()=>canvasTex('tiles',128,128,(x,w,h)=>{ const r=rnd(67); x.fillStyle='#e8dcc4'; x.fillRect(0,0,w,h); for(let j=0;j<4;j++) for(let i=0;i<4;i++){ const v=0.86+r()*0.2, c=[214,126,82].map(q=>Math.min(255,q*v)|0); x.fillStyle=`rgb(${c[0]},${c[1]},${c[2]})`; x.fillRect(i*32+2,j*32+2,28,28); }
      for(let k=0;k<300;k++){ x.fillStyle='rgba(60,30,20,0.08)'; x.fillRect(r()*w,r()*h,1,1); } }),
    // small diamond leaded panes, honey-pale, self-lit
    lead:()=>canvasTex('lead',64,64,(x,w,h)=>{ const g=x.createLinearGradient(0,0,0,h); g.addColorStop(0,'#fff4d6'); g.addColorStop(1,'#f2dcae'); x.fillStyle=g; x.fillRect(0,0,w,h);
      x.strokeStyle='#4a3a2a'; x.lineWidth=2.5; x.beginPath(); for(let k=-2;k<=2;k++){ x.moveTo(k*w/2,0); x.lineTo(k*w/2+w,h); x.moveTo(k*w/2+w,0); x.lineTo(k*w/2,h); } x.stroke(); }),
    // a patchwork quilt in the village's colours
    quilt:(a,b)=>canvasTex('quilt'+a+b,128,128,(x,w,h)=>{ const r=rnd(53), cs=[a,b,'#e8dcc0','#8a5a3a','#6a8a5a']; for(let j=0;j<4;j++) for(let i=0;i<4;i++){ x.fillStyle=cs[Math.floor(r()*cs.length)]; x.fillRect(i*32,j*32,32,32);
        if(r()<0.5){ x.fillStyle=cs[Math.floor(r()*cs.length)]; x.beginPath(); x.moveTo(i*32,j*32); x.lineTo(i*32+32,j*32); x.lineTo(i*32,j*32+32); x.fill(); } }
      x.strokeStyle='rgba(255,250,235,0.55)'; x.setLineDash([3,3]); x.lineWidth=1; for(let k=0;k<=4;k++){ x.beginPath(); x.moveTo(k*32,0); x.lineTo(k*32,h); x.stroke(); x.beginPath(); x.moveTo(0,k*32); x.lineTo(w,k*32); x.stroke(); } }),
    // a braided oval rug: rings of plaited colour
    braid:(a,b)=>canvasTex('braid'+a+b,256,160,(x,w,h)=>{ const mu=(c,k)=>'#'+new THREE.Color(c).lerp(new THREE.Color(0x8a6a4a),k).getHexString(); const cs=[mu(a,0.5),'#a88a66',mu(b,0.7),'#7a5a3a','#b8a080',mu(a,0.4),'#8a6c4c'];   // soft, homespun colours x.fillStyle='rgba(0,0,0,0)'; x.clearRect(0,0,w,h);
      for(let k=0;k<cs.length;k++){ const s=1-k/cs.length; x.fillStyle=cs[k]; x.beginPath(); x.ellipse(w/2,h/2,(w/2-2)*s,(h/2-2)*s,0,0,6.3); x.fill();
        x.strokeStyle='rgba(30,20,10,0.25)'; x.lineWidth=1; x.setLineDash([4,3]); x.stroke(); } }),
    // burlap for sacks
    burlap:()=>canvasTex('burlap',64,64,(x,w,h)=>{ x.fillStyle='#b89a6a'; x.fillRect(0,0,w,h); for(let i=0;i<w;i+=3){ x.fillStyle='rgba(90,65,35,0.25)'; x.fillRect(i,0,1,h); x.fillRect(0,i,w,1); } })
  };
  return {mat,box,beam,tex:T,rnd,lin,canvasTex};
})();
