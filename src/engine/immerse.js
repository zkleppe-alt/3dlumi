// ════════════════════════════════════════════════════════════════
//  IMMERSE (V366) — the knight in the world, and the world on him:
//   · his GAZE: he turns his head to what's worth a look — a demon that has seen him, a villager near, a deer or a fox, a
//     sign, a chest — and back to the road when there's nothing (knight.js springs K.lookYaw / K.lookPitch)
//   · FOOTPRINTS in sand and snow, fading over half a minute
//   · WET: rain, wading and swimming soak him; drops fall from him for a while after, and he dries
//   · BREATH in the cold: a pale puff every few breaths on the snow, high in the mountains, and in Tabor before the thaw
//   · RUMBLE (a controller): a blow landed, a blow taken, a shield ringing, a fish biting, a chest, a level gained
//  Nothing to set up: IMMERSE runs itself once the world is there. ☰ → System → Controls has the rumble switch.
// ════════════════════════════════════════════════════════════════
const IMMERSE=(function(){
  const E=()=>typeof ENGINE!=='undefined'?ENGINE:null;
  // ── the gaze ──
  let gT=0, tgt=null;
  const wrap=a=>{ while(a>Math.PI) a-=Math.PI*2; while(a<-Math.PI) a+=Math.PI*2; return a; };
  function pick(L,P){ let best=null, bs=-1e9; const add=(x,y,z,w,r)=>{ const dx=x-P.x, dz=z-P.z, d=Math.hypot(dx,dz); if(d<0.8||d>(r||9)) return; const rel=wrap(Math.atan2(dx,dz)-P.face); if(Math.abs(rel)>1.9) return;
      const sc=w-d*0.35-Math.abs(rel)*0.6+(tgt&&tgt.x===x&&tgt.z===z?1.2:0); if(sc>bs){ bs=sc; best={x,y,z}; } };
    const c=L.combat; if(c&&c.foes) for(const d of c.foes) if(d.alive&&(d.alert||d.boss)) add(d.x,(d.y||L.ground(d.x,d.z))+1.2,d.z,9,14);
    if(L.folk) for(const f of L.folk){ if(f.g&&f.g.visible===false) continue; add(f.x,(f.y||0)+1.55,f.z,4,7); }
    const wl=L.woodlife; if(wl&&wl.beasts) for(const b of wl.beasts) add(b.x,(b.y||L.ground(b.x,b.z))+0.5,b.z,5,12);
    if(L.spots) for(const s of L.spots){ if(s.hide&&s.hide()) continue; if(/chest|Open|Read/i.test(s.label||'')) add(s.x,L.ground(s.x,s.z)+0.9,s.z,2.5,5); }
    return best; }
  function gaze(L,P,K,dt){ gT-=dt; if(gT<=0){ gT=0.35; tgt=pick(L,P); }
    if(!tgt||K.guarding||K.climbing||K.swimming){ K.lookYaw=0; K.lookPitch=0; return; }
    const dx=tgt.x-P.x, dz=tgt.z-P.z, d=Math.hypot(dx,dz), rel=wrap(Math.atan2(dx,dz)-P.face);
    K.lookYaw=Math.max(-1.15,Math.min(1.15,rel)); K.lookPitch=Math.max(-0.45,Math.min(0.4,-Math.atan2(tgt.y-(P.y+1.6),d)*0.8)); }
  // ── marks and weather on him: footprints, drops, breath ──
  let fx=null; function fxInit(L){ const sc=L.scene, g=new THREE.Group(); g.name='immerse'; sc.add(g);
    const pm=new THREE.MeshBasicMaterial({color:0x3a2e22,transparent:true,opacity:0.32,depthWrite:false}), pg=new THREE.CircleGeometry(0.1,10); pg.rotateX(-Math.PI/2); pg.scale(0.75,1,1.45);
    const prints=[]; for(let i=0;i<60;i++){ const m=new THREE.Mesh(pg,pm.clone()); m.visible=false; g.add(m); prints.push({m,t:0}); }
    const dm=new THREE.MeshBasicMaterial({color:0xbfe2f2,transparent:true,opacity:0.75}), dg=new THREE.SphereGeometry(0.018,5,4), drops=[]; for(let i=0;i<24;i++){ const m=new THREE.Mesh(dg,dm); m.visible=false; g.add(m); drops.push({m,vy:0,t:0}); }
    const bm=new THREE.SpriteMaterial({color:0xeef4ff,transparent:true,opacity:0,depthWrite:false}), puffs=[]; for(let i=0;i<6;i++){ const s=new THREE.Sprite(bm.clone()); s.visible=false; g.add(s); puffs.push({s,t:0,vx:0,vz:0}); }
    return {L,g,prints,pi:0,drops,di:0,puffs,bi:0,wet:0,breathT:2,lastSf:null}; }
  function print(P,sf){ if(!fx) return; const k=fx.prints[fx.pi++%fx.prints.length], side=(fx.pi%2?1:-1)*0.13, L=fx.L;
    const x=P.x+Math.cos(P.face)*side, z=P.z-Math.sin(P.face)*side; k.m.position.set(x,L.ground(x,z)+0.02,z); k.m.rotation.y=P.face; k.m.material.opacity=sf==='snow'?0.42:0.3; k.m.material.color.setHex(sf==='snow'?0x9aa8b8:0x8a6a44); k.m.visible=true; k.t=30; }
  function marks(L,P,K,dt,S){ if(!fx||fx.L!==L){ if(fx) fx.g.parent&&fx.g.parent.remove(fx.g); fx=fxInit(L); }
    /* a print each stride on sand or snow (its own count, so it works with the sound off too) */
    if(fx.px!==undefined){ const d=Math.hypot(P.x-fx.px,P.z-fx.pz); if(d<1.5&&!K.swimming&&!(L.riding&&L.riding.mounted)){ fx.acc=(fx.acc||0)+d; if(fx.acc>0.55){ fx.acc=0; const sf=typeof SFX!=='undefined'&&SFX.surface?SFX.surface():null; if(sf==='sand'||sf==='snow') print(P,sf); } } } fx.px=P.x; fx.pz=P.z;
    for(const k of fx.prints) if(k.m.visible){ k.t-=dt; if(k.t<=0) k.m.visible=false; else if(k.t<8) k.m.material.opacity*=0.985; }
    // wet: rain, wading, swimming soak him; he dries over half a minute or so
    const wx=L.weather&&L.weather.now, raining=wx&&(wx.kind==='rain'||wx.kind==='storm')&&(wx.amount||0)>0.2&&!/^in:/.test(L.id||''), inWater=K.swimming||(typeof SFX!=='undefined'&&SFX.surface&&SFX.surface()==='water');
    fx.wet=Math.max(0,Math.min(1,fx.wet+(raining?dt*0.08:0)+(inWater?dt*0.6:0)-((!raining&&!inWater)?dt/40:0)));
    if(fx.wet>0.08&&!K.swimming&&Math.random()<fx.wet*dt*14){ const d=fx.drops[fx.di++%fx.drops.length]; d.m.position.set(P.x+(Math.random()-0.5)*0.5,P.y+0.6+Math.random()*0.9,P.z+(Math.random()-0.5)*0.5); d.vy=0; d.t=1.2; d.m.visible=true; }
    for(const d of fx.drops) if(d.m.visible){ d.vy-=9.8*dt; d.m.position.y+=d.vy*dt; d.t-=dt; if(d.t<=0||d.m.position.y<L.ground(d.m.position.x,d.m.position.z)) d.m.visible=false; }
    // breath in the cold
    const id=L.id||'', cold=(id==='pw:tabor'&&!(S.tabor&&S.tabor.thawed))||(L.weather&&L.weather.climate&&L.weather.climate(P.x,P.z)==='snow')||(id==='world'&&P.y>14)||/northreach/.test(id);
    if(cold){ fx.breathT-=dt; if(fx.breathT<=0){ fx.breathT=2.6+Math.random()*1.6; const b=fx.puffs[fx.bi++%fx.puffs.length], hy=P.y+1.62; b.s.position.set(P.x+Math.sin(P.face)*0.28,hy,P.z+Math.cos(P.face)*0.28); b.vx=Math.sin(P.face)*0.35; b.vz=Math.cos(P.face)*0.35; b.t=1.6; b.s.visible=true; } }
    for(const b of fx.puffs) if(b.s.visible){ b.t-=dt; const u=1-b.t/1.6; b.s.position.x+=b.vx*dt; b.s.position.z+=b.vz*dt; b.s.position.y+=0.18*dt; const sz=0.12+u*0.5; b.s.scale.set(sz,sz*0.8,1); b.s.material.opacity=0.38*Math.sin(Math.PI*Math.min(1,u*1.2)); if(b.t<=0) b.s.visible=false; } }
  // ── rumble on what happens (the sound of it tells us) ──
  const RUM={hit:[0.25,0.35,90],crit:[0.45,0.5,140],hurt:[0.6,0.4,180],block:[0.2,0.5,110],parry:[0.35,0.7,160],bite:[0.5,0.2,220],catch:[0.2,0.4,200],chestOpen:[0.15,0.3,260],levelUp:[0.2,0.35,400],knock:[0.7,0.5,300],door:[0.08,0.1,60]};
  function hookRumble(){ if(typeof SFX==='undefined'||SFX._rum) return; SFX._rum=true; const p0=SFX.play; SFX.play=function(n,...a){ const r=RUM[n==='hit'&&a[0]?'crit':n]; if(r&&typeof PAD!=='undefined'&&PAD.rumble) PAD.rumble(r[0],r[1],r[2]); return p0.call(this,n,...a); }; }
  // ════ V367: DISCOVERY — the first time you come into a place, its name in a painted card and a few notes of harp ════
  const SUB={Hearthvale:'The Shepherd’s Village',Ironhold:'Town of the Forge',Saltmere:'Harbour of the Western Sea',Thornwood:'The Village in the Deep Wood',Dusthaven:'Oasis of the Caravans',
    Crystalpeak:'Hold of the High Snows',Ashfield:'Town of the Embers',Stormgate:'The King’s City',Shadowmere:'Town on the Dark Water',Hellgate:'Ruins of the Old Kingdom',Homestead:'Your Father’s Land'};
  let card=null, zT=0, zLast=null;
  const clean=z=>String(z||'').replace(/^[^A-Za-z’'“]+/,'').split(/ · | — /)[0].trim();
  function cardEl(){ if(card) return card; const st=document.createElement('style'); st.textContent=`#dcard{position:fixed;left:50%;top:24%;transform:translateX(-50%);text-align:center;pointer-events:none;z-index:30;opacity:0;transition:opacity 1.6s ease;color:#fff6e0;text-shadow:0 2px 14px rgba(0,0,0,.7),0 0 2px rgba(0,0,0,.9)}
    #dcard .n{font:600 46px/1.1 'Cormorant Garamond',Georgia,serif;letter-spacing:.06em}#dcard .s{font:italic 400 20px/1.4 'Cormorant Garamond',Georgia,serif;opacity:.92;margin-top:6px}#dcard .r{width:0;height:1px;margin:12px auto 0;background:linear-gradient(90deg,transparent,#e8c766,transparent);transition:width 2.2s ease}#dcard.on .r{width:280px}
    @media (max-width:700px){#dcard .n{font-size:32px}#dcard .s{font-size:15px}}
    body.calm .plate,body.calm #minimap,body.calm #menuBtn,body.calm #help,body.calm.nt #swing,body.calm.nt #acts,body.calm.nt #look,body.calm.nt #stick{opacity:0!important;pointer-events:none}
    .plate,#minimap,#menuBtn,#help,#swing,#acts,#look,#stick{transition:opacity .9s ease}`;
    document.head.appendChild(st); card=document.createElement('div'); card.id='dcard'; card.innerHTML='<div class="n"></div><div class="s"></div><div class="r"></div>'; document.body.appendChild(card); return card; }
  function harp(){ if(typeof AUDIO2D==='undefined') return; const AU=AUDIO2D; if(!AU.audio.sfxOn||!AU.A()) return; [392,494,587,784,988,1175].forEach((f,i)=>{ AU.tone(null,{type:'triangle',f0:f,f1:f,dur:2.2,gain:0.045,delay:i*0.13,attack:0.004}); AU.tone(null,{type:'sine',f0:f*2,f1:f*2,dur:1.2,gain:0.012,delay:i*0.13}); });
    [196,294].forEach(f=>AU.tone(null,{type:'sine',f0:f,f1:f,dur:3.4,gain:0.03,attack:0.5})); }
  function discover(L,P,S){ if(!(L.id==='world'||/^pw:/.test(L.id))) return; const now=performance.now(); if(now<zT) return; zT=now+500;
    const n=clean(L.zone?L.zone(P):''); if(!n||n===zLast) return; zLast=n; const F=S.found||(S.found=[]); if(F.indexOf(n)>=0) return;
    const c=L.combat, danger=c&&c.foes&&c.foes.some(d=>d.alive&&d.alert); if(danger){ zLast=null; return; }
    F.push(n); if(GAME.save) GAME.save(); const el=cardEl(); el.querySelector('.n').textContent=n; el.querySelector('.s').textContent=SUB[n]||(/^pw:/.test(L.id)?'Beyond the portal':''); el.classList.add('on'); el.style.opacity=1; harp();
    clearTimeout(el._t); el._t=setTimeout(()=>{ el.style.opacity=0; el.classList.remove('on'); },4800); }
  // ════ V367: LOOKOUTS — high places to sit a while: the camera eases out over the view, and the day turns to evening (or night to dawn) ════
  let look=null, LK=null;
  function lookouts(L){ if(L.id!=='world'||L._lookouts) return; L._lookouts=true; const out=[];
    const lm=L.lmarks; if(lm&&lm.towers) lm.towers.forEach(T=>{ if(T.y0===undefined) return; out.push({x:T.x,z:T.z,y:T.y0+7.0,face:(T.a0||0)+Math.PI,name:T.name,view:T.view,r:1.3}); });
    const tt=L.treetops; if(tt&&tt.decks) tt.decks.forEach(d=>{ if(!d.upper) return; out.push({x:d.c[0],z:d.c[1]-d.tree[2]-1.0,y:d.top,face:Math.PI,name:d.name,view:'Above the roofs of the wood, the canopy runs on and on — green over green, and the lanterns of the village below like stars that came down to rest.',r:1.0}); });
    if(typeof WORLD_DATA!=='undefined'&&WORLD_DATA.capital){ out.push({x:490.5,z:658.5,y:null,face:Math.PI,name:'Stormgate’s north wall',view:'The King’s city at your feet: the castle on its hill, the roofs and lanes running down to the harbour, the sea beyond.',r:1.2}); }
    out.forEach(o=>{ L.spots.push({x:o.x,z:o.z,r:o.r,label:'Look out',who:o.name,hide:()=>{ const P=ENGINE.P; return look||(o.y!==null&&Math.abs(P.y-o.y)>1.2)||(o.y===null&&P.y<(L.floorAt||L.ground)(P.x,P.z)+3); },action:()=>sitLook(L,o)}); }); LK=out; }
  function sitLook(L,o){ const P=ENGINE.P, S=GAME.S; if(look) return; P.face=o.face; if(ENGINE.K.sheathe) ENGINE.K.sheathe(); ENGINE.hold(13,'sit');
    const f0=S.dayFrac||0, day=f0>0.27&&f0<0.72, f1=day?0.765:(f0>=0.72?1.27:0.27), cam=ENGINE.cam; look={t:0,at:performance.now(),dur:12.5,o,f0,f1,a0:P.face+Math.PI,c0:cam.position.clone()};
    setTimeout(()=>{ ENGINE.speak(o.name,[o.view||'You sit a while and look out over the realm.','“The heavens declare the glory of God; and the firmament sheweth his handywork.” — Psalm 19:1']); },12600); }
  function lookTick(dt){ if(!look) return; const P=ENGINE.P, S=GAME.S; look.t=(performance.now()-look.at)/1000; const u=Math.min(1,look.t/look.dur), e=u*u*(3-2*u);
    S.dayFrac=((look.f0+(look.f1-look.f0)*Math.min(1,u*1.1))%1+1)%1;
    const a=P.face+Math.PI+(-0.5+e*1.3), r=2.6+e*5.5, h=1.6+e*3.2, fx=Math.sin(P.face), fz=Math.cos(P.face);
    window.__view={p:[P.x+Math.sin(a)*r,P.y+h,P.z+Math.cos(a)*r],l:[P.x+fx*(6+e*30),P.y+1.2-e*2.5,P.z+fz*(6+e*30)]};
    if(u>=1){ window.__view=null; S.hp=S.maxHp; if(ENGINE.hud) ENGINE.hud(); look=null; } }
  // ════ V367: THE IMMERSIVE SCREEN (☰ → System → Display): the plate, the map and the buttons fade while you walk in peace ════
  let still=0, calmOn=false;
  function calm(L,P,S,dt){ const want=typeof SETTINGS!=='undefined'&&SETTINGS.calm; if(!want){ if(calmOn){ document.body.classList.remove('calm'); calmOn=false; } return; }
    const mv=fx&&fx.px!==undefined?Math.hypot(P.x-(calm.px||P.x),P.z-(calm.pz||P.z)):0; calm.px=P.x; calm.pz=P.z; still=mv>0.004?0:still+dt;
    const c=L.combat, danger=c&&c.foes&&c.foes.some(d=>d.alive&&(d.alert||d.boss)&&Math.hypot(d.x-P.x,d.z-P.z)<16), hurt=S.hp<S.maxHp*0.6, busy=(typeof MENU!=='undefined'&&MENU.open)||!!look;
    const hide=!danger&&!hurt&&!busy&&still<1.6&&(L.id==='world'||/^pw:/.test(L.id));
    if(hide!==calmOn){ calmOn=hide; document.body.classList.toggle('calm',hide); document.body.classList.toggle('nt',!matchMedia('(pointer: coarse)').matches); } }
  // ════ V367b: IDLE MOMENTS — stand still a while in peace and he isn't a statue: he stretches; at night he looks up at the stars;
  //   by a stream or a pond he kneels and drinks ════
  let idleT=0, idleCool=8;
  function idle(L,P,K,dt,S){ const mv=Math.hypot(ENGINE.moveInput().x||0,ENGINE.moveInput().z||0); if(mv>0.05||ENGINE.holdMode||K.guarding||K.swimming||K.climbing||look||(typeof LYRE!=='undefined'&&LYRE.on)||(L.riding&&L.riding.mounted)||!(L.id==='world'||/^pw:/.test(L.id))){ idleT=0; return; }
    const c=L.combat; if(c&&c.foes&&c.foes.some(d=>d.alive&&d.alert)){ idleT=0; return; } idleT+=dt; if(idleT<idleCool) return; idleT=0; idleCool=14+Math.random()*16;
    let night=0; try{ night=DAYNIGHT.state().night||0; }catch(e){}
    let wx=null; if(L.T){ const tx=Math.floor(P.x), tz=Math.floor(P.z); for(let dz=-2;dz<=2&&!wx;dz++) for(let dx=-2;dx<=2;dx++){ const t=L.T(tx+dx,tz+dz), k=L.waterKind?L.waterKind(tx+dx,tz+dz):0; if((t===20||t===21||t===3)&&(k===2||k===3||k===4)){ wx=[tx+dx+0.5,tz+dz+0.5]; break; } } }
    if(wx&&Math.random()<0.7){ P.face=Math.atan2(wx[0]-P.x,wx[1]-P.z); ENGINE.hold(2.6,'kneel'); setTimeout(()=>{ try{ if(typeof SFX!=='undefined') SFX.play('splash'); }catch(e){} },900); UI.toast('💧 You kneel and drink. The water is cold and clean.',1800); return; }
    K._ip=night>0.6||K._st!=='sheathed'?{n:'sky',dur:4.5,t:0}:{n:'stretch',dur:3.6,t:0}; }
  // ── each frame ──
  let last=performance.now();
  function frame(){ requestAnimationFrame(frame); const now=performance.now(), dt=Math.min(0.1,(now-last)/1000); last=now;
    try{ const En=E(); if(!En||!En.level||typeof GAME==='undefined'||!GAME.S) return; hookRumble(); const L=En.level, P=En.P, K=En.K; if(!P||!K) return;
      if(L.custom||window.TITLE_UP){ K.lookYaw=0; K.lookPitch=0; return; }
      gaze(L,P,K,dt); marks(L,P,K,dt,GAME.S); discover(L,P,GAME.S); lookouts(L); lookTick(dt); calm(L,P,GAME.S,dt); const rdt=Math.min(1,(now-(frame._rt||now))/1000); frame._rt=now; idle(L,P,K,rdt,GAME.S); }catch(e){ if(!frame._e){ frame._e=1; console.warn('immerse',e); } } }
  requestAnimationFrame(frame);
  return { get wet(){ return fx?fx.wet:0; }, print, get lookouts(){ return LK; }, sitLook:o=>{ const L=ENGINE.level; sitLook(L,o); } };
})();
