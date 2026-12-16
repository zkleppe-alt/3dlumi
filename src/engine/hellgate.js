// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  HELLGATE (V381) — the fallen fortress city, made ruins you can explore, dark while Abaddon holds the citadel and
//  healed once he falls (GAME.S.abaddonWon):
//   • the taint: violet blight pooled on the circles, motes rising off it, chained stakes, the braziers burning violet —
//     after: the blight gone, moss and wildflowers in its place, the braziers gold, white banners on the processional way
//   • the processional way: on every landing of the great stair the statues of the old kings, some fallen
//   • ramparts and towers: two broken bastions (a pair of towers each), ladders up, a plank walk between their tops
//   • ruined halls to walk into, roofless: the Hall of Records (a library), the Old Barracks — each with a thing to find
//   • the undercroft: two vaults under the third circle (rooms: in:hgv_kings / in:hgv_archive), old treasure and lore
//   • the outcasts: shanty camps (tarps, cookfires, salvage), a rag-market, wary hooded folk who'd sooner you passed; two
//     errands (water for a sick man; a lost sister's locket from the vault); a toll-taker at the stair
//   • after Abaddon: the camps mended into homes and gardens, scaffolds on the walls, the outcasts changed — some at the
//     cathedral, lit and alive with candles; the throne hall's doors standing open and full of light
//   HELLGATE.attach(world,WD) · HELLGATE.decor(d). Walking via ROOFWALK (save key atHg).
// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const HELLGATE=(function(){
  const C={st:[0x8a8578,0x7a756a,0x968f82,0x6e6a60],stD:0x4e4a44,cap:0xa8a294,wood:0x6a4e34,woodD:0x3e2e20,woodL:0x9a7a52,iron:0x2a2a2e,
    tarp:[0x5a4a3a,0x6a5a48,0x4a4a52,0x7a5a3a,0x5a4a5a],taint:0x9a3ad8,taintD:0x5a1a8a,ember:0xb86aff,gold:0xffc860,moss:[0x5a8a3a,0x6a9a42,0x4a7a32],
    flower:[0xf0e060,0xe8e8f0,0xd88ab0,0x8ab0e8],white:0xf0ece0,cloth:[0x8a3a2a,0x3a5a7a,0x7a6a3a,0x5a6a4a],thatch:0x9a8458,plaster:0xd8ccb0,banner:0xf4f0e4,trim:0xd8b24a};
  const S_=c=>softMat(c);
  const hs=(a,b)=>{ const s=Math.sin(a*127.1+b*311.7)*43758.5453; return s-Math.floor(s); };
  // the plan (world coordinates)
  const CAMPS=[{id:'a',x0:637.2,z0:86.2,x1:642.8,z1:88.9},{id:'b',x0:671.2,z0:86.2,x1:676.8,z1:88.9},{id:'c',x0:666.2,z0:81.2,x1:671.8,z1:83.9}];
  const MARKET={x0:641.2,z0:81.2,x1:646.8,z1:83.9};
  const HALLS=[{id:'records',name:'The Hall of Records',x0:636.1,z0:72.1,x1:641.9,z1:74.95,kind:'library'},{id:'barracks',name:'The Old Barracks',x0:674.1,z0:72.1,x1:679.9,z1:74.95,kind:'barracks'}];
  const VAULTS=[{id:'kings',name:'The Undercroft of the Kings',x:645.0,z:76.6},{id:'archive',name:'The Deep Archive',x:669.0,z:76.6}];
  const BASTIONS=[{name:'The West Bastion',a:[641.0,68.5],b:[645.0,68.5]},{name:'The East Bastion',a:[669.0,69.5],b:[673.0,69.5]}];
  const LANDINGS=[87,81,75,69,63];
  const CISTERN={x:652.5,z:90.0};
  let CATH={x:663.6,z:54.9}, KEEPD={x:655.5,z:52.05};   /* V393: read from where the buildings stand (the summit was cut back into the mountain) */
  const RECTS=[...CAMPS,MARKET,...HALLS].map(r=>[r.x0-0.4,r.z0-0.4,r.x1+0.4,r.z1+0.6]).concat(VAULTS.map(v=>[v.x-1.6,v.z-1.4,v.x+1.6,v.z+1.4]),BASTIONS.map(b=>[Math.min(b.a[0],b.b[0])-1.5,b.a[1]-1.5,Math.max(b.a[0],b.b[0])+1.5,b.a[1]+1.5]),[[CISTERN.x-0.9,CISTERN.z-0.9,CISTERN.x+0.9,CISTERN.z+0.9]]);
  const inRects=(x,y)=>RECTS.some(r=>x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3]);
  // the ember pits and the lava altar burn while Abaddon lives; after, they're cooled: a planter of flowers, a basin of clear water
  const DEC=[], FV=new THREE.MeshBasicMaterial({color:0xb86aff});
  function decor(d){ if(!d||d.x<626||d.x>692||d.y<40||d.y>96) return null; if(d.kind!=='merlon'&&inRects(d.x+0.5,d.y+0.5)) return ()=>{};
    if(d.kind==='emberPit'||d.kind==='lavaAltar') return (d2,g)=>{ g.position.x+=0.5; g.position.z+=0.5; const big=d.kind==='lavaAltar', D=group(0,0,0,g), L=group(0,0,0,g); L.visible=false; DEC.push({D,L});
      const r=big?0.9:0.55; for(let j=0;j<10;j++){ const a=j/10*6.28; const st=Sp(0.14,S_(C.st[j%4]),Math.cos(a)*r,0.08,Math.sin(a)*r,g,5,3); st.scale.y=0.7; }
      const pit=new THREE.Mesh(new THREE.CircleGeometry(r-0.08,12),new THREE.MeshBasicMaterial({color:big?0xff6a2a:0xd8602a})); pit.rotation.x=-Math.PI/2; pit.position.y=0.06; D.add(pit); for(let j=0;j<4;j++) Co(0.08,0.25,5,FV,(hs(j,1)-0.5)*r,0.06,(hs(1,j)-0.5)*r,D);
      if(big){ const w=new THREE.Mesh(new THREE.CircleGeometry(r-0.08,12),new THREE.MeshLambertMaterial({color:0x5a8aa8})); w.rotation.x=-Math.PI/2; w.position.y=0.1; L.add(w); for(let j=0;j<3;j++) Sp(0.1,S_(0xf4f0e4),(hs(j,4)-0.5)*r,0.12,(hs(4,j)-0.5)*r,L,5,3).scale.y=0.3; }
      else { B(r*1.6,0.12,r*1.6,S_(0x5a3e28),0,0.02,0,L); for(let j=0;j<8;j++) Sp(0.08,S_(j%2?C.moss[j%3]:C.flower[j%4]),(hs(j,2)-0.5)*r*1.3,0.2,(hs(2,j)-0.5)*r*1.3,L,5,4); }
      [D,L].forEach(q=>q.traverse(m=>{ if(m.isMesh) m.userData.keep=true; })); }; return null; }

  // ═══ V382: THE WALLS — each circle's wall one smooth curtain of dressed stone over the stepped tiles ═══
  //  The circles' wall-walks are tile bands (engine/world.js), stepped like stairs round every curve. Here each wall is drawn
  //  true to its circle — a battered foot, ashlar faces, a string course, a crenellated parapet on the outer edge, a kerb on
  //  the inner, square towers at its gates with an arch between — and the ground under it follows the drawing, not the tiles:
  //  inside the wall's line you stand on its walk, outside you stand in the street (the band's tiles that poke past the line
  //  are drawn and walked as street, lv.visE). The walk's edges hold you (parapet, kerb); the stairs up onto it stand out from
  //  its inner face (tools/hellgate.py). The middle towers of the great stair are dressed the same.
  const CX=658, CY=50, KY=0.85, RR=[52,45,38,31,24,17,10], TIERH=2.55;
  const lvlOf=k=>k===6?13:2*k+1, dE=(x,z)=>Math.hypot(x-CX,(z-CY)/KY), at=(r,ph)=>[CX+r*Math.cos(ph),CY+KY*r*Math.sin(ph)], phOf=(x,z)=>Math.atan2((z-CY)/KY,x-CX);
  const ringOfT=(x,y)=>{ const d=dE(x+0.5,y+0.5); if(d>RR[0]) return -1; for(let k=0;k<6;k++) if(d>RR[k+1]) return k; return 6; };
  const isBandT=(x,y)=>{ const k=ringOfT(x,y); return k>=0&&dE(x+0.5,y+0.5)>RR[k]-2; };
  const ringNear=d=>{ for(let k=0;k<7;k++) if(d>RR[k]-3&&d<RR[k]+1) return k; return -1; };
  let TEX=null; function texes(){ if(TEX) return TEX; let sd=7; const rnd=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; };
    const mk=(draw)=>{ const c=document.createElement('canvas'); c.width=c.height=256; draw(c.getContext('2d')); const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.anisotropy=4; return t; };
    const PAL=['#8f887b','#857e71','#9a9386','#7c766a','#a29b8e','#8a8376','#938c7e'];
    const mason=mk(g=>{ g.fillStyle='#5a544b'; g.fillRect(0,0,256,256); for(let r=0;r<4;r++){ let x=-Math.floor(rnd()*60); const y=r*64;
        while(x<256){ const w=52+Math.floor(rnd()*64); for(const ox of [0,256]){ const bx=x+2+ox-(x+w>256?256:0)*0; }
          [0,-256,256].forEach(ox=>{ const bx=x+ox; if(bx+w<0||bx>256) return; g.fillStyle=PAL[Math.floor(rnd()*PAL.length)]; g.fillRect(bx+2,y+2,w-4,60);
            g.fillStyle='rgba(255,255,255,0.10)'; g.fillRect(bx+2,y+2,w-4,3); g.fillStyle='rgba(0,0,0,0.16)'; g.fillRect(bx+2,y+57,w-4,5); g.fillRect(bx+w-5,y+2,3,60);
            for(let i=0;i<14;i++){ g.fillStyle=rnd()<0.5?'rgba(0,0,0,0.07)':'rgba(255,255,255,0.06)'; g.fillRect(bx+4+rnd()*(w-10),y+5+rnd()*50,2+rnd()*6,2+rnd()*4); } });
          x+=w; } }
      const gr=g.createLinearGradient(0,0,0,256); gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(1,'rgba(30,26,20,0.10)'); g.fillStyle=gr; g.fillRect(0,0,256,256); });
    const flag=mk(g=>{ g.fillStyle='#5e584e'; g.fillRect(0,0,256,256); let y=0; while(y<256){ const h=40+Math.floor(rnd()*30), hh=Math.min(h,256-y); let x=-Math.floor(rnd()*40);
        while(x<256){ const w=44+Math.floor(rnd()*56); [0,256].forEach(ox=>{ const bx=x+ox; if(bx>256) return; g.fillStyle=PAL[Math.floor(rnd()*PAL.length)]; g.fillRect(bx+2,y+2,w-4,hh-4); g.fillStyle='rgba(0,0,0,0.08)'; g.fillRect(bx+2,y+hh-5,w-4,3); }); x+=w; } y+=h; } });
    TEX={mason:new THREE.MeshLambertMaterial({map:mason,side:THREE.DoubleSide}),walk:new THREE.MeshLambertMaterial({map:flag,side:THREE.DoubleSide})}; return TEX; }
  // a box of dressed stone, its texture to the world's scale (x0..x1 along its own x, z0..z1, y0..y1), in a group
  function stoneBox(par,x0,x1,y0,y1,z0,z1,topWalk){ const M=texes(), mk=(pts,uv,mat)=>{ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); g.computeVertexNormals(); const m=new THREE.Mesh(g,mat); m.castShadow=m.receiveShadow=true; par.add(m); return m; };
    const S=1/3, P=[], U=[], quad=(a,b,c,d,ua,ub,uc,ud)=>{ P.push(...a,...b,...c,...a,...c,...d); U.push(...ua,...ub,...uc,...ua,...uc,...ud); };
    quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[x0*S,y0*S],[x1*S,y0*S],[x1*S,y1*S],[x0*S,y1*S]);
    quad([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[x1*S,y0*S],[x0*S,y0*S],[x0*S,y1*S],[x1*S,y1*S]);
    quad([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[z1*S,y0*S],[z0*S,y0*S],[z0*S,y1*S],[z1*S,y1*S]);
    quad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[z0*S,y0*S],[z1*S,y0*S],[z1*S,y1*S],[z0*S,y1*S]);
    const T2=[], TU=[]; T2.push(x0,y1,z0, x0,y1,z1, x1,y1,z1, x0,y1,z0, x1,y1,z1, x1,y1,z0); TU.push(x0*S,z0*S,x0*S,z1*S,x1*S,z1*S,x0*S,z0*S,x1*S,z1*S,x1*S,z0*S);
    mk(P,U,M.mason); mk(T2,TU,topWalk?M.walk:M.mason); }
  // crenellations along a straight edge in a group's own frame: merlons on a low breastwork
  function crenels(par,x0,x1,z,y,dep,cols){ const L=x1-x0, n=Math.max(1,Math.round(L/1.1)), w=L/n; for(let i=0;i<n;i++){ const cx=x0+(i+0.5)*w;
      B(w*0.56,0.6,dep,cols[i%cols.length],cx,y,z,par); B(w*0.6,0.07,dep+0.06,C.cap,cx,y+0.6,z,par); if(i%2===0) B(0.07,0.34,dep+0.02,0x26221e,cx,y+0.12,z,par); } }

  function walls(world,WD){
    const T=world.T, E=world.E, G1=world.ground, M1=world.canMove, Wd=world.W, P=ENGINE.P, key=(x,y)=>y*Wd+x, plain=t=>t===6||t===0||t===2;
    const LOW=new Map(), TOWT=new Map(), SOL=[], RING=[], WG=group(0,0,0,world.scene), MG=group(0,0,0,world.scene), M=texes();
    const BR=((WD.treetops||{}).bridges||[]).filter(b=>b.a&&b.a[0]>620&&b.a[0]<700&&b.a[1]>40&&b.a[1]<100);
    const nearBr=(x,z)=>BR.some(b=>[b.a,b.b].some(e=>Math.abs(x-e[0])<b.w/2+0.15&&Math.abs(z-e[1])<1.3));
    const tileAt=(r,ph)=>{ const [x,z]=at(r,ph); return [Math.floor(x),Math.floor(z)]; };
    for(let k=0;k<7;k++){ const R=RR[k], bE=lvlOf(k)+1, top=bE*TIERH+0.02, st=0.25/R;
      const probe=ph=>{ const [tx,ty]=tileAt(R-1,ph); if(ty<45) return 0; const t=T(tx,ty); if(t===33) return 0; return E(tx,ty)>=bE?1:0; };
      const a0=-Math.asin(Math.min(1,5.6/(KY*R))), a1=Math.PI-a0, runs=[]; let cur=null, pw=0, pph=a0;
      for(let ph=a0; ph<=a1+1e-9; ph+=st){ const w=probe(ph); if(w!==pw){ let lo=pph, hi=ph; if(ph>a0) for(let j=0;j<12;j++){ const m=(lo+hi)/2; if(probe(m)===pw) lo=m; else hi=m; } else hi=ph;
          if(w){ cur={a:hi,k}; } else if(cur){ cur.b=lo; runs.push(cur); cur=null; } } pw=w; pph=ph; }
      if(cur){ cur.b=pph; runs.push(cur); }
      const gateAt=ph=>{ const [tx,ty]=tileAt(R-1,ph); return ty>=45&&T(tx,ty)!==33&&E(tx,ty)<bE; };
      runs.forEach(r=>{ r.top=top; r.gA=gateAt(r.a-0.6/R); r.gB=gateAt(r.b+0.6/R); const n=Math.max(2,Math.ceil((r.b-r.a)/st)); r.st=(r.b-r.a)/n; r.S=[];
        for(let j=0;j<=n;j++){ const ph=r.a+j*r.st, g=(rr)=>{ const [x,z]=at(rr,ph); return G1(x,z); };
          const [tx,ty]=tileAt(R-1,ph), tw=E(tx,ty)===bE+2&&plain(T(tx,ty));
          const kt=[tileAt(R-2.3,ph),tileAt(R-1.8,ph)].some(([x,y])=>T(x,y)===10), pp=at(R-0.3,ph), kp=at(R-1.8,ph);
          r.S.push({ph,fo:Math.min(g(R+0.7),g(R+1.6)),fi:Math.min(g(R-2.7),g(R-3.6)),pg:tw||nearBr(pp[0],pp[1]),kg:tw||kt||nearBr(kp[0],kp[1]),tw}); } });
      RING.push({k,R,bE,top,runs});
      // the band's tiles under the wall: drawn (and walked) as the street they stand out into
      const ex=Math.ceil(R+1), y0=Math.max(45,Math.floor(CY-KY*ex)), y1=Math.ceil(CY+KY*ex);
      for(let y=y0;y<=y1;y++) for(let x=CX-ex;x<=CX+ex;x++){ if(ringOfT(x,y)!==k||!isBandT(x,y)) continue; const ph=phOf(x+0.5,y+0.5); if(!runs.some(r=>ph>=r.a-1e-6&&ph<=r.b+1e-6)) continue;
        const t=T(x,y), e=E(x,y); if(!plain(t)) continue;
        if(e===bE+2){ TOWT.set(key(x,y),bE); continue; }
        if(e!==bE) continue; const d=dE(x+0.5,y+0.5), [ox,oy]=tileAt(d>R-1?R+0.9:R-2.9,ph); let le=E(ox,oy); if(le>=bE) le=d>R-1?(k?lvlOf(k-1):0):lvlOf(k); LOW.set(key(x,y),le); } }
    world.visE=(x,y,e)=>{ const k=key(x,y); return LOW.has(k)?LOW.get(k):TOWT.has(k)?TOWT.get(k):e; };
    // where you stand: [height, solid?] inside a wall's line, else null
    const runAt=(k,ph)=>RING[k].runs.find(r=>ph>=r.a&&ph<=r.b);
    const onBr=(x,z)=>BR.some(b=>Math.abs(x-(b.a[0]+b.b[0])/2)<b.w/2+0.05&&z>=Math.min(b.a[1],b.b[1])-0.1&&z<=Math.max(b.a[1],b.b[1])+0.1);   // a stone bridge over the street is the bridge's own (treetops.js)
    const zone=(x,z)=>{ if(onBr(x,z)) return null; const d=dE(x,z), k=ringNear(d); if(k<0) return null; const R=RR[k]; if(d>R||d<R-2) return null; const r=runAt(k,phOf(x,z)); if(!r) return null;
      const tx=Math.floor(x), ty=Math.floor(z), kk=key(tx,ty); if(!LOW.has(kk)){ const t=T(tx,ty); if(t===10||TOWT.has(kk)||(ringOfT(tx,ty)===k&&isBandT(tx,ty))||!world.walkTile(tx,ty)) return null; }
      const s=r.S[Math.max(0,Math.min(r.S.length-1,Math.round((phOf(x,z)-r.a)/r.st)))];
      return [r.top,(d>R-0.6&&!s.pg)||(d<R-1.7&&!s.kg)]; };
    const solidAt=(x,z)=>SOL.some(o=>{ const dx=x-o.x, dz=z-o.z; return Math.abs(dx*o.ux+dz*o.uz)<o.hu&&Math.abs(-dx*o.uz+dz*o.ux)<o.hv; });
    const IN=(x,z)=>x>600&&x<716&&z>44&&z<97;
    world.ground=(x,z)=>{ if(!IN(x,z)||onBr(x,z)) return G1(x,z); const zn=zone(x,z); if(zn) return zn[0]; const lo=LOW.get(key(Math.floor(x),Math.floor(z))); return lo!==undefined?lo*TIERH+0.02:G1(x,z); };
    world.canMove=(fx,fz,tx,tz)=>{ if(!IN(tx,tz)) return M1(fx,fz,tx,tz); const me=fx===P.x&&fz===P.z; if(me&&world.hellgate&&world.hellgate.up) return M1(fx,fz,tx,tz);
      const zt=zone(tx,tz); if((zt&&zt[1])||solidAt(tx,tz)) return false;
      const zf=zone(fx,fz), bx=Math.floor(tx), by=Math.floor(tz), lt=LOW.has(key(bx,by));
      if(zt||zf||lt||LOW.has(key(Math.floor(fx),Math.floor(fz)))){ if(world.barrierAt&&world.barrierAt(bx,by)>=0) return M1(fx,fz,tx,tz);
        return Math.abs(world.ground(tx,tz)-world.ground(fx,fz))<=0.8&&(!!zt||lt||world.walkTile(bx,by)); }
      const ok=M1(fx,fz,tx,tz); if(!ok||!me||onBr(tx,tz)||onBr(fx,fz)) return ok;
      if(Math.floor(fx)!==bx||Math.floor(fz)!==by){ if(Math.abs(world.ground(tx,tz)-world.ground(fx,fz))>((T(Math.floor(fx),Math.floor(fz))===10||T(bx,by)===10)?1.4:1.1)) return false; }   // and no stepping off a ledge anywhere in the city
      return ok; };

    // ── the curtain: one strip of the profile per wall run ──
    const prof=(t,s)=>{ const pg=s.pg, kg=s.kg, fo=Math.min(s.fo,t-1.2), fi=Math.min(s.fi,t-1.2);
      return [[0.42,fo-1.4],[0.42,fo+0.04],[0.12,fo+1.25],[0.12,t-0.66],[0.27,t-0.66],[0.27,t-0.42],[0.08,t-0.42],
        [0.08,pg?t+0.02:t+1.02],[-0.46,pg?t+0.02:t+1.02],[-0.46,t+0.02],[kg?-2.0:-1.72,t+0.02],[kg?-2.0:-1.72,kg?t+0.02:t+0.5],[-2.0,kg?t+0.02:t+0.5],
        [-2.0,fi+0.85],[-2.2,fi+0.04],[-2.2,fi-1.4]]; };
    const WALK=9;   // the segment from point 9 to 10 is the walk
    const PM=[], UM=[], PW=[], UW=[];
    const merl=group(0,0,0,MG);
    RING.forEach(rg=>rg.runs.forEach(r=>{ const R=rg.R, S=r.S, pr=S.map(s=>prof(r.top,s)); let arc=0; const sAt=[0];
      for(let j=1;j<S.length;j++){ const a=at(R,S[j-1].ph), b=at(R,S[j].ph); arc+=Math.hypot(b[0]-a[0],b[1]-a[1]); sAt.push(arc); }
      for(let j=0;j<S.length-1;j++){ const A=pr[j], Bp=pr[j+1];
        for(let p=0;p<A.length-1;p++){ const w=p===WALK, PP=w?PW:PM, UU=w?UW:UM, v=(q,ph)=>{ const [x,z]=at(R+q[0],ph); return [x,q[1],z]; };
          const a=v(A[p],S[j].ph), b=v(A[p+1],S[j].ph), c=v(Bp[p+1],S[j+1].ph), d=v(Bp[p],S[j+1].ph);
          const vert=Math.abs(A[p+1][1]-A[p][1])>Math.abs(A[p+1][0]-A[p][0]), uv=(q,s)=>vert?[s/3,q[1]/3]:[s/3,q[0]/3];
          const ua=uv(A[p],sAt[j]), ub=uv(A[p+1],sAt[j]), uc=uv(Bp[p+1],sAt[j+1]), ud=uv(Bp[p],sAt[j+1]);
          PP.push(...a,...b,...c,...a,...c,...d); UU.push(...ua,...ub,...uc,...ua,...uc,...ud); } }
      // the ends: the profile itself, closed
      [[0,r.gA],[S.length-1,r.gB]].forEach(([j])=>{ const sh=new THREE.Shape(pr[j].filter((q,i,a)=>!i||Math.abs(q[0]-a[i-1][0])+Math.abs(q[1]-a[i-1][1])>1e-4).map(q=>new THREE.Vector2(q[0],q[1]))), g=new THREE.ShapeGeometry(sh), pa=g.attributes.position, ph=S[j].ph, U2=[];
        for(let i=0;i<pa.count;i++){ const q0=pa.getX(i), y=pa.getY(i), [x,z]=at(R+q0,ph); pa.setXYZ(i,x,y,z); U2.push(q0/3,y/3); } g.setAttribute('uv',new THREE.Float32BufferAttribute(U2,2)); g.computeVertexNormals(); const m=new THREE.Mesh(g,M.mason); m.castShadow=m.receiveShadow=true; WG.add(m); });
      // merlons on the parapet, every 1.1 along it
      let nx=0.6; for(let j=0;j<S.length-1;j++){ while(nx<=sAt[j+1]){ const u=(nx-sAt[j])/((sAt[j+1]-sAt[j])||1), ph=S[j].ph+(S[j+1].ph-S[j].ph)*u, s=u<0.5?S[j]:S[j+1];
          if(!s.pg&&!S[j].pg&&!S[j+1].pg){ const [x,z]=at(R-0.19,ph), [x2,z2]=at(R-0.19,ph+0.01), g=group(x,r.top+1.02,z,merl); g.rotation.y=-Math.atan2(z2-z,x2-x); const i=Math.round(nx/1.1);
            B(0.56,0.58,0.54,C.st[i%4],0,0,0,g); B(0.62,0.07,0.6,C.cap,0,0.58,0,g); if(i%2===0) B(0.07,0.32,0.56,0x26221e,0,0.1,0,g); }
          nx+=1.1; } } }));
    const mkMesh=(Pp,Uu,mat)=>{ if(!Pp.length) return; const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(Pp,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(Uu,2)); g.computeVertexNormals(); const m=new THREE.Mesh(g,mat); m.castShadow=m.receiveShadow=true; WG.add(m); };
    mkMesh(PM,UM,M.mason); mkMesh(PW,UW,M.walk);

    // ── the gates: a square tower each side, an arch between ──
    const gateTower=(rg,ph,dir)=>{ const R=rg.R, t=rg.top, [ex,ez]=at(R-1,ph), [ex2,ez2]=at(R-1,ph+dir*0.02), tl=Math.hypot(ex2-ex,ez2-ez), ux=(ex2-ex)/tl, uz=(ez2-ez)/tl;
      const [ox,oz]=at(R+1,ph); let nx=ox-ex, nz=oz-ez; const nl=Math.hypot(nx,nz); nx/=nl; nz/=nl;   // along the run, and outward
      const cx=ex+ux*1.25+nx*0.35, cz=ez+uz*1.25+nz*0.35, foot=Math.min(G1(cx+nx*1.8,cz+nz*1.8),G1(cx,cz),t-TIERH)-1.2, th=t+2.9;
      const g=group(cx,0,cz,WG); g.rotation.y=-Math.atan2(uz,ux);   // its x along the run, its z… outward or in, by the turn
      const sz=(ux*nz-uz*nx)>0?1:-1;   // which way local z points: +1 outward
      stoneBox(g,-1.25,1.25,foot,th,-1.75,1.75,true); B(2.74,0.2,3.74,C.stD,0,t-0.62,0,g); B(2.66,0.14,3.66,C.cap,0,th-0.7,0,g);
      const cols=C.st; crenels(g,-1.25,1.25,1.53,th,0.44,cols); crenels(g,-1.25,1.25,-1.53,th,0.44,cols);
      [[-1,1],[1,1]].forEach(([q])=>{ const zz=0; const gg=group(q*1.03,0,0,g); gg.rotation.y=Math.PI/2; crenels(gg,-1.3,1.3,0,th,0.44,cols); });
      B(0.06,1.6,0.8,0x1a1612,-dir*0+(1.26),t,-sz*0.6,g);   // a doorway onto the walk
      for(const yy of [t-3.2,t+1.3]) if(yy>foot+1.5){ B(0.08,0.62,0.05,0x26221e,0,yy,sz*1.77,g); }
      SOL.push({x:cx,z:cz,ux,uz,hu:1.3,hv:1.8}); return {x:cx,z:cz,ux,uz,nx,nz,th,t}; };
    RING.forEach(rg=>{ const towers=[]; rg.runs.forEach((r,i)=>{ if(r.gA) towers.push({ph:r.a,T:gateTower(rg,r.a,1)}); if(r.gB) towers.push({ph:r.b,T:gateTower(rg,r.b,-1)}); });
      // an arch between the two towers of a gate
      for(let i=0;i<towers.length;i++) for(let j=i+1;j<towers.length;j++){ const a=towers[i].T, b=towers[j].T, gap=Math.hypot(a.x-b.x,a.z-b.z); if(gap>6.2||gap<2.6) continue;
        const ax=a.x-a.ux*1.25, az=a.z-a.uz*1.25, bx=b.x-b.ux*1.25, bz=b.z-b.uz*1.25, w=Math.hypot(bx-ax,bz-az), mx=(ax+bx)/2+(a.nx+b.nx)/2*1.0, mz=(az+bz)/2+(a.nz+b.nz)/2*1.0, t=a.t;
        const g=group(mx,0,mz,WG); g.rotation.y=-Math.atan2(bz-az,bx-ax); const rr=w/2, yc=t+0.2, n=9;
        for(let q=0;q<n;q++){ const a0=Math.PI*(q+0.5)/n, v=B(rr*Math.PI/n+0.06,0.5,0.9,C.st[q%4],Math.cos(a0)*rr,0,0,g); v.position.y=yc+Math.sin(a0)*rr; v.rotation.z=a0-Math.PI/2; }
        const bt=Math.max(t+2.0,yc+rr+1.1); stoneBox(g,-rr-0.1,rr+0.1,yc+rr+0.2,bt,-0.45,0.45,false); crenels(g,-rr,rr,0.3,bt,0.3,C.st); crenels(g,-rr,rr,-0.3,bt,0.3,C.st);
        B(w+0.3,0.14,1.0,C.cap,0,yc+rr+0.1,0,g); } });

    // ── the middle towers of the great stair: dressed stone, crenellated front and back (the bridge's landing left open) ──
    { const byK=new Map(); TOWT.forEach((e,kk)=>{ const x=kk%Wd, y=Math.floor(kk/Wd), k=ringOfT(x,y), o=byK.get(k)||{x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,e}; o.x0=Math.min(o.x0,x); o.x1=Math.max(o.x1,x+1); o.y0=Math.min(o.y0,y); o.y1=Math.max(o.y1,y+1); byK.set(k,o); });
      byK.forEach((o,k)=>{ const top=(o.e+2)*TIERH+0.02, g=group(0,0,0,WG); stoneBox(g,o.x0,o.x1,o.e*TIERH-0.4,top,o.y0,o.y1,true); B(o.x1-o.x0+0.16,0.16,o.y1-o.y0+0.16,C.stD,(o.x0+o.x1)/2,top-0.55,(o.y0+o.y1)/2,g);
        const fz=o.y1-0.15, br=BR.find(b=>Math.abs(b.a[1]-o.y1)<0.5), gx0=br?br.a[0]-br.w/2:o.x1, gx1=br?br.a[0]+br.w/2:o.x1;   // the landing's front (the bridge up from the tower below lands in it); its back is the bridge on up
        [[o.x0,gx0],[gx1,o.x1]].forEach(([a,b])=>{ if(b-a<0.3) return; B(b-a,0.36,0.3,C.st[2],(a+b)/2,top,fz,g); crenels(g,a,b,fz,top+0.36,0.3,C.st); SOL.push({x:(a+b)/2,z:fz,ux:1,uz:0,hu:(b-a)/2,hv:0.18}); });
        }); }
    mergeStatic(MG);
    if(world.retile) try{ world.retile(598,30,747,119); }catch(e){}
    if(world.farMesh) try{ const pa=world.farMesh.geometry.attributes.position; for(let i=0;i<pa.count;i++){ const x=Math.round(pa.getX(i)-0.5), y=Math.round(pa.getZ(i)-0.5); if(x<600||x>716||y<44||y>97) continue; const kk=key(x,y), e=LOW.has(kk)?LOW.get(kk):TOWT.has(kk)?TOWT.get(kk):null; if(e!==null) pa.setY(i,e*TIERH+0.02-0.45); } pa.needsUpdate=true; world.farMesh.geometry.computeVertexNormals(); }catch(e){}
    return {RING,LOW,TOWT,SOL,zone};
  }

  function attach(world,WD,o){ try{ attach0(world,WD,o||{}); }catch(e){ console.warn('hellgate',e); } }
  function attach0(world,WD,o){ if(!world||!world.scene||world.hellgate) return; if(!(WD.buildings||[]).some(b=>b.id==='hg_keep')) return;
    { const k=WD.buildings.find(b=>b.id==='hg_keep'), c=WD.buildings.find(b=>b.id==='hg_chapel'); if(k) KEEPD={x:k.door.x+0.5,z:k.y+k.h+0.05}; if(c) CATH={x:c.door.x-0.4,z:c.y+c.h+1.9}; }
    let WL=null; try{ WL=walls(world,WD); }catch(e){ console.warn('hellgate walls',e); }
    if(o.shell){ world.hellgate={shell:true,get up(){ return false; },set up(v){}}; return; }   /* V393: in the realm, Hellgate's walls alone: the city itself is on its own map */
    const scene=world.scene, G0=world.ground, P=ENGINE.P, SURF=[], RAMP=[], OBU=[], OBG=[], LAD=[], ANIM=[], SG=group(0,0,0,scene), MOV=group(0,0,0,scene);
    const DARK=group(0,0,0,scene), LIGHT=group(0,0,0,scene);   // what shows while Abaddon lives, and what shows after
    const gy=(x,z)=>G0(x,z), box=(x0,z0,x1,z1)=>OBG.push({x0:Math.min(x0,x1),z0:Math.min(z0,z1),x1:Math.max(x0,x1),z1:Math.max(z0,z1)});
    const ramp=(a,b,w,ya,yb,kind,extra)=>{ const r=Object.assign({a,b,w,ya,yb,kind},extra||{}); ROOFWALK.prep(r); RAMP.push(r); return r; };
    const won=()=>!!(GAME.S&&GAME.S.abaddonWon), S=()=>GAME.S, HG=()=>{ const s=S(); return s.hg=s.hg||{}; };
    const walkable=(x,z)=>{ try{ return world.walkTile(Math.floor(x),Math.floor(z))&&world.T(Math.floor(x),Math.floor(z))!==10; }catch(e){ return false; } };
    const jw=(flag,txt,xp)=>{ const h=HG(); if(h[flag]) return; h[flag]=1; try{ if(typeof JOURNAL!=='undefined') JOURNAL.write(txt,{place:'Hellgate'}); }catch(e){} try{ GAME.gainXp(xp||30); }catch(e){} try{ GAME.save(); }catch(e){} };
    const TAINT=new THREE.MeshBasicMaterial({color:C.taint,transparent:true,opacity:0.42,depthWrite:false}), TAINTD=new THREE.MeshBasicMaterial({color:C.taintD,transparent:true,opacity:0.6,depthWrite:false});
    const FLAME_V=new THREE.MeshBasicMaterial({color:C.ember}), FLAME_G=new THREE.MeshBasicMaterial({color:C.gold});

    const DARKM=[];
    // ═══ the blight, and what grows in its place ═══
    { let n=0; for(let k=0;k<400&&n<46;k++){ const x=632+hs(k,1)*54, z=46+hs(k,2)*46; if(!walkable(x,z)||inRects(x,z)) continue; if(x>650&&x<667&&z>62&&z<94&&Math.abs(x-658.5)<6) continue; n++; const y=gy(x,z)+0.03, r=0.5+hs(k,3)*0.9;
        const d=new THREE.Mesh(new THREE.CircleGeometry(r,10),TAINT); d.rotation.x=-Math.PI/2; d.position.set(x,y,z); d.scale.y=0.6+hs(k,4)*0.6; DARK.add(d);
        const d2=new THREE.Mesh(new THREE.CircleGeometry(r*0.45,8),TAINTD); d2.rotation.x=-Math.PI/2; d2.position.set(x+0.1,y+0.01,z-0.05); DARK.add(d2);
        if(n%3===0){ const m=Sp(0.05,C.ember,x,y+0.3,z,MOV,4,3); m.userData.dark=1; const ph=k; ANIM.push((dt,t)=>{ if(!m.visible) return; const u=((t*0.35+ph*0.37)%1); m.position.y=y+0.1+u*1.6; m.scale.setScalar(1-u*0.7); }); DARKM.push(m); }
        // after: moss, and flowers
        for(let j=0;j<3;j++){ const mm=Sp(0.22+hs(k,j+5)*0.2,S_(C.moss[j%3]),x+(hs(k,j+7)-0.5)*r,y-0.04,z+(hs(j,k)-0.5)*r,LIGHT,6,4); mm.scale.y=0.3; }
        for(let j=0;j<4;j++) Sp(0.06,S_(C.flower[(k+j)%4]),x+(hs(k,j+11)-0.5)*r*1.3,y+0.08,z+(hs(j+3,k)-0.5)*r*1.3,LIGHT,5,4); } }

    // ═══ the processional way: the statues of the old kings on the great stair's landings; braziers by them ═══
    const statue=(par,x,y,z,face,fallen,k)=>{ const g=group(x,y,z,par); B(0.8,0.5,0.8,S_(C.st[2]),0,0,0,g); B(0.9,0.1,0.9,S_(C.cap),0,0.5,0,g);
      const fig=group(0,0.6,0,g); if(fallen){ fig.rotation.z=1.45; fig.position.set(0.55,0.35,0.15); }
      B(0.46,0.95,0.34,S_(C.st[0]),0,0,0,fig); Cy(0.28,0.42,0.5,6,S_(C.st[1]),0,0,0,fig); Sp(0.16,S_(C.st[2]),0,1.12,0,fig,7,5); Co(0.2,0.22,5,S_(C.cap),0,1.28,0,fig);   // a robed king, crowned
      B(0.06,1.1,0.06,S_(C.st[3]),0.3,0.1,0.12,fig); B(0.5,0.42,0.06,S_(C.st[1]),-0.12,0.6,0.2,fig);
      g.rotation.y=face; if(fallen) for(let j=0;j<3;j++){ const r=Sp(0.12,S_(C.st[j]),(hs(k,j)-0.5)*1.4,0.08,(hs(j,k)-0.5)*1.4,g,5,3); r.scale.y=0.6; } return g; };
    const brazier=(x,z)=>{ const y=gy(x,z), g=group(x,y,z,SG); Cy(0.12,0.18,0.9,6,S_(C.iron),0,0,0,g); Cy(0.32,0.2,0.24,8,S_(C.iron),0,0.9,0,g);
      const fv=Co(0.2,0.5,6,FLAME_V,x,y+1.18,z,DARK), fg=Co(0.22,0.55,6,FLAME_G,x,y+1.18,z,LIGHT); ANIM.push((dt,t)=>{ const s=1+Math.sin(t*9+x)*0.12; fv.scale.set(1,s,1); fg.scale.set(1,s,1); }); box(x-0.25,z-0.25,x+0.25,z+0.25); };
    LANDINGS.forEach((r,i)=>{ const z=r+0.5, y=gy(658.5,z); if(!(y>1)) return; statue(SG,656.6,y,z-0.17,0,i===1||i===3,i); statue(SG,660.4,y,z-0.17,0,i===2,i+7);
      const ban=(par,col)=>{ const g=group(658.5,y,z,par); B(0.08,2.6,0.08,S_(C.woodD),0,0,0,g); B(0.7,0.06,0.06,S_(C.woodD),0,2.5,0,g); const b=B(0.62,1.2,0.03,S_(col),0,1.3,0.04,g); return b; };
      const bd=ban(DARK,0x3a1a4a); bd.scale.y=0.7; bd.position.y+=0.18; ban(LIGHT,C.banner); B(0.4,0.1,0.04,S_(C.trim),658.5,y+2.0,z+0.07,LIGHT); B(0.08,0.4,0.04,S_(C.trim),658.5,y+1.85,z+0.07,LIGHT);
      [652.0,665.0].forEach(bx=>{ const bz=r+1.5; if(walkable(bx,bz)&&Math.abs(gy(bx,bz)-gy(bx,bz+0.6))<0.2) brazier(bx,bz); }); });
    // fallen columns along the way
    [[650.5,89.2,0.3],[666.8,83.2,-0.4],[650.2,77.6,1.2],[667.4,71.4,0.2]].forEach(([x,z,r],k)=>{ if(!walkable(x,z)) return; const y=gy(x,z), g=group(x,y,z,SG); g.rotation.y=r; for(let j=0;j<3;j++){ const c=Cy(0.3,0.3,0.9,10,S_(C.st[j]),0,0,0,g); c.rotation.z=Math.PI/2; c.position.set(-1.0+j*1.0+(j===2?0.15:0),0.3,j===2?0.25:0); }
      B(0.8,0.3,0.8,S_(C.cap),-1.9,0,0,g); box(x-1.3,z-0.5,x+1.3,z+0.5); });

    // ═══ the outcasts' camps (before) — mended into homes (after) ═══
    const leanTo=(par,x,y,z,ry,col,k)=>{ const g=group(x,y,z,par); g.rotation.y=ry; [-0.8,0.8].forEach(q=>{ B(0.08,1.3,0.08,S_(C.woodD),q,0,0.6,g); }); const t=B(1.9,0.05,1.5,S_(col),0,0.95,-0.05,g); t.rotation.x=0.55; B(1.9,0.05,0.04,S_(C.woodD),0,1.3,0.6,g);
      const rug=B(1.4,0.03,1.0,S_(C.cloth[k%4]),0,0.01,-0.1,g); Sp(0.18,S_(0x6a5a48),-0.45,0.12,-0.2,g,6,4).scale.y=0.5; return g; };
    const salvage=(par,x,y,z,k)=>{ for(let j=0;j<6;j++){ const a=hs(k,j)*6.28, r=hs(j,k)*0.45; const m=[()=>B(0.28,0.2,0.2,S_(C.st[j%4]),0,0,0,par),()=>Cy(0.12,0.12,0.3,6,S_(0x7a6a5a),0,0,0,par),()=>B(0.4,0.05,0.12,S_(C.iron),0,0,0,par)][j%3](); m.position.set(x+Math.cos(a)*r,y+0.05+(j>3?0.2:0),z+Math.sin(a)*r); m.rotation.y=a; }
      const sh=B(0.5,0.04,0.5,S_(0xb8b0a0),x+0.2,y+0.32,z,par); sh.rotation.z=0.5; };
    const fire=(par,x,y,z)=>{ for(let j=0;j<7;j++){ const a=j/7*6.28; Sp(0.1,S_(C.st[j%3]),x+Math.cos(a)*0.32,y+0.05,z+Math.sin(a)*0.32,par,5,3); } const f=Co(0.16,0.4,6,new THREE.MeshBasicMaterial({color:0xff9a3a}),x,y+0.05,z,par); ANIM.push((dt,t)=>{ f.scale.y=1+Math.sin(t*11+x)*0.25; });
      const pf=[]; for(let j=0;j<3;j++){ const s=Sp(0.15,0x8a8a8e,x,y+0.6,z,MOV,6,4); s.material=s.material.clone(); s.material.transparent=true; s.material.depthWrite=false; pf.push({m:s,t:j/3}); s.userData.par=par; }
      ANIM.push(dt=>pf.forEach(p=>{ p.m.visible=par.visible; p.t=(p.t+dt*0.2)%1; p.m.position.set(x+p.t*0.4,y+0.6+p.t*2.2,z); p.m.scale.setScalar(0.5+p.t*1.5); p.m.material.opacity=0.35*(1-p.t); })); };
    const stake=(par,x,y,z)=>{ B(0.12,1.5,0.12,S_(C.iron),x,y,z,par); for(let j=0;j<4;j++){ const l=new THREE.Mesh(new THREE.TorusGeometry(0.07,0.02,4,8),S_(C.iron)); l.position.set(x+0.08,y+1.2-j*0.13,z); l.rotation.y=j%2?Math.PI/2:0; par.add(l); } };
    const hut=(par,x,y,z,ry,k)=>{ const g=group(x,y,z,par); g.rotation.y=ry; B(2.2,1.6,1.8,S_(C.st[k%4]),0,0,0,g); B(2.24,0.1,1.84,S_(C.cap),0,1.6,0,g);
      const rf=prism(2.6,0.9,2.2,S_(C.thatch)); rf.position.y=1.7; g.add(rf); B(0.6,1.1,0.05,S_(C.wood),0,0,0.92,g); B(0.4,0.36,0.05,S_(0xf2d27a),-0.65,0.7,0.92,g);
      [-0.95,0.95].forEach(q=>{ B(0.5,0.22,0.3,S_(0x6a4a30),q,0,1.1,g); for(let f=0;f<3;f++) Sp(0.07,S_(C.flower[(f+k)%4]),q-0.15+f*0.15,0.28,1.1,g,5,4); }); return g; };
    CAMPS.forEach((c,i)=>{ const cx=(c.x0+c.x1)/2, cz=(c.z0+c.z1)/2, y=gy(cx,cz), D=group(0,0,0,DARK), L=group(0,0,0,LIGHT);
      leanTo(D,c.x0+1.1,gy(c.x0+1.1,c.z0+0.9),c.z0+0.9,0.15,C.tarp[i],i); leanTo(D,c.x1-1.1,gy(c.x1-1.1,c.z0+0.9),c.z0+0.9,-0.2,C.tarp[i+1],i+1);
      fire(D,cx,y,cz+0.6); salvage(D,c.x0+0.6,y,c.z1-0.5,i*3); salvage(D,c.x1-0.6,y,c.z1-0.6,i*3+1); stake(D,cx+1.6,y,c.z1-0.3);
      for(let j=0;j<3;j++){ const t=B(0.5,0.02,0.4,S_(C.tarp[(i+j)%5]),c.x0+1.4+j*1.4,y+0.6,c.z1-0.25,D); t.rotation.z=0.2; }
      // after: two small stone huts, a garden bed between, a washing line, a cross over the door of one
      hut(L,c.x0+1.3,gy(c.x0+1.3,c.z0+1.0),c.z0+1.0,0,i); hut(L,c.x1-1.3,gy(c.x1-1.3,c.z0+1.0),c.z0+1.0,0,i+1);
      B(1.2,0.2,0.8,S_(0x5a3e28),cx,y,cz+0.7,L); for(let j=0;j<6;j++) Sp(0.12,S_(C.moss[j%3]),cx-0.45+(j%3)*0.45,y+0.24,cz+0.5+Math.floor(j/3)*0.4,L,5,4);
      fire(L,cx+1.0,y,c.z1-0.35); B(0.06,0.5,0.06,S_(C.wood),c.x0+1.3,y+2.6,c.z0+1.95,L); B(0.3,0.06,0.06,S_(C.wood),c.x0+1.3,y+2.9,c.z0+1.95,L);
      box(c.x0+0.15,c.z0+0.1,c.x0+2.4,c.z0+2.0); box(c.x1-2.4,c.z0+0.1,c.x1-0.15,c.z0+2.0); box(cx-0.7,cz+0.25,cx+0.7,cz+1.15); });
    // scaffolds on the walls, after: the outcasts mending their city
    [[647.5,80.6],[668.5,80.6],[646.5,74.6],[672.5,62.6]].forEach(([x,z])=>{ if(!walkable(x,z)) return; const y=gy(x,z), g=group(x,y,z,LIGHT); for(const dx of [-1,1]) for(const dz of [0,0.8]) B(0.08,3.2,0.08,S_(C.woodL),dx*1.0,0,dz-0.4,g); for(const h of [1.1,2.2]) B(2.2,0.06,1.0,S_(C.woodL),0,h,0,g); B(0.5,0.35,0.35,S_(C.st[1]),0.4,1.16,0,g); box(x-1.1,z-0.5,x+1.1,z+0.5); });

    // ═══ the rag-market ═══
    { const m=MARKET, y=gy((m.x0+m.x1)/2,(m.z0+m.z1)/2), cx=(m.x0+m.x1)/2;
      const D=group(0,0,0,DARK), L=group(0,0,0,LIGHT);
      [[m.x0+0.9,C.tarp[2]],[cx,C.tarp[3]],[m.x1-0.9,C.tarp[0]]].forEach(([x,col],k)=>{ [-0.7,0.7].forEach(q=>B(0.07,1.7,0.07,S_(C.woodD),x+q,y,m.z0+0.5,SG)); const t=B(1.7,0.05,1.3,S_(col),x,y+1.75,m.z0+1.0,D); t.rotation.x=0.18; const t2=B(1.7,0.05,1.3,S_(C.cloth[k%4]),x,y+1.75,m.z0+1.0,L); t2.rotation.x=0.18;
        B(1.4,0.7,0.6,S_(C.woodD),x,y,m.z0+1.2,SG); salvage(SG,x,y+0.7,m.z0+1.2,k+20); });
      box(m.x0+0.1,m.z0+0.8,m.x1-0.1,m.z0+1.55); }

    // ═══ the ruined halls, roofless: walls broken to different heights, a door gap, rubble, things left behind ═══
    HALLS.forEach((h,i)=>{ const y=gy((h.x0+h.x1)/2,(h.z0+h.z1)/2), g=group(0,0,0,SG), t=0.35, segs=[];
      const wall=(ax,az,bx,bz,hmax,k)=>{ const L=Math.hypot(bx-ax,bz-az), n=Math.max(1,Math.round(L/0.8)); for(let j=0;j<n;j++){ const u0=j/n, u1=(j+1)/n, x=ax+(bx-ax)*(u0+u1)/2, z=az+(bz-az)*(u0+u1)/2, hh=0.6+hs(k,j)*hmax;
          const w=B(az===bz?L/n:t,hh,az===bz?t:L/n,S_(C.st[(j+k)%4]),x,y,z,g); if(hs(j,k)>0.55) B(az===bz?L/n*0.6:t+0.02,0.08,az===bz?t+0.02:L/n*0.6,S_(C.cap),x,y+hh,z,g); }
        box(Math.min(ax,bx)-t/2,Math.min(az,bz)-t/2,Math.max(ax,bx)+t/2,Math.max(az,bz)+t/2); };
      const dc=(h.x0+h.x1)/2;
      wall(h.x0,h.z0,h.x1,h.z0,2.6,i*5); wall(h.x0,h.z0,h.x0,h.z1,2.0,i*5+1); wall(h.x1,h.z0,h.x1,h.z1,1.6,i*5+2); wall(h.x0,h.z1,dc-0.75,h.z1,1.4,i*5+3); wall(dc+0.75,h.z1,h.x1,h.z1,1.2,i*5+4);
      [-1,1].forEach(s=>{ B(0.36,2.4,0.4,S_(C.cap),dc+s*0.85,y,h.z1,g); }); const ar=new THREE.Mesh(new THREE.TorusGeometry(0.85,0.12,4,10,Math.PI/2),S_(C.cap)); ar.position.set(dc,y+2.4,h.z1); g.add(ar);
      for(let j=0;j<7;j++){ const r=Sp(0.2+hs(i,j)*0.2,S_(C.st[j%4]),h.x0+0.6+hs(j,i+3)*(h.x1-h.x0-1.2),y+0.08,h.z0+0.6+hs(i+3,j)*(h.z1-h.z0-1.2),g,5,3); r.scale.y=0.55; }
      if(h.kind==='library'){ for(let j=0;j<3;j++){ const s=group(h.x0+0.9+j*1.5,y,h.z0+0.45,g); B(1.1,1.5-j*0.35,0.4,S_(C.woodD),0,0,0,s); for(let b=0;b<6;b++) B(0.12,0.3,0.28,S_(C.cloth[(b+j)%4]),-0.4+b*0.15,0.3+(b%2)*0.5,0.05,s); }
        const fs=B(1.1,0.3,1.5,S_(C.woodD),h.x1-1.2,y+0.15,h.z0+1.6,g); fs.rotation.z=1.2; for(let b=0;b<8;b++){ const bk=B(0.22,0.05,0.3,S_(C.cloth[b%4]),h.x0+1.0+hs(b,1)*3.6,y+0.02,h.z0+1.0+hs(1,b)*1.4,g); bk.rotation.y=hs(b,2)*3; }
        B(1.0,0.75,0.6,S_(C.wood),dc,y,h.z0+1.6,g); box(dc-0.5,h.z0+1.3,dc+0.5,h.z0+1.9); }
      else { for(let j=0;j<2;j++){ const bx=h.x0+0.9+j*1.3; B(0.9,0.5,1.8,S_(C.woodD),bx,y,h.z0+1.2,g); B(0.08,1.3,0.08,S_(C.woodD),bx-0.42,y,h.z0+0.35,g); B(0.08,1.3,0.08,S_(C.woodD),bx+0.42,y,h.z0+0.35,g); B(0.9,0.06,1.8,S_(C.woodD),bx,y+1.25,h.z0+1.2,g); box(bx-0.47,h.z0+0.3,bx+0.47,h.z0+2.1); }
        const rk=group(h.x1-0.9,y,h.z0+0.5,g); B(1.0,0.08,0.12,S_(C.woodD),0,1.0,0,rk); for(let s=0;s<3;s++){ const sw=B(0.04,1.0,0.02,S_(0x9a9a9e),-0.3+s*0.3,0.1,0.06,rk); sw.rotation.z=(s-1)*0.25; } }
      box(h.x0+0.2,h.z0+0.15,h.x1-0.2,h.z0+0.75); shade(g); });

    // ═══ the undercroft: a stair down under an arch, into the vaults ═══
    VAULTS.forEach((v,i)=>{ const y=gy(v.x,v.z), g=group(v.x,y,v.z,SG); [-1,1].forEach(s=>B(0.45,2.4,0.5,S_(C.st[i+s+1]),s*0.95,0,0,g)); const ar=new THREE.Mesh(new THREE.TorusGeometry(0.95,0.18,5,12,Math.PI),S_(C.cap)); ar.position.y=2.2; g.add(ar);
      B(1.5,0.04,1.4,S_(0x0e0c0a),0,0.01,0.55,g); for(let j=0;j<4;j++) B(1.4,0.08,0.25,S_(C.st[j%4]),0,-0.05-j*0.12,0.25+j*0.28,g); B(0.5,0.08,0.06,S_(C.iron),0,2.55,0.25,g);
      const lab=B(1.0,0.3,0.06,S_(C.cap),0,2.75,0.1,g); const ch=group(0,0,0,DARK); [[-0.95,0.6],[0.95,0.6]].forEach(([q,h0])=>{ const c=B(1.9,0.04,0.04,S_(C.iron),v.x,y+1.4,v.z+0.3,ch); c.rotation.z=q>0?-0.18:0.18; });
      box(v.x-1.25,v.z-0.3,v.x-0.7,v.z+0.3); box(v.x+0.7,v.z-0.3,v.x+1.25,v.z+0.3);
      world.spots.push({x:v.x,z:v.z+0.9,r:1.0,label:'Go down',who:v.name,action:()=>ENGINE.go('in:hgv_'+v.id+':0')}); });

    // ═══ the bastions: two broken towers each, a ladder up inside, a plank walk between their tops ═══
    BASTIONS.forEach((b,i)=>{ const ya=gy(b.a[0],b.a[1]), yb=gy(b.b[0],b.b[1]), TH=Math.max(ya,yb)+4.4, R=1.05;
      [[b.a,ya,0],[b.b,yb,1]].forEach(([p,y0,j])=>{ const g=group(p[0],y0,p[1],SG), n=14;
        for(let k=0;k<n;k++){ const a=k/n*Math.PI*2; if(Math.abs(Math.cos(a)-0)<0.01) {} const hh=(TH-y0)+0.3+(hs(i*3+j,k)>0.6?0.6+hs(k,j)*0.8:0)-(k%5===2?1.0:0);
          const s=B(0.5,hh,0.32,S_(C.st[(k+j)%4]),Math.cos(a)*R,0,Math.sin(a)*R,g); s.rotation.y=-a+Math.PI/2; if(hh>TH-y0+0.5) B(0.54,0.08,0.36,S_(C.cap),Math.cos(a)*R,hh,Math.sin(a)*R,g).rotation.y=-a+Math.PI/2; }
        const fl=new THREE.Mesh(new THREE.CylinderGeometry(R-0.1,R-0.1,0.12,12),S_(C.woodL)); fl.position.set(0,TH-y0-0.06,0); g.add(fl);
        B(0.5,1.6,0.12,S_(0x1a1612),0,0,R+0.12,g);   // the doorway
        // the ladder, inside against the back wall; you climb it from the doorway
        const lx=p[0], lz=p[1]-0.35; for(let r=0.3;r<TH-y0;r+=0.32) B(0.5,0.04,0.04,S_(C.woodL),0,r,-0.35,g); [-0.24,0.24].forEach(q=>B(0.05,TH-y0+0.6,0.05,S_(C.woodD),q,0,-0.35,g));
        LAD.push({x:lx,z:lz,nx:0,nz:1,lo:y0,hi:TH,loUp:false,who:'The tower ladder',foot:{x:lx,z:p[1]+0.35},top:{x:lx,z:p[1]+0.15},line:{x:lx,z:p[1]-0.05}});
        SURF.push({x0:p[0]-R+0.25,z0:p[1]-R+0.25,x1:p[0]+R-0.25,z1:p[1]+R-0.25,h:TH});
        OBU.push({x0:p[0]-R-0.2,z0:p[1]-R-0.2,x1:p[0]+R+0.2,z1:p[1]-R+0.12,y0:TH-0.3,y1:TH+1}); OBU.push({x0:p[0]-R-0.2,z0:p[1]+R-0.12,x1:p[0]+R+0.2,z1:p[1]+R+0.2,y0:TH-0.3,y1:TH+1});
        // a ring of wall to walk round on the ground (the doorway open)
        for(let k=0;k<12;k++){ const a=k/12*Math.PI*2; if(Math.abs(a-Math.PI/2)<0.4) continue; const cx=p[0]+Math.cos(a)*R, cz=p[1]+Math.sin(a)*R; box(cx-0.22,cz-0.22,cx+0.22,cz+0.22); }
        world.spots.push({x:p[0],z:p[1],r:0.8,label:'Look out',who:b.name,hide:()=>Math.abs(P.y-TH)>0.5,lines:[j?'From the broken top of the tower the whole of Hellgate falls away beneath you in circles, down to the Great Gate and the road.':'Up here the wind is clean. Below, the circles of the old city: ten rings of wall, and the stair going up the middle of them like a spine.']}); });
      // the plank walk between the tops, over the gap where the wall fell
      const a=[b.a[0]+R-0.6,b.a[1]], c=[b.b[0]-R+0.6,b.b[1]]; ramp(a,c,0.9,TH,TH,'walk',{}); const L=c[0]-a[0], n=Math.round(L/0.28);
      for(let k=0;k<n;k++){ if(k===Math.floor(n/2)) continue; B(L/n-0.03,0.06,0.9,S_(C.plank?C.plank[k%2]:C.woodL),a[0]+(k+0.5)*L/n,TH-0.06,a[1],SG); }
      B(L,0.08,0.08,S_(C.woodD),(a[0]+c[0])/2,TH-0.14,a[1]-0.4,SG); B(L,0.08,0.08,S_(C.woodD),(a[0]+c[0])/2,TH-0.14,a[1]+0.4,SG); B(L,0.05,0.05,S_(C.rope||0xb8a070),(a[0]+c[0])/2,TH+0.85,a[1]+0.44,SG);
      [a[0],c[0]].forEach(x=>B(0.05,0.9,0.05,S_(C.woodD),x,TH,a[1]+0.44,SG)); OBU.push({x0:a[0]-0.1,z0:a[1]+0.42,x1:c[0]+0.1,z1:a[1]+0.55,y0:TH-0.3,y1:TH+1}); OBU.push({x0:a[0]-0.1,z0:a[1]-0.55,x1:c[0]+0.1,z1:a[1]-0.42,y0:TH-0.3,y1:TH+1});
      // the gap below: the fallen wall in a heap
      for(let k=0;k<8;k++){ const r=Sp(0.3+hs(k,i)*0.3,S_(C.st[k%4]),a[0]+L*hs(k,i+5),gy(a[0]+L/2,a[1])+0.1,a[1]+(hs(i,k)-0.5)*1.2,SG,5,3); r.scale.y=0.6; } box(a[0]+0.1,a[1]-0.7,c[0]-0.1,a[1]+0.7); });

    // ═══ the cistern by the gate ═══
    { const x=CISTERN.x, z=CISTERN.z, y=gy(x,z), g=group(x,y,z,SG); const w=new THREE.Mesh(new THREE.CylinderGeometry(0.62,0.7,0.65,12),S_(C.st[2])); w.position.y=0.33; g.add(w); const wt=new THREE.Mesh(new THREE.CircleGeometry(0.52,12),new THREE.MeshLambertMaterial({color:0x4a6a7a})); wt.rotation.x=-Math.PI/2; wt.position.y=0.55; g.add(wt);
      [-0.5,0.5].forEach(q=>B(0.08,1.4,0.08,S_(C.woodD),q,0.6,0,g)); B(1.1,0.08,0.08,S_(C.woodD),0,2.0,0,g); Cy(0.12,0.1,0.22,8,S_(C.wood),0,1.3,0,g); box(x-0.7,z-0.7,x+0.7,z+0.7); }

    // ═══ the summit: the cathedral's steps (after: candles, lanterns, the redeemed gathered), the throne hall's doors (after: open, and light) ═══
    { const y=gy(CATH.x,CATH.z); for(let k=0;k<9;k++){ const x=CATH.x-1.6+k*0.4+(hs(k,1)-0.5)*0.2, z=CATH.z-0.7+hs(1,k)*0.3; Cy(0.04,0.04,0.12+hs(k,2)*0.14,6,S_(0xf4eedc),x,y,z,LIGHT); const f=Sp(0.035,glow(0xffd27a),x,y+0.3,z,LIGHT,4,3); }
      [-2.0,2.0].forEach(q=>{ B(0.1,2.2,0.1,S_(C.woodD),CATH.x+q,y,CATH.z-0.4,LIGHT); B(0.7,1.4,0.03,S_(C.banner),CATH.x+q,y+0.8,CATH.z-0.32,LIGHT); B(0.4,0.08,0.04,S_(C.trim),CATH.x+q,y+1.8,CATH.z-0.29,LIGHT); B(0.08,0.4,0.04,S_(C.trim),CATH.x+q,y+1.65,CATH.z-0.29,LIGHT); box(CATH.x+q-0.1,CATH.z-0.5,CATH.x+q+0.1,CATH.z-0.3); });
      // before: chains across the cathedral's door, violet stain on its steps
      for(let k=0;k<3;k++){ const c=B(1.6,0.05,0.05,S_(C.iron),CATH.x+0.9,y+0.6+k*0.45,CATH.z-1.55,DARK); c.rotation.z=(k-1)*0.25; }
      const ky=gy(KEEPD.x,KEEPD.z+0.4); const beam=new THREE.Mesh(new THREE.PlaneGeometry(1.4,2.6),new THREE.MeshBasicMaterial({color:0xfff2c8,transparent:true,opacity:0.55,depthWrite:false})); beam.position.set(KEEPD.x,ky+1.3,KEEPD.z+0.05); LIGHT.add(beam);
      const sh=new THREE.Mesh(new THREE.PlaneGeometry(1.6,3.2),new THREE.MeshBasicMaterial({color:0xfff2c8,transparent:true,opacity:0.12,depthWrite:false,side:THREE.DoubleSide})); sh.rotation.x=-1.2; sh.position.set(KEEPD.x,ky+0.15,KEEPD.z+1.5); LIGHT.add(sh);
      for(let k=0;k<12;k++){ const p=Sp(0.04,S_(C.flower[k%4]),KEEPD.x+(hs(k,3)-0.5)*2.4,ky+0.03,KEEPD.z+0.6+hs(3,k)*1.8,LIGHT,4,3); p.scale.y=0.3; }
      for(let k=0;k<3;k++){ const c=B(1.6,0.05,0.05,S_(C.iron),KEEPD.x,ky+0.7+k*0.5,KEEPD.z+0.12,DARK); c.rotation.z=(k-1)*0.3; }
      world.spots.push({x:KEEPD.x+1.4,z:KEEPD.z+1.0,r:1.0,label:'Look',who:'The throne hall',hide:()=>!won(),lines:['The great doors stand open now and the hall beyond is full of daylight. Children have left wildflowers on the step.','Above the door someone has cut fresh letters into the old stone: “The kingdoms of this world are become the kingdoms of our Lord.” — Revelation 11:15']}); }

    // ═══ the outcasts: wary and hooded before; changed after ═══
    const FOLK=[], ALL=[];
    const pplace=(x,z,face,who,look,outfit,lines,o)=>{ try{ const y=gy(x,z), f=addPerson(world,scene,look,x,z,y,who,lines,Object.assign({rest:face},outfit?{outfit}:{})); if(!f) return null; f.still=true; f.y=y; f.rest=face; if(f.g){ f.g.position.y=y; f.g.rotation.y=face; } if(o&&o.sit) f.sit=true; ALL.push(f); return f; }catch(e){ console.warn('hg folk',who,e); return null; } };
    const pair=(spec)=>{ const b=pplace(spec.x,spec.z,spec.face,spec.who,'vill',spec.fem?'shadeF':'shade',spec.before,{sit:spec.sit}), a=pplace(spec.ax!==undefined?spec.ax:spec.x,spec.az!==undefined?spec.az:spec.z,spec.aface!==undefined?spec.aface:spec.face,spec.whoAfter||spec.who,spec.lookAfter||(spec.fem?'peasantF':'peasant'),null,spec.after,{sit:spec.asit});
      const P0={spec,b,a}; FOLK.push(P0); return P0; };
    const ROOK=pair({x:641.6,z:89.4,face:Math.PI,who:'Rook',quest:1,before:['Keep walking, tin-man. Nothing here for the likes of you.','We pick the bones of this city. Dead men don’t mind.','…You’re still here. Fine. My sister went down into the Undercroft of the Kings for salvage, a month back. Didn’t come up. If you’re fool enough to go down there… her locket. Bring it.'],
      after:['I saw it, knight. The night the light came down off the citadel. Every one of us did.','We’re mending the walls now — not to keep anyone out. So there’s somewhere to come home to.','My name’s Rook because that’s what I am — a crow on a dead city. I think I’ll go back to the one my mother gave me. Tobiah. “The Lord is good.”']});
    const CORVIN=pair({x:673.2,z:88.1,face:Math.PI,who:'Old Corvin',sit:1,before:['(He’s shivering under a pile of rags, burning with fever. He doesn’t look up.)'],ax:662.4,az:55.4,aface:Math.PI*0.75,after:['The fever broke the very morning the cathedral bell rang again. I don’t think that’s a coincidence.','I come up here every day now. Stairs nearly kill me. Worth it.']});
    const WREN=pair({x:675.6,z:88.6,face:Math.PI,who:'Wren',quest:1,lookAfter:'child',fem:1,before:['Don’t touch anything. That’s ours.','My father’s sick. The water here’s bad — but the cistern by the Great Gate is clean. If you’ve a skin… please.'],after:['We’ve got a real door now! With a latch!','Father says the light chased the cold out of the stones. I think so too.']});
    const MARY=pair({x:644.0,z:84.1,face:Math.PI,who:'Ash-Mary',fem:1,before:['Rag-market. Everything for sale, nothing for free, no questions.','Where’d it come from? The dead don’t ask either.'],after:['Same stall, honest prices. I give back what I can’t prove is mine.','I used to sell the dead’s things. Now I sell bread and needles. It’s a better trade.']});
    const TAM=pair({x:651.0,z:84.5,face:Math.PI/2,who:'Tam the Toll',before:['Stair’s three coin, knight. Toll of the Second Circle.','…It isn’t a real toll. But you could pay it anyway.'],after:['Here — I owe you something. Not the coin. An apology.','“Zacchaeus stood, and said… if I have taken any thing from any man by false accusation, I restore him fourfold.” I can’t do fourfold. I can do what’s right.']});
    const JAEL=pair({x:669.6,z:83.9,face:Math.PI,who:'Silent Jael',fem:1,before:['…','(She watches you, hood pulled low, and says nothing.)'],ax:663.3,az:55.6,aface:-Math.PI*0.8,after:['I didn’t speak for nine years. Not a word. The night he fell I sang.','“He hath put a new song in my mouth, even praise unto our God.” That’s the one I sang.']});
    // the redeemed gathered at the cathedral, after (two more who came up from the camps)
    pair({x:-1,z:-1,face:0,who:'—',before:[],ax:663.0,az:56.2,aface:Math.PI,whoAfter:'A redeemed scavenger',lookAfter:'peasant',after:['We used to curse this building. Now we sweep it.']}).b&&0;
    // (the before-figure of that last pair is off the map; hide it for good)
    { const q=FOLK[FOLK.length-1]; if(q.b&&q.b.g){ q.b.g.visible=false; const k=world.folk.indexOf(q.b); if(k>=0) world.folk.splice(k,1); q.b.dead=1; } }
    const setState=w=>{ DARK.visible=!w; LIGHT.visible=w; DARKM.forEach(m=>m.visible=!w); DEC.forEach(q=>{ q.D.visible=!w; q.L.visible=w; });
      FOLK.forEach(({b,a,spec})=>{ [[b,!w],[a,w]].forEach(([f,on])=>{ if(!f||f.dead||!f.g) return; f.g.visible=on; f.mute=!on||(f===b&&!!spec.quest); f.ghost=!on; const k=world.folk.indexOf(f); if(on&&k<0) world.folk.push(f); if(!on&&k>=0) world.folk.splice(k,1); }); }); };

    // ═══ the errands, the market, the toll ═══
    const near=(f,r)=>f&&Math.hypot(P.x-f.x,P.z-f.z)<(r||1.6);
    // water for Old Corvin
    world.spots.push({x:WREN.spec.x,z:WREN.spec.z+0.9,r:1.2,label:'Talk',who:'Wren',hide:()=>won(),action:()=>{ const h=HG();
      if(!h.water){ h.water=1; ENGINE.speak('Wren',['My father’s sick. The water here’s bad — but the cistern by the Great Gate is clean. If you’ve a skin… please.']); UI.toast('💧 Fetch clean water from the cistern by the Great Gate.',2600); GAME.save&&GAME.save(); }
      else if(h.water===1) ENGINE.speak('Wren',['The cistern’s by the Great Gate, down on the first circle. Please hurry.']);
      else if(h.water===2){ h.water=3; ENGINE.speak('Wren',['You brought it! …Father. Father, drink.','(Old Corvin drinks, and for the first time opens his eyes and looks at you.)','Here. I found it in the rubble. It’s the only thing I have that isn’t broken.','(She presses a little tin cross into your hand.)'],null,()=>jw('waterDone','At Hellgate a girl called Wren asked me for clean water for her sick father, Old Corvin, in the outcasts’ camp. She gave me a tin cross from the rubble — the only thing she had that wasn’t broken. “Whosoever shall give to drink unto one of these little ones a cup of cold water… shall in no wise lose his reward.” (Matthew 10:42)',40)); }
      else ENGINE.speak('Wren',['Father’s sleeping. The fever’s lower. Thank you.']); }});
    world.spots.push({x:CISTERN.x,z:CISTERN.z+1.0,r:1.1,label:'Draw water',who:'The cistern',hide:()=>HG().water!==1,action:()=>{ HG().water=2; UI.toast('💧 A skin of clean, cold water. Take it to Wren.',2200); GAME.save&&GAME.save(); }});
    // the locket from the Undercroft of the Kings
    world.spots.push({x:ROOK.spec.x,z:ROOK.spec.z-0.9,r:1.2,label:'Talk',who:'Rook',hide:()=>won(),action:()=>{ const h=HG();
      if(!h.locket){ ENGINE.speak('Rook',ROOK.spec.before,null,()=>{ h.locket=1; UI.toast('🔎 Find Rook’s sister’s locket in the Undercroft of the Kings.',2600); GAME.save&&GAME.save(); }); }
      else if(h.locket===1) ENGINE.speak('Rook',['The Undercroft of the Kings. Under the third circle, west. Down the stair under the arch.']);
      else if(h.locket===2){ h.locket=3; const s=S(); s.gold=(s.gold||0)+30; ENGINE.speak('Rook',['…That’s hers. “Tabitha.” And on the back — “Arise.” She had it from our mother.','(He turns it over a long time.)','Here. It’s all I’ve got. No — take it. You went down there for a stranger. Nobody does that.','(30 gold.)'],null,()=>{ jw('locketDone','I brought Rook his sister Tabitha’s locket up from the Undercroft of the Kings. On the back: “Arise.” (Acts 9:40) He couldn’t speak for a while.',50); ENGINE.hud&&ENGINE.hud(); }); }
      else ENGINE.speak('Rook',['I keep it on me now. Go on — there’s other people in this city need a knight more than I do.']); }});
    // the rag-market
    world.spots.push({x:(MARKET.x0+MARKET.x1)/2,z:MARKET.z0+0.25,r:1.4,label:won()?'Buy a healing draught · 8g':'Buy a healing draught · 15g',who:'Ash-Mary’s rag-market',action:()=>{ const s=S(), price=won()?8:15; if((s.gold||0)<price){ UI.toast('Not enough gold.',1600); return; }
      s.gold-=price; const pot=(typeof SYS!=='undefined'&&SYS.POTIONS)?Object.keys(SYS.POTIONS)[0]:null; if(pot){ s.inventory=s.inventory||{}; s.inventory[pot]=(s.inventory[pot]||0)+1; } ENGINE.speak(won()?'Mary':'Ash-Mary',[won()?'Fair price. God bless it to you.':'Don’t ask where it came from.']); ENGINE.hud&&ENGINE.hud(); GAME.save&&GAME.save(); }});
    const MKT=world.spots[world.spots.length-1];
    // the toll at the stair
    world.spots.push({x:TAM.spec.x+0.8,z:TAM.spec.z,r:1.1,label:'Pay the toll · 3g',who:'Tam the Toll',hide:()=>won()||HG().toll,action:()=>{ const s=S(); if((s.gold||0)<3){ ENGINE.speak('Tam the Toll',['No coin? …Go on, then. Don’t tell the others.']); return; } s.gold-=3; HG().toll=1; ENGINE.speak('Tam the Toll',['Pleasure doing business.','(He doesn’t meet your eye.)']); ENGINE.hud&&ENGINE.hud(); GAME.save&&GAME.save(); }});
    world.spots.push({x:TAM.spec.x+0.8,z:TAM.spec.z,r:1.1,label:'Talk',who:'Thomas, who was Tam',hide:()=>!won()||!HG().toll||HG().tollBack,action:()=>{ const s=S(); HG().tollBack=1; s.gold=(s.gold||0)+12; ENGINE.speak('Thomas',['You paid my false toll once. Here’s four times it back — I counted.','“If I have taken any thing from any man by false accusation, I restore him fourfold.”','(12 gold.)']); ENGINE.hud&&ENGINE.hud(); GAME.save&&GAME.save(); }});

    // ═══ the undercroft, inside (grid rooms: 5 wall · 53 stone · 9 door · 44 shelf · 47 cabinet · 48 barrel · 66 chest · 40 table · 41 chair · 49 plant(urn) · 54 banner) ═══
    if(typeof gridRoom==='function'){ const RM={W:5,'.':53,S:44,C:46,R:48,X:66,T:40,c:41,U:49,o:9,N:54,r:13}; const grid=rows=>rows.map(r=>r.split('').map(ch=>RM[ch]));
      const V={kings:{name:'The Undercroft of the Kings',rows:["WWWWWWWWWWWWW","WC.C.C.C.C.CW","W...........W","WX..U...U..XW","W...........W","WC.C.....C.CW","WWWWWWoWWWWWW"],
          finds:[{x:6,y:3,kind:'locket',who:'A locket in the dust',f:()=>{ const h=HG(); if(h.locket===1){ h.locket=2; ENGINE.speak('A locket',['In the dust between two of the old kings’ tombs: a little silver locket on a broken chain. “Tabitha” on the front; on the back, one word — “Arise.”','(You take it, for Rook.)']); GAME.save&&GAME.save(); return; } ENGINE.speak('The tombs',[h.locket>=2?'The old kings sleep on in their tombs. You’ve already found what you came for.':'Tombs of the old kings of the city, cut with their names and the years they reigned. Their crowns are carved on the lids — all of them laid down at the feet of a carved cross.']); }},
            {x:1,y:3,kind:'chest',who:'A king’s coffer',f:()=>{ const h=HG(); if(h.coffer){ ENGINE.speak('A king’s coffer',['Empty now.']); return; } h.coffer=1; const s=S(); s.gold=(s.gold||0)+40; ENGINE.speak('A king’s coffer',['An iron-bound coffer, overlooked by every scavenger in Hellgate because it was under a fallen slab. Old coin of the city — 40 gold.','On the lid: “For the poor of the city.” Perhaps some of it should go back to them.']); jw('coffer','In the Undercroft of the Kings under Hellgate, an old coffer marked “For the poor of the city”. 40 gold.',25); ENGINE.hud&&ENGINE.hud(); }}]},
        archive:{name:'The Deep Archive',rows:["WWWWWWWWWWWWW","WSSS.SSS.SSSW","W...........W","W..c.T.c....W","W...........W","WR.U.....X.RW","WWWWWWoWWWWWW"],
          finds:[{x:5,y:3,kind:'tablet',who:'A tablet on the reading table',f:()=>{ ENGINE.speak('The chronicle of Hellgate',['A stone tablet, the last entry of the city’s chronicle, cut in a hurried hand:','“In the days of the ten circles the city said in its heart, I will ascend; I will exalt my throne above the stars. And the gates were opened to him who promised it, and he sat upon the throne, and the city fell.”','Below it, scratched later and deeper: “How art thou fallen from heaven, O Lucifer, son of the morning!” — Isaiah 14:12'],null,()=>jw('chronicle','In the Deep Archive under Hellgate I read the last entry of the city’s chronicle: the city wanted to ascend above the stars, and opened its gates to the one who promised it. “Pride goeth before destruction.” (Proverbs 16:18)',40)); }},
            {x:9,y:5,kind:'chest',who:'A scribe’s chest',f:()=>{ const h=HG(); if(h.archiveChest){ ENGINE.speak('A scribe’s chest',['Empty now.']); return; } h.archiveChest=1; const s=S(); const pot=(typeof SYS!=='undefined'&&SYS.POTIONS)?Object.keys(SYS.POTIONS)[0]:null; if(pot){ s.inventory=s.inventory||{}; s.inventory[pot]=(s.inventory[pot]||0)+2; } ENGINE.speak('A scribe’s chest',['Quills, a dried-up ink pot, and two stoppered flasks of a healer’s draught, still good. (Two healing draughts.)']); GAME.save&&GAME.save(); ENGINE.hud&&ENGINE.hud(); }}]}};
      VAULTS.forEach(v=>{ const D=V[v.id]; ENGINE.add({id:'in:hgv_'+v.id+':0',lazy:()=>{ const lv=gridRoom({id:'in:hgv_'+v.id+':0',name:D.name,town:'Hellgate',theme:'keep',grid:grid(D.rows),npcs:[],floor:0,exit:{level:'world',spawn:{x:v.x,z:v.z+1.4,face:0,yaw:0}},zone:'The undercroft'});
        D.finds.forEach(F=>{ const x=F.x+0.5, z=F.y+0.5, g=group(x,0,z,lv.room);
          if(F.kind==='locket'){ Sp(0.05,0xd8d8e0,0,0.03,0,g,6,4).scale.y=0.4; }
          else if(F.kind==='tablet'){ B(0.5,0.06,0.36,0x8a857a,0,0.8,0,g); }
          g.traverse(m=>{ if(m.isMesh) m.userData.keepScale=true; }); lv.spots.push({x,z:z+0.6,r:1.0,label:'Look',who:F.who,action:F.f}); });
        // the old kings' tombs: lids with crowns laid down
        if(v.id==='kings') [[1,1],[3,1],[5,1],[7,1],[9,1],[11,1],[1,5],[3,5],[9,5],[11,5]].forEach(([tx,ty])=>{ const g=group(tx+0.5,0,ty+0.5,lv.room); Co(0.12,0.12,5,0xc8a84a,0,0.78,0,g); B(0.06,0.3,0.04,0x8a857a,0,0.72,0.3,g); B(0.2,0.05,0.04,0x8a857a,0,0.88,0.3,g); g.traverse(m=>{ if(m.isMesh) m.userData.keepScale=true; }); });
        if(v.id==='kings') lv.spots.push({x:6.5,z:2.2,r:1.6,label:'Read',who:'The kings’ tombs',action:()=>ENGINE.speak('The kings’ tombs',['Ten tombs of the city’s kings, each lid carved with its king lying in his robes — and every one of them has laid his crown down at the feet of a carved cross.','The last tomb is empty. Its lid was never carved. The city fell before the tenth king died.'])});
        return lv; }}); }); }

    // ═══ what to find in the halls ═══
    world.spots.push({x:(HALLS[0].x0+HALLS[0].x1)/2,z:HALLS[0].z0+2.3,r:1.1,label:'Look',who:'A book on the lectern',action:()=>ENGINE.speak('A book on the lectern',['The one book the scavengers left, because it’s chained to the lectern: a great Bible, its pages warped by years of rain through the open roof.','It has fallen open at Psalm 137. Someone has underlined, in charcoal: “How shall we sing the Lord’s song in a strange land?”',won()?'And beneath, in fresh charcoal, in a child’s hand: “Like this.”':'(The rest of the page is water-stained.)'],null,()=>jw('lectern','In the Hall of Records at Hellgate, the chained Bible fallen open at Psalm 137: “How shall we sing the Lord’s song in a strange land?”',25))});
    world.spots.push({x:HALLS[1].x1-0.9,z:HALLS[1].z0+1.1,r:1.0,label:'Look',who:'The weapon rack',action:()=>ENGINE.speak('The weapon rack',['Three old swords of the city guard, too rusted for even the scavengers to want. A name is scratched by each: Abner. Benaiah. Joab.','Over the rack, painted on the plaster and mostly flaked away: “…not by might, nor by power, but by my spirit, saith the Lord.” — Zechariah 4:6'],null,()=>jw('rack','In the Old Barracks of Hellgate the guard’s last motto, mostly flaked away: “Not by might, nor by power, but by my spirit.” (Zechariah 4:6)',25))});

    mergeStatic(SG);
    const W=ROOFWALK.attach(world,{box:[628,40,690,96],SURF,RAMP,OBU,OBG,LAD,key:'atHg',ladWho:'The tower ladder'});
    let was=null, decN=-1;
    world.anim.push((t,dt)=>{ dt=Math.min(0.1,dt||0.016); if(Math.abs(P.x-658)>70||Math.abs(P.z-70)>70) return; const w=won(); if(w!==was||DEC.length!==decN){ was=w; decN=DEC.length; setState(w); MKT.label=w?'Buy a healing draught · 8g':'Buy a healing draught · 15g'; } const tt=performance.now()/1000; ANIM.forEach(f=>f(dt,tt)); });
    world.hellgate={get up(){ return W.up; },set up(v){ W.up=v; },SURF,RAMP,OBG,OBU,LAD,FOLK,CAMPS,HALLS,VAULTS,BASTIONS,setState,DARK,LIGHT}; }
  return {attach,decor};
})();
