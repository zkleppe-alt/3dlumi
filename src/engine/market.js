// ════════════════════════════════════════════════════════════════
//  MARKET (V309) — market day in the villages. Zak's choices: once a week in each village, staggered so one is always on
//  somewhere; rare goods only that day, each village's own specialties, the green full of folk, fair games for prizes (never
//  wagers); shown on the map and written in the journal.
//  The week: day 1 of the game is a Monday; the Lord's Day (every seventh) has no market anywhere. Each village keeps its own
//  day (SCHED), from seven in the morning to six in the evening.
//  On the day, on open level ground nearest the village's middle: stalls under striped awnings round a little square, bunting on
//  poles, the village's specialty stall, a pedlar's covered wagon of rare goods (decorations for your Homestead found nowhere
//  else, and the rarer potions), three fair games (ring toss, the test of strength, the archery butts — free to play, a ribbon
//  for the first win at each in each village), a juggler, townsfolk browsing and children running about.
//    MARKET.attach(world)   — cities/luminar.js, after ROUTINE
//    MARKET.pins()          — [{x,y,town,day,today,icon}] for the maps
//    MARKET.today()         — the day's name, and the villages with their market on
// ════════════════════════════════════════════════════════════════
const MARKET=(()=>{
  const DAYS=['the Lord’s Day','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const SCHED={Hearthvale:1,Ironhold:2,Saltmere:3,Thornwood:4,Dusthaven:5,Crystalpeak:6,Stormgate:1,Ashfield:3,Shadowmere:5};
  const OPEN=0.29, SHUT=0.75;   // 7:00 to 18:00
  const S=()=>GAME.S, E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const wday=()=>((S().day||1)%7+7)%7;
  const isOpen=town=>{ const f=(S().dayFrac||0)%1; return SCHED[town]===wday()&&f>=OPEN&&f<SHUT; };
  const hh=(a,b)=>{ let h=2166136261; const s=a+'|'+b; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return ((h>>>0)%100000)/100000; };

  // ── each village's own goods: a dish of its own (new, eaten from the bag like bread) and a few things a little cheaper ──
  const FOOD={
    honeyCake:{name:'Hearthvale Honey Cake',emoji:'🍯',heal:35,note:'+35 HP · from the beekeeper’s own hives'},
    smithStew:{name:'Smith’s Stew',emoji:'🍲',heal:45,note:'+45 HP · thick enough to stand a spoon in'},
    smokedHerring:{name:'Smoked Herring',emoji:'🐟',heal:40,note:'+40 HP · Saltmere’s catch, oak-smoked'},
    forestBerries:{name:'Basket of Wood Berries',emoji:'🫐',heal:25,note:'+25 HP · picked under the tall trees'},
    spicedTea:{name:'Dusthaven Spiced Tea',emoji:'🫖',fx:'swift',ms:60000,note:'faster on foot · 60s'},
    mountainTea:{name:'Mountain Herb Tea',emoji:'🍵',fx:'iron',ms:90000,note:'+25% defense · 90s'},
    emberLoaf:{name:'Ember-Baked Loaf',emoji:'🥖',heal:30,note:'+30 HP · baked in the new ovens'},
    eelPie:{name:'Shadowmere Eel Pie',emoji:'🥧',heal:55,note:'+55 HP · better than it sounds'},
    royalSweets:{name:'Stormgate Sugared Almonds',emoji:'🍬',heal:30,note:'+30 HP · as served at the King’s table'}};
  if(typeof SYS!=='undefined'&&SYS.POTIONS) for(const k in FOOD) if(!SYS.POTIONS[k]) SYS.POTIONS[k]=FOOD[k];
  const SPEC={
    Hearthvale:{who:'Martha the Baker',look:'peasantF',title:'🍯 Hearthvale’s honey and bread',greet:'Fresh this morning — the honey’s from Widow Ruth’s hives!',items:[['honeyCake',8],['bread',4],['potion',12]]},
    Ironhold:{who:'Zillah the Smith’s Wife',look:'smithF',title:'🍲 Ironhold’s forge-side fare',greet:'Hot stew and a tonic to harden you — the smiths swear by both.',items:[['smithStew',10],['ironTonic',26],['potion',12]]},
    Saltmere:{who:'Leah the Fishwife',look:'fisherF',title:'🐟 Saltmere’s catch',greet:'Smoked last night, sold this morning. You won’t find better.',items:[['smokedHerring',9],['swiftBrew',24],['bread',4]]},
    Thornwood:{who:'Hannah the Forager',look:'hunterF',title:'🫐 Thornwood’s gatherings',greet:'Berries from under the giants, and a tincture for sharp eyes.',items:[['forestBerries',5],['eagleTonic',26],['potion',12]]},
    Dusthaven:{who:'Miriam the Water-Carrier',look:'nomadF',title:'🫖 The Dusthaven spice-stall',greet:'Tea with the caravans’ own spices — you’ll run like a gazelle.',items:[['spicedTea',12],['mightTonic',28],['bread',4]]},
    Crystalpeak:{who:'Pilgrim Silas',look:'pilgrim',title:'🍵 Crystalpeak’s herb-stall',greet:'Herbs from the high terraces. They steady a man.',items:[['mountainTea',14],['greaterPotion',38],['potion',12]]},
    Stormgate:{who:'A confectioner',look:'merchant',title:'🍬 The capital’s confections',greet:'Sugared almonds, as the King takes them. And the finest draughts in the realm.',items:[['royalSweets',10],['greaterPotion',40],['potion',12]]},
    Ashfield:{who:'Builder Jabez’s sister',look:'survivorF',title:'🥖 Ashfield’s new ovens',greet:'The first bread from ovens we built ourselves. Taste the hope in it!',items:[['emberLoaf',7],['mightTonic',26],['potion',12]]},
    Shadowmere:{who:'The Eel-Fisher',look:'shade',title:'🥧 Shadowmere’s pies',greet:'Eel pie. Don’t make that face — try it.',items:[['eelPie',12],['potion',12],['bread',4]]}};
  // ── the pedlar's rare goods: Homestead decorations sold nowhere else, and the rarer draughts ──
  const RARE={
    mk_skep:{name:'Straw Beehive',emoji:'🐝',kind:'hsSkep',w:1,price:90},
    mk_stand:{name:'Farm Stand',emoji:'🍎',kind:'farmStand',w:1,price:120},
    mk_awning:{name:'Striped Market Awning',emoji:'⛺',kind:'awning',w:1,price:140},
    mk_brazier:{name:'Iron Brazier',emoji:'🔥',kind:'brazier',w:1,price:80},
    mk_cairn:{name:'Pilgrim’s Cairn',emoji:'🪨',kind:'cairn',w:1,price:60},
    mk_woodpile:{name:'Split Woodpile',emoji:'🪵',kind:'logpile',w:1,price:50},
    mk_haystack:{name:'Haystack',emoji:'🌾',kind:'haystack',w:1,price:70},
    mk_cross:{name:'Wayside Cross',emoji:'✝️',kind:'summitCross',w:1,price:180},
    mk_camel:{name:'A Dusthaven Camel',emoji:'🐪',kind:'camel',w:1,price:300},
    mk_barrels:{name:'Cider Barrels',emoji:'🛢',kind:'barrel',w:1,price:45}};
  if(typeof PASTIME_DATA!=='undefined'&&PASTIME_DATA.trade&&PASTIME_DATA.trade.decor) for(const k in RARE){ const r=RARE[k]; if(typeof DECOR_KINDS==='undefined'||DECOR_KINDS[r.kind]) PASTIME_DATA.trade.decor[k]={name:r.name,emoji:r.emoji,kind:r.kind,w:r.w}; }
  const PEDLARS=[['Ezra the Pedlar','merchantD'],['Tamar the Traveller','nomadF'],['Old Jedidiah the Tinker','merchant'],['Keturah of the Caravans','nomadF']];
  function stock(town){ const ks=Object.keys(RARE).filter(k=>typeof DECOR_KINDS==='undefined'||DECOR_KINDS[RARE[k].kind]), d=S().day||1, out=[];
    const pool=ks.slice().sort((a,b)=>hh(a,d+town)-hh(b,d+town)); out.push(...pool.slice(0,3)); return out; }
  const item=k=>SYS.POTIONS[k]||(k==='bread'?{name:'Loaf of Bread',emoji:'🍞',note:'restores 15 HP'}:null);

  // ── a sheet of wares ──
  function sell(town,who,o){ let msg='';
    const draw=()=>{ const s=S(); let h=`<p class="gm-intro">${E(who)}: “${E(o.greet)}” <b style="color:var(--gold)">You have ${s.gold}g.</b></p>`; if(msg) h+=`<p class="gm-note">${E(msg)}</p>`;
      o.rows().forEach((r,i)=>{ h+=`<button class="gm-item ${r.own?'locked':''}" data-act="${r.own?'':'b:'+i}"><span>${r.emoji} ${E(r.name)} — <b style="color:var(--gold)">${r.price}g</b>${r.was?` <s style="opacity:.6">${r.was}g</s>`:''} <span class="ds">${E(r.note||'')}${r.have?` · you have ${r.have}`:''}</span></span><i>${r.own?'sold':'buy'}</i></button>`; });
      if(o.foot) h+=`<p class="gm-hint">${o.foot}</p>`;
      UI.sheet({title:o.title,html:h,keepScroll:true,act:a=>{ const r=o.rows()[+a.split(':')[1]]; if(!r) return; const s=S(); if(s.gold<r.price){ msg=`Not enough gold for the ${r.name}.`; draw(); return; }
          s.gold-=r.price; msg=r.buy(); GAME.changed&&GAME.changed(); GAME.save&&GAME.save(); draw(); }}); };
    draw(); }
  function specialty(town,f){ const sp=SPEC[town]; const full={honeyCake:10,smithStew:13,smokedHerring:12,forestBerries:7,spicedTea:16,mountainTea:18,emberLoaf:9,eelPie:15,royalSweets:13,bread:6,potion:15,greaterPotion:48,ironTonic:34,swiftBrew:32,eagleTonic:34,mightTonic:36};
    sell(town,sp.who,{title:sp.title,greet:sp.greet,foot:'Market-day prices — '+E(town)+'’s own, and a little off the rest.',rows:()=>sp.items.map(([k,p])=>{ const it=item(k)||{name:k,emoji:'•'}; return {name:it.name,emoji:it.emoji,note:it.note,price:p,was:full[k]&&full[k]>p&&!FOOD[k]?full[k]:0,have:S().inventory[k]||0,
      buy:()=>{ const s=S(); s.inventory[k]=(s.inventory[k]||0)+1; return `Bought ${it.emoji} ${it.name}! It’s in your bag (☰ Items).`; }}; })}); }
  function pedlar(town,f,name){ const hd=()=>{ const s=S(); s.homesteadDecor=s.homesteadDecor||{inv:{},placed:[]}; s.homesteadDecor.inv=s.homesteadDecor.inv||{}; return s.homesteadDecor; };
    const ks=stock(town), bought=()=>{ const s=S(); s.mkBought=s.mkBought||{}; return s.mkBought; }, key=k=>(S().day||1)+':'+town+':'+k;
    sell(town,name,{title:'🛒 '+name+'’s wagon',greet:'Things from far roads — here today, gone tomorrow. Mind, I won’t be by again till next week.',
      foot:'Decorations go to your Homestead — place them from ☰ Home while you stand on your land. Stock changes every market day.',
      rows:()=>ks.map(k=>{ const r=RARE[k]; return {name:r.name,emoji:r.emoji,note:'for your Homestead · found nowhere else',price:r.price,own:!!bought()[key(k)],have:hd().inv[k]||0,
        buy:()=>{ bought()[key(k)]=1; const h=hd(); h.inv[k]=(h.inv[k]||0)+1; return `${r.emoji} The ${r.name} will be waiting at your Homestead.`; }}; })
        .concat([['elixir',95],['greaterPotion',44]].map(([k,p])=>{ const it=item(k); return {name:it.name,emoji:it.emoji,note:it.note,price:p,own:!!bought()[key(k)],have:S().inventory[k]||0,
          buy:()=>{ bought()[key(k)]=1; const s=S(); s.inventory[k]=(s.inventory[k]||0)+1; return `Bought ${it.emoji} ${it.name} — the only one on the wagon.`; }}; }))}); }

  // ═══ THE FAIR GAMES (free; a ribbon for the first win at each, in each village) ═══
  const IL=()=>typeof INNLIFE!=='undefined'?INNLIFE:null;
  const GAMES={ring:'Ring Toss',bell:'Test of Strength',bow:'Archery Butts'};
  function prize(town,game,f){ const s=S(); s.fair=s.fair||{wins:0,ribbons:{}}; s.fair.wins++; const k=town+':'+game, first=!s.fair.ribbons[k];
    let msg; if(first){ s.fair.ribbons[k]=s.day||1; try{ GAME.gainXp&&GAME.gainXp(25); }catch(e){} const n=Object.keys(s.fair.ribbons).length;
      msg='🎀 A blue ribbon for the '+GAMES[game]+' at '+town+'’s fair!'+(n>1?' ('+n+' ribbons now.)':'');
      try{ JOURNAL.write('Won the '+GAMES[game]+' at '+town+'’s market-day fair — a blue ribbon, and the crowd cheered. No coin changed hands; it was all for the joy of it.',{place:town}); }catch(e){} }
    else { const sp=SPEC[town], k2=sp.items[0][0]; s.inventory[k2]=(s.inventory[k2]||0)+1; msg='The crowd cheers! The prize: a '+(item(k2)||{name:k2}).name+'.'; }
    GAME.changed&&GAME.changed(); GAME.save&&GAME.save(); UI.toast(msg,2800); return msg; }
  // a little canvas game in the inn-panel: a loop that runs while the panel is up
  function canvasGame(title,W,H,draw,tap){ const il=IL(); if(!il) return; let alive=true;
    il.open(title,el=>{ el.innerHTML='<canvas data-pad="1" width="'+W+'" height="'+H+'" style="width:100%;max-width:'+W+'px;display:block;margin:0 auto;border-radius:8px;background:#e8d6ac;touch-action:none;cursor:pointer"></canvas><p class="mkMsg" style="text-align:center;min-height:2.6em;margin:8px 0 2px"></p><div class="mkB" style="text-align:center"></div>';
      const c=el.querySelector('canvas'), x=c.getContext('2d'), msgEl=el.querySelector('.mkMsg'), bEl=el.querySelector('.mkB'); let t0=performance.now();
      const ui={msg:t=>{ msgEl.innerHTML=t; },btns:(list)=>{ bEl.innerHTML=list.map(([t,a])=>il.btn(t,a)).join(''); bEl.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ const a=b.dataset.a; if(a==='x') il.shut(); else tap(a,ui); }); },reset:()=>{ t0=performance.now(); }};
      const loop=now=>{ if(!alive||!c.isConnected){ alive=false; return; } x.clearRect(0,0,W,H); draw(x,(now-t0)/1000,ui); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
      c.addEventListener('pointerdown',e=>{ e.preventDefault(); tap('tap',ui); });
      c.addEventListener('click',e=>{ if(!e.isTrusted) tap('tap',ui); });   /* V396: the controller's Ⓐ on the highlighted board */
      const kh=e=>{ if(!alive||!c.isConnected){ removeEventListener('keydown',kh,true); return; } const k=(e.key||'').toLowerCase(); if(e.repeat||!(k===' '||k==='jump'||k==='enter'||k==='e'||k==='j')) return;   /* keys.js turns Space into 'jump' and J into ' ' */ if(e.target&&e.target.closest&&e.target.closest('button')) return; e.preventDefault(); e.stopImmediatePropagation(); tap('tap',ui); };
      addEventListener('keydown',kh,true);   /* V396: Space / Enter / E on the keyboard */
      tap('start',ui); },()=>{ alive=false; }); }
  // ── ring toss: five pegs; the aim sweeps along them — throw as it passes over one. Six rings; three ringers wins. ──
  function ringToss(town,f){ let st;
    const reset=()=>{ st={rings:6,hits:0,thrown:[],fly:null,done:false}; };
    const PEGS=[60,130,200,270,340];
    canvasGame('⭕ Ring Toss — '+E(town),400,230,(x,t,ui)=>{
      x.fillStyle='#8a5a2a'; x.fillRect(20,150,360,18); x.fillStyle='#6a4426'; x.fillRect(20,168,360,8);
      PEGS.forEach(px=>{ x.fillStyle='#c8a060'; x.fillRect(px-4,92,8,60); x.fillStyle='#8a2a1a'; x.beginPath(); x.arc(px,92,6,0,7); x.fill(); });
      st.thrown.forEach(r=>{ x.strokeStyle=r.hit?'#b8402e':'#5a7a9a'; x.lineWidth=5; x.beginPath(); x.ellipse(r.x,r.hit?140:162,17,5,0,0,7); x.stroke(); });
      if(st.fly){ const k=Math.min(1,(performance.now()-st.fly.t)/450), px=st.fly.x, py=215-(215-150)*k-Math.sin(k*Math.PI)*70; x.strokeStyle='#b8402e'; x.lineWidth=5; x.beginPath(); x.ellipse(px,py,17,6,0,0,7); x.stroke();
        if(k>=1){ const hit=PEGS.some(p=>Math.abs(p-px)<9); st.thrown.push({x:px,hit}); if(hit) st.hits++; st.fly=null; after(ui); } }
      if(!st.done&&!st.fly){ const ax=200+Math.sin(t*3.4)*170; x.fillStyle='rgba(184,64,46,0.85)'; x.beginPath(); x.moveTo(ax,200); x.lineTo(ax-9,218); x.lineTo(ax+9,218); x.closePath(); x.fill(); st.ax=ax; }
      x.fillStyle='#3a2a18'; x.font='bold 15px Georgia'; x.fillText('Rings: '+st.rings+'   Ringers: '+st.hits+' / 3',14,22); },
      (a,ui)=>{ if(a==='start'||a==='again'){ reset(); ui.msg('Tap as the red marker passes under a peg. Three ringers out of six wins.'); ui.btns([['Leave','x']]); return; }
        if(a==='tap'&&!st.done&&!st.fly&&st.rings>0){ st.rings--; st.fly={x:st.ax,t:performance.now()}; } });
    function after(ui){ if(st.hits>=3&&!st.done){ st.done=true; ui.msg('<b>Three ringers!</b> '+E(prize(town,'ring',f))); ui.btns([['Play again','again'],['Leave','x']]); }
      else if(st.rings===0&&!st.done){ st.done=true; ui.msg('Out of rings — '+st.hits+' ringer'+(st.hits===1?'':'s')+'. “So close! Go again, it’s free.”'); ui.btns([['Play again','again'],['Leave','x']]); } } }
  // ── the test of strength: the needle runs up and down the post; strike as it tops out. Three swings; ring the bell once. ──
  function strength(town,f){ let st; const reset=()=>{ st={swings:3,puck:null,done:false,best:0}; };
    canvasGame('🔔 Test of Strength — '+E(town),300,300,(x,t,ui)=>{
      x.fillStyle='#7a5432'; x.fillRect(135,40,30,240); x.fillStyle='#e8d6ac'; for(let i=0;i<10;i++){ x.fillRect(140,50+i*22,20,2); }
      x.fillStyle='#d8a030'; x.beginPath(); x.arc(150,30,20,Math.PI,0); x.lineTo(170,36); x.lineTo(130,36); x.fill(); x.fillStyle='#3a2a18'; x.fillRect(60,278,180,10);
      const meter=st.done||st.puck?st.last:(0.5-0.5*Math.cos(t*4.2)); st.meter=meter;
      x.fillStyle='#3a2a18'; x.fillRect(220,60,22,200); const g=x.createLinearGradient(0,260,0,60); g.addColorStop(0,'#5aa050'); g.addColorStop(0.75,'#e0b040'); g.addColorStop(1,'#c02818'); x.fillStyle=g; x.fillRect(223,260-197*meter,16,197*meter);
      x.strokeStyle='#fff'; x.lineWidth=2; x.beginPath(); x.moveTo(216,60+200*(1-0.92)); x.lineTo(246,60+200*(1-0.92)); x.stroke();
      let py=262; if(st.puck){ const k=Math.min(1,(performance.now()-st.puck.t)/700), top=262-(262-40)*st.puck.v, up=k<0.55?k/0.55:1-(k-0.55)/0.45; py=262-(262-top)*Math.sin(Math.min(1,up)*Math.PI/2);
        if(k>=1){ const rang=st.puck.v>=0.92; st.puck=null; after(rang,ui); } else if(st.puck.v>=0.92&&up>=0.99&&!st.puck.dinged){ st.puck.dinged=true; if(typeof SFX!=='undefined') try{ SFX.play('bell'); }catch(e){} } }
      x.fillStyle='#b8402e'; x.fillRect(138,py-8,24,14);
      x.fillStyle='#3a2a18'; x.font='bold 15px Georgia'; x.fillText('Swings: '+st.swings,12,22); },
      (a,ui)=>{ if(a==='start'||a==='again'){ reset(); ui.msg('Tap when the meter is at the top — past the white line rings the bell.'); ui.btns([['Leave','x']]); return; }
        if(a==='tap'&&!st.done&&!st.puck&&st.swings>0){ st.swings--; st.last=st.meter; st.puck={v:Math.min(1,st.meter*1.02),t:performance.now()}; if(typeof SFX!=='undefined') try{ SFX.play('hit'); }catch(e){} } });
    function after(rang,ui){ if(rang){ st.done=true; ui.msg('<b>DING!</b> '+E(prize(town,'bell',f))); ui.btns([['Again','again'],['Leave','x']]); }
      else if(st.swings===0){ st.done=true; ui.msg('“Put your back into it, Sir Knight!” Not this time.'); ui.btns([['Again','again'],['Leave','x']]); }
      else ui.msg('Up it goes… not quite. '+st.swings+' swing'+(st.swings===1?'':'s')+' left.'); } }
  // ── the archery butts: the aim sways as you hold the draw; loose when it crosses the gold. Five arrows; 30 points wins. ──
  function archery(town,f){ let st; const reset=()=>{ st={left:5,score:0,hits:[],done:false}; };
    const CX=200,CY=130,R=96, RING=[[0.2,10,'#e8c040'],[0.4,8,'#d8302a'],[0.6,6,'#3a6ab0'],[0.8,4,'#2a2a2a'],[1,2,'#f4f0e8']];
    canvasGame('🎯 Archery Butts — '+E(town),400,260,(x,t,ui)=>{
      x.fillStyle='#c8a868'; x.beginPath(); x.arc(CX,CY,R+12,0,7); x.fill();
      for(let i=RING.length-1;i>=0;i--){ x.fillStyle=RING[i][2]; x.beginPath(); x.arc(CX,CY,R*RING[i][0],0,7); x.fill(); }
      st.hits.forEach(h=>{ x.fillStyle='#3a2a18'; x.beginPath(); x.arc(h.x,h.y,3.5,0,7); x.fill(); x.strokeStyle='#e8d6ac'; x.lineWidth=1; x.stroke(); });
      if(!st.done){ const k=st.left, sw=0.55+0.12*(5-k), ax=CX+Math.sin(t*1.9+k)*R*sw*0.8+Math.sin(t*4.7)*R*0.12, ay=CY+Math.sin(t*2.6+k*2)*R*sw*0.6+Math.cos(t*5.3)*R*0.1; st.ax=ax; st.ay=ay;
        x.strokeStyle='#1a1008'; x.lineWidth=2; x.beginPath(); x.arc(ax,ay,9,0,7); x.moveTo(ax-15,ay); x.lineTo(ax+15,ay); x.moveTo(ax,ay-15); x.lineTo(ax,ay+15); x.stroke(); }
      x.fillStyle='#3a2a18'; x.font='bold 15px Georgia'; x.fillText('Arrows: '+st.left+'   Score: '+st.score+' / 30',12,22); },
      (a,ui)=>{ if(a==='start'||a==='again'){ reset(); ui.msg('Tap to loose as the sight crosses the gold. Five arrows; thirty points wins.'); ui.btns([['Leave','x']]); return; }
        if(a==='tap'&&!st.done&&st.left>0){ st.left--; const d=Math.hypot(st.ax-CX,st.ay-CY)/R, r=RING.find(q=>d<=q[0]), pts=r?r[1]:0; st.score+=pts; st.hits.push({x:st.ax,y:st.ay}); if(typeof SFX!=='undefined') try{ SFX.play('swing'); }catch(e){}
          if(st.score>=30){ st.done=true; ui.msg('<b>'+st.score+' points!</b> '+E(prize(town,'bow',f))); ui.btns([['Shoot again','again'],['Leave','x']]); }
          else if(st.left===0){ st.done=true; ui.msg(st.score+' points. “A fair showing — the gold’s a small mark. Again?”'); ui.btns([['Shoot again','again'],['Leave','x']]); }
          else ui.msg(pts?(pts===10?'In the gold! ':'')+pts+' points.':'Wide of the butt!'); } }); }

  // ═══ THE MARKET ON THE GREEN ═══
  const MK=[];   // {town, x, z, r, built, g, folk, spots, solids}
  let W=null;
  // the market's ground: open level ground by a lane, as near the village's middle as it can be, as big as it can be; never in a
  // pasture or a paddock, nor in front of a door
  function findGround(W,tx,tz,doors,D0){ const D=D0||(typeof WORLD_DATA!=='undefined'?WORLD_DATA:{decor:[]}), ROAD=new Set([2,6,9,10,12]);
    const things=(D.decor||[]).map(d=>({x:d.x+0.5,z:d.y+0.5})).concat(Object.keys(D.signs||{}).map(k=>{ const [x,y]=k.split(',').map(Number); return {x:x+0.5,z:y+0.5}; })), beasts=(D.decor||[]).filter(d=>/sheep|horse|mule|camel|coop|cow|goat|pig/i.test(d.kind||'')).map(d=>({x:d.x+0.5,z:d.y+0.5}));
    const ok=(cx,cz,r)=>{ const g0=W.ground(cx,cz); for(let dz=-Math.ceil(r);dz<=Math.ceil(r);dz++) for(let dx=-Math.ceil(r);dx<=Math.ceil(r);dx++){ if(dx*dx+dz*dz>r*r+1) continue; const x=Math.floor(cx+dx), z=Math.floor(cz+dz); if(!W.walkTile(x,z)) return false; if(Math.abs(W.ground(x+0.5,z+0.5)-g0)>0.6) return false; }
      if(doors.some(d=>Math.hypot(d.x-cx,d.z-cz)<r+1.3)) return false; if(W.folk.some(f=>f.sideq&&Math.hypot(f.x-cx,f.z-cz)<r+1.5)) return false; if(beasts.some(b=>Math.hypot(b.x-cx,b.z-cz)<r+5)) return false; if(things.some(b=>Math.hypot(b.x-cx,b.z-cz)<r+0.4)) return false;
      let road=false; for(let dz=-Math.ceil(r)-2;dz<=Math.ceil(r)+2&&!road;dz++) for(let dx=-Math.ceil(r)-2;dx<=Math.ceil(r)+2;dx++){ const t=W.tileAt?W.tileAt(Math.floor(cx+dx),Math.floor(cz+dz)):-1; if(ROAD.has(t)){ road=true; break; } } return road; };
    let best=null, bs=1e9;
    for(let d=0;d<=30;d++){ if(best&&d>bs) break; const n=Math.max(1,Math.round(d*6.3)); for(let k=0;k<n;k++){ const a=k/n*Math.PI*2, cx=Math.floor(tx+Math.cos(a)*d)+0.5, cz=Math.floor(tz+Math.sin(a)*d)+0.5;
        for(const r of [5,4.4,3.8,3.2,2.6]){ const sc=d+(5-r)*7+Math.max(0,d-12)*3; if(sc>=bs) break; if(ok(cx,cz,r)){ best={x:cx,z:cz,r}; bs=sc; break; } } } }
    return best; }
  // the pieces: each built by the realm's own decoration-makers where there is one
  function piece(g,kind,x,z,face,s){ const p=new THREE.Group(); p.position.set(x,0,z); p.rotation.y=face; if(s) p.scale.setScalar(s); g.add(p); const q=new THREE.Group(); p.add(q);
    try{ if(typeof DECOR_KINDS!=='undefined'&&DECOR_KINDS[kind]){ DECOR_KINDS[kind]({x:Math.round(x*7),y:Math.round(z*7),w:1,kind},q,W.anim); q.position.x-=0.5*(['marketStall','farmStand','awning','haycart'].includes(kind)?1:0); if(kind==='awning') q.position.z-=0.5; } }catch(e){ console.warn('[market]',kind,e); }
    return p; }
  const M=(c)=>typeof PKIT!=='undefined'?PKIT.mat(c):new THREE.MeshLambertMaterial({color:c});
  function box(par,w,h,d,c,x,y,z){ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c)); m.position.set(x,y,z); m.castShadow=m.receiveShadow=true; par.add(m); return m; }
  function cyl(par,r1,r2,h,c,x,y,z,s){ const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,s||10),M(c)); m.position.set(x,y,z); m.castShadow=m.receiveShadow=true; par.add(m); return m; }
  function wagon(par,x,z,face){ const g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=face; par.add(g);
    box(g,1.5,0.1,0.8,0x7a5432,0,0.45,0); box(g,1.5,0.35,0.05,0x8a6440,0,0.65,0.4); box(g,1.5,0.35,0.05,0x8a6440,0,0.65,-0.4);
    const cv=new THREE.Mesh(new THREE.CylinderGeometry(0.46,0.46,1.4,14,1,true,0,Math.PI),M(0xece0c4)); cv.material.side=THREE.DoubleSide; cv.rotation.z=Math.PI/2; cv.rotation.y=0; cv.position.set(0,0.82,0); cv.castShadow=true; g.add(cv);
    for(let i=-1;i<=1;i++){ const hp=new THREE.Mesh(new THREE.TorusGeometry(0.47,0.025,5,14,Math.PI),M(0x5a3c22)); hp.rotation.y=Math.PI/2; hp.position.set(i*0.6,0.82,0); g.add(hp); }
    [[-0.5,0.45],[0.5,0.45],[-0.5,-0.45],[0.5,-0.45]].forEach(([wx,wz])=>{ const w=new THREE.Mesh(new THREE.TorusGeometry(0.24,0.04,6,14),M(0x5a3c22)); w.position.set(wx,0.26,wz); g.add(w); const sp=cyl(g,0.04,0.04,0.06,0x3a2a1a,wx,0.26,wz,6); sp.rotation.x=Math.PI/2; });
    box(g,0.9,0.06,0.06,0x6a4426,1.15,0.36,0.2); box(g,0.9,0.06,0.06,0x6a4426,1.15,0.36,-0.2);
    // wares hung and stacked at the open back
    box(g,0.3,0.25,0.3,0xa8804a,-0.55,0.62,0.15); cyl(g,0.12,0.12,0.3,0x6a8a4a,-0.6,0.66,-0.18,8); for(let i=0;i<3;i++){ const pt=cyl(g,0.07,0.05,0.14,[0xb85a30,0x3a6a8a,0xd8b040][i],-0.75,0.98-i*0.02,-0.25+i*0.25,8); }
    return g; }
  function bunting(par,a,b,h,cols){ const n=10, pts=[]; for(let i=0;i<=n;i++){ const k=i/n; pts.push(new THREE.Vector3(a.x+(b.x-a.x)*k,h+(a.dy||0)+((b.dy||0)-(a.dy||0))*k-Math.sin(k*Math.PI)*0.35,a.z+(b.z-a.z)*k)); }
    const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x4a3420})); par.add(line);
    for(let i=0;i<n;i++){ const p=pts[i].clone().lerp(pts[i+1],0.5), sh=new THREE.Shape(); sh.moveTo(-0.11,0); sh.lineTo(0.11,0); sh.lineTo(0,-0.24); sh.closePath();
      const fl=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshLambertMaterial({color:cols[i%cols.length],side:THREE.DoubleSide})); fl.position.copy(p); fl.rotation.y=Math.atan2(b.x-a.x,b.z-a.z)+Math.PI/2; fl.userData.sw=i; par.add(fl); } }
  const BUNT={Hearthvale:[0xc8402e,0xf0e2c0,0xd8a030],Ironhold:[0x6a6a72,0xb8402e,0xd8a030],Saltmere:[0x2e6a8a,0xf0f0f0,0xd8a030],Thornwood:[0x4a7a3a,0xd8c080,0x8a4a2a],Dusthaven:[0xd8a030,0xb8402e,0x3a6a8a],Crystalpeak:[0x6aa0d0,0xf0f0f0,0x8a6ab0],Stormgate:[0x1f4f9e,0xd8a030,0xf0f0f0],Ashfield:[0xb8402e,0x3a3a3a,0xe0a040],Shadowmere:[0x5e2d7e,0x8a9a6a,0xd8c080]};

  function build(m){ const g=new THREE.Group(); g.position.set(m.x,W.ground(m.x,m.z),m.z); W.scene.add(g); m.g=g; m.folk=[]; m.spots=[]; m.solids=[];
    const town=m.town, R=m.r, sc=Math.min(1,R/5.1), ps=Math.max(0.72,sc), P=(a,d)=>({x:Math.sin(a)*d*sc,z:Math.cos(a)*d*sc}), faceIn=p=>Math.atan2(-p.x,-p.z);
    const world=p=>({x:m.x+p.x,z:m.z+p.z});
    const solid=(p,r)=>{ const w=world(p); m.solids.push({x:w.x,z:w.z,r}); };
    const person=(look,p,who,lines,o)=>{ const w=world(p); let f=null; try{ f=addPerson(W,W.scene,look,w.x,w.z,W.ground(w.x,w.z)+0.02,who,lines||[],Object.assign({rest:faceIn(p),lazy:typeof folkWake==='function'},o||{})); }catch(e){ console.warn('[market]',e); return null; }
      f.market=town; f.near=30; f.breathe=true; f.lookAbout=0.5; f.key='mk:'+town+':'+who; m.folk.push(f); return f; };
    // the ring of stalls
    const sp=SPEC[town], stalls=[[-0.9,'marketStall'],[0,'farmStand'],[0.9,'awning'],[1.85,'marketStall']];
    stalls.forEach(([a,kind],i)=>{ const p=P(Math.PI+a,4.0); piece(g,kind,p.x,p.z,faceIn(p),0.72*ps);   /* V387: at the folk's size (was 0.85) */ solid(p,0.95*ps+0.2); });
    // the specialty stall's keeper and the other stallholders
    const hold=(a,look,who,lines,act,label)=>{ const p=P(Math.PI+a,4.95); const f=person(look,p,who,lines); if(f){ f.still=true; f.idle=true; if(act){ f.label=label||'Buy'; f.action=act; } } return f; };
    hold(-0.9,sp.look,sp.who,[],()=>specialty(town),'Buy');
    hold(0,'farmer','A farmer',['Turnips, onions, the first apples! Well — not for you to carry about, Sir Knight. Try the '+sp.who.split(' ').slice(-1)[0].toLowerCase()+'’s stall.','Market day’s the best day of the week.']);
    hold(0.9,'merchant','A cloth-seller',['Wool from Hearthvale, linen from the coast — feel that weave!','My grandmother kept this stall, and her mother before her.']);
    hold(1.85,'peasantF','A potter',['Crocks and jugs, all thrown on my own wheel.','Every pot’s a little different. Like people, the priest says.']);
    // the pedlar's wagon
    const pd=PEDLARS[Math.floor(hh(town,S().day||1)*PEDLARS.length)], wp=P(Math.PI*0.5+0.25,3.9); const wg=wagon(g,wp.x,wp.z,faceIn(wp)+Math.PI/2); wg.scale.setScalar(ps); solid(wp,1.0*ps+0.25);
    { const fp=P(Math.PI*0.5+0.0,3.1); const f=person(pd[1],fp,pd[0],[]); if(f){ f.still=true; f.idle=true; f.label='Browse'; f.action=()=>pedlar(town,f,pd[0]); } }
    // the fair games, on the other side
    const games=[[Math.PI*1.55,'ring'],[Math.PI*1.82,'bell'],[Math.PI*0.08,'bow']];
    games.forEach(([a,k])=>{ const p=P(a,4.1), w=world(p), gp=new THREE.Group(); gp.position.set(p.x,0,p.z); gp.rotation.y=faceIn(p); gp.scale.setScalar(ps); g.add(gp);
      if(k==='ring'){ box(gp,1.3,0.7,0.5,0x8a5a2a,0,0.35,0); for(let i=0;i<5;i++){ cyl(gp,0.03,0.03,0.3,0xc8a060,-0.5+i*0.25,0.85,0,6); } for(let i=0;i<3;i++){ const r=new THREE.Mesh(new THREE.TorusGeometry(0.1,0.025,5,12),M(0xb8402e)); r.rotation.x=Math.PI/2; r.position.set(0.5,0.72+i*0.04,0.15); gp.add(r); } box(gp,1.3,0.06,0.06,0xd8a030,0,1.35,0); [-0.62,0.62].forEach(x=>cyl(gp,0.04,0.04,1.4,0x6a4426,x,0.7,0,6)); }
      if(k==='bell'){ box(gp,0.7,0.12,0.7,0x6a4426,0,0.06,0); box(gp,0.16,2.3,0.12,0x8a5a2a,0,1.2,-0.1); for(let i=0;i<8;i++) box(gp,0.18,0.02,0.02,0xe8d6ac,0,0.4+i*0.25,-0.03); cyl(gp,0.13,0.05,0.16,0xd8a030,0,2.42,-0.1,10); box(gp,0.14,0.1,0.1,0xb8402e,0,0.3,-0.03);
        const mal=new THREE.Group(); mal.position.set(0.35,0.06,0.3); mal.rotation.z=0.3; gp.add(mal); cyl(mal,0.025,0.025,0.8,0x6a4426,0,0.4,0,6); box(mal,0.22,0.14,0.14,0x5a3c22,0,0.82,0); }
      if(k==='bow'){ cyl(gp,0.5,0.5,0.25,0xc8a868,0,0.75,0,16).rotation.x=Math.PI/2; [[0.42,0xf4f0e8],[0.32,0x2a2a2a],[0.22,0x3a6ab0],[0.13,0xd8302a],[0.05,0xe8c040]].forEach(([r,c],i)=>{ const d=new THREE.Mesh(new THREE.CircleGeometry(r,20),M(c)); d.position.set(0,0.75,0.13+i*0.002); gp.add(d); });
        [-0.35,0.35].forEach(x=>{ const l=cyl(gp,0.04,0.04,1.1,0x6a4426,x,0.5,-0.25,6); l.rotation.x=0.35; }); }
      solid(p,0.7*sc+0.15);
      const s={x:w.x-Math.sin(faceIn(p))*-1.1*sc,z:w.z-Math.cos(faceIn(p))*-1.1*sc,r:1.2,label:'Play',who:GAMES[k],hide:()=>!isOpen(town),action:()=>({ring:ringToss,bell:strength,bow:archery})[k](town,null)};
      s.x=w.x+Math.sin(faceIn(p))*1.1*sc; s.z=w.z+Math.cos(faceIn(p))*1.1*sc; W.spots.push(s); m.spots.push(s); });
    { const p=P(Math.PI*1.68,3.0); const f=person('peasant',p,'The Fair-Keeper',['Ring toss, the test of strength, the archery butts — all free on market day! A ribbon for the first win at each.','No wagers at my fair, knight. Just the joy of it — and a ribbon if you’re good.']); if(f){ f.still=true; f.idle=true; } }
    // bunting on poles round the square
    const poles=[0.3,1.25,2.2,3.15,4.1,5.05].map(a=>P(a+0.15,5.2));
    poles.forEach(p=>{ p.dy=W.ground(m.x+p.x,m.z+p.z)-g.position.y; cyl(g,0.05,0.06,2.6*sc,0x6a4426,p.x,1.3*sc+p.dy,p.z,6); });   // V413: each on its own ground
    poles.forEach((p,i)=>{ const q=poles[(i+1)%poles.length]; bunting(g,p,q,2.5*sc,BUNT[town]||BUNT.Hearthvale); });
    // a juggler in the middle, and the townsfolk browsing; children running
    { const f=person('peasant',{x:0.3,z:-0.4},'A juggler',['Hup! Hup! — don’t look at me, look at the balls!','Three is easy. Four is a gift. Five is showing off.']); if(f){ f.still=true; m.jug=f;
        const balls=[0,1,2].map(i=>{ const b=new THREE.Mesh(new THREE.SphereGeometry(0.06,8,6),M([0xc8402e,0xe0b040,0x3a6ab0][i])); g.add(b); return b; }); m.balls=balls;
      } }
    const crowd=['peasantF','farmer','monk','pilgrimF','fisher','smithF','peasant'], kids=['child','child'];
    crowd.slice(0,R>=5?6:R>=4?4:3).forEach((look,i)=>{ const a=i*1.1+0.4, f=person(look,P(a,1.8+hh(town,i)*0.8),['A townsman','A townswoman'][i%2],[['Market day’s the best day of the week.','Have you tried the '+(item(sp.items[0][0])||{name:'cakes'}).name+'? Worth every coin.','There’s a pedlar in from the far roads — strange things on that wagon!','My boy won a ribbon at the ring toss last week. He hasn’t taken it off since.'][(i+(S().day||0))%4]]); if(f){ f.wander={k:i,kid:false}; } });
    kids.slice(0,R>=4?2:1).forEach((look,i)=>{ const f=person(look,P(i*3+1,1.2),'A child',[['Watch me! I can run all the way round!','Did you see the juggler? He dropped one. Nobody saw but me.'][i%2]]); if(f){ f.wander={k:i+10,kid:true}; } });
    /* V413: each stall, wagon, game and pole stands on its own ground — they were all set at the square's centre height, and on
       Hearthvale's slope half the fair games floated (a tester saw it). Groups and meshes straight under the fair alike. */
    g.children.forEach(c=>{ if(c.isGroup) c.position.y=W.ground(m.x+c.position.x,m.z+c.position.z)-g.position.y; });
    if(typeof mergeByMat==='function') try{ g.children.forEach(c=>{ if(c.isGroup&&!c.userData.keep) mergeByMat(c); }); }catch(e){}
    m.built=true; }
  function destroy(m){ if(!m.built) return; m.built=false; try{ m.folk.forEach(f=>{ const i=W.folk.indexOf(f); if(i>=0) W.folk.splice(i,1); if(typeof folkSleep==='function') folkSleep(f); if(f.g&&f.g.parent) f.g.parent.remove(f.g); }); }catch(e){}
    m.spots.forEach(s=>{ const i=W.spots.indexOf(s); if(i>=0) W.spots.splice(i,1); });
    if(m.g){ W.scene.remove(m.g); m.g.traverse(o=>{ if(o.geometry) o.geometry.dispose(); }); } m.g=null; m.folk=[]; m.spots=[]; m.solids=[]; m.balls=null; m.jug=null; }
  // folk browsing: they wander between points round the square, pausing at stalls; children run
  function wanderTick(m,dt,t){ m.folk.forEach(f=>{ const w=f.wander; if(!w) return; if(ENGINE.talking&&ENGINE.talking()===f){ f.walking=false; return; }
      if(!w.to||w.wait>0){ if(w.wait>0){ w.wait-=dt; f.walking=false; return; } const a=hh(f.key,Math.floor(t/5)+w.k)*Math.PI*2+t*0.01*w.k, d=w.kid?1.2+hh(f.key,t|0)*1.6:1.4+hh(f.key,(t/3)|0)*1.8; w.to={x:m.x+Math.sin(a)*d*(m.r/5),z:m.z+Math.cos(a)*d*(m.r/5)}; }
      const dx=w.to.x-f.x, dz=w.to.z-f.z, d=Math.hypot(dx,dz), sp=(w.kid?1.9:0.8)*dt;
      if(d<=sp){ f.x=w.to.x; f.z=w.to.z; w.to=null; w.wait=w.kid?0.3+hh(f.key,t)*0.8:1.5+hh(f.key,t)*4; f.walking=false; }
      else { f.x+=dx/d*sp; f.z+=dz/d*sp; f.rest=Math.atan2(dx,dz); f.walking=true; }
      if(f.g){ f.g.position.set(f.x,W.ground(f.x,f.z)+0.02,f.z); } }); }
  function jugTick(m,t){ if(!m.balls||!m.jug||!m.jug.g) return; const f=m.jug, gx=f.x-m.x, gz=f.z-m.z, ry=f.g.rotation.y, fx=Math.sin(ry), fz=Math.cos(ry), rx=Math.cos(ry), rz=-Math.sin(ry), base=W.ground(f.x,f.z)-m.g.position.y;
    m.balls.forEach((b,i)=>{ const ph=(t*1.6+i/3)%1, side=Math.floor(t*1.6+i/3)%2?1:-1, lx=side*(0.22-0.44*ph)*0.6, ly=0.95+Math.sin(ph*Math.PI)*0.55; b.position.set(gx+rx*lx+fx*0.22,base+ly,gz+rz*lx+fz*0.22); }); }

  // V391: a market may stand on another map than the realm's (Stormgate's, in the capital): each keeps its map (m.W), and
  //  its pieces are built, walked and taken down with that map in hand (withW); the realm's own markets go by WG
  let WG=null; const withW=(m,f)=>{ const w0=W; W=m.W||WG; try{ return f(); } finally{ W=w0; } };
  let acc=0;
  function tickAll(t,dt){ if(!GAME.S) return; dt=Math.min(dt||0.016,0.05); const L=ENGINE.level, here=m=>(m.W||WG)===L;
    MK.forEach(m=>{ if(m.built&&here(m)) withW(m,()=>{ wanderTick(m,dt,t); jugTick(m,t); if(m.g) m.g.children.forEach(o=>{ if(o.userData.sw!==undefined) o.rotation.x=Math.sin(t*2+o.userData.sw)*0.25; }); }); });
    const nw=performance.now(); if(nw-acc<500) return; acc=nw; const P=ENGINE.P;
    if(!S().mkCal&&L===WG) calendar();
    MK.forEach(m=>{ if(!here(m)) return; const want=isOpen(m.town)&&Math.hypot(P.x-m.x,P.z-m.z)<90; if(want&&!m.built) withW(m,()=>build(m)); else if(!want&&m.built) withW(m,()=>destroy(m));
      if(m.built&&typeof folkWake==='function'&&Math.hypot(P.x-m.x,P.z-m.z)<48){ let n=0; for(const f of m.folk){ if(n>=3) break; if(folkWake(f)) n++; } }
      if(want&&!m.hello&&Math.hypot(P.x-m.x,P.z-m.z)<26){ m.hello=(S().day||1); if(GAME.S.mkHello!==m.hello+m.town){ GAME.S.mkHello=m.hello+m.town; UI.toast('🎪 It’s market day in '+m.town+'!',2600); } } }); }
  const solid=lv=>{ const cm=lv.canMove; lv.canMove=(fx,fz,tx,tz)=>{ if(!cm(fx,fz,tx,tz)) return false; for(const m of MK){ if(!m.built||(m.W||WG)!==lv) continue; if(Math.hypot(tx-m.x,tz-m.z)>7) continue; for(const s of m.solids){ const d1=Math.hypot(tx-s.x,tz-s.z); if(d1<s.r&&d1<Math.hypot(fx-s.x,fz-s.z)) return false; } } return true; }; };
  function attach(w){ W=w; WG=w; const D=typeof WORLD_DATA!=='undefined'?WORLD_DATA:null; if(!D) return;
    const doors=(D.buildings||[]).map(b=>{ try{ const d=W.doorAt(b); return {x:d.sx,z:d.sz}; }catch(e){ return null; } }).filter(Boolean);
    (W.towns||D.towns||[]).forEach(t=>{ const name=t[0]; if(!(name in SCHED)||W.capOn&&name==='Stormgate') return; const at=findGround(W,t[1],t[2],doors); if(at) MK.push({town:name,x:at.x,z:at.z,r:at.r,built:false}); });
    solid(W); W.anim.push(tickAll); }
  // a market on a map of its own (the capital): o = {x, z, D (its decor and signs), pin:[x,z] in the realm, for the maps}
  function attachLevel(lv,town,o){ if(!(town in SCHED)) return null; const doors=(lv._buildings||[]).map(b=>{ try{ const d=lv.doorAt(b); return {x:d.sx,z:d.sz}; }catch(e){ return null; } }).filter(Boolean);
    const at=findGround(lv,o.x,o.z,doors,o.D); if(!at) return null; const m={town,x:at.x,z:at.z,r:at.r,built:false,W:lv,pin:o.pin}; MK.push(m); solid(lv); lv.anim.push(tickAll); return m; }
  // the calendar note in the journal, written once
  function calendar(){ const s=S(); if(s.mkCal) return; s.mkCal=1; const by={}; for(const t in SCHED){ (by[SCHED[t]]=by[SCHED[t]]||[]).push(t); }
    const txt='Market days in the villages (seven in the morning till six): '+[1,2,3,4,5,6].map(d=>DAYS[d]+' — '+by[d].join(' and ')).join('; ')+'. None on the Lord’s Day. The pedlars bring things you can’t find in any shop, and there are games on the green.';
    try{ JOURNAL.write(txt,{place:'The villages',quiet:true}); }catch(e){} GAME.save&&GAME.save(); }
  // ── the maps ──
  let ICON=null; function icon(){ if(ICON) return ICON; const c=document.createElement('canvas'); c.width=c.height=48; const x=c.getContext('2d');
    x.fillStyle='#f4e6c4'; x.strokeStyle='#6a4a28'; x.lineWidth=3; x.beginPath(); x.arc(24,24,21,0,7); x.fill(); x.stroke();
    for(let i=0;i<5;i++){ x.fillStyle=i%2?'#f4f0e0':'#c8402e'; x.beginPath(); x.moveTo(9+i*6,18); x.lineTo(15+i*6,18); x.lineTo(15+i*6,26); x.quadraticCurveTo(12+i*6,30,9+i*6,26); x.closePath(); x.fill(); }
    x.fillStyle='#8a5a2a'; x.fillRect(9,26,30,3); x.fillRect(10,29,3,10); x.fillRect(35,29,3,10); x.fillStyle='#d8a030'; x.beginPath(); x.arc(19,33,3,0,7); x.arc(27,33,3,0,7); x.fill();
    x.fillStyle='#6a4a28'; x.beginPath(); x.moveTo(8,18); x.lineTo(24,9); x.lineTo(40,18); x.closePath(); x.fill(); ICON=c; return c; }
  function pins(){ const wd=wday(); return MK.map(m=>({x:m.pin?m.pin[0]:m.x,y:m.pin?m.pin[1]:m.z,town:m.town,day:DAYS[SCHED[m.town]],today:SCHED[m.town]===wd,open:isOpen(m.town),icon:icon()})); }
  function today(){ const wd=wday(); return {day:DAYS[wd],towns:Object.keys(SCHED).filter(t=>SCHED[t]===wd)}; }
  return {attach,attachLevel,pins,today,isOpen,SCHED,DAYS,MK,ringToss,strength,archery,_build:build,_destroy:destroy};
})();
