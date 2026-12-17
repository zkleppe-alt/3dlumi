// ════════════════════════════════════════════════════════════════
//  STORMGATE HARBOUR (V392) — in the realm, before the capital's Harbour Gate (its main gate since V392): a broad stone quay,
//  a long pier with a T-head, and the King's warships moored along it, built to the folk's own scale. Walk up a gangplank
//  onto a deck, climb to the quarterdeck, and talk to the captain, the bosun, the marines and the ship's boy.
//  SGDOCK.patch(WD, capOn) — before buildWorld: the quay and pier tiles, deep water under the hulls, the old painted ships
//    cleared, the pier's lamps, bollards, crates and cranes; with the capital on its own map, the little west gate walled up
//  SGDOCK.attach(world)    — after: the ships (ROOFWALK decks, gangplanks, rails, masts), their crews, the harbour folk
// ════════════════════════════════════════════════════════════════
const SGDOCK=(function(){
  const QUAY=[492,710,534,713], PIER=[508,714,512,741], THEAD=[496,738,526,741];
  // each ship: stern at (x,z) on its centre line, its bow toward dir; L long, B in the beam, its deck Y above the water
  const SHIPS=[
    {name:'the Seraph',x:505.55,z:715.6,dir:'S',L:16,B:4.0,Y:1.0,flag:true,plank:{lz:8.2,side:1,len:2.6},
     crew:[['knight',0,1.6,'Captain Hale of the Seraph',['The Seraph — flagship of His Majesty’s fleet. Welcome aboard, knight.','We sail for the isles at the turn of the tide. The sea is wide, but the Lord who made it is wider.'],1],
       ['fisher',-1.0,6.5,'The bosun',['Mind the lines! Every rope on this ship has a name and a job, same as every man.'],0],
       ['royalguard',1.2,10.5,'A marine',['Marines of the King’s fleet. We keep the deck and the shore both.'],0],
       ['child',-0.9,12.6,'The ship’s boy',['I climbed to the top of the mainmast yesterday! You can see Mistral from up there. Nearly.'],0],
       ['peasant',0.9,4.6,'A sailor',['Fair winds and following seas, sir.','We sing the psalms at the evening watch. “They that go down to the sea in ships… these see the works of the LORD.”'],0]]},
    {name:'the Gull',x:515.25,z:716.2,dir:'S',L:14,B:3.6,Y:0.95,plank:{lz:7.0,side:-1,len:2.4},
     crew:[['soldier',0,1.4,'Captain Mara of the Gull',['The Gull is the swiftest in the fleet. She carries the King’s letters up and down the coast.'],1],
       ['fisher',1.0,6.0,'A sailor',['Saltmere to Shadowmere and back in three days, with a good wind.'],0],
       ['peasantF',-0.8,9.4,'The ship’s cook',['Fish stew again tonight. The men complain, and then they ask for seconds.'],0]]},
    {name:'the Constance',x:500.2,z:744.3,dir:'E',L:14,B:3.6,Y:0.95,plank:{lz:7.4,side:1,len:2.5},
     crew:[['soldier',0,1.4,'Captain Ives of the Constance',['The Constance keeps the southern watch. Pirates think twice when they see her sails.'],1],
       ['royalguard',0.9,7.2,'A marine',['Steady deck under your feet? You have sea legs, knight.'],0],
       ['pilgrim',-0.9,10.0,'The chaplain',['I sail with the fleet to pray with the men. Out there, everyone prays — even the ones who say they don’t.'],0]]}];
  const ROT={S:0,E:Math.PI/2,N:Math.PI,W:-Math.PI/2};
  const tf=(s,lx,lz)=>{ const t=ROT[s.dir], c=Math.cos(t), n=Math.sin(t); return [s.x+lx*c+lz*n, s.z-lx*n+lz*c]; };
  const rect=(s,x0,z0,x1,z1)=>{ const a=tf(s,x0,z0), b=tf(s,x1,z1); return {x0:Math.min(a[0],b[0]),z0:Math.min(a[1],b[1]),x1:Math.max(a[0],b[0]),z1:Math.max(a[1],b[1])}; };

  function patch(WD,capOn){ if(!WD||!WD.raw) return; const W=WD.W, H=WD.H, N=W*H, bin=atob(WD.raw), A=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) A[i]=bin.charCodeAt(i);
    const put=(x,y,t,e,walk)=>{ if(x<0||y<0||x>=W||y>=H) return; const k=y*W+x; A[k]=t; A[N+k]=(e&15)|((walk?1:0)<<4); };
    const fill=(r,t,e,walk)=>{ for(let y=r[1];y<=r[3];y++) for(let x=r[0];x<=r[2];x++) put(x,y,t,e,walk); };
    // the old painted ships off the harbour stair go: the new ones are real
    for(let y=705;y<730;y++) for(let x=465;x<540;x++){ const t=A[y*W+x]; if(t>=36&&t<=38) put(x,y,3,0,false); }
    // open water east of the old jetties, the quay, the pier and its head
    for(let y=714;y<=760;y++) for(let x=492;x<=534;x++) put(x,y,3,0,false);
    fill(QUAY,6,0,true); fill(PIER,6,0,true); fill(THEAD,6,0,true);
    // the pier's furniture
    const dec=(x,y,kind)=>{ WD.decor.push({x,y,kind,w:1}); A[N+y*W+x]&=15; };
    for(let y=716;y<=736;y+=5){ dec(PIER[0],y,'lantern'); dec(PIER[2],y,'lantern'); }
    [[496,739],[526,739],[504,739],[518,739]].forEach(([x,y])=>dec(x,y,'lantern'));
    [[509,720],[511,728],[509,733],[500,740],[522,740]].forEach(([x,y])=>{ WD.decor.push({x,y,kind:'cap_bollard',w:1}); });
    [[494,711,'crate'],[495,711,'barrel'],[494,712,'crate'],[530,711,'barrel'],[531,711,'crate'],[531,712,'barrel'],[512,738,'crate'],[513,738,'crate']].forEach(([x,y,k])=>dec(x,y,k));
    [[497,712],[527,712]].forEach(([x,y])=>dec(x,y,'cap_crane'));
    [[506,711],[514,711]].forEach(([x,y])=>dec(x,y,'banner2'));
    WD.signs=WD.signs||{}; WD.signs['510,711']='STORMGATE HARBOUR\nHome of His Majesty’s Fleet.\nGo aboard and meet the crews.'; put(510,711,16,0,false);
    // with Stormgate on its own map, the Harbour Gate is the way in: the little west gate is walled up
    if(capOn){ put(458,693,5,1,false); put(458,694,5,1,false); }
    let s=''; const CH=0x8000; for(let i=0;i<A.length;i+=CH) s+=String.fromCharCode.apply(null,A.subarray(i,i+CH)); WD.raw=btoa(s); }

  function attach(world){ if(!world||world.id!=='world'||typeof ROOFWALK==='undefined') return null;
    const scene=world.scene, G=world.ground, SURF=[], RAMP=[], OBU=[], OBG=[], LAD=[], folk=[];
    const M={}, mat=c=>M[c]||(M[c]=new THREE.MeshLambertMaterial({color:c}));
    const WOOD=0x5a3a22, WOODL=0x7a5232, DECK=0xb08a5a, ROYAL=0x2c4c9e, GOLD=0xe8c766, SAIL=0xf2ecdc, ROPE=0x8a7a5a, IRON=0x2e2e34;
    SHIPS.forEach(s=>{ const g=new THREE.Group(); g.position.set(s.x,0,s.z); g.rotation.y=ROT[s.dir]; scene.add(g); const L=s.L, B=s.B, Y=s.Y, h=B/2;
      const box=(w,hh,d,c,x,y,z,ry)=>{ const m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),mat(c)); m.position.set(x,y,z); if(ry) m.rotation.y=ry; m.castShadow=true; m.receiveShadow=true; g.add(m); return m; };
      const cyl=(r1,r2,hh,c,x,y,z)=>{ const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,hh,8),mat(c)); m.position.set(x,y,z); m.castShadow=true; g.add(m); return m; };
      // the hull: full beam aft and amidships, narrowing to the bow; a blue strake and a gold line along it
      const QD=3.5, bowAt=L-3.6, segs=[[0,bowAt,B]]; for(let i=0;i<4;i++){ const z0=bowAt+i*0.9, w=B*(1-(i+1)*0.21); segs.push([z0,z0+0.9,w]); }
      segs.forEach(([z0,z1,w])=>{ const zc=(z0+z1)/2, d=z1-z0+0.02; box(w,Y+0.7,d,WOOD,0,(Y-0.7)/2,zc); box(w+0.04,0.18,d,ROYAL,0,Y-0.42,zc); box(w+0.05,0.04,d,GOLD,0,Y-0.3,zc);
        [-1,1].forEach(sd=>box(0.12,0.4,d,WOODL,sd*(w/2-0.06),Y+0.16,zc)); });
      // V402: the deck as boards, a hair above the hull's top (the old deck slab sat exactly on it, and flickered)
      segs.forEach(([z0,z1,w],i)=>deckBoards(g,0,(z0+z1)/2,z1-z0,w-0.24,Y+0.012,false,{piece:i?0.9:2.6}));
      box(0.12,0.12,2.6,WOODL,0,Y+0.3,L+0.9).rotation.x=-0.25;   // the bowsprit
      box(B,0.4,0.12,WOODL,0,Y+0.16,0.02);                          // the transom rail
      // the quarterdeck: raised, a rail along its front (a gap at the stair), the stern cabin's windows, the wheel and the lanterns
      box(B-0.1,0.55,QD,DECK,0,Y+0.24,QD/2); deckBoards(g,0,QD/2,QD,B-0.2,Y+0.59,false,{piece:1.8});
      [[-h+0.3,-0.55],[0.55,h-0.3]].forEach(([a,b])=>box(b-a,0.35,0.08,WOODL,(a+b)/2,Y+0.78,QD));
      for(let i=0;i<4;i++){ const x=-h+0.6+i*(B-1.2)/3; box(0.34,0.26,0.05,0xf2c66a,x,Y,-0.02); }
      { const w=new THREE.Mesh(new THREE.TorusGeometry(0.22,0.03,6,12),mat(WOODL)); w.position.set(0,Y+1.05,1.2); g.add(w); cyl(0.03,0.03,0.5,WOODL,0,Y+0.8,1.25); }
      [-h+0.25,h-0.25].forEach(x=>{ box(0.16,0.22,0.16,0xffd27a,x,Y+1.1,0.15); cyl(0.02,0.02,0.4,IRON,x,Y+0.85,0.15); });
      // the stair up to the quarterdeck
      for(let i=0;i<4;i++) box(0.9,0.14,0.28,0x9a7448,0,Y+0.07+i*0.14,QD+1.0-i*0.28);
      // the masts, yards and sails (half furled), the rigging, the King's pennant and ensign
      const masts=[[1.9,6.2],[L*0.47,8.4],[L*0.74,7.2]];
      masts.forEach(([mz,mh],k)=>{ const base=k===0?Y+0.55:Y; cyl(0.1,0.13,mh,WOOD,0,base+mh/2,mz); box(0.5,0.12,0.5,WOODL,0,base+mh*0.66,mz);
        [0.42,0.72,0.92].forEach((u,j)=>{ const yy=base+mh*u, yw=(B+0.8)*(1-j*0.22); box(yw,0.08,0.08,WOODL,0,yy,mz); if(k>0||j>0){ const sh=mh*(j===0?0.24:0.18); const sl=box(yw*0.92,sh,0.05,SAIL,0,yy-sh/2-0.06,mz+0.08); sl.rotation.x=0.05; } });
        const tip=base+mh; const P=[]; [-1,1].forEach(sd=>{ P.push(new THREE.Vector3(0,tip-0.2,mz),new THREE.Vector3(sd*(h-0.05),Y+0.35,mz-0.8),new THREE.Vector3(0,tip-0.2,mz),new THREE.Vector3(sd*(h-0.05),Y+0.35,mz+0.8)); });
        g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(P),new THREE.LineBasicMaterial({color:ROPE})));
        if(k===1){ const p=box(0.9,0.22,0.02,ROYAL,0.47,tip+0.15,mz); p.userData.flag=true; } });
      { const st=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,Y+0.3+0.25,L+2.1),new THREE.Vector3(0,Y+8.2,masts[2][0]),new THREE.Vector3(0,Y+7.0,masts[2][0]),new THREE.Vector3(0,Y+8.2,masts[1][0]),new THREE.Vector3(0,Y+8.2,masts[1][0]),new THREE.Vector3(0,Y+0.55+6.0,masts[0][0])]),new THREE.LineBasicMaterial({color:ROPE})); g.add(st); }
      cyl(0.03,0.03,1.6,IRON,0,Y+1.35,-0.15); const en=box(0.02,0.7,1.1,ROYAL,0,Y+1.8,-0.75); en.userData.flag=true; box(0.025,0.14,1.1,GOLD,0,Y+1.8,-0.75);
      // guns along each side, run out through their ports
      for(let i=0;i<4;i++){ const z=QD+1.6+i*(bowAt-QD-2.2)/3; [-1,1].forEach(sd=>{ const c=cyl(0.07,0.09,0.7,IRON,sd*(h+0.05),Y-0.18,z); c.rotation.z=Math.PI/2; box(0.05,0.22,0.3,0x1a1a1e,sd*(h+0.02),Y-0.18,z); }); }
      // her name on the stern
      { const cv=document.createElement('canvas'); cv.width=256; cv.height=48; const x=cv.getContext('2d'); x.fillStyle='#2c4c9e'; x.fillRect(0,0,256,48); x.fillStyle='#e8c766'; x.textAlign='center'; x.font='bold 30px Georgia,serif'; x.fillText(s.name.replace(/^the /,'').toUpperCase(),128,34);
        const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.3),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(cv)})); pl.position.set(0,Y-0.12,-0.03); pl.rotation.y=Math.PI; g.add(pl); }
      // the gangplank, with its rope rails
      const pk=s.plank, edge=h-0.05, px0=pk.side*edge, px1=pk.side*(edge+pk.len); { const mid=(px0+px1)/2, len=Math.abs(px1-px0)+0.3, ang=Math.atan2(Y-0.02,len);
        const p=box(len,0.07,0.85,WOODL,mid,Y/2,pk.lz); p.rotation.z=pk.side>0?-ang:ang; [-0.4,0.4].forEach(o=>{ const r=box(len,0.03,0.03,ROPE,mid,Y/2+0.55,pk.lz+o); r.rotation.z=p.rotation.z; }); }
      shade(g);
      // ── walking it: the decks, the quarterdeck stair, the gangplank; rails and masts stop you ──
      SURF.push(Object.assign(rect(s,-h+0.25,QD-0.15,h-0.25,bowAt+0.2),{h:Y}));
      SURF.push(Object.assign(rect(s,-h*0.55,bowAt,h*0.55,bowAt+2.4),{h:Y}));
      SURF.push(Object.assign(rect(s,-h+0.25,0.25,h-0.25,QD+0.05),{h:Y+0.55}));
      { const r={a:tf(s,0,QD+1.25),b:tf(s,0,QD-0.2),w:0.9,ya:Y,yb:Y+0.55}; ROOFWALK.prep(r); RAMP.push(r); }
      { const a=tf(s,pk.side*(edge+pk.len),pk.lz), b=tf(s,pk.side*(edge-0.45),pk.lz), r={a,b,w:0.8,ya:G(a[0],a[1]),yb:Y,ground:true}; ROOFWALK.prep(r); RAMP.push(r); }
      const ou=(x0,z0,x1,z1,y0,y1)=>OBU.push(Object.assign(rect(s,x0,z0,x1,z1),{y0,y1}));
      // side rails (a gap at the gangplank), the transom, the bow; the quarterdeck's front rail (a gap at its stair)
      [-1,1].forEach(sd=>{ const x0=sd>0?h-0.2:-h, x1=sd>0?h:-h+0.2; if(sd===pk.side){ ou(x0,0,x1,pk.lz-0.5,Y-0.3,Y+1.4); ou(x0,pk.lz+0.5,x1,bowAt+0.1,Y-0.3,Y+1.4); } else ou(x0,0,x1,bowAt+0.1,Y-0.3,Y+1.4);
        ou(sd>0?h*0.55-0.15:-h*0.55,bowAt,sd>0?h*0.55:-h*0.55+0.15,bowAt+2.6,Y-0.3,Y+1.4); });
      ou(-h,-0.05,h,0.2,Y-0.3,Y+1.4); ou(-h,bowAt+2.3,h,bowAt+2.6,Y-0.3,Y+1.4);
      ou(-h,QD-0.12,-0.5,QD+0.05,Y-0.2,Y+1.6); ou(0.5,QD-0.12,h,QD+0.05,Y-0.2,Y+1.6);
      masts.forEach(([mz])=>ou(-0.18,mz-0.18,0.18,mz+0.18,Y-0.3,Y+3));
      OBG.push(rect(s,-h-0.1,-0.1,h+0.1,L+0.2));
      // the crew
      s.crew.forEach(([look,lx,lz,who,lines,qd])=>{ const [x,z]=tf(s,lx,lz); try{ const f=addPerson(world,scene,look,x,z,(qd?Y+0.55:Y)+0.02,who,lines,{rest:ROT[s.dir]+(lx>0?-Math.PI/2:lx<0?Math.PI/2:Math.PI)}); f.still=true; f.idle=true; f.onDeck=qd?Y+0.55:Y; folk.push(f); }catch(e){ console.warn('[sgdock]',e); } });
    });
    // the folk of the quay
    [['soldier',503.5,712.0,'The harbour watch',['Welcome to Stormgate. The Harbour Gate is just there — the main gate of the city.','Go aboard if you like. The captains don’t mind a knight on deck.'],Math.PI],
     ['merchant',521.5,711.5,'The harbourmaster',['Three ships of the line in port today: the Seraph, the Gull and the Constance.','Every cargo that comes into the capital comes past this desk.'],Math.PI],
     ['fisher',510.5,736.5,'A fisherman',['They let us tie up at the end of the pier, between the King’s ships. Fine company!'],0],
     ['peasantF',499.5,711.8,'A sailor’s wife',['My husband sails on the Constance. I come down every evening to see her lights.'],Math.PI]].forEach(([look,x,z,who,lines,r])=>{ try{ const f=addPerson(world,scene,look,x,z,G(x,z)+0.02,who,lines,{rest:r}); f.still=true; folk.push(f); }catch(e){} });
    // the flags stir
    const flags=[]; scene.traverse(o=>{ if(o.userData&&o.userData.flag&&!o.userData._sg){ o.userData._sg=1; flags.push(o); } });
    world.anim.push(t=>{ flags.forEach((f,i)=>{ f.rotation.y=Math.sin(t*2+i)*0.25; }); });
    const RW=ROOFWALK.attach(world,{box:[490,706,536,752],SURF,RAMP,OBU,OBG,LAD,key:'sgDock'});
    return {walk:RW,ships:SHIPS,folk}; }
  return {patch,attach,SHIPS,QUAY,PIER,THEAD};
})();
