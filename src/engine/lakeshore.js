// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  LAKESHORE (V377) — the North Water's shores (the great inland lake in the middle of the realm, open to the north sea).
//  tools/lakeshore.py lays the Isle of Quiet and its ferry; WORLD_DATA.lakeshore carries the plan:
//   • sea-cliffs of grey granite on the west shore and the north-east headland, with coves of sand and shingle between
//     (driftwood, a beached boat, pebbles)
//   • below Crystalpeak, a timber jetty with a boathouse; Old Tobit the boatman poles his punt out to the isle
//   • the Isle of Quiet: a little stone chapel with a bell-cote, Brother Elias the hermit, a cross, a bench to sit and look
//     out over the water, a garden, pines; and its own landing jetty
//   LAKESHORE.shape(o) — from world.js's land-builder: raises the cliffs, and a low hill on the isle
//   LAKESHORE.attach(world,WD) — the rest. Walking via ROOFWALK (save key atLs).
// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const LAKESHORE=(function(){
  const sm=u=>{ u=Math.max(0,Math.min(1,u)); return u*u*(3-2*u); };
  const PLAN=(typeof WORLD_DATA!=='undefined'&&WORLD_DATA.lakeshore)||null;
  const isWt=t=>t===3||t===20||t===21||t===29;
  const coveW=(c,y)=>{ let w=0; (c.coves||[]).forEach(cy=>{ w=Math.max(w,sm(1-Math.abs(y-cy)/6)); }); return w; };
  function shape(o){ if(!PLAN) return; const {U,GR,R1,T}=o;
    PLAN.cliffs.forEach(c=>{ const [x0,y0,x1,y1]=c.box, X0=x0-2, X1=x1+2, Y0=y0-2, Y1=y1+2, w=X1-X0+1, h=Y1-Y0+1, DW=new Float32Array(w*h), ST=new Float32Array(w*h);
      for(let y=0;y<h;y++) for(let x=0;x<w;x++) DW[y*w+x]=isWt(T(x+X0,y+Y0))?0:1e9;
      for(let k=0;k<2;k++){ for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const q=y*w+x; if(x) DW[q]=Math.min(DW[q],DW[q-1]+1); if(y) DW[q]=Math.min(DW[q],DW[q-w]+1); if(x&&y) DW[q]=Math.min(DW[q],DW[q-w-1]+1.4); if(y&&x<w-1) DW[q]=Math.min(DW[q],DW[q-w+1]+1.4); }
        for(let y=h-1;y>=0;y--) for(let x=w-1;x>=0;x--){ const q=y*w+x; if(x<w-1) DW[q]=Math.min(DW[q],DW[q+1]+1); if(y<h-1) DW[q]=Math.min(DW[q],DW[q+w]+1); if(x<w-1&&y<h-1) DW[q]=Math.min(DW[q],DW[q+w+1]+1.4); if(y<h-1&&x) DW[q]=Math.min(DW[q],DW[q+w-1]+1.4); } }
      for(let y=Y0;y<=Y1;y++) for(let x=X0;x<=X1;x++){ const q=(y-Y0)*w+(x-X0), d=DW[q]; if(d<=0||d>12) continue; const t=T(x,y); if(t===5||t===12||t===2) continue;
        const ends=sm((y-y0)/6)*sm((y1-y)/6)*sm((x-x0)/3)*sm((x1-x)/3), cw=coveW(c,y), lift=c.h*sm((d-0.4)/1.5)*(1-sm((d-7)/5))*ends*(1-cw*0.95)*(0.88+0.12*Math.sin(x*0.6+y*0.43));
        if(lift>0.01) U[y*R1+x]+=lift; ST[q]=d<3&&cw<0.3&&ends>0.4?2.6:0; }
      for(let pass=0;pass<2;pass++){
        for(let y=Y0;y<=Y1;y++) for(let x=X0;x<=X1;x++){ const v=y*R1+x, G=Math.max(GR[v],ST[(y-Y0)*w+(x-X0)]||0.52); U[v]=Math.min(U[v],U[v-1]+G,U[v-R1]+G,U[v-R1-1]+G*1.41,U[v-R1+1]+G*1.41); }
        for(let y=Y1;y>=Y0;y--) for(let x=X1;x>=X0;x--){ const v=y*R1+x, G=Math.max(GR[v],ST[(y-Y0)*w+(x-X0)]||0.52); U[v]=Math.min(U[v],U[v+1]+G,U[v+R1]+G,U[v+R1+1]+G*1.41,U[v+R1-1]+G*1.41); } } });
    // the isle: a low green hill in its middle
    const I=PLAN.isle; if(I){ const [cx,cy]=I.c, [rx,ry]=I.r; for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++) for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){ const d=Math.hypot((x-cx)/rx,(y-cy)/ry); if(d<0.8&&!isWt(T(x,y))) U[y*R1+x]+=0.6*sm((0.8-d)/0.7); } } }

  const C={granite:[0x9aa0a8,0x8a9098,0xb0b6bc,0x7a8088,0xa4aab0],sand:0xdccca0,shingle:[0xa8a49c,0x8e8a84,0xbab6ae],drift:0xb8a890,wood:0x7a5a3a,woodD:0x4e3826,woodL:0xa88a5e,
    plank:[0x9a7650,0x8a6a44,0xa48056,0x7e6040],stone:[0xb8b2a6,0xa8a296,0xc4beb2],slate:0x4a4e58,moss:0x5a7a3a,pine:0x2e5a3a,leaf:[0x5a9a4a,0x4a8a3e,0x6aaa52],flower:[0xe8c040,0xd86a8a,0xe8e8f0,0x9a6ad8],net:0x8a7a5a,iron:0x2e3034};
  const S_=c=>softMat(c);

  function attach(world,WD){ try{ attach0(world,WD); }catch(e){ console.warn('lakeshore',e); } }
  function attach0(world,WD){ if(!world||!world.scene||!PLAN||world.lakeshore) return; const scene=world.scene, G0=world.ground, gy=(x,z)=>G0(x,z), WL=-0.3, P=ENGINE.P;
    const SURF=[], RAMP=[], OBU=[], OBG=[], LAD=[], ANIM=[], SG=group(0,0,0,scene), MOV=group(0,0,0,scene);
    const ramp=(a,b,w,ya,yb,kind,extra)=>{ const r=Object.assign({a,b,w,ya,yb,kind},extra||{}); ROOFWALK.prep(r); RAMP.push(r); return r; };
    const box=(x0,z0,x1,z1)=>OBG.push({x0:Math.min(x0,x1),z0:Math.min(z0,z1),x1:Math.max(x0,x1),z1:Math.max(z0,z1)});
    const rnd=(()=>{ let s=7654321; return ()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; })();
    const post=(g,x,y0,y1,z,r,c)=>Cy(r||0.09,(r||0.09)*1.1,Math.max(0.05,y1-y0),6,S_(c||C.woodD),x,y0,z,g);
    const T=(x,z)=>world.T(Math.floor(x),Math.floor(z)), wet=(x,z)=>isWt(T(x,z));
    const ROCKG=new THREE.IcosahedronGeometry(1,0), rm={}; const crag=(x,y,z,sx,sy,sz,c)=>{ const m=new THREE.Mesh(ROCKG,rm[c]||(rm[c]=S_(c))); m.position.set(x,y,z); m.scale.set(sx,sy,sz); m.rotation.set((rnd()-0.5)*0.6,rnd()*6,(rnd()-0.5)*0.6); SG.add(m); return m; };
    // ── the cliffs: granite crags up the faces where the land stands over the water; coves of sand and shingle between ──
    PLAN.cliffs.forEach(c=>{ const [x0,y0,x1,y1]=c.box;
      for(let y=y0+3;y<=y1-3;y+=1) for(let x=x0;x<=x1;x++){ if(wet(x+0.5,y+0.5)) continue; const nW=[[1,0],[-1,0],[0,1],[0,-1]].find(([a,b])=>wet(x+0.5+a,y+0.5+b)); if(!nW) continue;
        const cw=coveW(c,y), top=gy(x+0.5,y+0.5);
        if(cw>0.5){ // a cove: sand and shingle down to the water, a log of driftwood now and then
          if(rnd()<0.7){ const p=Sp(0.5,S_(C.sand),x+0.5+nW[0]*0.3,gy(x+0.5,y+0.5)-0.15,y+0.5+nW[1]*0.3,SG,6,4); p.scale.set(1.4,0.22,1.4); }
          if(rnd()<0.5) crag(x+0.5+nW[0]*0.6+(rnd()-0.5)*0.5,WL+0.02,y+0.5+nW[1]*0.6+(rnd()-0.5)*0.5,0.18,0.1,0.15,C.shingle[Math.floor(rnd()*3)]);
          if(rnd()<0.08){ const l=Cy(0.12,0.14,1.8,6,S_(C.drift),0,0,0,SG); l.rotation.set(Math.PI/2,0,rnd()*3); l.position.set(x+0.5,top+0.05,y+0.5); }
          continue; }
        if(top<0.6) continue; const H=top-WL, tiers=Math.max(1,Math.round(H/1.2));
        for(let t=0;t<tiers;t++){ const u=(t+0.5)/tiers; crag(x+0.5+nW[0]*(0.55-u*0.9)+(rnd()-0.5)*0.4,WL-0.2+u*H,y+0.5+nW[1]*(0.55-u*0.9)+(rnd()-0.5)*0.4,1.1+rnd()*0.9,0.8+rnd()*0.7,1.0+rnd()*0.6,C.granite[(x+y+t)%5]); }
        if(rnd()<0.3) Sp(0.32,S_(C.moss),x+0.5-nW[0]*0.6,top-0.05,y+0.5-nW[1]*0.6,SG,6,4).scale.y=0.35; }
      // a boat drawn up in the first cove
      if(c.coves&&c.coves.length){ const cy0=c.coves[0]; for(let x=x1;x>=x0;x--){ if(!wet(x+0.5,cy0+0.5)&&wet(x+1.5,cy0+0.5)){ boat(x+0.2,gy(x+0.2,cy0+0.5)+0.05,cy0+0.5,0.3,SG); break; } if(!wet(x+0.5,cy0+0.5)&&wet(x-0.5,cy0+0.5)){ boat(x+0.8,gy(x+0.8,cy0+0.5)+0.05,cy0+0.5,-0.3,SG); break; } } } });
    // a rowing boat (on the sand, in the boathouse, or afloat)
    function boat(x,y,z,ry,par){ const g=group(x,y,z,par); g.rotation.y=ry; for(let i=0;i<5;i++){ const s=1-Math.abs(i-2)*0.18; B(0.22,0.07,2.4*s,S_(C.plank[i%4]),-0.48+i*0.24,0.0+Math.abs(i-2)*0.06,0,g); }
      [-0.6,0.6].forEach(o=>{ const sd=B(0.07,0.3,2.3,S_(C.woodD),o,0.05,0,g); sd.rotation.z=o>0?-0.25:0.25; }); [-0.55,0.55].forEach(o=>B(1.0,0.06,0.18,S_(C.wood),0,0.22,o,g));
      [-1,1].forEach(s=>{ const oar=Cy(0.025,0.025,2.2,4,S_(C.woodL),0,0,0,g); oar.rotation.x=Math.PI/2; oar.rotation.z=s*0.15; oar.position.set(s*0.3,0.32,0); }); return g; }
    // ── the jetties: planks on posts out over the water, bollards, a lantern at the end; stepped onto from the shore ──
    const JET=[];
    PLAN.jetties.forEach((J,ji)=>{ const a=J.a, b=J.b, L=Math.hypot(b[0]-a[0],b[1]-a[1]), tx=(b[0]-a[0])/L, tz=(b[1]-a[1])/L, nx=-tz, nz=tx, Hd=Math.max(0.12,gy(a[0],a[1])+0.08), g=group(0,0,0,SG), w=J.w;
      ramp([a[0]-tx*0.4,a[1]-tz*0.4],[b[0],b[1]],w,Hd,Hd,'walk',{ground:1,jetty:1}); JET.push({a,b,tx,tz,nx,nz,L,w,Hd});
      const n=Math.round((L+0.4)/0.3); for(let i=0;i<n;i++){ const u=(i+0.5)/n, x=a[0]-tx*0.4+tx*(L+0.4)*u, z=a[1]-tz*0.4+tz*(L+0.4)*u; const p=B(w,0.07,0.26,S_(C.plank[i%4]),0,0,0,g); p.position.set(x,Hd-0.07,z); p.rotation.y=Math.atan2(tx,tz); }
      for(let u=0;u<=L+0.01;u+=1.5) [-1,1].forEach(s=>{ const x=a[0]+tx*u+nx*s*(w/2-0.05), z=a[1]+tz*u+nz*s*(w/2-0.05); post(g,x,Math.min(gy(x,z),WL)-0.8,Hd+0.15,z,0.1); });
      [-1,1].forEach(s=>{ const x=b[0]-tx*0.3+nx*s*(w/2-0.15), z=b[1]-tz*0.3+nz*s*(w/2-0.15); Cy(0.1,0.12,0.4,8,S_(C.iron),x,Hd,z,g); OBU.push({x0:x-0.14,z0:z-0.14,x1:x+0.14,z1:z+0.14,y0:Hd-0.3,y1:Hd+0.5}); });
      { const x=b[0]-tx*0.25, z=b[1]-tz*0.25; post(g,x,Hd,Hd+1.8,z,0.05,C.woodD); B(0.2,0.26,0.2,C.iron,x,Hd+1.8,z,g); const fl=Sp(0.08,glow(0xffd27a),x,Hd+1.93,z,g,6,5); fl.userData.keep=true; JET[JET.length-1].lamp=fl; OBU.push({x0:x-0.12,z0:z-0.12,x1:x+0.12,z1:z+0.12,y0:Hd-0.3,y1:Hd+2}); }
      shade(g); });
    // ── the boathouse below Crystalpeak: a timber shed open to the water, a boat inside, nets on the wall, a net-mender ──
    if(PLAN.boathouse){ const [bx,bz]=PLAN.boathouse, y0=gy(bx,bz), g=group(bx,y0,bz,SG), Wd=3.2, Dp=4.2;
      [[-Wd/2,0],[Wd/2,0]].forEach(([x])=>{ for(let i=0;i<Math.round(Dp/0.3);i++) B(0.08,2.2,0.3,S_(C.plank[i%4]),x,-0.3,-Dp/2+0.15+i*0.3,g); });
      for(let i=0;i<Math.round(Wd/0.3);i++) B(0.3,2.2,0.08,S_(C.plank[(i+1)%4]),-Wd/2+0.15+i*0.3,-0.3,Dp/2,g);
      const rh=1.2, half=Wd/2+0.3, sl=Math.hypot(half,rh), an=Math.atan2(rh,half);
      [-1,1].forEach(s=>{ const p=B(sl,0.1,Dp+0.5,S_(C.slate),0,0,0,g); p.position.set(s*half/2,1.9+rh/2,0); p.rotation.z=-s*an; });
      const gb=prism(Wd+0.2,rh,0.1,S_(C.plank[2])); gb.position.set(0,1.9,Dp/2); g.add(gb); const gf=prism(Wd+0.2,rh,0.1,S_(C.plank[1])); gf.position.set(0,1.9,-Dp/2); g.add(gf);
      boat(0,0.05,-0.2,0,g); for(let k=0;k<3;k++){ const nt=B(0.05,0.9,0.7,S_(C.net),Wd/2+0.07,0.6,-1.2+k*0.9,g); nt.material=nt.material; }
      g.rotation.y=Math.PI/2; box(bx-Dp/2-0.1,bz-Wd/2-0.15,bx+Dp/2+0.1,bz-Wd/2+0.15); box(bx-Dp/2-0.1,bz+Wd/2-0.15,bx+Dp/2+0.1,bz+Wd/2+0.15); box(bx+Dp/2-0.15,bz-Wd/2,bx+Dp/2+0.15,bz+Wd/2);
      try{ const f=addPerson(world,scene,'peasantF',bx+0.4,bz+Wd/2+0.9,gy(bx+0.4,bz+Wd/2+0.9),'Ruth the net-mender',['Mending nets for the Crystalpeak boats. The lake gives fish enough, if you’ve the patience.','Tobit’ll pole you out to the Isle of Quiet. Brother Elias lives there — a holy man, and a kind one.','From up on the west cliffs you can see clear to the northern sea, they say. I’ve never climbed them.']); if(f){ f.still=true; f.sit=true; f.rest=Math.PI; } }catch(e){} }
    // ── the Isle of Quiet: the hermit's chapel, a cross, a bench to sit and look out, a garden and pines ──
    const I=PLAN.isle; if(I){ const [cx,cz]=I.c, top=gy(cx,cz), g=group(cx-0.6,top-0.1,cz-0.4,SG), cw=3.0, cd=4.2;
      for(let i=0;i<Math.round(cd/0.5);i++) [-1,1].forEach(s=>B(0.4,2.2,0.5,S_(C.stone[(i+(s>0?1:0))%3]),s*(cw/2-0.2),0,-cd/2+0.25+i*0.5,g));
      [-1,1].forEach(s=>{ for(let i=0;i<Math.round(cw/0.5);i++) if(!(s>0&&Math.abs(-cw/2+0.25+i*0.5)<0.5)) B(0.5,2.2,0.4,S_(C.stone[i%3]),-cw/2+0.25+i*0.5,0,s*(cd/2-0.2),g); });
      B(cw-0.4,2.2,cd-0.4,S_(0x5a5048),0,0,0,g); B(0.8,1.6,0.1,S_(0x5a3a22),0,0,cd/2+0.02,g);
      const rh=1.5, half=cw/2+0.25, sl=Math.hypot(half,rh), an=Math.atan2(rh,half); [-1,1].forEach(s=>{ const p=B(sl,0.12,cd+0.4,S_(C.slate),0,0,0,g); p.position.set(s*half/2,2.2+rh/2,0); p.rotation.z=-s*an; });
      [-1,1].forEach(s=>{ const gp=prism(cw+0.1,rh,0.3,S_(C.stone[1])); gp.position.set(0,2.2,s*(cd/2-0.15)); g.add(gp); });
      // the bell-cote on the front gable, a little bell
      B(0.7,0.9,0.4,S_(C.stone[2]),0,2.2+rh-0.1,cd/2-0.2,g); B(0.9,0.12,0.5,S_(C.slate),0,2.2+rh+0.8,cd/2-0.2,g); const bell=Co(0.18,0.3,8,S_(0xb08a3a),0,2.2+rh+0.25,cd/2-0.2,g);
      B(0.06,0.5,0.06,S_(0xe8e0d0),0,2.2+rh+0.95,cd/2-0.2,g); B(0.3,0.06,0.06,S_(0xe8e0d0),0,2.2+rh+1.25,cd/2-0.2,g);
      // the window glows at night
      const win=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.6,0.4),new THREE.MeshBasicMaterial({color:0x3a3028})); win.position.set(cw/2+0.01,1.3,0); win.userData.keep=true; g.add(win);
      g.rotation.y=Math.PI/2;   // the door looks east, to the landing
      const R=[cx-0.6-cd/2-0.1,cz-0.4-cw/2-0.1,cx-0.6+cd/2+0.1,cz-0.4+cw/2+0.1]; box(R[0],R[1],R[2],R[3]);
      world.spots.push({x:cx-0.6+cd/2+0.6,z:cz-0.4,r:1.0,label:'Door',who:'The hermit’s chapel',lines:['Inside, one candle burns before a plain wooden cross. It smells of beeswax and the lake. You kneel a moment, and rise lighter.']});
      // the cross on the hill's crown, the bench beside it
      const kx=cx+1.6, kz=cz-1.8, ky=gy(kx,kz); B(0.18,2.0,0.18,S_(C.stone[0]),kx,ky,kz,SG); B(0.9,0.18,0.18,S_(C.stone[0]),kx,ky+1.4,kz,SG); box(kx-0.2,kz-0.2,kx+0.2,kz+0.2);
      const bx=cx+2.4, bz=cz+0.9, by=gy(bx,bz), bg=group(bx,by,bz,SG); bg.rotation.y=Math.PI/2; B(1.4,0.08,0.4,S_(C.woodL),0,0.42,0,bg); [-0.55,0.55].forEach(d=>B(0.08,0.42,0.36,S_(C.woodD),d,0,0,bg)); box(bx-0.25,bz-0.75,bx+0.25,bz+0.75);
      const LOOK={x:bx,z:bz,y:by,face:Math.PI/2,name:'The Isle of Quiet',view:'The North Water all round you, still as glass; Crystalpeak’s roofs and the white peaks above them to the east, the far cliffs to the west, and the open sea beyond the northern headlands. “Be still, and know that I am God.”',r:1.0};
      world.spots.push({x:bx,z:bz,r:1.2,label:'Sit a while',who:'The Isle of Quiet',action:()=>{ if(typeof IMMERSE!=='undefined'&&IMMERSE.sitLook) IMMERSE.sitLook(LOOK); if(!GAME.S.isleQuiet){ GAME.S.isleQuiet=1; if(typeof JOURNAL!=='undefined') JOURNAL.write('I sat on the Isle of Quiet in the North Water, where Brother Elias keeps his little chapel. “Be still, and know that I am God.” (Psalm 46:10)',{place:'The Isle of Quiet'}); } }});
      // the garden by the chapel, three pines, flowers
      for(let k=0;k<10;k++){ const x=cx-3.2+(k%5)*0.45, z=cz+1.4+Math.floor(k/5)*0.5; Sp(0.16,S_(C.leaf[k%3]),x,gy(x,z)+0.1,z,SG,6,4).scale.y=0.7; } box(cx-3.5,cz+1.1,cx-1.0,cz+2.3);
      [[cx-3.6,cz-1.8],[cx+0.4,cz-2.9],[cx-4.4,cz+0.2]].forEach(([x,z],k)=>{ const y=gy(x,z); Cy(0.12,0.16,1.0,6,S_(0x5a4632),x,y,z,SG); Co(0.9,1.6,7,S_(C.pine),x,y+0.9,z,SG); Co(0.7,1.3,7,S_(C.pine),x,y+1.8,z,SG); Co(0.45,1.0,7,S_(C.pine),x,y+2.6,z,SG); box(x-0.25,z-0.25,x+0.25,z+0.25); });
      for(let k=0;k<14;k++){ const a=rnd()*6.28, r=1+rnd()*2.6, x=cx+Math.cos(a)*r*1.1, z=cz+Math.sin(a)*r*0.8; if(wet(x,z)) continue; Sp(0.06,S_(C.flower[k%4]),x,gy(x,z)+0.08,z,SG,5,4); }
      try{ const hx=cx+1.2, hz=cz+0.2, f=addPerson(world,scene,'elder',hx,hz,gy(hx,hz),'Brother Elias',['Peace to you, knight. Few come out to the isle — fewer still come back the same.','I came here to listen. The lake is loud with silence, once you learn to hear it. “Be still, and know that I am God.”','Sit on the bench a while before you go. The King himself sat there once, when he was young, and told me it was the only quiet place in his kingdom.','I pray for the realm every morning, and for those who guard it. Tonight I shall pray for you.']); if(f){ f.still=true; f.rest=Math.PI/2; } }catch(e){}
      ANIM.push(()=>{ const n=((GAME.S&&GAME.S.dayFrac)||0.5)%1, night=n<0.235||n>0.79; win.material.color.setHex(night?0xffcf78:0x3a3028); JET.forEach(j=>{ if(j.lamp) j.lamp.visible=night; }); bell.rotation.z=Math.sin(performance.now()/900)*0.06; }); }
    mergeStatic(SG);
    const W=ROOFWALK.attach(world,{box:PLAN.box,SURF,RAMP,OBU,OBG,LAD,key:'atLs',ladWho:'A ladder'});
    // the ferry sets you down on a jetty's end: step up onto its boards (and climb out of the water onto it too)
    world.anim.push(()=>{ if(P.x<PLAN.box[0]-20||P.x>PLAN.box[2]+20||P.z<PLAN.box[1]-20||P.z>PLAN.box[3]+20) return; ANIM.forEach(f=>f());
      if(W.up) return; for(const j of JET){ const dx=P.x-j.a[0], dz=P.z-j.a[1], u=dx*j.tx+dz*j.tz, v=dx*j.nx+dz*j.nz; if(u>0.2&&u<j.L&&Math.abs(v)<j.w/2-0.1&&P.y<j.Hd-0.25&&P.y>j.Hd-1.4){ W.up=true; P.y=j.Hd; break; } } });
    world.lakeshore={get up(){ return W.up; },set up(v){ W.up=v; },cm:W.cm,JET,PLAN}; }
  return {attach,shape};
})();
