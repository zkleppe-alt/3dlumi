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
  /* V367b: RECIPES — up to three things into the pan: what you caught, hunted, grew or bought. A known match is a named dish (and goes
     in the recipe book the first time); anything else is a plain, honest meal. KIND: what each ingredient counts as. */
  const KIND=k=>FISH.includes(k)?'fish':k;
  const ING={perch:['🐟','Pond Perch'],trout:['🐟','Forest Trout'],oasisCarp:['🐠','Oasis Carp'],seabass:['🐟','Sea Bass'],kingfish:['🐠','Kingfish'],goldenFish:['🪙','Golden Fish'],
    venison:['🥩','Venison'],rabbitMeat:['🍖','Rabbit'],fowl:['🍗','Wild Fowl'],wheat:['🌾','Wheat'],barley:['🌾','Barley'],grapes:['🍇','Grapes'],mustard:['🌱','Mustard'],salt:['🧂','Salt'],spices:['🌶','Spices'],bread:['🍞','Bread']};
  const RECIPES=[
    ['grilledFish',['fish']],['venisonSteak',['venison']],['rabbitStew',['rabbitMeat']],['roastFowl',['fowl']],['goldenFillet',['goldenFish']],
    ['saltFish',['fish','salt']],['loavesFishes',['bread','fish']],['fishermansBread',['fish','wheat']],['spicedVenison',['spices','venison']],['huntersStew',['barley','salt','venison']],
    ['rabbitPie',['mustard','rabbitMeat','wheat']],['glazedFowl',['fowl','grapes']],['raisinCake',['grapes','wheat']],['barleyPorridge',['barley']],['flatbread',['wheat']],
    ['pilgrimsBroth',['barley','fowl','mustard']],['harvestBread',['barley','grapes','wheat']],['feastPlatter',['fowl','grapes','venison']]];
  Object.assign(DISH,{
    saltFish:{name:'Salt-Baked Fish',emoji:'🐟',heal:65,fx:'swift',ms:360000,note:'+65 HP · light on your feet for 6 min',food:true},
    loavesFishes:{name:'Loaves and Fishes',emoji:'🧺',heal:110,fx:'might',ms:360000,note:'+110 HP · +25% attack for 6 min',food:true,verse:['And they did all eat, and were filled.','Matthew 14:20']},
    fishermansBread:{name:'Fisherman’s Bread',emoji:'🥖',heal:75,fx:'eagle',ms:300000,note:'+75 HP · +15% crit for 5 min',food:true},
    spicedVenison:{name:'Spiced Venison',emoji:'🍖',heal:110,fx:'might',ms:480000,note:'+110 HP · +25% attack for 8 min',food:true},
    huntersStew:{name:'Hunter’s Stew',emoji:'🍲',heal:130,fx:'iron',ms:480000,note:'+130 HP · +25% defence for 8 min',food:true},
    rabbitPie:{name:'Rabbit Pie',emoji:'🥧',heal:95,fx:'iron',ms:420000,note:'+95 HP · +25% defence for 7 min',food:true},
    glazedFowl:{name:'Grape-Glazed Fowl',emoji:'🍗',heal:85,fx:'eagle',ms:420000,note:'+85 HP · +15% crit for 7 min',food:true},
    raisinCake:{name:'Raisin Cake',emoji:'🍰',heal:50,fx:'swift',ms:300000,note:'+50 HP · light on your feet for 5 min',food:true},
    barleyPorridge:{name:'Barley Porridge',emoji:'🥣',heal:30,note:'+30 HP · warm and plain',food:true},
    flatbread:{name:'Flatbread',emoji:'🫓',heal:25,note:'+25 HP',food:true},
    pilgrimsBroth:{name:'Pilgrim’s Broth',emoji:'🍵',heal:90,fx:'swift',ms:480000,note:'+90 HP · light on your feet for 8 min',food:true},
    harvestBread:{name:'Harvest Bread',emoji:'🍞',heal:80,fx:'iron',ms:360000,note:'+80 HP · +25% defence for 6 min',food:true},
    feastPlatter:{name:'Feast Platter',emoji:'🍽',heal:9999,fx:'might',ms:600000,note:'full health · +25% attack for 10 min',food:true,verse:['A feast is made for laughter, and wine maketh merry.','Ecclesiastes 10:19']},
    plainMeal:{name:'A Plain Meal',emoji:'🍲',heal:40,note:'+40 HP · simple, honest food',food:true}});
  if(typeof SYS!=='undefined') Object.assign(SYS.POTIONS,DISH);
  const recipeFor=picks=>{ const key=picks.map(KIND).sort().join('+'); const r=RECIPES.find(([,ks])=>ks.slice().sort().join('+')===key); return r?r[0]:'plainMeal'; };
  const COOK=k=>FISH.includes(k)?'grilledFish':k==='goldenFish'?'goldenFillet':k==='venison'?'venisonSteak':k==='rabbitMeat'?'rabbitStew':k==='fowl'?'roastFowl':null;
  const FISHN={perch:'Pond Perch',trout:'Forest Trout',oasisCarp:'Oasis Carp',seabass:'Sea Bass',kingfish:'Kingfish',goldenFish:'Golden Fish'};
  const VERSES=[['Come unto me, all ye that labour and are heavy laden, and I will give you rest.','Matthew 11:28'],['He maketh me to lie down in green pastures: he leadeth me beside the still waters. He restoreth my soul.','Psalm 23:2–3'],
    ['I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety.','Psalm 4:8'],['The LORD is my light and my salvation; whom shall I fear?','Psalm 27:1'],
    ['Be still, and know that I am God.','Psalm 46:10'],['They that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles.','Isaiah 40:31'],
    ['Thy word is a lamp unto my feet, and a light unto my path.','Psalm 119:105'],['When I consider thy heavens, the work of thy fingers, the moon and the stars, which thou hast ordained; what is man, that thou art mindful of him?','Psalm 8:3–4'],
    ['Weeping may endure for a night, but joy cometh in the morning.','Psalm 30:5'],['And Jesus said unto them, Come and dine.','John 21:12']];
  const sfx=(n,...a)=>{ try{ if(typeof SFX!=='undefined') SFX.play(n,...a); }catch(e){} };
  function sizzle(){ try{ const AU=AUDIO2D; if(!AU.audio.sfxOn||!AU.A()) return; for(let i=0;i<10;i++) AU.noise(null,{dur:0.25,fc:4200+Math.random()*2000,q:0.7,gain:0.03,decay:1.4,delay:i*0.22+Math.random()*0.1}); }catch(e){} }
  try{ const st=document.createElement('style'); st.textContent='.hearth-chips{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:4px}.hearth-chips .gm-item{margin:0}.hearth-chips .gm-item[disabled]{opacity:.4}'; document.head.appendChild(st); }catch(e){}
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
    const smM=new THREE.SpriteMaterial({map:puff(),color:0x9a9890,transparent:true,opacity:0,depthWrite:false}), smoke=[]; for(let i=0;i<5;i++){ const s=new THREE.Sprite(smM.clone()); g.add(s); smoke.push({s,t:i/5}); }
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
  /* V407: no fire, and no sleep, with demons about */
  const foesNear=()=>{ const L=ENGINE.level, P=ENGINE.P, c=L&&L.combat; return !!(c&&c.foes&&c.foes.some(d=>d.alive&&!d.dying&&Math.hypot(d.x-P.x,d.z-P.z)<14)); };
  function canBuild(){ const L=ENGINE.level, P=ENGINE.P; if(!L||!(L.id==='world'||/^pw:/.test(L.id))) return 'Only out under the sky.';
    if(foesNear()) return 'Not with demons this close — deal with them first.';
    if(L.treetops&&L.treetops.up) return 'Not up on the boards — come down to the ground.'; if(S().boating) return 'Not on the water.';
    const x=P.x+Math.sin(P.face)*1.3, z=P.z+Math.cos(P.face)*1.3, tx=Math.floor(x), tz=Math.floor(z); if(L.WK&&!L.WK(tx,tz)) return 'Not here — face open ground.';
    const t=L.T?L.T(tx,tz):0; if([3,20,21,29].includes(t)) return 'Not in the water.'; if((inv().firewood||0)<3) return 'You need three sticks of firewood.'; return null; }
  function build(){ const why=canBuild(); if(why) return why; const L=ENGINE.level, P=ENGINE.P; if(fire) putOut(); inv().firewood-=3; GAME.save&&GAME.save();
    ENGINE.hold(1.6,'kneel'); setTimeout(()=>{ buildFire(L,P.x+Math.sin(P.face)*1.3,P.z+Math.cos(P.face)*1.3); sfx('chestOpen'); UI.toast('🔥 The kindling catches. Sit by the fire when you’re ready.',2200); },1500); return '🔥 You lay the fire…'; }
  function gather(){ const L=ENGINE.level, P=ENGINE.P; if(!L||!L.fdens) return 'Find some woods first.'; const d=L.fdens(Math.floor(P.x),Math.floor(P.z));
    const near=d>=4||(L.shadeK||0)>0.3; if(!near) return 'There’s no dead wood here — go in among the trees.'; if((inv().firewood||0)>=18) return 'You carry all the firewood you can.';
    ENGINE.hold(1.8,'kneel'); setTimeout(()=>{ inv().firewood=(inv().firewood||0)+3; GAME.save&&GAME.save(); UI.toast('🪵 +3 firewood — dry sticks from under the trees.',1800); },1700); return '🪵 Gathering sticks…'; }
  // ── V368: the CAMP button — so a knight can find the fire and the snares without digging through the menu ──
  function campMenu(msg){ const I=inv(), L=ENGINE.level, P=ENGINE.P, sticks=I.firewood||0, sn=I.snare||0, SN=(S().snares||[]).length;
    const woods=!!(L&&L.fdens&&L.fdens(Math.floor(P.x),Math.floor(P.z))>=3), why=canBuild();
    let h=msg?`<p class="gm-note">${msg}</p>`:'';
    h+=`<p class="gm-note" style="opacity:.8">Gather sticks in the woods, face open ground, and lay a fire. Set snares in among the trees and come back later.</p>`;
    h+=`<div class="gm-sec">🔥 Fire · 🪵 ${sticks} stick${sticks===1?'':'s'}</div>`
      +(fire?`<button class="gm-item worn" data-act="goto"><span>🔥 Your fire is lit <span class="ds">walk up to it and sit</span></span></button>`:'')
      +`<button class="gm-item ${why?'':'worn'}" data-act="build"><span>🔥 Build a campfire <span class="ds">${why||'uses three sticks'}</span></span><i>${why?'':'build'}</i></button>`
      +`<button class="gm-item" data-act="gather"><span>🪵 Gather sticks <span class="ds">${woods?'dead wood all around':'go in among the trees first'}</span></span></button>`;
    h+=`<div class="gm-sec">🪢 Snares · ${sn} in your pack · ${SN}/5 set</div>`
      +(sn>0?`<button class="gm-item ${woods?'worn':''}" data-act="snare"><span>🪢 Set a snare here <span class="ds">${woods?'a rabbit run':'needs thick woods'}</span></span></button>`
            :`<p class="gm-empty">— no snares · any village shop sells them, 5g —</p>`)
      +(SN?`<p class="gm-empty">Set snares show a “Check snare” sign when you walk up to them.</p>`:'');
    UI.sheet({title:'🏕️ Make camp',html:h,act:a=>{ if(a==='goto'){ UI.close(); return; } const r=act(a); if(a==='build'&&r&&r[0]==='🔥'){ UI.close(); return; } campMenu(r); }}); }
  let campBtn=null;
  function campUI(){ if(!campBtn){ const st=document.createElement('style'); st.textContent=`#campBtn{position:fixed;left:calc(26px + env(safe-area-inset-left,0px));bottom:calc(min(264px, 100vh - 176px) + 66px + env(safe-area-inset-bottom,0px));width:56px;height:56px;border-radius:50%;border:1px solid rgba(242,193,78,.8);background:rgba(22,32,46,.6);color:#f2e2b0;font:700 24px var(--f-body,system-ui);cursor:pointer;z-index:30}`; document.head.appendChild(st);
      campBtn=document.createElement('button'); campBtn.id='campBtn'; campBtn.className='act'; campBtn.textContent='🏕️'; campBtn.setAttribute('aria-label','Make camp: campfire and snares'); campBtn.hidden=true; document.body.appendChild(campBtn);
      campBtn.addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopPropagation(); campMenu(); }); }
    const L=ENGINE.level, vis=id=>{ const e=document.getElementById(id); return !!e&&!e.hidden&&e.getClientRects().length>0; };
    campBtn.hidden=!L||!(L.id==='world'||/^pw:/.test(L.id))||vis('gm')||vis('sheet')||!!ENGINE.busy||(typeof LYRE!=='undefined'&&LYRE.on)||fireSit||!!(S().boating); }
  setInterval(()=>{ try{ if(typeof ENGINE!=='undefined'&&typeof GAME!=='undefined'&&GAME.S) campUI(); }catch(e){} },500);
  addEventListener('keydown',e=>{ try{ if(e.key&&e.key.toLowerCase()==='u'&&!e.repeat&&campBtn&&!campBtn.hidden&&!(typeof UI!=='undefined'&&UI.open)&&document.getElementById('say').hidden) campMenu(); }catch(_){} });   /* U / ✚← — surfacing in the deep, making camp above */
  // ── sitting by the fire ──
  let fireSit=false, lyreFire=false;
  function sit(){ if(!fire) return; const P=ENGINE.P; P.face=Math.atan2(fire.x-P.x,fire.z-P.z); if(ENGINE.K.sheathe) ENGINE.K.sheathe(); ENGINE.hold(9999,'sit'); fireSit=true; menu(); }
  function stand(){ ENGINE.hold(0); fireSit=false; UI.close(); }
  let pan=[];
  function menu(msg){ const I=inv(), have=Object.keys(ING).filter(k=>(I[k]||0)-pan.filter(p=>p===k).length>0||pan.includes(k)), dishes=Object.keys(DISH).filter(k=>I[k]>0), book=S().recipes||[];
    let h=msg?`<p class="gm-note">${msg}</p>`:''; h+=`<div class="gm-sec">🍳 Cook — choose up to three</div>`;
    if(!have.length) h+='<p class="gm-empty">— nothing to cook · fish, hunt, grow, or buy salt and spices from the traders —</p>';
    else { h+='<div class="hearth-chips">'+have.map(k=>{ const n=pan.filter(p=>p===k).length, left=(I[k]||0)-n; return `<button class="gm-item hearth-chip ${n?'worn':''}" data-act="pick:${k}" ${left<=0&&!n?'disabled':''}><span>${ING[k][0]} ${ING[k][1]} <span class="ds">×${I[k]||0}</span></span><i>${n?'×'+n:'+'}</i></button>`; }).join('')+'</div>';
      if(pan.length){ const r=recipeFor(pan), d=DISH[r], known=book.includes(r)||RECIPES.findIndex(q=>q[0]===r)<5;
        h+=`<button class="gm-item worn" data-act="cookpan"><span>🍳 Cook: ${pan.map(k=>ING[k][0]).join(' + ')} → ${known||r==='plainMeal'?`${d.emoji} ${d.name} <span class="ds">${d.note}</span>`:'<b>something new?</b> <span class="ds">try it and see</span>'}</span><i>cook</i></button><button class="gm-item" data-act="clearpan"><span>↺ Empty the pan</span></button>`; } }
    if(dishes.length) h+=`<div class="gm-sec">🍽 Eat</div>`+dishes.map(k=>`<button class="gm-item" data-act="eat:${k}"><span>${DISH[k].emoji} ${DISH[k].name} ×${I[k]} <span class="ds">${DISH[k].note}</span></span><i>eat</i></button>`).join('');
    h+=`<div class="gm-sec">🔥 By the fire</div><button class="gm-item" data-act="sleep"><span>🌙 Sleep under the stars <span class="ds">until dawn · rested, and saved</span></span></button>`
      +(typeof LYRE!=='undefined'?`<button class="gm-item" data-act="lyre"><span>🎵 Play the lyre <span class="ds">a song by the fire</span></span></button>`:'')
      +`<button class="gm-item" data-act="read"><span>📖 Read by firelight <span class="ds">a verse to sit with</span></span></button>`
      +`<button class="gm-item" data-act="douse"><span>💧 Put out the fire</span></button><button class="gm-item" data-act="stand"><span>✋ Stand up</span></button>`;
    UI.sheet({title:'🔥 By the campfire',html:h,act:a=>{ const [k,v]=a.split(':');
      if(k==='stand'){ stand(); return; }
      if(k==='pick'){ const n=pan.filter(p=>p===v).length; if(n&&(pan.length>=3||(I[v]||0)<=n)){ pan.splice(pan.indexOf(v),1); } else if(pan.length<3&&(I[v]||0)>n) pan.push(v); else if(n) pan.splice(pan.indexOf(v),1); menu(); return; }
      if(k==='clearpan'){ pan=[]; menu(); return; }
      if(k==='cookpan'){ if(!pan.length) return; for(const p of pan){ if(!(I[p]>0)){ pan=[]; menu(); return; } } const r=recipeFor(pan); pan.forEach(p=>I[p]--); pan=[]; I[r]=(I[r]||0)+1;
        const book=S().recipes||(S().recipes=[]), fresh=r!=='plainMeal'&&!book.includes(r); if(fresh){ book.push(r); if(typeof JOURNAL!=='undefined') try{ JOURNAL.write('By the campfire I made '+DISH[r].name+' for the first time. It went in my recipe book.',{}); }catch(e){} }
        GAME.save&&GAME.save(); sizzle(); menu(fresh?`📖 A new recipe! ${DISH[r].emoji} ${DISH[r].name} — written in your recipe book.`:`${DISH[r].emoji} ${DISH[r].name} — sizzling, and done. It smells wonderful.`); return; }
      if(k==='eat'){ const r=GAME.drink(v); if(ENGINE.hud) ENGINE.hud(); const V=DISH[v].verse||['And Jesus said unto them, Come and dine.','John 21:12']; menu(`${DISH[v].emoji} ${r||''} — “${V[0]}” (${V[1]})`); return; }
      if(k==='read'){ const V=VERSES[Math.floor(Math.random()*VERSES.length)]; UI.close(); ENGINE.speak('By firelight',['You open the little book by the light of the fire.',`“${V[0]}” — ${V[1]}`],null,()=>menu()); return; }
      if(k==='lyre'){ UI.close(); lyreFire=true; try{ LYRE.set(true); }catch(e){} UI.toast('🎵 You play by the fire. Put the lyre away when you’re done.',2400); return; }
      if(k==='douse'){ putOut(); stand(); UI.toast('💧 You put out the fire and scatter the ashes.',1800); return; }
      if(k==='sleep'&&foesNear()){ UI.toast('👹 You can’t sleep with demons this close.',1800); return; }
      if(k==='sleep'){ UI.close(); const s=S(), fade=document.getElementById('fade'); fade.classList.add('on');
        setTimeout(()=>{ if(s.dayFrac>=0.27) s.day=(s.day||1)+1; s.dayFrac=0.27; s.hp=s.maxHp; if(fire) fire.born=performance.now()-fire.life+20000; GAME.changed&&GAME.changed(); GAME.save&&GAME.save(); fade.classList.remove('on');
          ENGINE.speak('Under the stars',['You sleep by the embers under a sky full of stars, and wake to grey light and birdsong, rested.','“I laid me down and slept; I awaked; for the LORD sustained me.” — Psalm 3:5','(Rested and saved.)'],null,()=>stand()); },1300); return; } }}); }
  // ── the hunt ──
  const GAME_OF={deer:'venison',rabbit:'rabbitMeat',bird:'fowl'};
  let _puff=null; function puff(){ if(_puff) return _puff; const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'), g=x.createRadialGradient(32,32,0,32,32,32);
    g.addColorStop(0,'rgba(255,255,255,0.9)'); g.addColorStop(0.45,'rgba(255,255,255,0.45)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(0,0,64,64); _puff=new THREE.CanvasTexture(c); return _puff; }   /* soft round smoke, not squares */
  function beasts(){ const L=ENGINE.level; return L&&L.woodlife&&L.woodlife.beasts||[]; }
  /* V368: the hunt, fixed — test the shaft against the animal's real shape (its bounding box), not a guessed height:
     V367 checked a deer up to 1.35 and a rabbit up to 0.45, but arrows fly at the knight's shoulder (≈1.8), so every shot sailed over */
  const _bx=new THREE.Box3(), _pt=new THREE.Vector3();
  function arrowHit(x,y,z){ for(const b of beasts()){ if(b.tame||b.visitor||b.st==='down'||!GAME_OF[b.kind]||!b.g) continue; if(Math.hypot(x-b.x,z-b.z)>2.2) continue;
      _bx.setFromObject(b.g); _bx.expandByScalar(b.kind==='deer'?0.12:0.2); if(!_bx.containsPoint(_pt.set(x,y,z))) continue; down(b); return true; } return false; }
  /* the crosshair's ray stops at a game animal, so a free-aimed shot flies to it and not to the ground behind it */
  function gameAt(x,y,z){ for(const b of beasts()){ if(b.tame||b.visitor||b.st==='down'||!GAME_OF[b.kind]||!b.g) continue; if(Math.hypot(x-b.x,z-b.z)>2.2) continue; _bx.setFromObject(b.g); if(_bx.containsPoint(_pt.set(x,y,z))) return true; } return false; }
  /* a loosed arrow with no foe in reach flies at the nearest game animal you're facing — the bow aims for you as it does in a fight */
  function huntAim(px,pz,f,R){ let best=null, bs=1e9; for(const b of beasts()){ if(b.tame||b.visitor||b.st==='down'||!GAME_OF[b.kind]||!b.g||!b.g.visible) continue; const dx=b.x-px, dz=b.z-pz, d=Math.hypot(dx,dz); if(d>R+1||d<0.5) continue;
      const dot=(dx*f.x+dz*f.z)/d; if(dot<0.82) continue; const sc=d*(1.8-dot); if(sc<bs){ bs=sc; best=b; } }
    if(!best) return null; _bx.setFromObject(best.g); return {x:best.x,z:best.z,y:(_bx.min.y+_bx.max.y)/2}; }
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
    { const book=SS.recipes||[], all=RECIPES.slice(5), known=all.filter(([r])=>book.includes(r)).length; h+=`<details class="gm-item" style="display:block"><summary>📖 Recipe book <span class="ds">${known} of ${all.length} found · cook at a campfire</span></summary>`+all.map(([r,ks])=>book.includes(r)?`<div class="gm-stat"><span>${DISH[r].emoji} ${E(DISH[r].name)}</span><b>${ks.map(k=>k==='fish'?'🐟':ING[k][0]).join(' + ')}</b></div>`:`<div class="gm-stat"><span>❔ ???</span><b>${ks.length} things</b></div>`).join('')+'</details>'; }
    h+=`<button class="gm-item" data-act="hearth:build"><span>🔥 Build a campfire <span class="ds">three sticks · face open ground outdoors</span></span></button>`
      +`<button class="gm-item" data-act="hearth:gather"><span>🪵 Gather sticks <span class="ds">in among the trees</span></span></button>`
      +(I.snare>0?`<button class="gm-item" data-act="hearth:snare"><span>🪢 Set a snare <span class="ds">in the woods · come back later</span></span></button>`:'');
    return h; }
  function act(cmd){ const [k,v]=cmd.split('.'); if(k==='build') return build(); if(k==='gather') return gather(); if(k==='snare') return setSnare();
    if(k==='eat'){ const r=GAME.drink(v); if(ENGINE.hud) ENGINE.hud(); return r?`${DISH[v].emoji} ${r}`:null; } return null; }
  // V367b: REST — health no longer comes back on its own (but in Story); it comes from food, potions, and rest. Sitting heals:
  //   by a fire (yours, an inn's hearth) 3% a second, anywhere else 1%; playing the lyre counts as sitting.
  let restAcc=0;
  function rest(dt){ const S0=S(), hm=ENGINE.holdMode, K=ENGINE.K, sat=hm==='sit'||(typeof LYRE!=='undefined'&&LYRE.on&&!ENGINE.moveInput().x&&!ENGINE.moveInput().z); if(!sat||S0.hp<=0||S0.hp>=S0.maxHp){ restAcc=0; return; }
    const L=ENGINE.level, P=ENGINE.P, byFire=(L.campfire&&Math.hypot(L.campfire.x-P.x,L.campfire.z-P.z)<3.5)||/^in:.*inn/.test(L.id||''); restAcc+=dt;
    if(restAcc>=1){ restAcc=0; S0.hp=Math.min(S0.maxHp,S0.hp+Math.max(1,Math.round(S0.maxHp*(byFire?0.03:0.01)))); if(ENGINE.hud) ENGINE.hud(); } }
  // V367b: THE FIRESIDE VISITORS — play the lyre by your fire, and in a little while someone comes: a traveller to sit across from you,
  //   your companion to lie down by the warmth, and at the edge of the light a deer or a rabbit, listening
  const TRAVELLERS=[['peasant','Hob the woodcutter',['That was fine playing. I heard it from the ridge and followed it in.','“Is any merry? let him sing psalms.” — James 5:13. Good night to you, knight.']],
    ['peasantF','Ada, a pilgrim',['I’ve walked since dawn. Thank you for the music — and the fire.','I’m bound for the chapel in the next town, if they’ll have me. God keep you on the road.']],
    ['merchantD','Tamsin the peddler',['Not many play like that out here. I’ve trade in my pack, but tonight I’ll just listen.','“Every good gift and every perfect gift is from above.” — James 1:17. That song was one.']],
    ['peasant','Old Gideon, a shepherd',['My flock’s bedded down in the hollow. Your tune put them to sleep, and nearly me.','The Lord is my shepherd. I think about that more, the older I get. Good night, lad.']]];
  let vis=null, playT=0;
  function visitors(dt){ const L=ENGINE.level, P=ENGINE.P, F=L&&L.campfire, playing=typeof LYRE!=='undefined'&&LYRE.on&&F&&Math.hypot(F.x-P.x,F.z-P.z)<4;
    if(playing){ playT+=dt; if(!vis) vis={L,F,t:0};
      const dx=F.x-P.x, dz=F.z-P.z, d=Math.hypot(dx,dz)||1, ox=F.x+dx/d*1.4, oz=F.z+dz/d*1.4;
      if(!vis.f&&playT>6&&typeof addPerson==='function'){ const T=TRAVELLERS[(S().day||0)%TRAVELLERS.length]; try{ const f=addPerson(L,L.scene,T[0],ox,oz,L.ground(ox,oz)+0.02,T[1],T[2],{rest:Math.atan2(P.x-ox,P.z-oz)}); f.sit=true; f.still=true; f.g.rotation.y=Math.atan2(P.x-ox,P.z-oz); vis.f=f; vis.lines=T; UI.toast(`🔥 ${T[1]} comes in out of the dark and sits across the fire, listening.`,2600); }catch(e){} }
      if(typeof PETS3D!=='undefined'&&PETS3D.shown){ const px=F.x+dz/d*1.2, pz=F.z-dx/d*1.2; PETS3D.dart(px,pz,0.5); }
      if(!vis.b&&playT>12&&L.woodlife&&L.woodlife.make){ const a=Math.atan2(P.x-F.x,P.z-F.z)+2.4, bx=F.x+Math.sin(a)*6, bz=F.z+Math.cos(a)*6; try{ vis.b=L.woodlife.make((S().day||0)%2?'deer':'rabbit',bx,bz); vis.b.h=Math.atan2(F.x-bx,F.z-bz); }catch(e){} } }
    else if(lyreFire&&!(typeof LYRE!=='undefined'&&LYRE.on)&&!vis){ lyreFire=false; if(fireSit&&fire) setTimeout(()=>{ if(fireSit) menu(); },300); }
    else if(vis){ playT=0; const v=vis; vis=null; const back=lyreFire; lyreFire=false; if(v.f){ ENGINE.speak(v.lines[1],v.lines[2],v.f,()=>{ if(back&&fireSit&&fire) menu(); setTimeout(()=>{ try{ const i=v.L.folk.indexOf(v.f); if(i>=0) v.L.folk.splice(i,1); v.f.g.parent&&v.f.g.parent.remove(v.f.g); }catch(e){} },4000); }); }
      if(v.b&&v.L.woodlife) setTimeout(()=>{ try{ v.b.tame=false; v.b.st='flee'; v.b.t=3; setTimeout(()=>v.L.woodlife.drop(v.b),5000); }catch(e){} },3000); } }
  // ── each frame ──
  let last=performance.now();
  function frame(){ requestAnimationFrame(frame); const t=performance.now(), dt=Math.min(0.1,(t-last)/1000); last=t;
    try{ if(typeof ENGINE==='undefined'||!ENGINE.level||typeof GAME==='undefined'||!GAME.S) return; const I=GAME.S.inventory; if(I&&I.firewood===undefined){ I.firewood=6; I.snare=I.snare||0; } if(I&&!GAME.S.campGift&&ENGINE.level.id==='world'&&!ENGINE.busy&&document.getElementById('say').hidden){ GAME.S.campGift=1; I.snare=(I.snare||0)+2; I.firewood=Math.max(I.firewood||0,3); GAME.save&&GAME.save(); setTimeout(()=>{ try{ UI.toast('🏕️ Tap the camp button (or U / ✚←) to lay a fire or set a snare. Two snares are in your pack.',4200); }catch(e){} },2500); }
      const rdt=Math.min(1,(t-(frame._rt||t))/1000); frame._rt=t; attach(ENGINE.level); fireTick(t/1000,dt); rest(rdt); visitors(rdt);   /* real seconds, however slow the frames */
      if(fireSit&&!UI.open&&!(typeof LYRE!=='undefined'&&LYRE.on)&&!ENGINE.talking()){ const m=ENGINE.moveInput(); if(Math.hypot(m.x||0,m.z||0)>0.2){ ENGINE.hold(0); fireSit=false; } }   /* walk off, and you stand */
      if(fireSit&&!fire){ ENGINE.hold(0); fireSit=false; } }catch(e){ if(!frame._e){ frame._e=1; console.warn('hearth',e); } } }
  requestAnimationFrame(frame);
  return { campMenu, arrowHit, huntAim, gameAt, provisions, act, get fire(){ return fire; }, build, DISH, RECIPES, recipeFor };
})();
