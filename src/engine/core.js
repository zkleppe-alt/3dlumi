// ════════════════════════════════════════════════════════════════
//  CORE — one renderer, one knight, many LEVELS, one set of controls.
//
//  A walking level:
//    { id, name, zone(P)→string, scene, spawn:{x,z,face,yaw},
//      ground(x,z)→height, canMove(fx,fz,tx,tz)→bool,
//      folk:[{g,x,z,y,who,lines|next(),rest,action?}], spots:[{x,z,r,label,who,lines|next|action}],
//      anim:[fn(t,dt)], follow(P)?, clamp(v)?, cam:{pitch,dist,min,max}, banner?, onEnter? }
//  A minigame level adds  custom:{ buttons:[{id,label,hold?}], tick(dt,t,input), camera(cam,dt), onEnter? }
//  and the core hands it the stick, the buttons and the camera instead of walking.
//  ENGINE.add(level) · ENGINE.go(id, spawn) · UI.sheet(...) for every panel.
// ════════════════════════════════════════════════════════════════
const $=id=>document.getElementById(id);
// ── panels: shops, the inn, pickers, result cards ──
/* V419: words written for the controller (Ⓑ to dodge, press Ⓐ) name the player's own keys when he plays on a keyboard —
     a tester at a computer was told about phone buttons */
function INPUT_TEXT(t){ if(typeof t!=='string'||!/[ⒶⒷ]/.test(t)) return t; try{ const pad=typeof PAD!=='undefined'&&PAD.connected, tch=document.body.classList.contains('touch'); if(pad||tch||typeof KEYS==='undefined') return t;
      const k=id=>'['+KEYS.keysFor(id).split(' / ')[0]+']'; return t.replace(/Ⓑ to dodge/g,k('dodge')+' to dodge').replace(/Ⓐ/g,k('act')).replace(/Ⓑ/g,k('guard')); }catch(e){ return t; } }
const UI=(function(){
  const el=$('sheet'), title=$('sheetTitle'), body=$('sheetBody'); let onAct=null, onClose=null, hold=0;
  el.addEventListener('click',e=>{ const a=e.target.closest('[data-act]'); if(a&&onAct&&performance.now()>hold){ onAct(a.dataset.act,a); } });
  $('sheetClose').addEventListener('click',()=>close());
  function sheet(o){ title.textContent=o.title||''; body.innerHTML=o.html||''; onAct=o.act||null; onClose=o.close||null; el.hidden=false; el.classList.toggle('wide',!!o.wide); el.classList.toggle('short',!!o.short);
    $('sheetClose').hidden=!!o.noClose; hold=performance.now()+(o.holdMs||0); body.scrollTop=o.keepScroll?body.scrollTop:0; }
  function close(){ if(el.hidden) return; el.hidden=true; const f=onClose; onAct=null; onClose=null; if(f) f(); }
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let tT=0; function toast(msg,ms){ const t=$('toast'); t.textContent=INPUT_TEXT(msg); t.hidden=false; clearTimeout(tT); tT=setTimeout(()=>t.hidden=true,ms||1800); }
  return { sheet, close, esc, toast, get open(){ return !el.hidden; } };
})();

// ── the view: 'classic' (the 2D game's proportions) or 'grand' (people at 0.45×, the world towering over them, the
//    camera low behind the knight). Outdoors only for now; every position, distance and rule stays in tiles. ──
const GRAND_CAM=0.34;
// on foot, his pace suits his size: in the grand view (drawn at 0.45×) he covers a little under half the ground he did, and in close
//  quarters (drawn smaller) a little less — so his legs can carry him at a real run instead of a patter
const FOOT_PACE=(L,ps)=>ps<1?0.47:L.close?0.8:L.actorS?0.78:1;   // Grand: the camera at a third of the Classic distance, close behind the knight
const VIEWMODE=(function(){ let mode='grand'; try{ mode=localStorage.getItem('klk3d_view')||'grand'; }catch(e){} if(/grand/.test(location.hash)) mode='grand';
  const PS={classic:1,grand:0.45};
  return { get mode(){ return mode; }, set(m){ mode=PS[m]?m:'classic'; try{ localStorage.setItem('klk3d_view',mode); }catch(e){} },
    ps(lv){ return lv&&(lv.id==='world'||lv.id==='capital'||lv.id==='hellgate'||/^pw:/.test(lv.id))&&!lv.custom?PS[mode]:1; } }; })();
const CLOSE_S=0.62; const ACTOR_S=lv=>lv&&lv.close?CLOSE_S:(lv&&lv.actorS)||1;   // close quarters and interiors draw the people smaller, so the rooms stand roomy round them
 let lockMix=0; const lockPt={x:0,z:0};   // how small the knight, his pet and the folk are drawn in close quarters (dungeons, the deep wood)
const ERR_TXT="3D graphics (WebGL) aren't available in this browser right now. Fully quit and reopen the browser (a graphics hiccup can switch 3D off until then), check that hardware / graphics acceleration is on in its settings.";
const ENGINE=(function(){
  const cv=$('scene');
  // the renderer: tried first in full, then lighter (no antialias, the low-power GPU) before giving up — a browser that has
  //  had a GPU crash will often still give the lighter one. ?lite (or a lighter start) also halves the pixel ratio and
  //  uses cheaper shadows
  let R=null, lite=/[?&]lite\b/.test(location.search);
  for(const o of (lite?[]:[{antialias:true}]).concat([{antialias:false,powerPreference:'low-power'},{antialias:false,powerPreference:'low-power',precision:'mediump',failIfMajorPerformanceCaveat:false}])){
    try{ R=new THREE.WebGLRenderer(Object.assign({canvas:cv},o)); if(R.getContext()){ if(!o.antialias) lite=true; break; } }catch(e){ R=null; } }
  if(!R){ const m=$('err'); m.textContent=ERR_TXT; m.hidden=false; return null; }
  R.setPixelRatio(Math.min(devicePixelRatio,lite?1:2)); R.shadowMap.enabled=true; R.shadowMap.type=lite?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;

  // if the GPU drops the context mid-game, say so and let three.js restore it rather than freezing on a dead canvas
  cv.addEventListener('webglcontextlost',e=>{ e.preventDefault(); const m=$('err'); m.textContent='The graphics card took a breather — restoring the 3D view…'; m.hidden=false; },false);
  cv.addEventListener('webglcontextrestored',()=>{ const m=$('err'); m.hidden=true; m.textContent=ERR_TXT; },false);
  const cam=new THREE.PerspectiveCamera(55,1,0.1,400);
  const K=buildKnight(); K.traverse(o=>{ if(o.isMesh) o.receiveShadow=true; });
  const P={x:0,z:0,y:0,face:Math.PI};
  const levels={}; let L=null, yaw=0, pitch=0.55, dist=9, lookT=0, kS=1, camPa=0, camYa=0, airLook=0;
  const PMIN=()=>L&&L.interior?0.02:L&&L.custom?0.12:-0.42;   // V113: the look reaches below level — the camera drops toward the ground and tilts up at the sky
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── HUD ──
  const plateH=$('placeName'), zoneEl=$('zone'), talkB=$('talk'), swingB=$('swing'), say=$('say'), sayWho=$('sayWho'), sayText=$('sayText'), sayMore=$('sayMore'), fade=$('fade'), acts=$('acts');
  const REST_POSE=new Set(['sit','fish','lie']);
  let gms=0, shN=0, penT=0; const camF=new THREE.Vector3(), _cP=new THREE.Vector3();   // V409: game time (ms), stopped by menus and conversations
  let snapCam=0, pendGo=null, goT=0; let lastZone='', near=null, convo=null, busy=false, ps=1, presT=0, holdT=0, holdMode=null;
  // V140: THE PACE — on foot he walks (a brisk walk, the stick's push for slower); sprint is a toggle (V / L3 / the 🏃 button),
  //  and crouch is a toggle (X / ✚→ / the 🦶 button): a slow creep, low, that the demons are slower to notice. Either one turns
  //  the other off; mounting, swimming and the rest keep their own pace. Remembered for the session.
  const PACE={ sprint:false, crouch:false,
    mult(Lv){ if(Lv&&(Lv.interior||Lv.close)) return this.crouch?0.45:this.sprint?1:0.66; return this.crouch?0.27:this.sprint?1:0.38; },
    toggle(k){ if(k==='sprint'){ this.sprint=!this.sprint; if(this.sprint) this.crouch=false; } else { this.crouch=!this.crouch; if(this.crouch) this.sprint=false; }
      K.crouch=this.crouch; if(typeof UI!=='undefined') UI.toast(this.crouch?'🦶 Crouching — creeping low':this.sprint?'🏃 Sprinting':(k==='crouch'?'🚶 Standing — walking':'🚶 Walking'),1100); this.paint(); },
    paint(){ const s=document.getElementById('sprintBtn'), c=document.getElementById('crouchBtn'); if(s) s.classList.toggle('on',this.sprint); if(c) c.classList.toggle('on',this.crouch); } };
  function show(){ sayWho.textContent=convo.who; sayText.textContent=convo.lines[convo.i]; sayMore.textContent=convo.i<convo.lines.length-1?'Tap to continue':'Tap to close'; say.hidden=false; }
  function speak(who,lines,f,then){ if(Array.isArray(lines)) lines=lines.map(INPUT_TEXT); convo={who,lines,i:0,f,then}; show(); }
  function act(){
    if(UI.open) return;
    if(convo){ convo.i++; if(convo.i>=convo.lines.length){ const th=convo.then; convo=null; say.hidden=true; if(th) th(); } else show(); return; }
    if(!near||busy) return;
    if(near.f&&GAME.S.livery==='robby'&&!/Robby/.test(near.f.who||'')){ UI.toast('…they will not look at you. Whatever you are wearing, it is not a knight.',1600); return; }
    if(near.f&&ENGINE.talkGate){ const g=ENGINE.talkGate(near.f); if(g){ speak(near.f.who,g.lines,near.f,g.then); return; } }   /* V362: a town that doesn't trust you yet (cities/luminar.js) */
    if(near.action){ near.action(); return; }
    if(near.f&&near.f.action){ near.f.action(near.f); return; }
    // the story's own words for this person or sign, as it stands now (engine/dialogue.js)
    const key=near.f?near.f.key:near.key; if(key&&typeof DIALOGUE!=='undefined'&&!(near.f&&near.f.next)){ if(near.key&&!near.f){ const t=DIALOGUE.sign(key); if(t){ const ls=t.split('\n'); speak(near.who,[ls.slice(1).join('\n').trim()||ls[0]]); return; } }
      else { const d=DIALOGUE.lines(key); if(d){ speak(near.who,RX(near.f,d.lines),near.f); return; } } }
    speak(near.who, RX(near.f,near.lines||near.next()), near.f); }
  const RX=(f,ls)=>typeof REACT!=='undefined'&&f&&f.town&&Array.isArray(ls)?REACT.wrap(f,ls):ls;   /* V287: the townsfolk answer to what the Knight has done (reactions.js) */
  // the time of day by the gold, as the 2D HUD has it: the hour, and the sun, the dusk or the moon
  let clockS=''; function clock(){ const S=GAME.S, f=((S.dayFrac%1)+1)%1, h=Math.floor(f*24), m=Math.floor((f*24-h)*60), ap=h<12?'AM':'PM', hh=((h+11)%12)+1;
    const ic=f>=0.25&&f<0.292?'🌅':f>=0.292&&f<0.833?'☀️':f>=0.833&&f<0.875?'🌇':'🌙', s=ic+' '+hh+':'+String(m).padStart(2,'0')+ap; if(s!==clockS){ clockS=s; const e=$('clockTxt'); if(e) e.textContent=s; } }
  setInterval(()=>{ try{ clock(); }catch(e){} },1000);
  function hud(){ const S=GAME.S; clock(); $('lv').textContent='Lv '+S.level; $('hpTxt').textContent=S.hp+' / '+S.maxHp; $('hpBar').style.width=Math.max(0,Math.min(100,S.hp/S.maxHp*100))+'%'; $('goldTxt').textContent=S.gold+'g'; }
  GAME.on(()=>{ hud(); dressKnight(); });

  // the knight wears his livery and the colours of the gear he has on
  function dressKnight(){ K.dress(GAME.S); }   // livery, its shapes, the gear worn and the weapon in hand (knight.js)

  // ── levels ──
  function add(lv){ levels[lv.id]=lv; if(lv.lazy) return lv; lv.folk=lv.folk||[]; lv.spots=lv.spots||[]; lv.anim=lv.anim||[]; lv.cam=Object.assign({pitch:0.55,dist:9,min:4,max:18},lv.cam||{}); return lv; }
  // ── unstick: the nearest spot (in rings outward) you can walk away from — for a spawn with none given, a surfacing
  //    without the Sea Dragon, or anything else that leaves you penned (☰ System → Unstick me) ──
  const freeN=(lv,x,z)=>{ let n=0; for(let a=0;a<8;a++){ const dx=Math.cos(a*Math.PI/4)*0.35, dz=Math.sin(a*Math.PI/4)*0.35; try{ if(lv.canMove(x,z,x+dx,z+dz)) n++; }catch(e){ return 8; } } return n; }, freeAt=(lv,x,z)=>freeN(lv,x,z)>=3&&standable(lv,x,z), standable=(lv,x,z)=>{ try{ return !!lv.canMove(x,z,x,z); }catch(e){ return true; } };   // standable: the spot itself is clear (no furnishing underfoot)
  function unstick(lv,quiet){ lv=lv||L; if(!lv||lv.custom) return false; if(freeAt(lv,P.x,P.z)&&!blocked(P.x,P.z)) return false; const cx=P.x, cz=P.z;
    for(let r=0.5;r<40;r+=0.5){ const n=Math.max(8,Math.round(r*8)); for(let i=0;i<n;i++){ const a=i/n*Math.PI*2, x=cx+Math.cos(a)*r, z=cz+Math.sin(a)*r; if(freeAt(lv,x,z)&&!blocked(x,z)){ P.x=x; P.z=z; P.y=lv.ground?lv.ground(x,z):0; if(!quiet) UI.toast('🧭 Back on open ground.',1200); return true; } } }
    return false; }
  function get(id){ let lv=levels[id]; if(lv&&lv.lazy){ const lz=lv.lazy, b=lv.lazy(); b.id=id; lv=add(b); if(/^in:/.test(id)) lv._lazy=lz; } return lv; }
  /* V201: a house or shop interior is built when you step in and kept while you might come back — but only the dozen you
     were in most lately: the rest are let go (their geometry and textures freed) and built again from the data if you
     return. Before, every level ever visited stayed in memory, and a long session could exhaust a phone's. */
  const KEEP_ROOMS=12;
  function freeScene(sc){ if(!sc) return; sc.traverse(o=>{ if(o.geometry&&o.geometry.dispose) o.geometry.dispose(); const ms=Array.isArray(o.material)?o.material:o.material?[o.material]:[];
      ms.forEach(m=>{ for(const k in m){ const v=m[k]; if(v&&v.isTexture&&v.dispose) v.dispose(); } if(m.dispose) m.dispose(); }); }); }
  function evict(){ const cur=L&&L.id, ids=Object.keys(levels).filter(k=>levels[k]&&levels[k]._lazy&&k!==cur);
    if(ids.length<=KEEP_ROOMS) return; ids.sort((a,b)=>(levels[a]._used||0)-(levels[b]._used||0));
    ids.slice(0,ids.length-KEEP_ROOMS).forEach(k=>{ const lv=levels[k]; try{ freeScene(lv.scene); }catch(e){} levels[k]={id:k,lazy:lv._lazy}; }); }
  function place(lv,sp){ if(typeof ootLight==='function') ootLight(lv.scene); if(typeof COMBAT!=='undefined') COMBAT.reset(); K.guarding=false; K.alert=false; L=lv;
    /* V403: nothing of the last place comes with you — a hand on a cliff face, or an open-ended sit (the Tarn's rod) */
    CL=null; lv._safe=null; if(holdT>30){ holdT=0; holdMode=null; K.fishBend=0; } if(typeof sp==='function') sp=sp(lv); sp=sp||lv.spawn||{x:0,z:0};
    if(!lv.custom||lv.custom.knight!==false) lv.scene.add(K);
    (lv.spots||[]).forEach(q=>{ q._armed=false; q._t0=0; });   // a door you arrive by won't take you straight back out
    P.x=sp.x; P.z=sp.z; P.face=sp.face!==undefined?sp.face:Math.PI; P.y=lv.ground?lv.ground(P.x,P.z):0; J.on=false; J.h=0; J.v=0;
    if(!lv.custom&&lv.canMove&&!standable(lv,P.x,P.z)) unstick(lv,true);   // arriving on top of a furnishing: step straight off it
    if(!lv.custom&&lv.canMove) setTimeout(()=>{ if(L===lv&&!busy&&(freeN(lv,P.x,P.z)===0||!standable(lv,P.x,P.z))) unstick(lv,true); },700);   // truly penned on arrival (after a mount has had its chance)
    yaw=sp.yaw!==undefined&&!lv.close&&!lv.interior?sp.yaw:P.face+Math.PI; /* in close quarters, always from behind him */ ps=VIEWMODE.ps(lv); pitch=ps<1?Math.min(lv.cam.pitch,0.3):lv.cam.pitch; dist=lv.cam.dist*(ps<1?GRAND_CAM:1); K.scale.setScalar(ps*ACTOR_S(lv)); kS=1; camPa=0; camYa=0; { const fv=lv.interior?66:55; if(cam.fov!==fv){ cam.fov=fv; cam.updateProjectionMatrix(); } }   // indoors, a wider lens: more of the room, less of his back   // in close quarters he's drawn a little smaller, so the walls stand over him
    plateH.textContent=lv.name; lastZone=null; convo=null; say.hidden=true;
    const c=lv.custom; document.body.classList.toggle('mg',!!c); $('hudMg').hidden=!c; talkB.hidden=true; swingB.hidden=!!c; $('stick').hidden=!!(c&&c.noStick); buildButtons(c?c.buttons:[]);
    cam.position.set(P.x+Math.sin(yaw)*dist*Math.cos(pitch),P.y+1+Math.sin(pitch)*dist,P.z+Math.cos(yaw)*dist*Math.cos(pitch)); snapCam=3;   /* V291b: the first frames put the camera straight where it settles (no swoop in from inside a wall)*/
    if(lv.clamp) lv.clamp(cam.position);
    if(PETS3D) PETS3D.place(lv);
    if(lv.onEnter) lv.onEnter(sp);
    if(c&&c.onEnter) c.onEnter(sp);
    if(lv.banner) speak(lv.name,[lv.banner]); }
  let redirect=null;   /* V391: a way into somewhere else (Stormgate, on its own map, takes the old city's doorsteps) */
  const redir=(id,sp)=>{ if(redirect){ try{ const r=redirect(id,sp); if(r) return r; }catch(e){ console.warn('redirect',e); } } return [id,sp]; };
  function go(id,sp){ [id,sp]=redir(id,sp); if(busy){ if(performance.now()-goT>300) pendGo=[id,sp]; return; } const lv=get(id); if(!lv) return; busy=true; goT=performance.now(); pendGo=null;   /* V291b: a door pressed just as you arrive is kept, and taken once the fade is done */ convo=null; say.hidden=true; UI.close(); fade.classList.add('on');
    setTimeout(()=>{ if(L&&L.onLeave) L.onLeave(); place(lv, sp||lv.spawn); lv._used=performance.now(); try{ evict(); }catch(e){} GAME.save(); fade.classList.remove('on'); setTimeout(()=>{ busy=false; const q=pendGo; pendGo=null; if(q&&q[0]!==(L&&L.id)) go(q[0],q[1]); },200); }, calm?10:380); }
  function start(id,sp){ [id,sp]=redir(id,sp); hud(); dressKnight(); const lv=get(id); place(lv, sp||lv.spawn); GAME.started=true; requestAnimationFrame(frame); }

  // ── input: keys, joystick, drag to turn, wheel to zoom, and action buttons ──
  const keys={}, held={}, pressed={}; let mvx=0, mvz=0;
  const keyBtn={ ' ':'A', dodge:'A', e:'A', enter:'A', j:'A', z:'A', shift:'B', k:'B', x:'B' };
  addEventListener('keydown',e=>{ const k=e.key.toLowerCase(); if(e.repeat){ return; } keys[k]=1;
    if(k==='m'||k==='escape'){ if(UI.open) UI.close(); else if(MENU&&!L.custom) MENU.toggle(); return; }
    if(UI.open) return;
    if(L&&L.custom){ const b=keyBtn[k]; if(b){ held[b]=true; pressed[b]=true; e.preventDefault(); } return; }
    if(keyBtn[k]==='B'&&L&&L.combat){ COMBAT.bDown(); e.preventDefault(); return; }
    /* V417: G frees the mouse or takes it back for looking; the browser takes a key press as leave to grab it again */
    if(k==='mlook'){ e.preventDefault(); if(mlock){ wantLock=false; userFree=true; if(document.exitPointerLock) document.exitPointerLock(); UI.toast('🖱 Mouse free — G or a click to look with it again',1800); } else if(lockable()&&cv.requestPointerLock){ wantLock=true; try{ const r=cv.requestPointerLock(); if(r&&r.catch) r.catch(()=>{}); }catch(_){} } return; }
    if(k==='faceview'){ e.preventDefault(); return; }
    if(k==='jump'){ e.preventDefault(); jump(); return; }
    if(k==='sprint'||k==='crouch'){ e.preventDefault(); if(!e.repeat) PACE.toggle(k); return; }
    if(k==='dodge'){ e.preventDefault(); if(L&&L.combat&&!convo&&!busy) COMBAT.dodge(moveDir()); return; }
    if(k===' '){ if(!e.repeat){ strike(); if(L&&L.combat) COMBAT.chargeStart(); } e.preventDefault(); } if(k==='e'||k==='enter') act(); });
  // the way the keys are pushing you, in the world (for a dodge roll that goes where you're heading)
  function moveDir(){ let ix=sv.x+PAD.mx, iz=sv.y+PAD.mz; if(keys.a||keys.arrowleft) ix-=1; if(keys.d||keys.arrowright) ix+=1; if(keys.w||keys.arrowup) iz-=1; if(keys.s||keys.arrowdown) iz+=1; const l=Math.hypot(ix,iz); if(l<0.2) return null;
    const sn=Math.sin(yaw), cs=Math.cos(yaw); return {x:(ix*cs+iz*sn)/l, z:(-ix*sn+iz*cs)/l}; }
  /* V407: let go of everything when the window loses focus (another tab, another app, a system dialog): the key-ups never
     arrive, and he used to walk on, charge or guard until you pressed the key again */
  const letGo=()=>{ for(const k in keys) keys[k]=0; for(const b in held) held[b]=false; K.guarding=false;
    if(typeof COMBAT!=='undefined'){ try{ COMBAT.chargeRelease(); if(COMBAT.pl&&COMBAT.pl.bDown) COMBAT.bUp(); }catch(e){} } };
  addEventListener('blur',letGo); document.addEventListener('visibilitychange',()=>{ if(document.hidden) letGo(); });
  addEventListener('keyup',e=>{ const k=e.key.toLowerCase(); keys[k]=0; if(k===' '&&typeof COMBAT!=='undefined') COMBAT.chargeRelease(); const b=keyBtn[k]; if(b) held[b]=false; if(b==='B'&&typeof COMBAT!=='undefined') COMBAT.bUp(); });
  // ── the jump: a hop up and over — onto a ledge a little higher than you, down off any height ──
  const J={h:0,v:0,on:false,lx:0,lz:0};
  // V331: where a fall ends. Into deep water: a splash, no harm. On the ground: past 3 units of drop it hurts, more the further
  //  (a fall of about 12 takes all your strength) — but never kills: he lies stunned a moment and rises at a quarter of his health.
  function fallLand(L,P,drop,t){ const tx=Math.floor(P.x), tz=Math.floor(P.z), S=GAME.S;
    if(L.swimAt&&L.swimAt(tx,tz)){ if(drop>1.2){ splash(L,P,Math.min(1.6,0.5+drop/6)); if(typeof SFX!=='undefined'&&SFX.play) try{ SFX.play('splash'); }catch(_){} if(drop>4&&!S.diveTip){ S.diveTip=true; UI.toast('🌊 Deep water breaks a fall — dive from as high as you dare.',2600); } } K.diving=false; return; }
    if(L.custom||(L.mounted&&L.mounted())||(typeof COMBAT!=='undefined'&&COMBAT.pl.leap)||drop<=3.0) return;
    const dmg=Math.max(1,Math.round(S.maxHp*Math.min(1.2,(drop-3)/9)));
    if(dmg>=S.hp){ S.hp=Math.max(1,Math.ceil(S.maxHp*0.25)); hud(); if(K.act&&K.act('death',2.6,{arms:true})) holdT=Math.max(holdT,2.7);
      setTimeout(()=>UI.toast('💫 You lie stunned at the foot of the fall… then rise, bruised.',2600),1600); }
    else { S.hp-=dmg; hud(); if(K.hit) try{ K.hit(); }catch(_){} UI.toast('🩹 A hard fall — −'+dmg+' health.',1600); }
    if(typeof SFX!=='undefined'&&SFX.play) try{ SFX.play('hurt'); }catch(_){} }
  // a burst of white water where he goes in
  function splash(L,P,k){ const g=new THREE.Group(), m=new THREE.MeshBasicMaterial({color:0xf4fbff,transparent:true,opacity:0.85,depthWrite:false}), ps=[];
    for(let i=0;i<16;i++){ const s=new THREE.Mesh(new THREE.SphereGeometry(0.05+Math.random()*0.05,6,4),m), a=Math.random()*Math.PI*2, r=Math.random();
      s.position.set(Math.cos(a)*0.1*r,0,Math.sin(a)*0.1*r); g.add(s); ps.push({s,vx:Math.cos(a)*(0.6+r*1.2)*k,vz:Math.sin(a)*(0.6+r*1.2)*k,vy:(2.2+Math.random()*2.4)*k}); }
    const ring=new THREE.Mesh(new THREE.RingGeometry(0.2,0.32,28),m.clone()); ring.rotation.x=-Math.PI/2; g.add(ring);
    g.position.set(P.x,-0.28,P.z); L.scene.add(g); let life=0; const t0=performance.now();
    const step=()=>{ const dt=Math.min(0.05,(performance.now()-t0)/1000-life); life+=dt; for(const p of ps){ p.vy-=9*dt; p.s.position.x+=p.vx*dt; p.s.position.z+=p.vz*dt; p.s.position.y=Math.max(-0.05,p.s.position.y+p.vy*dt); }
      ring.scale.setScalar(1+life*5*k); ring.material.opacity=0.7*Math.max(0,1-life/1.1); m.opacity=0.85*Math.max(0,1-life/0.9);
      if(life<1.1) requestAnimationFrame(step); else { L.scene.remove(g); g.traverse(o=>{ if(o.geometry) o.geometry.dispose(); }); m.dispose(); ring.material.dispose(); } };
    requestAnimationFrame(step); }
  // V332: rings on the water — a small pool of them, each spreading and fading over about a second and a half
  function ripple(L,x,z,k){ const R=L._rips||(L._rips=[]); let r=R.find(o=>!o.on); if(!r){ if(R.length>=40) r=R.reduce((a,b)=>a.age>b.age?a:b); else { const m=new THREE.Mesh(new THREE.RingGeometry(0.16,0.2,32),new THREE.MeshBasicMaterial({color:0xeaf6ff,transparent:true,opacity:0.5,depthWrite:false})); m.rotation.x=-Math.PI/2; m.renderOrder=2; L.scene.add(m); r={m}; R.push(r); } }
    r.on=true; r.age=0; r.k=k; r.m.visible=true; r.m.position.set(x,-0.285,z); }
  function bubble(L,P){ const m=L._bubM||(L._bubM=new THREE.MeshBasicMaterial({color:0xeaf8ff,transparent:true,opacity:0.7,depthWrite:false})), g=L._bubG||(L._bubG=new THREE.SphereGeometry(0.025,5,4)), s=new THREE.Mesh(g,m);
    s.position.set(P.x+(Math.random()-0.5)*0.2,-0.55,P.z+(Math.random()-0.5)*0.2); L.scene.add(s); let l=performance.now(); const st=()=>{ const n=performance.now(), f=Math.min(6,(n-l)/16.67); l=n; s.position.y+=0.012*f; s.position.x+=(Math.random()-0.5)*0.004*f; if(s.position.y<-0.31) requestAnimationFrame(st); else { L.scene.remove(s); ripple(L,s.position.x,s.position.z,0.18); } }; requestAnimationFrame(st); }
  function tickRipples(L,dt){ for(const r of L._rips||[]){ if(!r.on) continue; r.age+=dt; const u=r.age/1.5; if(u>=1){ r.on=false; r.m.visible=false; continue; } r.m.scale.setScalar(0.6+u*3.2*r.k); r.m.material.opacity=0.5*(1-u)*r.k; } }
  // a few drops kicked up by a wading foot
  function kick(L,P){ const m=L._kickM||(L._kickM=new THREE.MeshBasicMaterial({color:0xf4fbff,transparent:true,opacity:0.8,depthWrite:false})), g=L._kickG||(L._kickG=new THREE.SphereGeometry(0.03,5,3));
    for(let i=0;i<4;i++){ const s=new THREE.Mesh(g,m), a=P.face+(Math.random()-0.5)*1.6; s.position.set(P.x+Math.sin(a)*0.1,-0.29,P.z+Math.cos(a)*0.1); L.scene.add(s); let vy=1.0+Math.random()*0.8, vx=Math.sin(a)*0.5, vz=Math.cos(a)*0.5, life=0;
      let l=performance.now(); const st=()=>{ const n=performance.now(), d=Math.min(0.1,(n-l)/1000); l=n; life+=d; vy-=9*d; s.position.x+=vx*d; s.position.z+=vz*d; s.position.y+=vy*d; if(life<0.5&&s.position.y>-0.3) requestAnimationFrame(st); else L.scene.remove(s); }; requestAnimationFrame(st); } }   /* V411: by time, not by frames */
  // ── V335: CLIMBING. Walk into a marked face (paint-dabs or vines; world.js lv.climbAt) and he takes hold. Push into it to
  //  climb, away to climb down, sideways to shimmy along the route (onto the next marked tile of the same face); at the top
  //  he pulls himself up; at the foot he steps off; jump lets go (a fall, with its usual hurt). No stamina. From the top of a
  //  marked face, 'Climb down' takes hold of it from above. ──
  let CL=null; const CLD=[[1,0],[-1,0],[0,1],[0,-1]];
  function clPlace(){ const c=CL, f=c.f, px=-f.dy, pz=f.dx, o=0.5-0.18-(L.faceOut?L.faceOut(f,f.lo+c.h+0.3):0.02); P.x=f.x+0.5+f.dx*o+px*(c.s-0.5); P.z=f.y+0.5+f.dy*o+pz*(c.s-0.5); P.y=f.lo+c.h; P.face=Math.atan2(f.dx,f.dy); J.lx=P.x; J.lz=P.z; J.on=false; J.h=0; }
  function climbTry(mx,mz){ if(J.on||CL) return; const x=Math.floor(P.x), y=Math.floor(P.z), ml=Math.hypot(mx,mz)||1;
    for(let d=0;d<4;d++){ const [dx,dy]=CLD[d]; if((mx*dx+mz*dy)/ml<0.7) continue; const f=L.climbAt(x,y,d); if(!f) continue;
      const toEdge=dx>0?x+1-P.x:dx<0?P.x-x:dy>0?y+1-P.z:P.z-y; if(toEdge>0.4) continue;
      const along=dx?P.z-y:P.x-x; CL={f,h:0.12,s:Math.min(0.85,Math.max(0.15,dx?(dx>0?along:along):along)),pull:-1}; if(!GAME.S.climbTip){ GAME.S.climbTip=true; UI.toast('🧗 You take hold. Push to climb, sideways to shimmy, jump to let go.',2800); } clPlace(); return; } }
  function climbLetGo(){ const f=CL.f; CL=null; J.on=true; J.fall=true; J.v=1.2; J.h=0; J.fallT=0; J.peak=P.y; J.fvx=-f.dx*1.4; J.fvz=-f.dy*1.4; }
  function climbStep(dt,ix,iz){ const c=CL, f=c.f;
    if(c.pull>=0){ c.pull+=dt/0.6; const u=Math.min(1,c.pull), H=f.hi-f.lo; if(u<0.6){ c.h=H-0.3+(0.35)*(u/0.6); clPlace(); }
      else { const v=(u-0.6)/0.4; P.y=f.hi; P.x=f.x+0.5+f.dx*(0.32+0.55*v)+(-f.dy)*(c.s-0.5); P.z=f.y+0.5+f.dy*(0.32+0.55*v)+f.dx*(c.s-0.5); J.lx=P.x; J.lz=P.z; }
      K.climbRate=1; if(u>=1){ CL=null; P.y=f.hi; } return; }
    const sn=Math.sin(yaw), cs=Math.cos(yaw), mx=ix*cs+iz*sn, mz=-ix*sn+iz*cs, up=mx*f.dx+mz*f.dy, side=mx*(-f.dy)+mz*f.dx, H=f.hi-f.lo;
    K.climbRate=Math.min(1,Math.hypot(up,side)*1.4)+0.05;
    c.h+=up*1.0*dt*(up>0?1:1.3);
    if(c.h<=0&&up<-0.2){ CL=null; P.y=f.lo; P.x=f.x+0.5+f.dx*0.1+(-f.dy)*(c.s-0.5); P.z=f.y+0.5+f.dy*0.1+f.dx*(c.s-0.5); J.lx=P.x; J.lz=P.z; return; }
    c.h=Math.max(0,c.h);
    if(c.h>=H-0.3){ c.h=H-0.3; if(up>0.3){ c.pull=0; if(typeof SFX!=='undefined'&&SFX.play) try{ SFX.play('stairStep'); }catch(_){} } }
    c.s+=side*0.85*dt;
    if(c.s>0.9||c.s<0.1){ const sg=c.s>0.9?1:-1, f2=L.climbAt(f.x+(-f.dy)*sg,f.y+f.dx*sg,f.d), y0=f.lo+c.h;
      if(f2&&y0>=f2.lo-0.05&&y0<=f2.hi-0.25){ c.f=f2; c.s-=sg; c.h=y0-f2.lo; } else c.s=sg>0?0.9:0.1; }
    clPlace(); }
  // 'Climb down' from the top of a marked face
  function climbDownSpot(){ if(!L.climbAt||L._clSpot) return; const sp={x:0,z:0,r:0.7,label:'Climb down',who:'A marked face',f:null,hide:()=>!sp.f||!!CL||J.on,
      action:()=>{ const f=sp.f; if(!f) return; CL={f,h:f.hi-f.lo-0.3,s:0.5,pull:-1}; const along=f.dx?P.z-f.y:P.x-f.x; CL.s=Math.min(0.85,Math.max(0.15,along)); clPlace(); }}; L._clSpot=sp; L.spots.push(sp); }
  function climbDownScan(){ const sp=L._clSpot; if(!sp) return; sp.f=null; if(CL||J.on||K.swimming||(L.mounted&&L.mounted())) return; const x=Math.floor(P.x), y=Math.floor(P.z);
    for(let d=0;d<4;d++){ const [dx,dy]=CLD[d], f=L.climbAt(x-dx,y-dy,d); if(!f) continue; const toEdge=dx>0?P.x-x:dx<0?x+1-P.x:dy>0?P.z-y:y+1-P.z; if(toEdge>0.45) continue; sp.f=f; sp.x=P.x; sp.z=P.z; return; } }
  // the marks on the faces near you: white paint-dabs in a zigzag up the rock, or vines (strands and leaves) — rebuilt as you go
  function climbMarks(){ if(!L.climbsNear) return; const c=L._clMk||(L._clMk={cx:-999,cz:-999,g:null}); if(Math.hypot(P.x-c.cx,P.z-c.cz)<7) return; c.cx=P.x; c.cz=P.z;
    if(c.g){ L.scene.remove(c.g); c.g.traverse(o=>{ if(o.geometry) o.geometry.dispose(); }); } const g=new THREE.Group(); c.g=g; L.scene.add(g);
    const fs=L.climbsNear(P.x,P.z,30), dab=[], strand=[], leaf=[], M4=new THREE.Matrix4(), Q=new THREE.Quaternion(), E3=new THREE.Euler(), V=new THREE.Vector3(), Sc=new THREE.Vector3();
    const fo=(f,y)=>L.faceOut?L.faceOut(f,y):0.02;
    for(const f of fs){ const bx=f.x+0.5+f.dx*0.5, bz=f.y+0.5+f.dy*0.5, px=-f.dy, pz=f.dx, ry=Math.atan2(f.dx,f.dy), H=f.hi-f.lo;
      if(f.vine){ for(let i=0;i<3;i++){ const o=(i-1)*0.3+(hsh(f.x*3+i,f.y*7)-0.5)*0.12; const so=fo(f,f.hi); strand.push([bx+px*o-f.dx*so,f.lo,bz+pz*o-f.dy*so,H,ry]); for(let j=0;j<Math.ceil(H/0.22);j++){ const yy=f.lo+0.1+j*0.22, w=Math.sin(yy*3+i)*0.06, e=fo(f,yy)+0.01; leaf.push([bx+px*(o+w)-f.dx*e,yy,bz+pz*(o+w)-f.dy*e,ry+(hsh(j,i+f.x)-0.5)*1.5]); } } }
      /* V354: every cliff is climbable now, so the paint-dab holds are gone; vines stay as scenery */ }
    const inst=(geo,mat,list,set)=>{ if(!list.length) return; const m=new THREE.InstancedMesh(geo,mat,list.length); list.forEach((a,i)=>{ set(a); m.setMatrixAt(i,M4.compose(V,Q,Sc)); }); m.instanceMatrix.needsUpdate=true; m.frustumCulled=false; g.add(m); };
    inst(new THREE.SphereGeometry(0.07,8,5),new THREE.MeshLambertMaterial({color:0xf2efe6}),dab,a=>{ V.set(a[0],a[1],a[2]); Q.setFromEuler(E3.set(0,a[3],0)); Sc.set(1,0.7,0.25); });
    inst(new THREE.CylinderGeometry(0.018,0.024,1,5).translate(0,0.5,0),new THREE.MeshLambertMaterial({color:0x4a6a2a}),strand,a=>{ V.set(a[0],a[1],a[2]); Q.setFromEuler(E3.set(0,a[4],0)); Sc.set(1,a[3],1); });
    inst(new THREE.CircleGeometry(0.07,5),new THREE.MeshLambertMaterial({color:0x5a9a3a,side:THREE.DoubleSide}),leaf,a=>{ V.set(a[0],a[1],a[2]); Q.setFromEuler(E3.set(0.3,a[3],0)); Sc.set(1,1.4,1); }); }
  function swimRing(L,P,t){ if(!L._ring){ const m=new THREE.Mesh(new THREE.RingGeometry(0.17,0.23,28),new THREE.MeshBasicMaterial({color:0xe8f6ff,transparent:true,opacity:0.5,depthWrite:false})); m.rotation.x=-Math.PI/2; L._ring=m; L.scene.add(m); }
    const r=L._ring, u=(t*0.9)%1; r.visible=true; r.position.set(P.x,-0.28,P.z); r.scale.setScalar(0.7+u*1.3); r.material.opacity=0.55*(1-u); }
  function jump(){ if(CL){ climbLetGo(); return; } if(J.on||holdT>0||convo||busy||UI.open||(MENU&&MENU.open)||!L||L.custom||L.noJump) return; if(L.mounted&&L.mounted()) return; if(L.driving&&L.driving()) return;
    if(typeof COMBAT!=='undefined'&&(COMBAT.pl.leap||COMBAT.pl.dashing>0)) return; if(K.swimming){ if(!(K._under>0)&&!(K._underCD>0)){ K._under=1.5; K._underT=0; ripple(L,P.x,P.z,0.8); if(typeof SFX!=='undefined'&&SFX.play) try{ SFX.play('splash'); }catch(_){} } return; } J.on=true; J.v=4.9; J.h=Math.max(J.h,0.001); if(typeof SFX!=='undefined'&&SFX.play) try{ SFX.play('step'); }catch(_){} }
  { const jb=document.createElement('button'); jb.id='jumpBtn'; jb.className='act'; jb.textContent='⤴'; jb.setAttribute('aria-label','Jump');
    jb.style.cssText='right:calc(104px + env(safe-area-inset-right,0px));bottom:calc(152px + env(safe-area-inset-bottom,0px));width:56px;height:56px;font-size:22px';
    jb.addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopPropagation(); jump(); }); document.body.appendChild(jb); }
  function strike(){ if(CL||holdT>0||convo||busy||UI.open||(MENU&&MENU.open)) return; if(L&&L.combat) COMBAT.attack(); else K.swing((K._sn=(K._sn||0)+1)%2?1:2); }
  const stick=$('stick'), knob=$('knob'); let sv={x:0,y:0}, sid=null;
  function stickMove(e){ const r=stick.getBoundingClientRect(); let dx=e.clientX-(r.left+r.width/2), dy=e.clientY-(r.top+r.height/2); const l=Math.hypot(dx,dy), M=Math.max(30,r.width*0.37); if(l>M){dx*=M/l;dy*=M/l;} sv={x:dx/M,y:dy/M}; knob.style.transform=`translate(${dx}px,${dy}px)`; }
  stick.addEventListener('pointerdown',e=>{ sid=e.pointerId; stick.setPointerCapture(sid); stickMove(e); e.preventDefault(); });
  stick.addEventListener('pointermove',e=>{ if(e.pointerId===sid) stickMove(e); });
  const endS=e=>{ if(e.pointerId!==sid) return; sid=null; sv={x:0,y:0}; knob.style.transform=''; stick.classList.remove('live'); if(stick._home) stick._home(); }; stick.addEventListener('pointerup',endS); stick.addEventListener('pointercancel',endS);
  // V128: on a touch screen the stick FLOATS, as most phone games' do: put your left thumb down anywhere in the lower-left of
  //  the screen and the stick comes to it; let go and it settles back to its corner (hud.js places that corner)
  { const zone=document.createElement('div'); zone.id='stickZone'; document.body.insertBefore(zone,stick);
    zone.addEventListener('pointerdown',e=>{ if(sid!==null) return; const w=stick.offsetWidth||110; stick.style.setProperty('left',(e.clientX-w/2)+'px','important'); stick.style.setProperty('top',(e.clientY-w/2)+'px','important'); stick.style.setProperty('bottom','auto','important');
      stick.classList.add('live'); sid=e.pointerId; try{ zone.setPointerCapture(sid); }catch(_){} stickMove(e); e.preventDefault(); });
    zone.addEventListener('pointermove',e=>{ if(e.pointerId===sid) stickMove(e); }); zone.addEventListener('pointerup',endS); zone.addEventListener('pointercancel',endS); }
  // the look stick (right thumb): turn and tilt the view smoothly while the left thumb walks
  const look=$('look'), lknob=$('lknob'); let lv2={x:0,y:0}, lid=null; const lookV={y:0,p:0};
  const PAD={mx:0,mz:0,lx:0,ly:0};   // a plugged-in controller's sticks (pad.js writes them)
  function lookMove(e){ const r=look.getBoundingClientRect(); let dx=e.clientX-(r.left+r.width/2), dy=e.clientY-(r.top+r.height/2); const l=Math.hypot(dx,dy), M=36; if(l>M){dx*=M/l;dy*=M/l;} lv2={x:dx/M,y:dy/M}; lknob.style.transform=`translate(${dx}px,${dy}px)`; }
  let lt0=0, lx0=0, ly0=0, lmax=0;   // a quick tap on the look stick (no drag) locks on, as clicking the right stick does
  if(look){ look.addEventListener('pointerdown',e=>{ lid=e.pointerId; look.setPointerCapture(lid); lt0=performance.now(); lx0=e.clientX; ly0=e.clientY; lmax=0; lv2={x:0,y:0}; e.preventDefault(); e.stopPropagation(); });
    look.addEventListener('pointermove',e=>{ if(e.pointerId!==lid) return; lmax=Math.max(lmax,Math.hypot(e.clientX-lx0,e.clientY-ly0)); if(lmax>6) lookMove(e); });
    const endL=e=>{ if(e.pointerId!==lid) return; lid=null; lv2={x:0,y:0}; lknob.style.transform=''; if(e.type==='pointerup'&&performance.now()-lt0<260&&lmax<10&&typeof COMBAT!=='undefined') COMBAT.toggleLock(); }; look.addEventListener('pointerup',endL); look.addEventListener('pointercancel',endL); }
  let did=null,lx=0,ly=0;
  cv.addEventListener('pointerdown',e=>{ if(document.pointerLockElement) return; did=e.pointerId; lx=e.clientX; ly=e.clientY; try{ cv.setPointerCapture(did); }catch(_){} });
  cv.addEventListener('pointermove',e=>{ if(e.pointerId!==did||(L&&L.custom)) return; yaw-=(e.clientX-lx)*0.006; pitch=Math.min(1.3,Math.max(PMIN(),pitch+(e.clientY-ly)*0.004)); lx=e.clientX; ly=e.clientY; });
  const endD=e=>{ if(e.pointerId===did) did=null; }; cv.addEventListener('pointerup',endD); cv.addEventListener('pointercancel',endD);
  // ── mouse and keyboard: click the game to steer the view with the mouse (pointer lock), as a PC action game does —
  //    left click swings (or reads on, in a conversation), hold right click to guard, middle click locks on; while locked on,
  //    a sharp flick of the mouse switches to the next foe that side. Esc (or any menu) frees the cursor. ──
  /* V237: FIRST PERSON — a setting (☰ System → View), switched live: the camera rides at his eyes, his helm hidden, his hands and
     blade before him. It steps back out to the follow camera wherever first person can't serve (riding, a seat, a cutscene, a minigame). */
  let FP=false; try{ FP=localStorage.getItem('klk3d_fp')==='1'; }catch(e){} let fpMix=0, fpHid=false, fpFov=false; const _fpE=new THREE.Vector3(), _fpL=new THREE.Vector3(), _fpT=new THREE.Vector3();
  const fpOK=()=>FP&&L&&!L.custom&&!L.cine&&!(holdT>0);   // V238: riding too — the steed's neck before you
  const fpElev=()=>Math.max(-1.25,Math.min(1.15,-(pitch-0.45)*1.25));   // in first person the look's rise: drag up to look up
  let mlock=false, flick=0, flickT=0; const MS=()=>typeof KEYS!=='undefined'&&KEYS.mouse?KEYS.mouse():{sens:1,inv:false};
  const lockable=()=>L&&!L.custom&&!UI.open&&!(MENU&&MENU.open)&&!busy;
  cv.addEventListener('mousedown',e=>{ if(!mlock){ if(e.button===0&&lockable()&&matchMedia('(pointer:fine)').matches&&cv.requestPointerLock){ try{ const r=cv.requestPointerLock(); if(r&&r.catch) r.catch(()=>{}); }catch(_){} } return; }
    e.preventDefault(); if(UI.open) return;
    if(e.button===0){ if(convo){ act(); return; } strike(); if(L&&L.combat) COMBAT.chargeStart(); }
    else if(e.button===2){ if(L&&L.combat) COMBAT.bDown(); else K.guarding=true; }
    else if(e.button===1){ if(L&&L.combat) COMBAT.toggleLock(); } });
  addEventListener('mouseup',e=>{ if(e.button===0&&typeof COMBAT!=='undefined') COMBAT.chargeRelease(); if(e.button===2) K.guarding=false;   /* V407: even once the mouse is free */ if(!mlock) return; if(e.button===2){ if(typeof COMBAT!=='undefined') COMBAT.bUp(); K.guarding=false; } });
  cv.addEventListener('contextmenu',e=>e.preventDefault());
  document.addEventListener('pointerlockchange',()=>{ mlock=document.pointerLockElement===cv; document.body.classList.toggle('mlook',mlock); if(mlock){ wantLock=true; userFree=false; relockSaid=false; } else if(!autoFree) wantLock=false; autoFree=false; if(!mlock){ K.guarding=false; if(typeof COMBAT!=='undefined'&&COMBAT.pl.bDown) COMBAT.bUp(); } });
  addEventListener('mousemove',e=>{ if(!mlock||!L||L.custom) return; const m=MS(), dx=e.movementX||0, dy=e.movementY||0; if(Math.abs(dx)>300||Math.abs(dy)>300) return;   // (a jump some browsers send on lock)
    if(Math.abs(dx)>1) lookT=performance.now();
    yaw-=dx*0.0024*m.sens; pitch=Math.min(1.3,Math.max(PMIN(),pitch+dy*0.0019*m.sens*(m.inv?-1:1)));
    if(typeof COMBAT!=='undefined'&&COMBAT.lockTarget()){ const t=performance.now(); if(t-flickT>350) flick=0; flickT=t; flick+=dx; if(Math.abs(flick)>140){ COMBAT.switchLock(Math.sign(flick)); flick=0; flickT=t+250; } } });
  const mouseFree=()=>{ if(mlock&&document.exitPointerLock){ autoFree=true; document.exitPointerLock(); } };
  /* V417: the mouse let go for a door, a new place, a scene or a menu is taken back the moment the game is playable again —
     a tester had to click the screen after every doorway. Only a lock the player let go of himself (Esc, G) stays free. If the
     browser won't allow it without a click, a word says how. */
  let wantLock=false, userFree=false, autoFree=false, relockT=0, relockSaid=false;
  function relock(){ if(mlock||!wantLock||userFree||!lockable()||!cv.requestPointerLock) return; const n=performance.now(); if(n-relockT<700) return; relockT=n;
    try{ const r=cv.requestPointerLock(); if(r&&r.catch) r.catch(()=>{ if(!relockSaid){ relockSaid=true; UI.toast('🖱 Click or press G to look with the mouse again',2200); } }); }catch(_){} }
  // two fingers on the screen: pinch to zoom (phones have no wheel)
  let pinch=0; cv.addEventListener('touchmove',e=>{ if(L.custom||e.touches.length!==2) { pinch=0; return; } const a=e.touches[0], b=e.touches[1], d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
    if(pinch){ const k=ps<1?GRAND_CAM:1; dist=Math.min(L.cam.max*k,Math.max(L.cam.min*k*0.6,dist*pinch/d)); } pinch=d; did=null; e.preventDefault(); },{passive:false});
  cv.addEventListener('touchend',()=>{ pinch=0; });
  cv.addEventListener('wheel',e=>{ if(L.custom) return; const k=ps<1?GRAND_CAM:1; dist=Math.min(L.cam.max*k,Math.max(L.cam.min*k,dist+e.deltaY*0.01*k)); e.preventDefault(); },{passive:false});
  swingB.addEventListener('pointerdown',e=>{ e.preventDefault(); strike(); if(L&&L.combat) COMBAT.chargeStart(); });   // hold the button to charge the Spin Attack
  ['pointerup','pointercancel','pointerleave'].forEach(ev=>swingB.addEventListener(ev,()=>{ if(typeof COMBAT!=='undefined') COMBAT.chargeRelease(); }));
  talkB.addEventListener('click',act); say.addEventListener('click',act);
  $('help').addEventListener('click',()=>{ const t=$('tips'); t.hidden=!t.hidden; $('help').setAttribute('aria-expanded',String(!t.hidden)); });
  $('menuBtn').addEventListener('click',()=>{ if(MENU&&L&&!L.custom) MENU.toggle(); });
  function buildButtons(list){ acts.innerHTML=''; (list||[]).forEach(b=>{ const el=document.createElement('button'); el.className='act mg'+(b.big?' big':''); el.textContent=b.label; el.dataset.id=b.id;
      const down=e=>{ e.preventDefault(); held[b.id]=true; pressed[b.id]=true; el.classList.add('on'); }, up=()=>{ held[b.id]=false; el.classList.remove('on'); };
      el.addEventListener('pointerdown',down); el.addEventListener('pointerup',up); el.addEventListener('pointercancel',up); el.addEventListener('pointerleave',up); acts.appendChild(el); });
    acts.hidden=!(list&&list.length); }

  // ── what's in reach ──
  function nearest(){ let best=null, bd=1.7;
    L.folk.forEach(f=>{ if(f.mute) return; const d=Math.hypot(f.x-P.x,f.z-P.z)-(f.reach||0); if(d<bd){ bd=d; best={label:f.label||'Talk',who:f.who,lines:f.lines,next:f.next,f}; } });
    L.spots.forEach(s=>{ if(s.far||(s.hide&&s.hide())) return; const d=Math.hypot(s.x-P.x,s.z-P.z)-(s.r||1)+1.0; if(d<bd){ bd=d; best=s; } });
    if(!best) L.spots.forEach(s=>{ if(!s.far||(s.hide&&s.hide())) return; const d=Math.hypot(s.x-P.x,s.z-P.z)-(s.r||1)+1.0; if(d<bd){ bd=d; best=s; } });   /* V149: a far reach (the crook) only when nothing is close at hand */
    return best; }
  // folk are solid, but only a step INTO them is refused — a step away always is allowed, so you can never be stuck inside
  // someone who walked into you (and the foes of a fight are solid the same way, COMBAT.solid)
  function blocked(tx,tz){ const r0=f=>(f.solid||0.45)*Math.max(0.6,ps); return L.folk.some(f=>{ if(f.ghost||(f.g&&f.g.visible===false)) return false; const dn=Math.hypot(f.x-tx,f.z-tz), r=r0(f); return dn<r&&dn<Math.hypot(f.x-P.x,f.z-P.z)-1e-4; })||(typeof COMBAT!=='undefined'&&L.combat&&COMBAT.solid(tx,tz)); }

  function resize(){ const w=innerWidth,h=innerHeight; R.setSize(w,h,false); cam.aspect=w/h; cam.updateProjectionMatrix(); if(window.KLK_POST) window.KLK_POST.resize(w,h); }
  addEventListener('resize',resize); resize();
  let last=performance.now(); const tmp=new THREE.Vector3();
  function frame(now){ if(window.TITLE_UP||window.BOARD_UP){ last=now; requestAnimationFrame(frame); return; }   /* V179: the title is up — the realm waits behind it, the clock stopped */
    const dt=Math.max(0,Math.min(0.05,(now-last)/1000)); last=now; const t=now/1000; DETAIL_TIME.value=t%1000;
    const paused=UI.open||(MENU&&MENU.open);
    /* V409: A PAUSE IS A PAUSE. With a menu, a shop, the Bible or a conversation open, the game clock (the day, play time, the
       blessings' timers) stands still, and so do the levels' own animations' gameplay: they're handed a vanishing dt (their
       visuals that run on t — water, flags, fire — still move). gnow() is game time in ms, for timers that must pause too. */
    const still=paused||!!convo; GAME.tick(still); if(!still) gms+=dt*1000;
    if(!L.custom&&!paused){ const dz=(v,d)=>Math.abs(v)<d?0:(v-Math.sign(v)*d)/(1-d), tx=dz(lv2.x,0.1)+PAD.lx+(keys.turnr?1:0)-(keys.turnl?1:0), ty=dz(lv2.y,0.2)+PAD.ly;   // the look stick and the turn keys
      // as Tears of the Kingdom turns its camera: a curved response (fine aim near the centre), ~3.4 rad/s at full tilt, swelling
      // to ~4 as you hold it there (a half-turn in under a second), a quick ~0.12s spin-up and a quicker settle when you let go — no float, no snap
      const cv=v=>Math.sign(v)*Math.pow(Math.min(1,Math.abs(v)),1.7), wantY=cv(Math.max(-1,Math.min(1,tx)))*3.4*(1+0.18*Math.min(1,(lookV.full=Math.abs(tx)>0.94?(lookV.full||0)+dt:0)/0.5)), wantP=cv(ty)*1.5;
      const ease=(v,w,up,dn)=>v+(w-v)*(1-Math.exp(-(Math.abs(w)>Math.abs(v)&&Math.sign(w)!==-Math.sign(v)?up:dn)*dt));
      lookV.y=ease(lookV.y,wantY,11,20); lookV.p=ease(lookV.p,wantP,11,20); if(Math.abs(lookV.y)<0.01&&!wantY) lookV.y=0; if(Math.abs(lookV.p)<0.01&&!wantP) lookV.p=0;
      if(lookV.y){ yaw-=lookV.y*dt; lookT=performance.now(); } if(lookV.p) pitch=Math.min(1.3,Math.max(PMIN(),pitch+lookV.p*dt)); } else { lookV.y=lookV.p=lookV.full=0; }
    let ix=sv.x+PAD.mx, iz=sv.y+PAD.mz; if(keys.a||keys.arrowleft) ix-=1; if(keys.d||keys.arrowright) ix+=1; if(keys.w||keys.arrowup) iz-=1; if(keys.s||keys.arrowdown) iz+=1;
    if(L.custom){ const input={x:Math.max(-1,Math.min(1,ix)),y:Math.max(-1,Math.min(1,iz)),held:Object.assign({},held),pressed:Object.assign({},pressed)};
      for(const k in pressed) delete pressed[k];
      if(!paused&&!busy) L.custom.tick(dt,t,input);
      L.anim.forEach(fn=>fn(t,dt)); if(L.custom.camera) L.custom.camera(cam,dt);
      if(PETS3D) PETS3D.tick(dt,t,P,L);
      R.shadowMap.needsUpdate=true; R.render(L.scene,cam); requestAnimationFrame(frame); return; }
    if(mlock&&!lockable()) mouseFree(); else if(!mlock&&wantLock) relock();
    if(holdT>0) holdT-=dt; const hold=holdT>0;   // ENGINE.hold(s): sat in a chair and the like — no walking, swinging or guarding
    /* V407: a fight stops for the fall, a scene, a kneel — but not for a rest: sitting (a bench, a campfire, a chair), lying down or
       fishing no longer freezes the demons round you (it had been a free, safe pause anywhere). A blow stands you up (combat.js). */
    if(typeof COMBAT!=='undefined') COMBAT.frame(dt,!!(convo||busy||paused||(hold&&!REST_POSE.has(holdMode))));
    const l=(convo||busy||paused||hold)?0:Math.hypot(ix,iz);
    K.climbing=!!CL; if(CL) climbStep(dt,(convo||busy||paused||hold)?0:ix,(convo||busy||paused||hold)?0:iz);
    else if(l>0.08){ const onFoot=!(L.mounted&&L.mounted())&&!(L.driving&&L.driving()), sp=(L.speed||4.3)*(onFoot?FOOT_PACE(L,ps)*PACE.mult(L):1)*(GAME.fx.swift?1.3:1)*(onFoot&&GAME.S.equip&&SYS.EQUIP[GAME.S.equip.legs]&&SYS.EQUIP[GAME.S.equip.legs].swift?1+SYS.EQUIP[GAME.S.equip.legs].swift:1)   /* V339: the Shoes of the Gospel of Peace */*(L.speedMult?L.speedMult():1)*(K.swimming?(K._under>0?1.05:0.58):1)*(L.combat?(COMBAT.moveMul?COMBAT.moveMul():COMBAT.pl.blocking?0.6:1):1), s=Math.min(1,l)*sp*dt/l, sn=Math.sin(yaw), cs=Math.cos(yaw), mx=(ix*cs+iz*sn)*s, mz=(-ix*sn+iz*cs)*s;
      const okX=L.canMove(P.x,P.z,P.x+mx,P.z)&&!blocked(P.x+mx,P.z); if(okX) P.x+=mx; const okZ=L.canMove(P.x,P.z,P.x,P.z+mz)&&!blocked(P.x,P.z+mz); if(okZ) P.z+=mz;
      /* V416: held penned — pushing and no way out in any direction for over a second (a tester was caught in the catacomb's
         floor) — and he steps to the nearest open ground, as ☰ System → Unstick me would */
      if(!okX&&!okZ){ penT+=dt; if(penT>1.2){ penT=0; if(!L.custom&&(freeN(L,P.x,P.z)===0||!standable(L,P.x,P.z))) unstick(L); } } else penT=0;
      // corner help: pushing into a wall beside an opening slides you onto the opening's line, so a one-tile
      // corridor can be entered without lining up by hand
      if(L.cornerHelp!==false){ const big=Math.max(Math.abs(mx),Math.abs(mz)), sl=big;
        if(!okX&&Math.abs(mx)>=Math.abs(mz)*0.5&&Math.abs(mx)>1e-4){ for(const c of [Math.floor(P.z)+0.5,Math.floor(P.z)+(P.z%1<0.5?-0.5:1.5)]){ const dz=c-P.z; if(Math.abs(dz)>0.62) continue;
            if(L.canMove(P.x,c,P.x+Math.sign(mx)*0.3,c)){ const st=Math.sign(dz)*Math.min(Math.abs(dz),sl); if(L.canMove(P.x,P.z,P.x,P.z+st)){ P.z+=st; break; } } } }
        if(!okZ&&Math.abs(mz)>=Math.abs(mx)*0.5&&Math.abs(mz)>1e-4){ for(const c of [Math.floor(P.x)+0.5,Math.floor(P.x)+(P.x%1<0.5?-0.5:1.5)]){ const dx=c-P.x; if(Math.abs(dx)>0.62) continue;
            if(L.canMove(c,P.z,c,P.z+Math.sign(mz)*0.3)){ const st=Math.sign(dx)*Math.min(Math.abs(dx),sl); if(L.canMove(P.x,P.z,P.x+st,P.z)){ P.x+=st; break; } } } } }
      let d=Math.atan2(mx,mz)-P.face; d=Math.atan2(Math.sin(d),Math.cos(d)); P.face+=d*Math.min(1,dt*12);
      mvx=mx; mvz=mz; if(onFoot&&!K.swimming&&L.climbAt) climbTry(mx,mz); }
    // walk into a door to go through it (no button): a doorway spot with .auto=[dx,dz] (or 'any') fires when you're on it and
    //  pushing that way. It arms once you've stepped clear of it, or stood a moment not pushing through it — so the door you
    //  arrive by never throws you straight back, yet turning round in the doorway takes you out again
    { const moving=l>0.08&&!(convo||busy||paused||hold), ml=Math.hypot(mvx,mvz)||1, now=performance.now();
      for(const q of L.spots){ if(!q.auto||(q.hide&&q.hide())) continue; const dd=Math.hypot(q.x-P.x,q.z-P.z), ar=q.ar||0.6, push=moving&&(q.auto==='any'||(mvx*q.auto[0]+mvz*q.auto[1])/ml>0.55);
        if(!q._armed){ if(!q._t0) q._t0=now; if(dd>ar+0.45||(now-q._t0>650&&!push)) q._armed=true; continue; }
        if(dd<ar&&push){ q._armed=false; q._t0=now; if(q.action) q.action(q); else if(q.lines) speak(q.who,q.lines); break; } } }
    const gy=CL?P.y:L.ground(P.x,P.z); if(Math.hypot(P.x-J.lx,P.z-J.lz)>1.5){ J.on=false; J.h=0; J.v=0; P.y=gy; } J.lx=P.x; J.lz=P.z;   // set down somewhere new: no falling from where you were
    if(J.on&&J.fall&&J.fvx!==undefined){ const nx=P.x+J.fvx*dt, nz=P.z+J.fvz*dt; if(!L.canMove||L.canMove(P.x,P.z,nx,nz)){ P.x=nx; P.z=nz; J.lx=P.x; J.lz=P.z; } else { J.fvx*=0.3; J.fvz*=0.3; } J.fvx*=Math.max(0,1-dt*1.2); J.fvz*=Math.max(0,1-dt*1.2); }
    { const over=J.on&&J.fall&&L.swimAt&&L.swimAt(Math.floor(P.x),Math.floor(P.z))&&(P.y+J.h-(L.swimY||-0.58))>1.4&&!(L.mounted&&L.mounted());   // V331: a long fall over deep water: he dives
      if(over&&!K.diving){ K.diving=true; K._diveT=0; } if(K.diving){ K._diveT+=dt; if(!J.on||!J.fall) K.diving=false; } }
    if(J.on){ const top=P.y+J.h; J.peak=Math.max(J.peak||top,top); const v0=J.v; J.v-=(J.fall?(J.v>0?11:13):17)*dt; if(J.fall) J.v=Math.max(J.v,-9.5); J.fallT=(J.fallT||0)+dt; let nh=top+(v0+J.v)*0.5*dt;   /* V411: the mean of the step's velocities — exact under steady gravity, so a hop rises as high at 30 fps as at 120 */   /* V165: a drop off a ledge hangs a moment, then falls — softer than a hop's gravity, and never faster than a man falls in a few yards */ if(J.v<0&&nh<=gy){ J.on=false; J.v=0; J.h=0; P.y=gy; J.fall=false; J.fvx=J.fvz=undefined; if(typeof COMBAT!=='undefined'&&COMBAT.landed) COMBAT.landed();
        /* V143: a long drop lands hard — he takes it on bent knees and a hand, and needs a moment to rise */
        const drop=(J.peak||gy)-gy; J.peak=0; fallLand(L,P,drop,t); if(typeof SFX!=='undefined'&&SFX.play) SFX.play(drop>1.6?'stairStep':'step'); const free=!(L.mounted&&L.mounted())&&!(typeof COMBAT!=='undefined'&&COMBAT.pl.leap); K.landK=free?Math.min(1,Math.max(0,(drop-0.4)/2.2)):0; K.landT=0;   /* V165: the knees take it — a dip for a hop, a deep crouch with a hand down for a long drop */
        if(free&&drop>2.0&&K.act&&K.act('land',0.95,{arms:true,w:0.4,u0:0.08,u1:0.85})){ holdT=Math.max(holdT,0.45); holdMode=null; K.landK*=0.6; } J.fallT=0; }   /* the hard landing's clip carries most of a long drop; the knee dip the rest */ else if(J.fall){ P.y=nh; J.h=0; }   /* V165: falling, he and the camera go down together — before, the body hung at the ledge's height and then snapped to the floor */
      else { if(gy>P.y) P.y=gy; J.h=nh-P.y; if(J.h<0){ if(gy<P.y-0.5){ J.fall=true; J.fallT=0.3; P.y=nh; J.h=0; } else { J.on=false; J.h=0; P.y=gy; } } } }   /* a hop off an edge carries on down as a fall */
    else { if(gy<P.y-0.5){ J.on=true; J.v=2.6; J.h=0; J.fall=true; J.fallT=0; const sp=Math.min(1,Math.hypot(P.x-(J.px||P.x),P.z-(J.pz||P.z))/Math.max(dt,0.001)/4); J.fvx=Math.sin(P.face)*(1.6+1.6*sp); J.fvz=Math.cos(P.face)*(1.6+1.6*sp); } else P.y+=(gy-P.y)*Math.min(1,dt*(gy>P.y?48:24)); }   /* V211: was 16 up / 10 down — climbing, he lagged under the ground and his feet sank into it */   // stepping off a ledge: you fall, not float down — V159: a small hop out over the edge, your stride carried into the fall
    if(J.kt>0){ J.kt-=dt; const sp=1.5*Math.max(0,J.kt/0.55), nx=P.x+J.kx*sp*dt, nz=P.z+J.kz*sp*dt; if(!L.canMove||L.canMove(P.x,P.z,nx,nz)){ P.x=nx; P.z=nz; J.lx=P.x; J.lz=P.z; } }   // the shove carries him back a step or two as he goes over
    J.px=P.x; J.pz=P.z;
    // close quarters (a dungeon, the deep wood): the camera rides low behind your shoulder, and when you walk it settles in behind
    //  you again by itself unless you've looked about in the last moment — so a corridor stays ahead of you, walls on either hand
    if((L.close||L.interior)&&l>0.08&&!(convo||busy||paused||hold)&&performance.now()-lookT>1400&&!(typeof COMBAT!=='undefined'&&COMBAT.lockTarget())){ const ml=Math.hypot(mvx,mvz)||1, fwd=(-mvx*Math.sin(yaw)-mvz*Math.cos(yaw))/ml;   // only while you head away from the camera: walking back toward it or across, it holds still
      if(fwd>0.4){ let dy=(P.face+Math.PI)-yaw; dy=Math.atan2(Math.sin(dy),Math.cos(dy)); yaw+=dy*Math.min(1,dt*1.1*fwd); } }
    if(typeof COMBAT!=='undefined'&&L.combat){ const tg=COMBAT.lockTarget(); if(tg&&!(convo||busy||paused||hold)){   // locked on: face the foe, and the camera swings round behind you to frame it (the look stick still nudges it)
        const want=Math.atan2(tg.x-P.x,tg.z-P.z); if(!COMBAT.pl.dashing){ let d=want-P.face; d=Math.atan2(Math.sin(d),Math.cos(d)); P.face+=d*Math.min(1,dt*14); }
        if(!lookV.y){ let dy=(want+Math.PI)-yaw; dy=Math.atan2(Math.sin(dy),Math.cos(dy)); yaw+=dy*Math.min(1,dt*5); } } }
    if((fpOK()||keys.faceview&&!L.custom)&&!(L.mounted&&L.mounted())&&!(L.driving&&L.driving())&&!(convo||busy||paused)&&!(typeof COMBAT!=='undefined'&&COMBAT.pl&&COMBAT.pl.dashing>0)){ let d=(yaw+Math.PI)-P.face; d=Math.atan2(Math.sin(d),Math.cos(d)); P.face+=d*Math.min(1,dt*18); }   /* V237: in first person he faces where you look */
    K.fp=fpMix>0.5;
    // V330: in the water — swimming (the weapon put up, a splash going in, rings on the water round him); and never left in water
    //  too rough to swim: the current carries him back to where he last stood on land
    { const tx=Math.floor(P.x), tz=Math.floor(P.z), sw=!!(L.swimAt&&L.swimAt(tx,tz)&&!(L.swimOK&&!L.swimOK())&&!J.on&&P.y<(L.swimY||-0.58)+0.2);
      if(sw&&!K.swimming){ if(K.sheathe) try{ K.sheathe(); }catch(_){} if(typeof SFX!=='undefined'&&SFX.play) try{ SFX.play('splash'); }catch(_){} if(!GAME.S.swimTip){ GAME.S.swimTip=true; UI.toast('🌊 Deep water — you swim. Slower than walking, and no blade in your hand.',2600); } }
      if(L.climbAt&&!L.custom){ climbDownSpot(); climbDownScan(); if((L._clMkT=(L._clMkT||0)-dt)<=0){ L._clMkT=0.5; climbMarks(); } }
      if(!L.ripple) L.ripple=(x,z,k)=>ripple(L,x,z,k);   // (V334: for the water's creatures)
      K.swimming=sw; if(sw) swimRing(L,P,t); else if(L._ring) L._ring.visible=false;
      // V333: under the surface for a breath (jump while swimming): faster, out of the swell, bubbles rising; then up again with a splash
      if(K._underCD>0) K._underCD-=dt; if(K._under>0){ if(!sw){ K._under=0; } else { K._under-=dt; K._underT+=dt; if(Math.random()<dt*14) bubble(L,P); if(K._under<=0){ K._underCD=0.8; splash(L,P,0.5); } } }
      K._bob=sw&&!(K._under>0)&&L.swellAt?L.swellAt(P.x,P.z):0;
      // V333: rain rings on the water near you
      if(L.weather&&!L.custom){ const wn=L.weather.now; if(wn&&(wn.kind==='rain'||wn.kind==='storm')&&wn.amount>0.2){ const n=dt*(wn.kind==='storm'?38:22)*wn.amount; for(let i=0;i<n||Math.random()<n-i;i++){ if(i>=n) break; const a=Math.random()*Math.PI*2, r=1+Math.random()*9, rx=P.x+Math.cos(a)*r, rz=P.z+Math.sin(a)*r;
          if(L.waterKind&&L.waterKind(Math.floor(rx),Math.floor(rz))) ripple(L,rx,rz,0.28); } } }
      // V332: the river's current carries a swimmer downstream; wading and swimming leave rings spreading behind
      if(sw&&L.flowAt){ const f=L.flowAt(tx,tz); if(f){ const fk=L.flowK?L.flowK(P.x,P.z):1, nx=P.x+f[0]*0.35*fk*dt, nz=P.z+f[1]*0.35*fk*dt;   /* V375: some rivers run stronger (the West River) */ if(!L.canMove||L.canMove(P.x,P.z,nx,nz)){ P.x=nx; P.z=nz; J.lx=P.x; J.lz=P.z; } } }
      { const tt=L.T?L.T(tx,tz):-1, wade=!sw&&!J.on&&!(L.aloft&&L.aloft())&&(tt===20||tt===21||tt===29)&&L.waterKind, mv=l>0.08;
        if((sw||wade)&&(L._rpT=(L._rpT||0)-dt)<=0){ L._rpT=sw?(mv?0.32:0.9):(mv?0.26:1.2); ripple(L,P.x,P.z,sw?0.9:mv?0.7:0.45); if(wade&&mv&&!(L.mounted&&L.mounted())) kick(L,P); }
        tickRipples(L,dt); }
      if(!sw&&!J.on&&!L.custom&&L.T&&L.swimAt&&!(L.aloft&&L.aloft())){ const tt=L.T(tx,tz);   /* V373: not while you stand up on a jetty, a deck or a wall over the water */ if(tt!==3&&tt!==21&&tt!==29) L._safe={x:P.x,z:P.z};
        else if(tt===3&&!L.swimAt(tx,tz)&&!(L.mounted&&L.mounted())&&!(L.driving&&L.driving())&&L._safe&&!(L.flying&&L.flying())){ P.x=L._safe.x; P.z=L._safe.z; P.y=L.ground(P.x,P.z); UI.toast('🌊 The water is too rough out there — the current carries you back to the shore.',2600); } } }
    K.animate(dt,CL?'climb':hold&&holdMode?holdMode:K.diving?'dive':K._under>0?'under':K.swimming?'swim':l>0.08?'walk':'idle',Math.min(1,l)/ps);
    if(typeof ARMOR!=='undefined'&&ARMOR.tick) ARMOR.tick(K);   /* V245: cloth kept out of the body */ K.position.set(P.x,P.y+J.h+(typeof COMBAT!=='undefined'?COMBAT.pl.jumpY*ps:0)+(K._bob||0)-(K._under>0?0.3*Math.min(1,K._underT*4,K._under*4):0),P.z); K.falling=J.on&&J.fall&&!K.diving?J.fallT:0; if(J.on&&!K.diving) K.air=Math.max(K.air||0,J.fall?1:Math.min(1,J.h*1.4+0.25)); else if(K.diving) K.air=0; else if(!L.combat) K.air=0; K.rotation.y=P.face+(K.spinA||0);   // (small legs step faster to cover the same ground)
    if(typeof DIALOGUE!=='undefined'&&(++presT%20)===0) L.folk.forEach(f=>{ if(!f.key||f.R) return; const on=DIALOGUE.present(f.key);   /* V286: the day's routine (routine.js) shows and hides the townsfolk it walks home */   // who the story has here now
      if(!on&&!f._phide){ f._phide=true; f.g.visible=false; f.mute=true; f.ghost=true; } else if(on&&f._phide){ f._phide=false; f.g.visible=true; f.mute=false; f.ghost=false; } });
    L.folk.forEach(f=>{ const u=f.g.userData, fs=ps*ACTOR_S(L); if(u.vs!==fs){ if(u.s0===undefined) u.s0=f.g.scale.x; f.g.scale.setScalar(u.s0*fs); u.vs=fs; } if(f.still){ if(f.walking&&!f.g.alert){ const mx=f.x-(f._px===undefined?f.x:f._px), mz=f.z-(f._pz===undefined?f.z:f._pz), m=Math.hypot(mx,mz); f._px=f.x; f._pz=f.z; if(m>0.003&&m<1.5) f._hd=Math.atan2(mx,mz);
        if(f._hd!==undefined){ let d=f._hd-f.g.rotation.y; d=Math.atan2(Math.sin(d),Math.cos(d)); f.g.rotation.y+=d*Math.min(1,dt*10); } }   /* V414: folk moved by their own code (a patrol, a caravan) face the way they go */
      const nr=f.near||((f.sit||f.kneel||f.lie)?20:0); if(nr&&typeof folkPose==='function'&&Math.hypot(f.x-P.x,f.z-P.z)<nr) folkPose(f,t,dt,P,!!(convo&&convo.f===f)); return; }   /* V413: a seated, kneeling or lying figure takes its pose when you're near (porch sitters stood inside their benches) */   /* V283: held in place, but alive (f.near: the throne hall's king, guards and minstrels) */ f.g.position.y=f.y+Math.abs(Math.sin(t*1.3+(f.ph||0)))*0.02;
      /* V414: NO MORE MOONWALKING. A walker faced whatever its own code last called its heading — a road's line, a turn not yet
         made — and the body only swung round to it slowly, so folk slid sideways and backwards round every bend (a tester saw
         moonwalks). Now anyone on the move faces the way they're truly going, measured from where they were a frame ago, and turns
         to it briskly; standing, they turn to their rest or to you as before. */
      const mvx=f.x-(f._px===undefined?f.x:f._px), mvz=f.z-(f._pz===undefined?f.z:f._pz), mv=Math.hypot(mvx,mvz); f._px=f.x; f._pz=f.z;
      if(mv>0.003&&mv<1.5) f._hd=Math.atan2(mvx,mvz);
      const onMove=f.walking&&!f.g.alert&&f._hd!==undefined&&mv>0.0005;   /* a fighter keeps facing his foe */
      const want=(convo&&convo.f===f)||(!onMove&&Math.hypot(f.x-P.x,f.z-P.z)<2.5) ? Math.atan2(P.x-f.x,P.z-f.z) : onMove ? f._hd : (f.rest||0);
      let d=want-f.g.rotation.y; d=Math.atan2(Math.sin(d),Math.cos(d)); f.g.rotation.y+=d*Math.min(1,dt*(onMove?10:5)); if(typeof folkPose==='function'&&Math.hypot(f.x-P.x,f.z-P.z)<24) folkPose(f,t,dt,P,!!(convo&&convo.f===f)); });
    { const adt=still?1e-6:dt; L.anim.forEach(fn=>fn(t,adt)); }
    if(PETS3D) PETS3D.tick(dt,t,P,L);
    document.body.classList.toggle('saying',!say.hidden); near=(convo||busy||paused||CL)?null:hold?((L.spots||[]).find(q=>q.holdOK)||null):nearest(); /* V130: while sat, only what belongs to the sitting (the fishing rod's Reel / Stand) */ talkB.hidden=!near&&!convo; if(near) talkB.textContent=near.label||'Talk'; else if(convo) talkB.textContent='Next';
    if(convo&&convo.f&&Math.hypot(convo.f.x-P.x,convo.f.z-P.z)>3.2){ convo=null; say.hidden=true; }
    const z=L.zone?L.zone(P):''; if(z!==lastZone){ lastZone=z; zoneEl.textContent=z; }
    const CQ=L.close||L.interior, AS=ACTOR_S(L), EYE=L.interior?1.6*AS:L.close?0.9:1, HY=L.interior?1.2*AS:L.close?0.9*CLOSE_S:0.9;   // indoors: a low camera at his shoulder, as in Hyrule's houses
    { const tg=typeof COMBAT!=='undefined'&&L.combat&&COMBAT.lockTarget(); const want=tg&&tg.alt>0.6?tg.alt:0; airLook+=(want-airLook)*Math.min(1,dt*(want>airLook?3:1.5)); }   // V113: locked on a foe in the air, the camera sinks and tilts up to keep it in view
    const PIT=pitch-airLook*0.09;
    tmp.set(P.x+Math.sin(yaw)*Math.cos(PIT)*dist, P.y+(ps<1?1.2*ps+0.25:EYE)+Math.sin(PIT)*dist, P.z+Math.cos(yaw)*Math.cos(PIT)*dist);
    if(L.clamp) L.clamp(tmp);
    // pull in when a wall, a house or a tree stands between the knight and the camera; boxed in close (a forest
    // mouth, an alley), rise over it instead
    if(L.camBlock){ const hy=P.y+(ps<1?0.9*ps+0.35:HY);
      const hitAt=(cx,cy,cz)=>{ const dx=cx-P.x, dy=cy-hy, dz=cz-P.z, D=Math.hypot(dx,dz), n=Math.ceil(D/0.25); for(let i=2;i<=n;i++){ const f=i/n; if(L.camBlock(P.x+dx*f,P.z+dz*f,hy+dy*f)) return Math.max(0.12,(i-1.5)/n-0.7/Math.max(0.5,D)); } return 1; };
      const pose=(pa,ya)=>{ const pp=Math.min(1.35,PIT+pa), yy=yaw+ya; return {cx:P.x+Math.sin(yy)*Math.cos(pp)*dist, cy:P.y+(ps<1?1.2*ps+0.25:EYE)+Math.sin(pp)*dist, cz:P.z+Math.cos(yy)*Math.cos(pp)*dist}; };
      let best=null;
      if(CQ){ best=pose(0,0); best.k=hitAt(best.cx,best.cy,best.cz); }
      else {   // V110, the Hyrule way: keep the angle you chose and pull in along it; failing that, slide a little round the corner;
               //  only as a last resort lift over the top. The slide and the lift ease in and out, so the camera glides, never jumps.
        let bs=-9, bp=0, by=0; outer: for(const pa of [0,0.22,0.45,0.8]) for(const ya of [0,-0.32,0.32,-0.65,0.65]){ const q=pose(pa,ya), k=Math.min(1,hitAt(q.cx,q.cy,q.cz)), sc=(k>=0.42?k:k*0.5)-pa*0.5-Math.abs(ya)*0.28;
          if(sc>bs){ bs=sc; bp=pa; by=ya; } if(pa===0&&ya===0&&k>=0.98) break outer; }
        camPa+=(bp-camPa)*Math.min(1,dt*2.6); camYa+=(by-camYa)*Math.min(1,dt*2.6); best=pose(camPa,camYa); best.k=hitAt(best.cx,best.cy,best.cz); }
      if(snapCam>0) kS=best.k; kS+=(best.k-kS)*Math.min(1,dt*(best.k<kS?14:1.8)); best.k=Math.min(best.k,kS);   // pull in at once, ease back out slowly: no pumping in and out at every corner
      tmp.set(P.x+(best.cx-P.x)*best.k,hy+(best.cy-hy)*best.k+(best.k<1?0.15:0)+(L.interior?Math.max(0,0.85-best.k)*1.1*AS:0),P.z+(best.cz-P.z)*best.k); 
      // V160: a hard stop — whatever the easing, the camera never ends inside stone: walk in along the line to the last clear point
      { const HB=L.camHard; if(HB&&HB(tmp.x,tmp.z,tmp.y)){   /* only where the level knows exactly what is stone (the catacombs, the chapels) */ const dx=tmp.x-P.x, dy=tmp.y-hy, dz=tmp.z-P.z, D=Math.hypot(dx,dy,dz)||1; let f=0.2/D;
        for(let i=1;i<=40;i++){ const u=i/40; if(u*D<0.2) continue; if(HB(P.x+dx*u,P.z+dz*u,hy+dy*u)){ f=Math.max(0.2/D,(i-1.5)/40); break; } f=u; }
        tmp.set(P.x+dx*f,hy+dy*f,P.z+dz*f); kS=Math.min(kS,f); } } }   // indoors, backed against a wall: up, and looking down over his shoulder
    if(!L.interior&&L.ground){ const gy=L.ground(tmp.x,tmp.z)+0.35; if(tmp.y<gy) tmp.y=gy; }
    if(CQ){ const sh=L.interior?0.52*AS:0.22; tmp.x+=Math.cos(yaw)*sh; tmp.z-=Math.sin(yaw)*sh; if(L.clamp) L.clamp(tmp); }   // over his right shoulder, so the way ahead isn't all helmet
    K.visible=!CQ||cam.position.distanceTo(K.position)>(L.interior?0.7*AS:0.85);   // backed against a wall, the camera would sit inside him
    { const tg=typeof COMBAT!=='undefined'&&L.combat&&COMBAT.lockTarget(); const want=tg?Math.min(0.5,0.12+Math.hypot(tg.x-P.x,tg.z-P.z)*0.05):0; lockMix+=(want-lockMix)*Math.min(1,dt*4); if(tg){ lockPt.x=tg.x; lockPt.z=tg.z; }   // locked on: frame the foe as well as you
      if(lockMix>0.005){ tmp.x-=(lockPt.x-P.x)*lockMix*0.6; tmp.z-=(lockPt.z-P.z)*lockMix*0.6; tmp.y+=lockMix*0.8; } }
    if(!Number.isFinite(P.y)) P.y=L.ground?L.ground(P.x,P.z)||0:0; if(!Number.isFinite(tmp.x+tmp.y+tmp.z)) tmp.set(P.x,P.y+2.5,P.z+3.5); if(!Number.isFinite(cam.position.x+cam.position.y+cam.position.z)) cam.position.copy(tmp);   /* V176c: a bad height never sticks the camera in nowhere */
    /* V414: THE KNIGHT STAYS PUT ON THE SCREEN. The whole camera used to glide after its target, so turning the view left him
       sliding off-centre for a beat (a tester felt dizzy). Now only the knight's own travel is smoothed (camF follows him); the
       angle you turn to is applied at once, so he sits in the same spot on screen while you look around. */
    if(snapCam>0||!camF.ok){ camF.set(P.x,P.y,P.z); camF.ok=true; } else camF.lerp(_cP.set(P.x,P.y,P.z),Math.min(1,dt*12));
    if(snapCam>0){ cam.position.copy(tmp); snapCam--; } else cam.position.set(tmp.x+(camF.x-P.x),tmp.y+(camF.y-P.y),tmp.z+(camF.z-P.z)); { const HB=L.camHard; if(HB&&HB(cam.position.x,cam.position.z,cam.position.y)&&!HB(tmp.x,tmp.z,tmp.y)) cam.position.copy(tmp); }   /* V160: gliding after the knight, never through the stone: if the glide is in a wall, go straight to the clear spot */ const upK=Math.max(0,0.14-PIT)*dist*1.15+airLook*0.55; cam.lookAt(P.x+(lockPt.x-P.x)*lockMix+(CQ?-Math.sin(yaw)*(L.interior?2.6*AS:1.2):0),P.y+(ps<1?0.9*ps+0.35:HY)+(L.cam.lookH||0)+upK,P.z+(lockPt.z-P.z)*lockMix+(CQ?-Math.cos(yaw)*(L.interior?2.6*AS:1.2):0));   // in close quarters, look past him down the way ahead
    if(typeof COMBAT!=='undefined'&&COMBAT.shakeAmt>0.001&&!calm){ const a=COMBAT.shakeAmt*(ps<1?0.6:1); cam.position.x+=(Math.random()-0.5)*a; cam.position.y+=(Math.random()-0.5)*a; cam.position.z+=(Math.random()-0.5)*a; }   // the blow lands
    if(L.follow) L.follow(P);
    if(L.cine) L.cine(cam,dt);   /* V150: a level's own cutscene camera (it blends from the follow camera and back) */
    if(typeof COMBAT!=='undefined'&&COMBAT.aimCam&&L.combat&&!L.cine) COMBAT.aimCam(cam,dt);   /* V231: the bow's over-the-shoulder aim */
    { const want=fpOK()?1:0; fpMix+=(want-fpMix)*Math.min(1,dt*(want?7:9)); if(fpMix<0.002) fpMix=0;   /* V237: first person */
      const hide=fpMix>0.35; if(hide!==fpHid){ fpHid=hide; if(K._head) K._head.visible=!hide; if(K._plume) K._plume.visible=!hide; }
      if(fpMix>0){ K.visible=true; const ps2=Math.max(0.5,VIEWMODE.ps(L)); K.updateMatrixWorld(true); if(K._head){ K._head.localToWorld(_fpE.set(0,0.1,0)); const z=(K._fpZ!==undefined?K._fpZ:-0.2)*(K.scale.y||1); _fpE.x-=Math.sin(yaw)*z; _fpE.z-=Math.cos(yaw)*z; } else   /* V239: set back along the look, not the head — a bow-draw turns his head and shoulders aside */ _fpE.set(P.x,P.y+1.6*ps2,P.z);
        const el=fpElev(), ce=Math.cos(el), fw=_fpT.set(-Math.sin(yaw)*ce,Math.sin(el),-Math.cos(yaw)*ce);
        _fpE.x-=Math.sin(yaw)*0.06*ps2; _fpE.z-=Math.cos(yaw)*0.06*ps2;   // just before the visor
        cam.getWorldDirection(_fpL); _fpL.multiplyScalar(8).add(cam.position);
        cam.position.lerp(_fpE,fpMix); const tgt=_fpT.multiplyScalar(8).add(_fpE); cam.lookAt(_fpL.lerp(tgt,fpMix)); }
      if(fpMix>0||fpFov){ const base=L.combat&&typeof COMBAT!=='undefined'&&COMBAT.aimCam?cam.fov:(ENGINE.fov0||55), f=base*(1+(K._fpFov!==undefined?K._fpFov:0.45)*fpMix); if(Math.abs(cam.fov-f)>0.01){ cam.fov=f; cam.updateProjectionMatrix(); } fpFov=fpMix>0; } }   // a wider eye, so his hands are in it
    if(window.__view){ cam.position.set(...window.__view.p); cam.lookAt(...window.__view.l); }
    if(typeof LIGHTPOOL!=='undefined'&&LIGHTPOOL) LIGHTPOOL.tick(L,P,L.id==='world');   // V410: four pool lamps stand in for the realm's
    /* V410: on Low and Medium the sun's shadow map is redrawn every other frame (it was half the draw calls of a frame) */
    { const tier=(typeof HUD!=='undefined'&&HUD.tier)||'high'; R.shadowMap.autoUpdate=false; if(tier==='high'||tier==='ultra'||(shN++%2)===0||snapCam>0) R.shadowMap.needsUpdate=true; }
    { const PO=window.KLK_POST; if(PO&&PO.on) PO.render(L.scene,cam); else R.render(L.scene,cam); } requestAnimationFrame(frame); }   /* V135: High/Ultra draw through post.js */

  return { REST_POSE, gnow:()=>gms, pace:PACE, add, get, go, start, speak, set redirect(f){ redirect=f; }, get redirect(){ return redirect; }, P, K, cam, renderer:R, moveInput:()=>moveDir()||{x:0,z:0}, levels, hud, dressKnight, get level(){ return L; }, unstick:(q)=>unstick(L,q), talking:()=>convo&&convo.f, get yaw(){ return yaw; }, set yaw(v){ yaw=v; }, get pitch(){ return pitch; }, set pitch(v){ pitch=v; }, get fp(){ return FP; }, set fp(v){ FP=!!v; try{ localStorage.setItem('klk3d_fp',FP?'1':'0'); }catch(e){} if(FP) pitch=0.45; }, get fpMix(){ return fpMix; }, get busy(){ return busy; }, hold(s,mode){ holdT=s; holdMode=mode||null; }, get holdMode(){ return holdT>0?holdMode:null; }, knock(fx,fz){ if(J.on||(L&&L.mounted&&L.mounted())) return false; const dx=P.x-fx, dz=P.z-fz, d=Math.hypot(dx,dz)||1; P.face=Math.atan2(-dx,-dz); holdT=2.65; holdMode='knock'; K._kn=0; K._kmode=false; J.kx=dx/d; J.kz=dz/d; J.kt=0.55; if(typeof SFX!=='undefined'&&SFX.play) try{ SFX.play('knock'); }catch(_){} return true; },   /* V165: shoved over (Dylan): he faces the shove and goes down backwards */ get holding(){ return holdT>0; }, calm, get ps(){ return ps; }, get airH(){ return J.h; }, pad:PAD, get airborne(){ return J.on; }, jump, plunge(){ if(J.on&&J.h>0.15){ J.v=Math.min(J.v,-10); return true; } return false; } };
})();
