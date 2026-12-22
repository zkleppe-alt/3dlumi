// ════════════════════════════════════════════════════════════════
//  THE WAYFINDER (V416) — Stormgate's tinkerer and his road-folding compass. Once the capital's chapel is cleansed, Bezalel
//  the tinkerer (named for the craftsman of Exodus 31, filled with the Spirit "to devise cunning works") hurries up to the
//  knight in the city: he has drawn a machine he cannot finish alone. He sends you for three parts, each in a town you
//  already know — brass gears from Tubal in Ironhold, a ground crystal lens from Hiram in Crystalpeak, a lodestone from
//  Zillah of the caravans in Dusthaven — and builds the Wayfinder from them: a brass compass that remembers every road you
//  have walked, and folds the miles back to any village you have been to, its chapel cleansed or still bound.
//  Use: ☰ Items → 🧭 The Wayfinder (outdoors, in the realm or the capital, with no demons close), or the map's 🕊 Travel.
//  State: GAME.S.wf = {s: 0 unmet · 1 sent for the parts · 3 built, gears, lens, lode, met} · GAME.S.townsSeen = {name: 1}
//  WAYFIND.world(world,{cleansed}) · WAYFIND.capital(lv,{cleansed}) · WAYFIND.has() · WAYFIND.can(name) · WAYFIND.open()
//  WAYFIND.questLine() → [title, text] | null
// ════════════════════════════════════════════════════════════════
const WAYFIND=(function(){
  const S=()=>GAME.S, W0=()=>{ const s=S(); return s.wf||(s.wf={s:0}); }, seen=()=>{ const s=S(); return s.townsSeen||(s.townsSeen={}); };
  const STORM=7, TN=['Hearthvale','Ironhold','Saltmere','Thornwood','Dusthaven','Crystalpeak','Ashfield','Stormgate','Shadowmere','Hellgate'];
  const has=()=>W0().s>=3;
  let WORLD=null, cleansedF=t=>t<(S().chapels|0);
  // the parts, who has each, and where
  const PARTS=[
    {k:'gears',town:'Ironhold',who:'Tubal the brazier',look:'smith',icon:'⚙️',name:'a nest of brass gears',
      ask:['“Gears? For Bezalel?” He wipes his hands and laughs. “That old dreamer. He came through here years back and drew a clock on my wall in charcoal — one that would tell the tides as well as the hour.”',
           '“My namesake in the Book was the father of every worker in brass and iron. I like to think he’d have liked Bezalel too.”',
           'He takes down a cloth bundle from the rafters: a nest of small brass wheels, each tooth filed by hand. “Cut these for him a long time ago. Never thought he’d finish the thing they were for. Go on — tell him Tubal kept his word.”'],
      after:['“Tell Bezalel the teeth are true. I checked every one against my own thumb.”'],
      idle:['“Brass and iron, knight. Brass and iron, and a good hot fire.”']},
    {k:'lens',town:'Crystalpeak',who:'Hiram the lens-grinder',look:'monk',icon:'🔍',name:'a crystal lens',
      ask:['He holds a disc of crystal up to the light, and the snow beyond it bends into a little bright world. “Bezalel wants a lens? Then it must be a clear one. Peak crystal, ground on the wheel for forty days.”',
           '“They say Hiram of Tyre was filled with wisdom and understanding to work all works in brass, for Solomon’s temple. I only grind glass. But I grind it well.”',
           'He wraps the lens in soft leather and lays it in your hand. “Hold it to your eye and the far things come near. Hold it to his compass and — well. He’ll tell you.”'],
      after:['“Keep it out of the frost. A lens remembers every scratch.”'],
      idle:['“Look through this, knight — the peaks are clearer than they have any right to be.”']},
    {k:'lode',town:'Dusthaven',who:'Zillah of the caravans',look:'nomadF',icon:'🧲',name:'a lodestone',
      ask:['“The lodestone?” She taps a dark stone hanging at her throat on a leather thong. “Every caravan mother carries one. Hang it on a thread and it turns to the north, every time, under any sky.”',
           '“Sand covers the roads, knight. Stars hide behind dust. But the stone always knows. That is how we came home across the waste, my grandmother and hers before her.”',
           'She lifts it over her head and puts it in your palm. It is heavier than it looks, and warm. “For Bezalel’s compass. If it brings travellers home, it is doing what it was made for.”'],
      after:['“Hang it straight, and it will never lie to you.”'],
      idle:['“The dunes move, knight, but the stars do not. Mostly.”']} ];
  const haveAll=()=>{ const w=W0(); return PARTS.every(p=>w[p.k]); };
  // ── where you have been: a village is seen once you stand near its middle ──
  function markSeen(W){ const P=ENGINE.P, sn=seen(); (W.towns||[]).forEach(tw=>{ if(!sn[tw[0]]&&Math.hypot(tw[1]-P.x,tw[2]-P.z)<18){ sn[tw[0]]=1; } }); }
  function seedSeen(){ const sn=seen(), s=S(); sn.Hearthvale=1; for(let i=0;i<Math.min(10,s.chapels|0);i++) sn[TN[i]]=1; if(s.capSeen) sn.Stormgate=1; }
  // a free tile near (cx,cz), not on top of anything
  function spotNear(L,cx,cz,salt){ const ok=(x,z)=>{ try{ if(L.walkTile&&!L.walkTile(Math.floor(x),Math.floor(z))) return false; return !L.canMove||L.canMove(x,z,x,z)&&L.canMove(x,z,x+0.4,z)&&L.canMove(x,z,x-0.4,z)&&L.canMove(x,z,x,z+0.4)&&L.canMove(x,z,x,z-0.4); }catch(e){ return false; } };
    for(let r=3;r<16;r+=0.5) for(let k=0;k<18;k++){ const a=salt*1.7+k*0.35, x=Math.floor(cx+Math.cos(a)*r)+0.5, z=Math.floor(cz+Math.sin(a)*r)+0.5; if(ok(x,z)) return [x,z]; } return null; }
  function person(L,look,x,z,who,face){ let f=null; try{ f=addPerson(L,L.scene,look,x,z,L.ground(x,z)+0.02,who,[],{rest:face||0,lazy:typeof folkWake==='function'}); }catch(e){ return null; } if(!f) return null; f.still=true; f.label='Talk'; return f; }
  const done=()=>{ if(GAME.changed) GAME.changed(); GAME.save(); };
  // ── in the realm: the three who keep the parts, and the record of where you have been ──
  function world(W,o){ WORLD=W; if(o&&o.cleansed) cleansedF=o.cleansed; seedSeen();
    PARTS.forEach((p,i)=>{ const tw=(W.towns||[]).find(q=>q[0]===p.town); if(!tw) return; const at=spotNear(W,tw[1],tw[2],i+3); if(!at) return;
      const f=person(W,p.look,at[0],at[1],p.who,Math.atan2(tw[1]-at[0],tw[2]-at[1])); if(!f) return; f.wfPart=p.k;
      f.action=()=>{ const w=W0(); if(w.s<1||has()){ ENGINE.speak(p.who,w.s>=3?p.after:p.idle,f); return; }
        if(w[p.k]){ ENGINE.speak(p.who,p.after,f); return; }
        ENGINE.speak(p.who,p.ask,f,()=>{ w[p.k]=1; done(); if(typeof SFX!=='undefined') SFX.play('pickup'); const n=PARTS.filter(q=>w[q.k]).length;
          UI.toast(`${p.icon} ${p.name[0].toUpperCase()+p.name.slice(1)} — for Bezalel’s Wayfinder (${n} of 3)`,2800);
          if(n===3) setTimeout(()=>UI.toast('🧭 You have all three parts. Bezalel waits in Stormgate, by the Grand Market.',3600),2900); }); }; });
    let t0=0; W.anim.push(()=>{ if(ENGINE.level!==W) return; const nw=performance.now(); if(nw-t0<1000) return; t0=nw; markSeen(W); }); }
  // ── in the capital: Bezalel, who comes to find you once the city is clean, and keeps his workshop by the market ──
  function capital(lv,o){ if(o&&o.cleansed) cleansedF=o.cleansed;
    const M=typeof CAPCITY!=='undefined'&&CAPCITY.SP&&CAPCITY.SP.market?CAPCITY.SP.market:[lv.spawn?lv.spawn.x:0,lv.spawn?lv.spawn.z:0];
    const home=spotNear(lv,M[0],M[1],5)||[M[0]+4,M[1]+4]; let f=null, walk=null, inT=0;
    const lines=()=>{ const w=W0(), miss=PARTS.filter(p=>!w[p.k]);
      if(has()) return ['“Is it keeping true? Good. Hold it level, think of the road you walked, and turn the crown — and mind your stomach.”','“They called Bezalel’s work cunning, in the Book. Not clever — cunning: given. Every good gear I ever cut, I was given first.”'];
      if(miss.length) return ['“Still on the road? I need '+miss.map(p=>p.name+' from '+p.who.split(' ')[0]+' in '+p.town).join(', ')+'.”','“Every town you have walked to, the Wayfinder will remember. That is the whole trick of it.”'];
      return null; };
    const build=()=>{ const w=W0();
      ENGINE.speak('Bezalel the tinkerer',['He clears the bench with one sweep of his arm and lays the three parts out like jewels: Tubal’s gears, Hiram’s lens, Zillah’s lodestone.','For a long while there is only the tick of his little hammer, and his tongue between his teeth. The gears go in. The lodestone hangs at the heart of them on a thread of gold. The lens closes over it all like an eye.',
        'He turns the crown. The needle shivers — and swings, not to the north, but to the road you came in by. Then to Ironhold. Then to Dusthaven. Then, slowly, to every place you have ever stood.','“There.” His voice is very quiet. “It remembers the roads you have walked, knight, and folds them up like a cloth. Think of a village you have been to, turn the crown — and you are standing at its gate.”',
        '“Some will call it witchcraft. It is only cunning work, and the Lord gives that as surely as He gives the rain. Take it. The realm is wide, and you have too much to do to walk all of it twice.”'],f,()=>{
        w.s=3; done(); if(typeof SFX!=='undefined') SFX.play('levelUp');
        UI.toast('🧭 The Wayfinder — ☰ Items → 🧭, or 🕊 Travel on the map, to any village you have been to',5200);
        if(typeof JOURNAL!=='undefined') try{ JOURNAL.write('Bezalel the tinkerer built me a Wayfinder from Tubal’s brass, Hiram’s crystal and Zillah’s lodestone — a compass that remembers every road I have walked, and folds the miles. “See, I have called by name Bezalel… and I have filled him with the spirit of God, in wisdom, and in understanding, and in knowledge, and in all manner of workmanship, to devise cunning works.” — Exodus 31:2–4',{}); }catch(e){} }); };
    const talk=()=>{ const w=W0(); if(w.s>=1&&!has()&&haveAll()){ build(); return; } const L=lines(); if(L) ENGINE.speak('Bezalel the tinkerer',L,f); };
    const meet=()=>{ const w=W0();
      ENGINE.speak('Bezalel the tinkerer',['A thin old man in a leather apron is hurrying across the square toward you, waving a roll of paper over his head. “Knight! The knight who cleansed the cathedral! A moment — just a moment —”',
        'He is out of breath, and there are brass shavings in his beard. “Bezalel. I make things. Clocks, locks, a pump for the King’s fountains. But this—” He unrolls the paper: a drawing of a compass, crowded with wheels and notes in a tiny hand.',
        '“A Wayfinder. It remembers every road its bearer has walked, and folds them. You could stand in Hellgate and be at Hearthvale’s gate by supper.” He lowers his voice. “For thirty years the demons on the roads kept me from finishing it. Now the city is clean — and you could fetch what I need.”',
        '“Three things, from three friends of mine. Gears from Tubal the brazier, in Ironhold. A lens from Hiram the lens-grinder, in Crystalpeak. And a lodestone from Zillah of the caravans, in Dusthaven. Bring them to my workshop by the Grand Market.”'],f,()=>{
        w.s=1; w.met=1; done(); walk=null; if(f){ f.x=home[0]; f.z=home[1]; f.g.position.set(home[0],lv.ground(home[0],home[1])+0.02,home[1]); f.g.rotation.y=f.rest=Math.atan2(M[0]-home[0],M[1]-home[1]); f.walking=false; }
        UI.toast('🧭 Bezalel’s Wayfinder — gears in Ironhold, a lens in Crystalpeak, a lodestone in Dusthaven',4200); }); };
    const ensure=()=>{ if(f) return f; f=person(lv,'mastersmith',home[0],home[1],'Bezalel the tinkerer',Math.atan2(M[0]-home[0],M[1]-home[1])); if(f) f.action=()=>{ if(walk) return; talk(); }; return f; };
    let lastT=0; lv.anim.push(()=>{ if(ENGINE.level!==lv) return; const nw=performance.now(), dt=Math.min(0.1,lastT?(nw-lastT)/1000:0.016);  lastT=nw;   /* wall time: the level's own clock stands still in a scene */ const w=W0(), clean=cleansedF(STORM); if(!clean) return; seen().Stormgate=1;
      if(w.s>=1||has()){ ensure(); return; }
      // not met yet: after a little while in the city, he comes looking for you
      if(walk){ const P=ENGINE.P, dx=P.x-f.x, dz=P.z-f.z, d=Math.hypot(dx,dz); f.walking=true; f.g.rotation.y=Math.atan2(dx,dz);
        if(d>1.5){ const st=Math.min(d-1.5,2.4*dt); f.x+=dx/d*st; f.z+=dz/d*st; f.g.position.set(f.x,lv.ground(f.x,f.z)+0.02,f.z); }
        else if(document.getElementById('say').hidden&&!UI.open){ f.walking=false; walk=null; meet(); } return; }
      const quiet=document.getElementById('say').hidden&&!(UI.open)&&!(lv.combat&&lv.combat.foes&&lv.combat.foes.some(d=>d.alive&&Math.hypot(d.x-ENGINE.P.x,d.z-ENGINE.P.z)<10));
      inT=quiet?inT+dt:0; if(inT<4) return;
      const P=ENGINE.P, fx=Math.sin(P.face||0), fz=Math.cos(P.face||0); let at=spotNear(lv,P.x+fx*7,P.z+fz*7,2)||spotNear(lv,P.x,P.z,1); if(!at) return;
      ensure(); if(!f) return; f.x=at[0]; f.z=at[1]; f.g.position.set(f.x,lv.ground(f.x,f.z)+0.02,f.z); walk={t:0}; UI.toast('Someone is hurrying toward you across the square…',2000); }); }
  // ── using it ──
  const TOWNS=()=>(typeof SYS!=='undefined'&&SYS.MAP&&SYS.MAP.towns)||(WORLD&&WORLD.towns)||[];
  const can=n=>has()&&!!seen()[n];
  function where(){ const lv=ENGINE.level; if(!lv||(lv.id!=='world'&&lv.id!=='capital')) return 'Turn the crown out under the open sky — in the realm, not indoors.';
    if(lv.combat&&lv.combat.foes&&lv.combat.foes.some(d=>d.alive&&Math.hypot(d.x-ENGINE.P.x,d.z-ENGINE.P.z)<7)) return 'Not with demons this close.'; return null; }
  function go(n){ const t=TOWNS().find(q=>q[0]===n); if(!t||!can(n)) return; const why=where(); if(why){ UI.toast(why,2000); return; } UI.close(); if(typeof SFX!=='undefined') SFX.play('portal');
    ENGINE.go('world',{x:t[1]+0.5,z:t[2]+1.5,face:Math.PI}); setTimeout(()=>{ try{ ENGINE.unstick(true); }catch(e){} UI.toast(`🧭 The miles fold — you stand at ${n}.`,1800); },900); }
  function open(){ seedSeen(); const sn=seen(), why=where(), list=TOWNS().filter(t=>TN.includes(t[0])).sort((a,b)=>TN.indexOf(a[0])-TN.indexOf(b[0]));
    const html=`<p class="gm-q">A brass compass the size of your palm, its lens over a nest of gears and a lodestone on a thread of gold. Think of a village you have walked to, and turn the crown.</p>`+(why?`<p class="gm-note">${UI.esc(why)}</p>`:'')+
      list.map(t=>{ const n=t[0], ok=!!sn[n], i=TN.indexOf(n), cl=cleansedF(i); return ok?`<button class="gm-item" data-act="${UI.esc(n)}"${why?' disabled':''}><span>${cl?'⛪':'⛓'} ${UI.esc(n)} <span class="ds">${cl?'cleansed':'its chapel still bound'}</span></span><i>go ▸</i></button>`:`<div class="gm-item" style="opacity:.45"><span>· ${UI.esc(n)} <span class="ds">not yet walked to</span></span></div>`; }).join('')+
      `<p class="gm-hint">It takes you to the gate of any village you have stood in — the needle remembers.</p>`;
    UI.sheet({title:'🧭 The Wayfinder',html,act:a=>go(a)}); }
  function questLine(){ const w=W0(); if(has()) return ['✓ Bezalel’s Wayfinder','The Wayfinder folds the roads to any village you have walked to — ☰ Items → 🧭.'];
    if(w.s<1) return cleansedF(STORM)&&!w.met?null:null;
    const need=PARTS.filter(p=>!w[p.k]).map(p=>`${p.icon} ${p.name} — ${p.who}, ${p.town}`);
    return ['🧭 Bezalel’s Wayfinder',need.length?'Bezalel needs: '+need.join(' · ')+'.':'You have all three parts. Bring them to Bezalel’s workshop by the Grand Market in Stormgate.']; }
  return {world,capital,has,can,open,go,questLine,seen,PARTS};
})();
