// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  ROOFWALK (V371) — walking on things above the ground: Dusthaven's roofs, Ironhold's walls. Taken out of dusthaven.js so a
//  town hands over its own lists and gets the knight up there:
//   SURF  [{x0,z0,x1,z1,h}]                      floors (roofs, tower tops, the keep's top)
//   RAMP  [{a,b,w,ya,yb,L,dx,dz,sag,ground?}]   walks that slope — stairs, bridges, wall-walks; `ground` = it starts in the street
//   OBU   [{x0,z0,x1,z1,y0,y1}]                 walls up there (an upper storey, a turret, a merlon block)
//   OBG   [{x0,z0,x1,z1}]                       walls on the ground (the townsfolk walk round them too)
//   LAD   [{x,z,nx,nz,lo,hi,loUp}]              ladders (foot/top/line are worked out here)
//  ROOFWALK.attach(world,{box,SURF,RAMP,OBU,OBG,LAD,key,ladWho}) wraps world.ground / canMove / onEnter, adds the ladder
//  spots and returns {surf,go,get up}. GAME.S[key] / [key+'Y'] keep you up there across a save.
// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const ROOFWALK=(function(){
  const inR=(r,x,z,m)=>x>=r.x0+m&&x<=r.x1-m&&z>=r.z0+m&&z<=r.z1-m;
  const prep=r=>{ r.dx=r.b[0]-r.a[0]; r.dz=r.b[1]-r.a[1]; r.L=Math.hypot(r.dx,r.dz)||0.001; if(r.sag===undefined) r.sag=0; return r; };
  const rY=(r,u)=>r.ya+(r.yb-r.ya)*u-r.sag*Math.sin(Math.PI*u);
  const onR=(r,x,z,m)=>{ const u=((x-r.a[0])*r.dx+(z-r.a[1])*r.dz)/(r.L*r.L); if(u<-0.02||u>1.02) return -1; const px=r.a[0]+r.dx*u, pz=r.a[1]+r.dz*u; return Math.hypot(x-px,z-pz)<=r.w/2-(m||0)?Math.max(0,Math.min(1,u)):-1; };
  function attach(world,cfg){ const P=ENGINE.P, G0=world.ground, M0=world.canMove, {SURF,RAMP,OBU,OBG,LAD}=cfg, key=cfg.key, box=cfg.box;
    RAMP.forEach(prep); let up=false, climb=null;
    // V373: the world can ask whether the knight is up on something (the engine's 'carried back to shore' and wading look at the tile beneath, not at you)
    (world._aloftF=world._aloftF||[]).push(()=>up||!!climb); world.aloft=()=>world._aloftF.some(f=>f());
    const surf=(x,z,y,md,mb)=>{ let best=null, bd=1e9, wb=null, wd=1e9; for(const s of SURF) if(inR(s,x,z,md||0)){ const e=Math.abs(s.h-y); if(e<bd){ bd=e; best={h:s.h,s}; } }
      for(const r of RAMP){ const u=onR(r,x,z,mb||0); if(u<0) continue; const h=rY(r,u), e=Math.abs(h-y); if(e<bd){ bd=e; best={h,r,u}; } if(e<0.7&&e<wd){ wd=e; wb={h,r,u}; } } return wb||best; };
    LAD.forEach(L=>{ L.foot=L.foot||{x:L.x+L.nx*0.95,z:L.z+L.nz*0.95}; L.top=L.top||{x:L.x-L.nx*0.6,z:L.z-L.nz*0.6}; L.line=L.line||{x:L.x+L.nx*0.4,z:L.z+L.nz*0.4}; });
    const go=(L,goUp)=>{ if(climb||ENGINE.busy) return; if(world.mounted&&world.mounted()){ UI.toast('🐴 Leave your mount below — it won’t climb a ladder.',2000); return; }
      if(ENGINE.K.sheathe) ENGINE.K.sheathe(); const dur=0.45+(L.hi-L.lo)*0.26; P.x=L.line.x; P.z=L.line.z; P.face=Math.atan2(-L.nx,-L.nz);
      climb={L,u:0,dur,up:goUp,y:goUp?L.lo:L.hi}; ENGINE.hold(dur+0.05,'climb'); if(typeof SFX!=='undefined') try{ SFX.play('stairStep'); }catch(e){} };
    LAD.forEach(L=>{ world.spots.push({x:L.foot.x,z:L.foot.z,r:1.0,label:'Climb',who:L.who||cfg.ladWho||'A ladder',hide:()=>!!climb||(L.loUp?!(up&&Math.abs(P.y-L.lo)<0.6):(up||Math.abs(P.y-L.lo)>1.0)),action:()=>go(L,true)});
      world.spots.push({x:L.top.x,z:L.top.z,r:0.9,label:'Climb down',who:'The ladder',hide:()=>!!climb||!up||Math.abs(P.y-L.hi)>0.6,action:()=>go(L,false)}); });
    // V379: a ground-flag ramp, or a level surface marked step (a terrace, a porch), can be stepped on and off wherever the ground beside it is near its height
    const gr=q=>!!(q&&((q.r&&q.r.ground)||(q.s&&q.s.step))), lim=q=>q&&q.s&&q.s.step?(+q.s.step||0.6):0.7;
    const hitG=(x,z,m)=>{ for(const o of OBG) if(x>o.x0-(m||0)&&x<o.x1+(m||0)&&z>o.z0-(m||0)&&z<o.z1+(m||0)) return true; return false; };
    const blockedUp=(x,z,y)=>{ for(const o of OBU) if(x>o.x0-0.2&&x<o.x1+0.2&&z>o.z0-0.2&&z<o.z1+0.2&&o.y0<=y+0.45&&o.y1>y+0.45) return true; return false; };
    const inBox=(x,z)=>x>=box[0]&&x<=box[2]&&z>=box[1]&&z<=box[3];
    world.ground=(x,z)=>{ if(!inBox(x,z)) return G0(x,z); const dP=Math.hypot(x-P.x,z-P.z); if(climb&&dP<0.8) return climb.y; const me=x===P.x&&z===P.z;
      if(up){ if(me){ const s=surf(x,z,P.y); if(s&&Math.abs(s.h-P.y)<1.5) return s.h; if(!climb){ const g=G0(x,z); if(Math.abs(g-P.y)<0.9) up=false; return g; } }
        else if(dP<1.6){ const s=surf(x,z,P.y); if(s&&Math.abs(s.h-P.y)<0.8) return s.h; } return G0(x,z); }
      if(me){ const s=surf(x,z,P.y,0,0); if(s&&gr(s)&&Math.abs(s.h-P.y)<lim(s)+0.2){ up=true; return s.h; } }
      return G0(x,z); };
    // a step that crosses a wall (traced along its length, so a thin wall between two tile centres still counts)
    const segHit=(fx,fz,tx,tz)=>{ if(hitG(fx,fz,0.05)) return false; const d=Math.hypot(tx-fx,tz-fz), n=Math.max(1,Math.ceil(d/0.12)); for(let i=1;i<=n;i++){ const x=fx+(tx-fx)*i/n, z=fz+(tz-fz)*i/n; if(hitG(x,z,0.12)) return true; } return false; };
    world.canMove=(fx,fz,tx,tz)=>{ if(!inBox(tx,tz)&&!inBox(fx,fz)) return M0(fx,fz,tx,tz);
      // the townsfolk (and anyone who isn't the knight) go by the ground, whatever the knight is doing up above, and walk round the walls
      if(!(fx===P.x&&fz===P.z)){ if(segHit(fx,fz,tx,tz)) return false; return M0(fx,fz,tx,tz); }
      if(climb) return false;
      if(up){ const s=surf(tx,tz,P.y,0.22,0.18); if(!s||Math.abs(s.h-P.y)>0.75){ const q=surf(fx,fz,P.y,0,0); return !!(q&&gr(q)&&Math.abs(G0(tx,tz)-q.h)<lim(q)&&!hitG(tx,tz)); }
        if(s.r) return true; if(blockedUp(tx,tz,P.y)&&!blockedUp(fx,fz,P.y)) return false; return true; }
      { const q=surf(tx,tz,G0(fx,fz),0,0.18)||surf(tx,tz,G0(fx,fz),-0.24,0); if(q&&gr(q)&&Math.abs(q.h-G0(fx,fz))<lim(q)) return true; }
      if((hitG(tx,tz,0.18)&&!hitG(fx,fz,0.18))||segHit(fx,fz,tx,tz)) return false;
      return M0(fx,fz,tx,tz); };
    const OE=world.onEnter; world.onEnter=sp=>{ climb=null; const S0=GAME.S; up=false;
      if(sp&&S0&&S0[key]&&inBox(sp.x,sp.z)){ const s=surf(sp.x,sp.z,S0[key+'Y']||0); if(s){ up=true; P.y=s.h; } }
      if(OE) OE(sp); if(up){ P.y=world.ground(P.x,P.z); } };
    world.anim.push((t,dt)=>{ dt=dt||0.016; const S0=GAME.S;
      if(climb){ const c=climb, L=c.L; c.u=Math.min(1,c.u+dt/c.dur); c.y=c.up?L.lo+(L.hi-L.lo)*c.u:L.hi+(L.lo-L.hi)*c.u; P.x=L.line.x; P.z=L.line.z;
        if(c.u>=1){ climb=null; if(c.up){ up=true; P.x=L.top.x; P.z=L.top.z; P.y=L.hi; } else { up=L.loUp; P.x=L.foot.x; P.z=L.foot.z; P.y=L.lo; } P.face=Math.atan2(c.up?-L.nx:L.nx,c.up?-L.nz:L.nz); } }
      if(up&&!climb&&P.y<G0(P.x,P.z)-0.5) up=false;
      if(S0&&inBox(P.x,P.z)){ S0[key]=up; if(up) S0[key+'Y']=P.y; } else if(S0&&S0[key]&&!inBox(P.x,P.z)) S0[key]=false; });
    const CM=world.canMove; return {get up(){ return up; },set up(v){ up=!!v; },surf,go,hitG,cm:CM}; }
  return {attach,rY,onR,prep};
})();
