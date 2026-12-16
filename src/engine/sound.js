// ════════════════════════════════════════════════════════════════
//  SOUND (V145) — the 2D game's music and effects (audio2d.js), set to the 3D world:
//   · MUSIC by place — Luminar's theme out on the realm (the Homestead's own song on your land), the inn hearth, the chapel
//     song in a sanctuary, the dungeon recording on a chapel's floors (the boss chiptune when its guardian is up and near),
//     the forest recording in the woods, each portal world's own (Tabor breathes out once it's thawed), the Deep's
//     underwater song, the sail tune on the water, the finale at Abaddon's throne; the town tune in other rooms. Moving
//     between places the recordings fade across one another (a recording you leave keeps its place, and picks up where it
//     left off when you come back).
//   · EFFECTS on what happens — every swing, blow, guard, roll, the knight hurt, a demon's growl as it winds up, its fall,
//     the boss's roar; footsteps by the ground underfoot (earth, stone, planks, sand, snow, shallows); hooves; doors and
//     portals; coins and levelling up; potions; the fish biting; the menus and the turning of a dialogue page.
//   · AMBIENCE, made on the fly: wind (stronger high up, on the wing and in storms), rain and thunder, the sea on a shore,
//     birds by day, crickets at night, a crackling hearth in an inn or by a camp's embers.
//  The levels are the 2D game's own (☰ → Sound; saved in 'klk_audio', shared with the 2D game). SFX.play(name, ...args)
// ════════════════════════════════════════════════════════════════
const SFX=(function(){
  const AU=AUDIO2D, au=AU.audio, RT=AU.RTRACKS, X=AU.sfx;
  const lv=()=>ENGINE.level, id=()=>(lv()&&lv().id)||'', S=()=>GAME.S||{};
  /* V146: the parry — steel turned on steel, ringing high and clean */
  X.parry=()=>{ if(!au.sfxOn||!AU.A()) return; [2637,3951,5274].forEach((f,i)=>AU.tone(null,{type:i?'sine':'triangle',f0:f,f1:f*0.98,dur:0.45-i*0.12,gain:[0.26,0.12,0.06][i],attack:0.001})); AU.noise(null,{dur:0.06,fc:4200,q:0.8,gain:0.18,decay:2.5}); AU.tone(null,{type:'square',f0:180,f1:60,dur:0.1,gain:0.1,filter:'lowpass',fc:900}); };
  /* V165: a chest opening — the latch gives, the hinge creaks, the lid thumps back on its stop, and a bright chime of
     treasure (a fuller one, and a shimmer, for a great chest) */
  X.chestOpen=(great)=>{ if(!au.sfxOn||!AU.A()) return; const tn=o=>AU.tone(null,o), nz=o=>AU.noise(null,o);
    nz({dur:0.05,fc:2400,q:2.2,gain:0.26,decay:3}); tn({type:'triangle',f0:980,f1:520,dur:0.05,gain:0.1});
    tn({type:'sawtooth',f0:190,f1:310,dur:0.42,gain:0.05,filter:'bandpass',fc:820,fc1:1500,q:7,delay:0.1,attack:0.06});
    tn({type:'sawtooth',f0:300,f1:200,dur:0.26,gain:0.035,filter:'bandpass',fc:1300,fc1:900,q:8,delay:0.4,attack:0.04});
    nz({dur:0.14,fc:320,fc1:160,q:1.2,gain:0.22,decay:2.2,delay:0.66}); tn({type:'sine',f0:120,f1:60,dur:0.16,gain:0.14,delay:0.66});
    const notes=great?[784,1047,1319,1568,2093,2637]:[1047,1319,1568,2093];
    notes.forEach((f,i)=>{ tn({type:'triangle',f0:f,dur:0.75,gain:0.075,delay:0.42+i*0.075,attack:0.005}); tn({type:'sine',f0:f*2,dur:0.4,gain:0.025,delay:0.42+i*0.075}); });
    if(great) for(let i=0;i<8;i++) tn({type:'sine',f0:2600+((i*977)%1400),dur:0.18,gain:0.03,delay:0.9+i*0.06}); };
  /* V165: knocked down — a scuffle of feet, the clank of armour hitting the ground, a grunt */
  X.knock=()=>{ if(!au.sfxOn||!AU.A()) return; const tn=o=>AU.tone(null,o), nz=o=>AU.noise(null,o);
    nz({dur:0.12,fc:1800,fc1:700,q:0.8,gain:0.12,decay:2}); nz({dur:0.25,fc:900,fc1:260,q:0.7,gain:0.3,decay:2.4,delay:0.6}); tn({type:'sine',f0:140,f1:55,dur:0.22,gain:0.22,delay:0.6});
    [1900,2500,3300].forEach((f,i)=>tn({type:'triangle',f0:f,f1:f*0.97,dur:0.35,gain:0.05,delay:0.62+i*0.03})); tn({type:'sawtooth',f0:180,f1:120,dur:0.18,gain:0.04,filter:'lowpass',fc:700,delay:0.58}); };
  /* V315: the guardians that move (bossmove.js) — water, wings, the scrape of iron under the floor */
  X.splash=()=>{ if(!au.sfxOn||!AU.A()) return; const nz=o=>AU.noise(null,o); nz({dur:0.35,fc:1400,fc1:420,q:0.6,gain:0.2,decay:2.2}); nz({dur:0.5,fc:3200,fc1:1500,q:0.5,gain:0.06,decay:1.6,delay:0.05}); };
  X.wingbeat=()=>{ if(!au.sfxOn||!AU.A()) return; const nz=o=>AU.noise(null,o); nz({dur:0.18,fc:520,fc1:240,q:0.9,gain:0.16,decay:2.6}); };
  X.step=()=>{ if(!au.sfxOn||!AU.A()) return; const nz=o=>AU.noise(null,o); nz({dur:0.12,fc:900,fc1:500,q:1.2,gain:0.07,decay:2.4}); };
  function play(n,...a){ try{ const f=X[n]; if(f) f(...a); }catch(e){} }
  // ── where am I: the music for this place ──
  function bossNear(){ const L=lv(), c=L&&L.combat; if(!c||!c.foes) return false; const P=ENGINE.P;
    return c.foes.some(d=>d.alive&&d.boss&&!d.asleep&&Math.hypot(d.x-P.x,d.z-P.z)<16); }
  const RIDE=()=>{ const L=lv(); return L&&L.riding; };
  function musicFor(){ if(window.TITLE_UP) return 'rt:home';   /* V179: the title carries the Homestead theme, as in the 2D game */
    const i=id(), s=S();
    if(i==='finale') return 'finale';
    if(/^deep:/.test(i)) return 'rt:uw';
    if(bossNear()) return 'boss';
    if(/^(forest|glade|monkcave|robbycave)$/.test(i)) return 'rt:forest';
    if(/^chapel\d+:/.test(i)||/^cata\d/.test(i)||/^mistral:chapel/.test(i)||/^sunfall:lamp/.test(i)) return 'rt:dungeon';
    if(/^sanct\d/.test(i)||/^sunfall:cath/.test(i)) return 'rt:chapel';
    if(/^in:/.test(i)){ if(/inn/.test(i)) return 'rt:inn'; if(/^in:home_/.test(i)) return 'rt:home'; return 'town'; }
    if(i==='surf'||i==='regatta') return 'sail';
    if(i==='pw:mistral') return 'rt:mistral';
    if(i==='pw:tabor') return s.tabor&&s.tabor.thawed?'rt:taborclean':'rt:tabor';
    if(i==='pw:sunfall'||/^sunfall:/.test(i)) return 'rt:sunfall';
    if(i==='keep') return 'band';   /* V283: the king's minstrels (minstrels.js) */
    if(/^(lists|petring|school:|marioHut|mistral:throne|sunfall:house)/.test(i)) return 'town';
    if(i==='world'){ if(s.boating) return 'sail'; const L=lv(), P=ENGINE.P; if(L.region&&L.region(Math.floor(P.x),Math.floor(P.z))==='homestead') return 'rt:home'; return 'rt:theme'; }
    return 'rt:theme'; }
  // ── playing it: the recordings fade across one another; the chiptunes start and stop on the beat ──
  let want=null, lastT=performance.now();
  function musicTick(dt){ want=musicFor(); const rk=want&&want.slice(0,3)==='rt:'?want.slice(3):null, ok=rk&&RT[rk]&&!RT[rk].dead&&au.musicOn;
    for(const k in RT){ const t=RT[k]; if(t.dead) continue; const on=ok&&k===rk; if(t.fk===undefined) t.fk=0;
      if(on){ if(!t.want) AU.rtStart(t); t.fk=Math.min(1,t.fk+dt/1.4); }
      else if(t.want){ t.fk=Math.max(0,t.fk-dt/1.1); if(t.fk<=0) AU.rtPause(t); }
      if(t.want){ AU.rtApplyVol(t); AU.rtTick(t); } }
    /* no recording (or the file's missing): the 2D game's chiptune for it (Luminar's theme falls back to the overworld tune) */
    if(typeof MINSTRELS!=='undefined'){ const L=lv(), RQ=MINSTRELS.req&&MINSTRELS.req.lv===L, band=(want==='band'||RQ)&&au.musicOn, M=L&&(L.band||RQ&&L.bardAt), P=ENGINE.P; if(RQ) want=null; let v=1; if(M&&P){ const d=Math.hypot(P.x-M.x,P.z-M.z); v=0.5+0.5*Math.max(0,Math.min(1,1-(d-2.5)/16)); } MINSTRELS.on(band,v); if(want==='band') want=null; }
    let seq=ok?null:(rk?({theme:'overworld',home:'overworld',dungeon:'dungeon',forest:'forest',inn:'town',chapel:'town'}[rk]||null):want);
    if(!au.musicOn) seq=null;
    if(seq!==au.trackId){ if(seq) AU.musicPlay(seq); else AU.musicStop(); }
    AU.musicPump(); }
  AU.onUpdate=()=>{ for(const k in RT){ const t=RT[k]; if(t.want&&!au.musicOn) AU.rtPause(t); } };
  // ── a sound for the ground underfoot ──
  const tn=(o)=>AU.tone(null,o), nz=(o)=>AU.noise(null,o);
  let flip=0;
  function step(surf,soft){ if(!au.sfxOn||!AU.A()) return; flip^=1; const k=soft?0.55:1; if(typeof PAD!=='undefined'&&PAD.rumble&&(surf==='plank'||surf==='stone')) PAD.rumble(0,surf==='plank'?0.12:0.06,45);
    if(surf==='stone') { nz({dur:0.08,fc:flip?1500:1300,fc1:520,q:1.0,gain:0.12*k,decay:2.4}); tn({type:'triangle',f0:flip?290:260,f1:140,dur:0.07,gain:0.04*k}); }
    else if(surf==='wood'){ nz({dur:0.09,fc:flip?700:600,fc1:240,q:1.4,gain:0.12*k,decay:2.2}); tn({type:'sine',f0:flip?150:130,f1:70,dur:0.1,gain:0.07*k}); }
    else if(surf==='sand'){ nz({dur:0.13,fc:2600,fc1:900,q:0.6,gain:0.07*k,decay:1.4}); }
    else if(surf==='snow'){ nz({dur:0.16,fc:flip?900:760,fc1:300,q:0.9,gain:0.1*k,decay:1.2}); nz({dur:0.06,fc:3200,q:2,gain:0.025*k,decay:2,delay:0.04}); }
    else if(surf==='water'){ nz({dur:0.22,fc:1800,fc1:600,q:0.7,gain:0.1*k,decay:1.3}); nz({dur:0.1,fc:3600,q:1.2,gain:0.04*k,decay:2,delay:0.05}); }
    else if(surf==='plank'){ nz({dur:0.09,fc:flip?650:560,fc1:220,q:1.5,gain:0.13*k,decay:2.2}); tn({type:'sine',f0:flip?120:105,f1:60,dur:0.12,gain:0.08*k});
      if(Math.random()<0.22) tn({type:'sawtooth',f0:170+Math.random()*60,f1:120,dur:0.28,gain:0.018*k,filter:'bandpass',fc:900,fc1:600,q:9,delay:0.05,attack:0.05}); }   /* V365: boards that give a little, and now and then creak */
    else if(surf==='gravel'){ for(let i=0;i<3;i++) nz({dur:0.04,fc:1700+Math.random()*1400,q:1.4,gain:0.05*k,decay:2.2,delay:i*0.018+Math.random()*0.01}); nz({dur:0.08,fc:420,fc1:200,q:0.8,gain:0.06*k,decay:2.4}); }
    else if(surf==='grass'){ nz({dur:0.12,fc:flip?3400:3000,fc1:1800,q:0.5,gain:0.035*k,decay:1.5}); nz({dur:0.07,fc:280,fc1:140,q:0.8,gain:0.06*k,decay:2.6}); }
    else { nz({dur:0.075,fc:flip?380:300,fc1:150,q:0.8,gain:0.1*k,decay:2.6}); tn({type:'sine',f0:flip?95:80,f1:52,dur:0.07,gain:0.045*k}); nz({dur:0.06,fc:2400,q:1.5,gain:0.016*k,decay:2.5}); } }
  const WATER=new Set([3,20,21,29]), STONE=new Set([5,6,8,10,14]), PLANK=new Set([12]), GRAVEL=new Set([2]), GRASS=new Set([0,18]), TREES=new Set([1,7,33]);
  function surface(){ const i=id(), L=lv(), P=ENGINE.P;
    if(/^in:/.test(i)) return /keep|forge|guard/.test(i)?'stone':'wood';
    if(/^(chapel|cata|sanct|keep|deep|mistral:|sunfall:|finale|monkcave|robbycave|school)/.test(i)) return 'stone';
    if(!L||!L.T) return 'earth'; const tx=Math.floor(P.x), tz=Math.floor(P.z), t=L.T(tx,tz);
    /* V365: up in the trees, on a bridge or a wall: what's underfoot is the deck, not the ground below */
    const TT=L.treetops; if(TT&&TT.up){ const q=TT.bridgeAt&&TT.bridgeAt(P.x,P.z); if(q&&q.b.stone) return 'stone'; return 'plank'; }
    if(WATER.has(t)) return 'water'; if(STONE.has(t)) return 'stone'; if(PLANK.has(t)) return 'plank'; if(GRAVEL.has(t)) return 'gravel';
    if(L.desert&&L.desert(tx,tz)) return 'sand'; if(i==='pw:tabor'&&!(S().tabor&&S().tabor.thawed)) return 'snow';
    if(L.weather&&L.weather.climate&&L.weather.climate(P.x,P.z)==='snow'&&L.trek&&L.trek.box){ const b=L.trek.box; if(P.x>=b[0]&&P.x<=b[2]&&P.z>=b[1]&&P.z<=b[3]) return 'snow'; }
    return GRASS.has(t)?'grass':'earth'; }
  // ── the ambience: wind, rain, the sea, birds, crickets, a hearth — all made here, nothing to load ──
  let amb=null;
  function loopSrc(c,buf,type,fc,q){ const s=c.createBufferSource(); s.buffer=buf; s.loop=true; const f=c.createBiquadFilter(); f.type=type; f.frequency.value=fc; f.Q.value=q||0.7; const g=c.createGain(); g.gain.value=0; const pn=c.createStereoPanner(); s.connect(f); f.connect(g); g.connect(pn); pn.connect(amb.bus); s.start(0,Math.random()*3); return {s,f,g,pn}; }
  /* V366: where a sound at (x,z) sits, left to right, from where the camera looks; and how loud it carries */
  const panAt=(x,z)=>{ try{ const cam=ENGINE.cam, e=cam.matrixWorld.elements, dx=x-cam.position.x, dz=z-cam.position.z, L=Math.hypot(dx,dz)||1; return Math.max(-0.9,Math.min(0.9,(dx*e[0]+dz*e[2])/L)); }catch(e){ return 0; } };
  const farAt=(x,z,R)=>{ const P=ENGINE.P; return Math.max(0,Math.min(1,1-Math.hypot(x-P.x,z-P.z)/(R||40))); };
  function buildAmb(){ const c=AU.A(); if(!c||amb) return amb; amb={bus:c.createGain()}; amb.bus.gain.value=1; amb.bus.connect(au.sfxBus);
    const n=c.sampleRate*4; const brown=c.createBuffer(1,n,c.sampleRate), white=c.createBuffer(1,n,c.sampleRate), fire=c.createBuffer(1,n,c.sampleRate);
    { const d=brown.getChannelData(0); let l=0; for(let i=0;i<n;i++){ l=(l+0.02*(Math.random()*2-1))/1.02; d[i]=l*3.2; } }
    { const d=white.getChannelData(0); for(let i=0;i<n;i++) d[i]=Math.random()*2-1; }
    { const d=fire.getChannelData(0); let lp=0; for(let i=0;i<n;i++){ lp=lp*0.985+(Math.random()*2-1)*0.015; d[i]=lp*1.6; if(Math.random()<0.0009){ const L=40+Math.random()*260, a=0.25+Math.random()*0.5; for(let j=0;j<L&&i+j<n;j++) d[i+j]+=(Math.random()*2-1)*a*Math.exp(-j/(L*0.25)); } } }
    /* V365: a river's babble — water over stones, little gulps and trickles on a running bed */
    const babble=c.createBuffer(1,n,c.sampleRate); { const d=babble.getChannelData(0); let lp=0; for(let i=0;i<n;i++){ lp=lp*0.9+(Math.random()*2-1)*0.1; d[i]=lp*0.9; } for(let k=0;k<n/900;k++){ const at=Math.random()*n|0, f=500+Math.random()*900, L=300+Math.random()*900, a=0.12+Math.random()*0.18; for(let j=0;j<L&&at+j<n;j++){ const e=Math.sin(Math.PI*j/L); d[at+j]+=Math.sin(2*Math.PI*f*(1+j/L*0.6)*j/c.sampleRate)*a*e; } } }
    /* V365: a town's murmur — many voices far off, rising and falling (brown noise shaped like speech) */
    const crowd=c.createBuffer(1,n,c.sampleRate); { const d=crowd.getChannelData(0); let l=0, env=0, tgt=0.5; for(let i=0;i<n;i++){ if(i%600===0) tgt=0.25+Math.random()*0.75; env+=(tgt-env)*0.004; l=(l+0.05*(Math.random()*2-1))/1.05; d[i]=l*4*env; } }
    amb.river=loopSrc(c,babble,'bandpass',1400,0.55); amb.crowd=loopSrc(c,crowd,'bandpass',620,0.9); amb.leaves=loopSrc(c,white,'highpass',3800,0.5);
    amb.wind=loopSrc(c,brown,'lowpass',520,0.6); amb.rain=loopSrc(c,white,'bandpass',3200,0.35); amb.sea=loopSrc(c,brown,'lowpass',900,0.5); amb.fire=loopSrc(c,fire,'lowpass',2600,0.7);
    amb.t={wind:0,rain:0,sea:0,fire:0}; amb.next={}; amb.riverN=0; amb.treeN=0; amb.nextBird=2; amb.nextCrick=1; amb.nextThunder=12; amb.seaN=0; amb.scan=0; return amb; }
  function ease(node,v){ const c=au.ctx; node.g.gain.setTargetAtTime(v,c.currentTime,0.6); }
  function chirp(){ const b=2200+Math.random()*1800, n=2+(Math.random()*4|0); for(let i=0;i<n;i++) tn({type:'sine',f0:b*(1+Math.random()*0.1),f1:b*(1.25+Math.random()*0.35),dur:0.06+Math.random()*0.05,gain:0.018+Math.random()*0.012,delay:i*(0.09+Math.random()*0.05),attack:0.006}); }
  function crickets(){ for(let i=0;i<3;i++) tn({type:'sine',f0:4300,f1:4300,dur:0.03,gain:0.008,delay:i*0.05,attack:0.003}); }
  // V365: the voices of the places — all on the ambience bus, so the ☰ → Sound slider for it turns them down together
  let vPan=0, vGain=1; const at=o=>AU.tone(amb.bus,Object.assign(o,{pan:vPan,gain:(o.gain||0.2)*vGain})), an=o=>AU.noise(amb.bus,Object.assign(o,{pan:vPan,gain:(o.gain||0.2)*vGain}));
  function voiceAt(v,x,z){ vPan=panAt(x,z); vGain=0.35+0.65*farAt(x,z,34); try{ VOICE[v](); }finally{ vPan=0; vGain=1; } }
  const VOICE={
    gull(){ const n=1+(Math.random()*3|0), f=1500+Math.random()*500; for(let i=0;i<n;i++){ at({type:'sawtooth',f0:f*1.25,f1:f*0.7,dur:0.32,gain:0.012,filter:'bandpass',fc:2200,q:3,delay:i*0.38,attack:0.02}); at({type:'sine',f0:f*1.3,f1:f*0.75,dur:0.3,gain:0.014,delay:i*0.38,attack:0.02}); } },
    shipbell(){ [0,0.9].forEach(d=>[[880,0.03],[2210,0.012],[3150,0.007]].forEach(([f,g])=>at({type:'sine',f0:f,f1:f*0.995,dur:2.2,gain:g,delay:d,attack:0.002}))); },
    anvil(){ const n=2+(Math.random()*3|0); for(let i=0;i<n;i++){ const d=i*0.42+Math.random()*0.05; [[1320,0.02],[2640,0.009],[3910,0.006]].forEach(([f,g])=>at({type:'triangle',f0:f,f1:f*0.99,dur:0.5,gain:g,delay:d,attack:0.001})); an({dur:0.04,fc:3000,q:1.5,gain:0.02,decay:2.5,delay:d}); } },
    chapelbell(){ for(let i=0;i<3;i++){ const d=i*2.1; [[392,0.04],[784,0.018],[935,0.012],[1176,0.008],[1568,0.005]].forEach(([f,g])=>at({type:'sine',f0:f,f1:f*0.997,dur:4.2,gain:g,delay:d,attack:0.003})); } },
    woodpecker(){ const n=8+(Math.random()*8|0); for(let i=0;i<n;i++) an({dur:0.02,fc:1500,q:4,gain:0.035,decay:3,delay:i*0.055}); },
    owl(){ const f=330+Math.random()*40; [[0,0.35],[0.55,0.25],[0.85,0.5]].forEach(([d,L])=>at({type:'sine',f0:f*1.04,f1:f*0.92,dur:L,gain:0.03,delay:d,attack:0.06})); },
    frog(){ const n=2+(Math.random()*3|0), f=180+Math.random()*120; for(let i=0;i<n;i++) at({type:'square',f0:f,f1:f*0.8,dur:0.09,gain:0.012,filter:'bandpass',fc:600,q:4,delay:i*0.16}); },
    creak(){ at({type:'sawtooth',f0:140+Math.random()*80,f1:90+Math.random()*60,dur:0.5+Math.random()*0.4,gain:0.016,filter:'bandpass',fc:800,fc1:520,q:10,attack:0.12}); },
    laugh(){ const f=240+Math.random()*120; for(let i=0;i<3+(Math.random()*3|0);i++) at({type:'sawtooth',f0:f*(1-i*0.04),f1:f*0.9,dur:0.12,gain:0.006,filter:'bandpass',fc:900,q:3,delay:i*0.16,attack:0.02}); },
    hammer(){ const n=2+(Math.random()*3|0); for(let i=0;i<n;i++){ an({dur:0.06,fc:700,q:1.2,gain:0.04,decay:2.6,delay:i*0.5}); at({type:'sine',f0:180,f1:90,dur:0.08,gain:0.02,delay:i*0.5}); } },
    camel(){ an({dur:0.5,fc:500,fc1:300,q:2,gain:0.02,decay:1.2}); }, // (a grumble from the caravan lines)
    chime(){ const b=[1568,1760,2093,2349,2637]; for(let i=0;i<3+(Math.random()*3|0);i++){ const f=b[Math.random()*b.length|0]; at({type:'sine',f0:f,f1:f,dur:1.6,gain:0.008,delay:i*0.25+Math.random()*0.15,attack:0.002}); } } };
  /* what each town sounds like beyond its murmur: [voice, how often (seconds), by day / by night / any] */
  const TOWNV={ Hearthvale:[['hammer',14,'day'],['laugh',11,'day']], Ironhold:[['anvil',6,'day'],['hammer',10,'day']], Saltmere:[['gull',5,'day'],['shipbell',28,'any']],
    Thornwood:[['woodpecker',12,'day'],['chime',9,'any'],['owl',14,'night']], Dusthaven:[['camel',20,'day'],['chime',13,'any']], Crystalpeak:[['chime',10,'any'],['hammer',16,'day']],
    Ashfield:[['hammer',12,'day'],['anvil',18,'day']], Stormgate:[['laugh',8,'day'],['hammer',11,'day'],['anvil',16,'day']], Shadowmere:[['frog',6,'night'],['owl',12,'night']] };
  let lastBell=-1;
  function thunder(){ if(typeof PAD!=='undefined'&&PAD.rumble) setTimeout(()=>PAD.rumble(0.55,0.35,900),500); nz({dur:2.6,fc:220,fc1:60,q:0.5,gain:0.34,decay:1.0,filter:'lowpass',delay:0.3+Math.random()*1.4}); nz({dur:0.5,fc:900,fc1:200,q:0.6,gain:0.12,decay:2,filter:'lowpass'}); }
  function ambTick(dt){ if(!au.sfxOn){ if(amb) for(const k of ['wind','rain','sea','fire','river','crowd','leaves']) ease(amb[k],0); return; } if(!buildAmb()) return;
    amb.bus.gain.setTargetAtTime(typeof SETTINGS!=='undefined'?SETTINGS.amb:1,au.ctx.currentTime,0.2);   /* V365: ☰ → System → Sound → Ambience */
    const i=id(), L=lv(), P=ENGINE.P, s=S(); const out=i==='world'||i==='capital'||i==='hellgate'||/^pw:/.test(i)||/^road:/.test(i)||i==='northreach'||i==='glade'||i==='forest'||i==='surf'||i==='regatta';
    const wx=L&&L.weather&&L.weather.now, kind=wx?wx.kind:null, amt=wx?(wx.amount||0):0, R=RIDE(), flying=R&&R.mounted&&P.y>(L.ground?L.ground(P.x,P.z):0)+1.5;
    const night=(typeof DAYNIGHT!=='undefined'&&DAYNIGHT.state)?(DAYNIGHT.state().night||0):0;
    /* the sea: how much water lies round you (looked at a few times a second) */
    amb.scan-=dt; if(amb.scan<=0){ amb.scan=0.4; let w=0, rv=0, tr=0, rx=0, rz=0, sx=0, sz=0; if(out&&L&&L.T){ const tx=Math.floor(P.x), tz=Math.floor(P.z); for(let dz=-7;dz<=7;dz+=2) for(let dx=-7;dx<=7;dx+=2){ const t=L.T(tx+dx,tz+dz);
        if(WATER.has(t)){ const k=L.waterKind?L.waterKind(tx+dx,tz+dz):1; if(k===2){ rv++; rx+=dx; rz+=dz; } else if(k===1||!k){ w++; sx+=dx; sz+=dz; } } else if(TREES.has(t)) tr++; } }
      amb.riverAt=rv?[P.x+rx/rv,P.z+rz/rv]:null; amb.seaAt=w?[P.x+sx/w,P.z+sz/w]:null;
      amb.seaN=w/64; amb.riverN=Math.min(1,rv/10); amb.treeN=tr/64;
      /* V365: which town am I in, and how far in */
      amb.town=null; amb.townK=0; if(i==='capital'){ amb.town='Stormgate'; amb.townK=1; } else if(i==='hellgate'){ amb.town='Hellgate'; amb.townK=1; } else if(out&&i==='world'&&typeof WORLD_DATA!=='undefined'){ for(const [n,x,y] of WORLD_DATA.towns||[]){ const R=n==='Stormgate'?36:(WORLD_DATA.townR&&WORLD_DATA.townR[n])||26, d=Math.hypot(P.x-x,P.z-y); if(d<R+10){ amb.town=n; amb.townK=Math.max(0,Math.min(1,(R+10-d)/14)); break; } } } }
    const high=Math.max(0,Math.min(1,((P.y||0)-3)/10));
    ease(amb.wind,out?0.035+high*0.07+(flying?0.12:0)+((kind==='storm'||kind==='snow'||kind==='sand')?0.09*amt:0):(/^(chapel|sanct)/.test(i)?0.012:0));
    amb.wind.f.frequency.setTargetAtTime(380+high*500+(flying?600:0)+Math.sin(performance.now()/2700)*120,au.ctx.currentTime,0.8);
    ease(amb.rain,out&&(kind==='rain'||kind==='storm')?0.11*amt:0);
    const sw=0.6+0.4*Math.sin(performance.now()/1000*0.7)*Math.sin(performance.now()/1000*0.23+1);
    ease(amb.sea,out?Math.min(0.16,(s.boating?0.12:0)+amb.seaN*0.22)*sw:0);
    const camp=(L&&L.sneak&&L.sneak.camps?L.sneak.camps.some(c=>Math.hypot(c.x-P.x,c.z-P.z)<7):false)||!!(L&&L.campfire&&Math.hypot(L.campfire.x-P.x,L.campfire.z-P.z)<8);
    ease(amb.fire,/^in:.*inn/.test(i)?0.07:camp?0.09:0);
    /* V366: the river and the sea from where they lie; the echo of stone halls and catacombs */
    { const ct=au.ctx.currentTime; amb.river.pn.pan.setTargetAtTime(amb.riverAt?panAt(amb.riverAt[0],amb.riverAt[1])*0.8:0,ct,0.25); amb.sea.pn.pan.setTargetAtTime(amb.seaAt?panAt(amb.seaAt[0],amb.seaAt[1])*0.7:0,ct,0.3);
      const wet=/^(cata|chapel\d)/.test(i)?0.5:/^(sanct|keep|deep|mistral:chapel|sunfall:cath|monkcave|robbycave)/.test(i)?0.36:/^in:/.test(i)?0.12:out&&(L&&L.shadeK||0)>0.3?0.05:0; if(au.verbWet) au.verbWet.gain.setTargetAtTime(wet,ct,0.4); }
    /* V365: rivers babble; leaves hiss in the deep wood and when the wind is up; a town murmurs by day (an inn, all day and night) */
    ease(amb.river,out?0.12*amb.riverN:0);
    const shade=L&&L.shadeK||0; ease(amb.leaves,out?Math.min(0.03,0.006+amb.treeN*0.03+shade*0.012)*(0.6+0.4*Math.sin(performance.now()/1900)):0);
    const busy=amb.town&&amb.town!=='Hellgate'?(amb.town==='Stormgate'?1.3:1)*(1-night*0.85):0; ease(amb.crowd,/^in:.*inn/.test(i)?0.05:out?0.045*amb.townK*busy:0);
    if(out&&amb.town&&TOWNV[amb.town]){ for(const [v,every,when] of TOWNV[amb.town]){ if(when==='day'&&night>0.5||when==='night'&&night<0.5) continue; const key=amb.town+v; if(amb.next[key]===undefined) amb.next[key]=every*Math.random(); amb.next[key]-=dt*amb.townK; if(amb.next[key]<=0){ amb.next[key]=every*(0.6+Math.random()*0.8); const a=Math.random()*6.28, r=6+Math.random()*16; voiceAt(v,P.x+Math.cos(a)*r,P.z+Math.sin(a)*r); } } }
    /* the sea has gulls; the deep wood has its woodpecker by day and owl by night; ponds and marsh their frogs */
    if(out&&amb.seaN>0.2&&night<0.4){ amb.next.gull=(amb.next.gull===undefined?4:amb.next.gull)-dt; if(amb.next.gull<=0){ amb.next.gull=5+Math.random()*9; const a=amb.seaAt||[P.x,P.z]; voiceAt('gull',a[0]+(Math.random()-0.5)*10,a[1]+(Math.random()-0.5)*10); } }
    if(out&&amb.treeN>0.3){ amb.next.wood=(amb.next.wood===undefined?6:amb.next.wood)-dt; if(amb.next.wood<=0){ amb.next.wood=10+Math.random()*16; const a=Math.random()*6.28; voiceAt(night>0.5?'owl':'woodpecker',P.x+Math.cos(a)*14,P.z+Math.sin(a)*14); } }
    /* rope bridges creak under you */
    if(L&&L.treetops&&L.treetops.up&&movingNow){ const q=L.treetops.bridgeAt(P.x,P.z); if(q&&!q.b.stone&&!q.b.stair){ amb.next.creak=(amb.next.creak||0)-dt; if(amb.next.creak<=0){ amb.next.creak=0.9+Math.random()*1.6; VOICE.creak(); } } }
    /* a cleansed town's chapel bell rings at morning, noon and evening (three strokes, carrying over the roofs) */
    if(out&&amb.town&&typeof SYS!=='undefined'){ const ti=SYS.TOWN_DATA.findIndex(q=>q.name===amb.town), hr=Math.floor((s.dayFrac||0)*24); if(ti>=0&&ti<s.chapels&&(hr===7||hr===12||hr===18)&&lastBell!==hr+':'+s.day){ lastBell=hr+':'+s.day; VOICE.chapelbell(); } }
    if(out&&!kind&&night<0.4&&!/^pw:sunfall/.test(i)){ amb.nextBird-=dt; if(amb.nextBird<=0){ amb.nextBird=2+Math.random()*6; chirp(); } }
    if(out&&night>0.6&&kind!=='rain'&&kind!=='storm'&&kind!=='snow'){ amb.nextCrick-=dt; if(amb.nextCrick<=0){ amb.nextCrick=0.5+Math.random()*0.9; crickets(); } }
    if(out&&kind==='storm'&&amt>0.5){ amb.nextThunder-=dt; if(amb.nextThunder<=0){ amb.nextThunder=9+Math.random()*16; thunder(); } } }
  // ── footsteps and hooves: a step each stride's worth of ground covered ──
  let px=null, pz=null, acc=0, lastLv=null, movingNow=false;
  function feetTick(dt){ const P=ENGINE.P, L=lv(); if(!P||!L) return; if(L!==lastLv||px===null){ lastLv=L; px=P.x; pz=P.z; acc=0; return; }
    const d=Math.hypot(P.x-px,P.z-pz); px=P.x; pz=P.z; if(d>1.2||dt<=0) return; const v=d/dt, R=RIDE(); movingNow=v>0.4;
    if(ENGINE.airH>0.05||GAME.S.boating||/^deep:/.test(id())) { acc=0; return; }
    if(R&&R.mounted){ acc+=d; if(acc>1.25){ acc=0; play('hoof'); if(typeof PAD!=='undefined'&&PAD.rumble) PAD.rumble(0.08,0.05,50); } return; }
    const stride=0.42+Math.min(0.5,v*0.08); acc+=d; if(acc>=stride){ acc=0; const sf=surface(); step(sf,!!ENGINE.K.crouch); if(SFX.onStep) try{ SFX.onStep(sf); }catch(e){} } }
  // ── the knight's world, watched for what it says out loud ──
  let gold=null, level=null;
  function watch(){ const s=S(); if(gold!==null&&s.gold>gold) play('coin'); if(level!==null&&s.level>level) play('levelUp'); gold=s.gold; level=s.level; }
  function hookUI(){
    const toast=UI.toast; UI.toast=function(m,...a){ try{ const t=String(m); if(/A bite!/.test(t)) play('bite'); else if(/You caught/.test(t)) play('catch'); else if(/got away|slipped (off|free)/i.test(t)) play('fishAway'); else if(/chest|strongbox/i.test(t)) play('revealChest'); }catch(e){} return toast.call(this,m,...a); };
    const sheet=UI.sheet; UI.sheet=function(...a){ play('menu',true); return sheet.apply(this,a); };
    const go=ENGINE.go; ENGINE.go=function(to,...a){ try{ const from=id(); if(to!==from&&!ENGINE.busy){ if(/^pw:/.test(to)||/^pw:/.test(from)&&to==='world') play('portal'); else play('door',true); } }catch(e){} return go.call(this,to,...a); };
    const say=document.getElementById('say'); if(say) say.addEventListener('click',()=>play('blip'),true);
    if(typeof GAME!=='undefined'&&GAME.save){ } }
  // ── the first touch or key opens the sound (a browser rule) ──
  const unlock=()=>{ AU.audioUnlock(); };
  ['pointerdown','keydown','touchstart'].forEach(k=>addEventListener(k,unlock,{capture:true,passive:true}));
  let hooked=false;
  function frame(){ const t=performance.now(), dt=Math.min(0.1,(t-lastT)/1000); lastT=t;
    try{ if(typeof ENGINE!=='undefined'&&ENGINE.level&&typeof GAME!=='undefined'&&GAME.S){ if(!hooked){ hooked=true; hookUI(); } musicTick(dt); if(au.ctx&&au.ctx.state==='running'){ ambTick(dt); feetTick(dt); watch(); } } }catch(e){ if(!frame._e){ frame._e=1; console.warn('sound',e); } }
    requestAnimationFrame(frame); }
  requestAnimationFrame(frame);
  return { surface:()=>{ try{ return surface(); }catch(e){ return 'earth'; } }, onStep:null, dbg:()=>({surf:surface(),town:amb&&amb.town,townK:amb&&amb.townK,sea:amb&&amb.seaN,river:amb&&amb.riverN,trees:amb&&amb.treeN,ctx:au.ctx&&au.ctx.state,g:amb?Object.fromEntries(['wind','sea','river','crowd','leaves','fire'].map(k=>[k,+amb[k].g.gain.value.toFixed(4)])):null}), play, step, voice:k=>{ try{ if(buildAmb()&&VOICE[k]) VOICE[k](); }catch(e){} }, get music(){ return want; }, setMusic:AU.setMusicVol, setSfx:AU.setSfxVol, stepVol:AU.stepVol, volBar:AU.volBar, get musicVol(){ return au.musicVol; }, get sfxVol(){ return au.sfxVol; } };
})();
