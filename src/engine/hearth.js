// ════════════════════════════════════════════════════════════════
//  HEARTH (V367) — the campfire, the hunt, and the cooking:
//   · FIREWOOD: gather sticks where the trees are thick (☰ → Items → Provisions), or buy a bundle at any village shop
//   · A CAMPFIRE anywhere outdoors (three sticks): stones ringed round, logs, flames that dance, smoke, a glow at night.
//     It burns about eight minutes, then sinks to embers. Sit by it, and from there: cook what you've caught or hunted,
//     eat, sleep under the stars till dawn (it saves), play the lyre, or read a verse by firelight.
//   · THE HUNT: in the deep woods, deer, rabbits and birds. Creep (crouch) and they'll let you nearer; an arrow brings one
//     down — it lies still, no more — and you kneel, give thanks, and gather. The fox you leave be.
//   · SNARES (bought at the shops): set one in the woods, come back after a while, and there may be a rabbit in it.
//   · MEALS: grilled fish, venison steak, rabbit stew, roast fowl, a golden fillet — each heals, and lends a short blessing.
//  State: GAME.S.inventory (firewood, snare, venison, rabbitMeat, fowl, hide; the dishes), GAME.S.snares [{x,z,at}].
// ════════════════════════════════════════════════════════════════
const HEARTH=(function(){
  const S=()=>GAME.S, inv=()=>GAME.S.inventory;
  const RAW={venison:['🥩','Venison'],rabbitMeat:['🍖','Rabbit'],fowl:['🍗','Wild Fowl'],hide:['🟫','Deer Hide']};
  const FISH=['perch','trout','oasisCarp','seabass','kingfish'];
  const DISH={grilledFish:{name:'Grilled Fish',emoji:'🐟',heal:35,fx:'swift',ms:180000,note:'+35 HP · light on your feet for 3 min',food:true},
    venisonSteak:{name:'Venison Steak',emoji:'🥩',heal:70,fx:'might',ms:240000,note:'+70 HP · +25% attack for 4 min',food:true},
    rabbitStew:{name:'Rabbit Stew',emoji:'🍲',heal:50,fx:'iron',ms:240000,note:'+50 HP · +25% defence for 4 min',food:true},
    roastFowl:{name:'Roast Fowl',emoji:'🍗',heal:40,fx:'eagle',ms:240000,note:'+40 HP · +15% crit for 4 min',food:true},
    goldenFillet:{name:'Golden Fillet',emoji:'✨',heal:9999,fx:'might',ms:300000,note:'full health · +25% attack for 5 min',food:true}};
  // the dishes eat like potions (state.js drink: heal, then the blessing); the shops sell firewood and snares
  if(typeof SYS!=='undefined'){ Object.assign(SYS.POTIONS,DISH);
    SYS.SHOP_ITEMS.firewood=SYS.SHOP_ITEMS.firewood||{name:'Bundle of Firewood',emoji:'🪵',price:3,note:'three sticks · for a campfire'};
    SYS.SHOP_ITEMS.snare=SYS.SHOP_ITEMS.snare||{name:'Rabbit Snare',emoji:'🪢',price:5,note:'set it in the woods, come back later'}; }
  const COOK=k=>FISH.includes(k)?'grilledFish':k==='goldenFish'?'goldenFillet':k==='venison'?'venisonSteak':k==='rabbitMeat'?'rabbitStew':k==='fowl'?'roastFowl':null;
  const FISHN={perch:'Pond Perch',trout:'Forest Trout',oasisCarp:'Oasis Carp',seabass:'Sea Bass',kingfish:'Kingfish',goldenFish:'Golden Fish'};
  const VERSES=[['Come unto me, all ye that labour and are heavy laden, and I will give you rest.','Matthew 11:28'],['He maketh me to lie down in green pastures: he leadeth me beside the still waters. He restoreth my soul.','Psalm 23:2–3'],
    ['I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety.','Psalm 4:8'],['The LORD is my light and my salvation; whom shall I fear?','Psalm 27:1'],
    ['Be still, and know that I am God.','Psalm 46:10'],['They that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles.','Isaiah 40:31'],
    ['Thy word is a lamp unto my feet, and a light unto my path.','Psalm 119:105'],['When I consider thy heavens, the work of thy fingers, the moon and the stars, which thou hast ordained; what is man, that thou art mindful of him?','Psalm 8:3–4'],
    ['Weeping may endure for a night, but joy cometh in the morning.','Psalm 30:5'],['And Jesus said unto them, Come and dine.','John 21:12']];
  const sfx=(n,...a)=>{ try{ if(typeof SFX!=='undefined') SFX.play(n,...a); }catch(e){} };
  function sizzle(){ try{ const AU=AUDIO2D; if(!AU.audio.sfxOn||!AU.A()) return; for(let i=0;i<10;i++) AU.noise(null,{dur:0.25,fc:4200+Math.random()*2000,q:0.7,gain:0.03,decay:1.4,delay:i*0.22+Math.random()*0.1}); }catch(e){} }
  // ── the campfire ──
  let fire=null;
  function buildFire(L,x,z){ const g=new THREE.Group(), gy=L.ground(x,z); g.position.set(x,gy,z); L.scene.add(g);
    const st=new THREE.MeshLambertMaterial({color:0x7a766c}), lg=new THREE.MeshLambertMaterial({color:0x5a3c24}), ch=new THREE.MeshLambertMaterial({color:0x2a2420});
    for(let i=0;i<9;i++){ const a=i/9*Math.PI*2, s=new THREE.Mesh(new THREE.IcosahedronGeometry(0.13+Math.random()*0.04,0),st); s.position.set(Math.cos(a)*0.48,0.06,Math.sin(a)*0.48); s.scale.y=0.7; g.add(s); }
    const ash=new THREE.Mesh(new THREE.CircleGeometry(0.42,14),ch); ash.rotation.x=-Math.PI/2; ash.position.y=0.02; g.add(ash);
    for(let i=0;i<4;i++){ const l=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.06,0.7,6),lg); l.position.set(0,0.16,0); l.rotation.set(Math.PI/2-0.55,i*Math.PI/2+0.3,0); l.position.x=Math.sin(i*Math.PI/2+0.3)*0.12; l.position.z=Math.cos(i*Math.PI/2+0.3)*0.12; g.add(l); }
    const fm=[0xffb040,0xff7a20,0xffe080].map(c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:0.92})), flames=[];
    for(let i=0;i<5;i++){ const f=new THREE.Mesh(new THREE.ConeGeometry(0.11+(i%2)*0.04,0.5,6),fm[i%3]); f.position.set((Math.random()-0.5)*0.18,0.32,(Math.random()-0.5)*0.18); g.add(f); flames.push({f,ph:Math.random()*6,b:0.5+Math.random()*0.35}); }
    const ember=new THREE.Mesh(new THREE.CircleGeometry(0.28,12),new THREE.MeshBasicMaterial({color:0xff6a20})); ember.rotation.x=-Math.PI/2; ember.position.y=0.04; g.add(ember);
    let light=null; try{ if(typeof HUD==='undefined'||HUD.tier!=='low'){ light=new THREE.PointLight(0xff9a40,0,7,2); light.position.y=0.8; g.add(light); } }catch(e){}
    const smM=new THREE.SpriteMaterial({color:0x9a9890,transparent:true,opacity:0,depthWrite:false}), smoke=[]; for(let i=0;i<5;i++){ const s=new THREE.Sprite(smM.clone()); g.add(s); smoke.push({s,t:i/5}); }
    if(typeof DAYNIGHT!=='undefined'&&DAYNIGHT.lamp) try{ DAYNIGHT.lamp(flames[0].f,2.4); }catch(e){}
    const spot={x,z:z+1.0,r:1.6,label:'Sit by the fire',who:'Your campfire',action:()=>sit()}; L.spots.push(spot);
    fire={L,g,x,z,flames,ember,light,smoke,spot,born:performance.now(),life:8*60000,embers:60000}; L.campfire=fire; }
  function putOut(){ if(!fire) return; const L=fire.L; L.scene.remove(fire.g); const i=L.spots.indexOf(fire.spot); if(i>=0) L.spots.splice(i,1); if(L.campfire===fire) L.campfire=null; fire=null; }
  function fireTick(t,dt){ if(!fire) return; if(ENGINE.level!==fire.L){ return; } const age=performance.now()-fire.born, burning=age<fire.life, out=age>fire.life+fire.embers;
    if(out){ putOut(); UI.toast('🌑 Your campfire has gone out.',1600); return; }
    const k=burning?1:Math.max(0,1-(age-fire.life)/fire.embers);
    fire.flames.forEach((f,i)=>{ const s=(burning?1:0.001)*(f.b+0.25*Math.sin(t*9+f.ph)+0.15*Math.sin(t*23+f.ph*2)); f.f.scale.set(1,Math.max(0.01,s),1); f.f.position.y=0.12+0.25*s; f.f.visible=burning; });
    fire.ember.material.color.setRGB(0.6+0.4*k,0.25+0.18*k*Math.abs(Math.sin(t*3)),0.06);
    if(fire.light){ let night=0.5; try{ night=DAYNIGHT.state().night||0; }catch(e){} fire.light.intensity=(0.4+night*1.6)*k*(0.85+0.15*Math.sin(t*17)); }
    fire.smoke.forEach(p=>{ p.t+=dt*0.25; if(p.t>1) p.t-=1; const u=p.t; p.s.position.set(Math.sin(u*5+p.t)*0.15,0.6+u*2.4,Math.cos(u*4)*0.12); const sz=0.25+u*0.9; p.s.scale.set(sz,sz,1); p.s.material.opacity=(burning?0.28:0.14)*Math.sin(Math.PI*u)*k; }); }
  function canBuild(){ const L=ENGINE.level, P=ENGINE.P; if(!L||!(L.id==='world'||/^pw:/.test(L.id))) return 'Only out under the sky.';
    if(L.treetops&&L.treetops.up) return 'Not up on the boards — come down to the ground.'; if(S().boating) return 'Not on the water.';
    const x=P.x+Math.sin(P.face)*1.3, z=P.z+Math.cos(P.face)*1.3, tx=Math.floor(x), tz=Math.floor(z); if(L.WK&&!L.WK(tx,tz)) return 'Not here — face open ground.';
    const t=L.T?L.T(tx,tz):0; if([3,20,21,29].includes(t)) return 'Not in the water.'; if((inv().firewood||0)<3) return 'You need three sticks of firewood.'; return null; }
  function build(){ const why=canBuild(); if(why) return why; const L=ENGINE.level, P=ENGINE.P; if(fire) putOut(); inv().firewood-=3; GAME.save&&GAME.save();
    ENGINE.hold(1.6,'kneel'); setTimeout(()=>{ buildFire(L,P.x+Math.sin(P.face)*1.3,P.z+Math.cos(P.face)*1.3); sfx('chestOpen'); UI.toast('🔥 The kindling catches. Sit by the fire when you’re ready.',2200); },1500); return '🔥 You lay the fire…'; }
  function gather(){ const L=ENGINE.level, P=ENGINE.P; if(!L||!L.fdens) return 'Find some woods first.'; const d=L.fdens(Math.floor(P.x),Math.floor(P.z));
    const near=d>=4||(L.shadeK||0)>0.3; if(!near) return 'There’s no dead wood here — go in among the trees.'; if((inv().firewood||0)>=18) return 'You carry all the firewood you can.';
    ENGINE.hold(1.8,'kneel'); setTimeout(()=>{ inv().firewood=(inv().firewood||0)+3; GAME.save&&GAME.save(); UI.toast('🪵 +3 firewood — dry sticks from under the trees.',1800); },1700); return '🪵 Gathering sticks…'; }
  // ── sitting by the fire ──
  function sit(){ if(!fire) return; const P=ENGINE.P; P.face=Math.atan2(fire.x-P.x,fire.z-P.z); if(ENGINE.K.sheathe) ENGINE.K.sheathe(); ENGINE.hold(9999,'sit'); menu(); }
  function stand(){ ENGINE.hold(0); UI.close(); }
  function menu(msg){ const I=inv(), raw=[...FISH,'goldenFish','venison','rabbitMeat','fowl'].filter(k=>I[k]>0), dishes=Object.keys(DISH).filter(k=>I[k]>0);
    let h=msg?`<p class="gm-note">${msg}</p>`:''; h+=`<div class="gm-sec">🍳 Cook</div>`;
    h+=raw.length?raw.map(k=>{ const d=DISH[COOK(k)], n=RAW[k]?RAW[k][1]:FISHN[k]; return `<button class="gm-item" data-act="cook:${k}"><span>${RAW[k]?RAW[k][0]:'🐟'} ${n} ×${I[k]} → ${d.emoji} ${d.name} <span class="ds">${d.note}</span></span><i>cook</i></button>`; }).join(''):'<p class="gm-empty">— nothing to cook · fish, or hunt in the deep woods —</p>';
    if(dishes.length) h+=`<div class="gm-sec">🍽 Eat</div>`+dishes.map(k=>`<button class="gm-item" data-act="eat:${k}"><span>${DISH[k].emoji} ${DISH[k].name} ×${I[k]} <span class="ds">${DISH[k].note}</span></span><i>eat</i></button>`).join('');
    h+=`<div class="gm-sec">🔥 By the fire</div><button class="gm-item" data-act="sleep"><span>🌙 Sleep under the stars <span class="ds">until dawn · rested, and saved</span></span></button>`
      +(typeof LYRE!=='undefined'?`<button class="gm-item" data-act="lyre"><span>🎵 Play the lyre <span class="ds">a song by the fire</span></span></button>`:'')
      +`<button class="gm-item" data-act="read"><span>📖 Read by firelight <span class="ds">a verse to sit with</span></span></button>`
      +`<button class="gm-item" data-act="douse"><span>💧 Put out the fire</span></button><button class="gm-item" data-act="stand"><span>✋ Stand up</span></button>`;
    UI.sheet({title:'🔥 By the campfire',html:h,act:a=>{ const [k,v]=a.split(':');
      if(k==='stand'){ stand(); return; }
      if(k==='cook'){ const d=COOK(v); if(!d||!(I[v]>0)) return; I[v]--; I[d]=(I[d]||0)+1; GAME.save&&GAME.save(); sizzle(); menu(`${DISH[d].emoji} ${DISH[d].name} — sizzling, and done. It smells wonderful.`); return; }
      if(k==='eat'){ const r=GAME.drink(v); if(ENGINE.hud) ENGINE.hud(); menu(`${DISH[v].emoji} ${r||''} — “And Jesus said unto them, Come and dine.”`); return; }
      if(k==='read'){ const V=VERSES[Math.floor(Math.random()*VERSES.length)]; UI.close(); ENGINE.speak('By firelight',['You open the little book by the light of the fire.',`“${V[0]}” — ${V[1]}`],null,()=>menu()); return; }
      if(k==='lyre'){ UI.close(); try{ LYRE.set(true); }catch(e){} UI.toast('🎵 You play by the fire. (Put the lyre away to stand.)',2400); return; }
      if(k==='douse'){ putOut(); stand(); UI.toast('💧 You put out the fire and scatter the ashes.',1800); return; }
      if(k==='sleep'){ UI.close(); const s=S(), fade=document.getElementById('fade'); fade.classList.add('on');
        setTimeout(()=>{ if(s.dayFrac>=0.27) s.day=(s.day||1)+1; s.dayFrac=0.27; s.hp=s.maxHp; if(fire) fire.born=performance.now()-fire.life+20000; GAME.changed&&GAME.changed(); GAME.save&&GAME.save(); fade.classList.remove('on');
          ENGINE.speak('Under the stars',['You sleep by the embers under a sky full of stars, and wake to grey light and birdsong, rested.','“I laid me down and slept; I awaked; for the LORD sustained me.” — Psalm 3:5','(Rested and saved.)'],null,()=>stand()); },1300); return; } }}); }
  // ── the hunt ──
  const GAME_OF={deer:'venison',rabbit:'rabbitMeat',bird:'fowl'};
  function beasts(){ const L=ENGINE.level; return L&&L.woodlife&&L.woodlife.beasts||[]; }
  function arrowHit(x,y,z){ const L=ENGINE.level; for(const b of beasts()){ if(b.tame||b.st==='down'||!GAME_OF[b.kind]) continue; const r=b.kind==='deer'?0.62:b.kind==='rabbit'?0.35:0.32, h=b.kind==='deer'?1.35:0.45;
      const gy=L.ground(b.x,b.z)+(b.st==='gone'?(b.y||0):0); if(Math.hypot(x-b.x,z-b.z)>r||y<gy-0.1||y>gy+h) continue; down(b); return true; } return false; }
  function down(b){ const L=ENGINE.level; b.st='down'; b.y=0; b.g.rotation.z=Math.PI/2*0.92; b.g.position.y=L.ground(b.x,b.z)+(b.kind==='deer'?0.22:0.06);
    const sp={x:b.x,z:b.z,r:1.4,label:'Gather',who:b.kind==='deer'?'The deer':b.kind==='rabbit'?'The rabbit':'The bird',action:()=>{ const I=inv(), k=GAME_OF[b.kind], n=b.kind==='deer'?2:1; I[k]=(I[k]||0)+n; if(b.kind==='deer') I.hide=(I.hide||0)+1;
      const i=L.spots.indexOf(sp); if(i>=0) L.spots.splice(i,1); b.g.parent&&b.g.parent.remove(b.g); const bi=beasts().indexOf(b); if(bi>=0) beasts().splice(bi,1); ENGINE.hold(1.6,'kneel'); GAME.save&&GAME.save();
      ENGINE.speak('The hunt',[`You kneel and give thanks for the life given. ${RAW[k][0]} +${n} ${RAW[k][1]}${b.kind==='deer'?' · 🟫 a hide':''}.`,'“Every moving thing that liveth shall be meat for you; even as the green herb have I given you all things.” — Genesis 9:3']); }};
    L.spots.push(sp); UI.toast(b.kind==='deer'?'🦌 A clean shot.':b.kind==='rabbit'?'🐇 A clean shot.':'🐦 A clean shot.',1400); }
  // ── snares ──
  const snMeshes=[];
  function snareMesh(L,s){ const g=new THREE.Group(); g.position.set(s.x,L.ground(s.x,s.z),s.z); const pg=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.02,0.32,5),new THREE.MeshLambertMaterial({color:0x6a4a2a})); pg.position.y=0.12; g.add(pg);
    const lp=new THREE.Mesh(new THREE.TorusGeometry(0.12,0.01,4,12),new THREE.MeshLambertMaterial({color:0xb8a070})); lp.position.set(0.12,0.12,0); lp.rotation.y=Math.PI/2; g.add(lp); L.scene.add(g);
    const sp={x:s.x,z:s.z,r:1.2,label:'Check snare',who:'Your snare',action:()=>checkSnare(L,s)}; L.spots.push(sp); snMeshes.push({s,g,sp,L}); }
  const now=()=>{ const s=S(); return (s.day||1)+(s.dayFrac||0); };
  function setSnare(){ const L=ENGINE.level, P=ENGINE.P; if(!L||L.id!=='world') return 'Snares are for the open country.'; if(!(inv().snare>0)) return 'You have no snare — the village shops sell them.';
    if(L.fdens(Math.floor(P.x),Math.floor(P.z))<3) return 'Set it where the rabbits run — in among the trees.'; const SN=S().snares||(S().snares=[]); if(SN.length>=5) return 'You have five set already.';
    inv().snare--; const s={x:P.x+Math.sin(P.face)*0.9,z:P.z+Math.cos(P.face)*0.9,at:now()}; SN.push(s); snareMesh(L,s); GAME.save&&GAME.save(); ENGINE.hold(1.4,'kneel'); return '🪢 Snare set. Leave it a while.'; }
  function checkSnare(L,s){ const SN=S().snares||[], ready=now()-s.at>0.09, got=ready&&((s.x*13+s.z*7+s.at*101)%1+1)%1<0.8;
    const i=SN.indexOf(s); if(i>=0) SN.splice(i,1); const m=snMeshes.findIndex(q=>q.s===s); if(m>=0){ const q=snMeshes[m]; q.g.parent&&q.g.parent.remove(q.g); const j=L.spots.indexOf(q.sp); if(j>=0) L.spots.splice(j,1); snMeshes.splice(m,1); }
    inv().snare=(inv().snare||0)+1; if(got) inv().rabbitMeat=(inv().rabbitMeat||0)+1; GAME.save&&GAME.save();
    ENGINE.speak('Your snare',[got?'🐇 A rabbit. You give thanks, and take up the snare again. 🍖 +1 Rabbit.':ready?'Empty — the cord is pulled, but whatever it was got away. You take the snare up again.':'Nothing yet. It’s too soon — leave it longer. (You take the snare up.)']); }
  let attached=null;
  function attach(L){ if(attached===L||L.id!=='world') return; attached=L; (S().snares||[]).forEach(s=>snareMesh(L,s)); }
  // ── the menu's Provisions ──
  function provisions(SS){ const I=SS.inventory, E=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
    let h='<div class="gm-sec">Provisions</div>';
    const rows=[['🪵 Firewood','firewood'],['🪢 Snares','snare'],['🥩 Venison','venison'],['🍖 Rabbit','rabbitMeat'],['🍗 Wild Fowl','fowl'],['🟫 Deer Hide','hide']].filter(([,k])=>I[k]>0);
    h+=rows.length?rows.map(([n,k])=>`<div class="gm-stat"><span>${n}</span><b>×${I[k]}</b></div>`).join(''):'';
    const dishes=Object.keys(DISH).filter(k=>I[k]>0); h+=dishes.map(k=>`<button class="gm-item" data-act="hearth:eat.${k}"><span>${DISH[k].emoji} ${E(DISH[k].name)} ×${I[k]} <span class="ds">${E(DISH[k].note)}</span></span><i>eat</i></button>`).join('');
    h+=`<button class="gm-item" data-act="hearth:build"><span>🔥 Build a campfire <span class="ds">three sticks · face open ground outdoors</span></span></button>`
      +`<button class="gm-item" data-act="hearth:gather"><span>🪵 Gather sticks <span class="ds">in among the trees</span></span></button>`
      +(I.snare>0?`<button class="gm-item" data-act="hearth:snare"><span>🪢 Set a snare <span class="ds">in the woods · come back later</span></span></button>`:'');
    return h; }
  function act(cmd){ const [k,v]=cmd.split('.'); if(k==='build') return build(); if(k==='gather') return gather(); if(k==='snare') return setSnare();
    if(k==='eat'){ const r=GAME.drink(v); if(ENGINE.hud) ENGINE.hud(); return r?`${DISH[v].emoji} ${r}`:null; } return null; }
  // ── each frame ──
  let last=performance.now();
  function frame(){ requestAnimationFrame(frame); const t=performance.now(), dt=Math.min(0.1,(t-last)/1000); last=t;
    try{ if(typeof ENGINE==='undefined'||!ENGINE.level||typeof GAME==='undefined'||!GAME.S) return; const I=GAME.S.inventory; if(I&&I.firewood===undefined){ I.firewood=6; I.snare=I.snare||0; }
      attach(ENGINE.level); fireTick(t/1000,dt); }catch(e){ if(!frame._e){ frame._e=1; console.warn('hearth',e); } } }
  requestAnimationFrame(frame);
  return { arrowHit, provisions, act, get fire(){ return fire; }, build, DISH };
})();
