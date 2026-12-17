// ════════════════════════════════════════════════════════════════
//  INNLIFE (V307) — something to do in the inns. Zak's choices: friendly games (no betting), both dice and draughts, and the
//  bard taking requests with the whole room joining in.
//   · Dice: one patron in each inn has three dice and a cup on his table. Best of three hands: roll, keep what you like, roll
//     the rest once more; three of a kind beats a run (1-2-3 … 4-5-6) beats a pair beats nothing, the higher pips breaking ties.
//   · Draughts: another patron has a board set out. English draughts on 8×8: you are the light pieces and move first; a capture
//     must be taken (and carried on), a piece reaching the far row is crowned. He plays a careful, simple game.
//   · Winning at an inn's tables (three games won there) earns the regulars' respect: a toast, the journal, a little XP, and they
//     greet you as one of their own. No coin changes hands.
//   · The bard (lyrebook.js bardMenu) takes requests: the old hymns and carols (MINSTRELS.SONGS) — he plays, the room sways and
//     sings along, and the words are shown as the verse goes.
//  INNLIFE.attach(lv, spec) — from TAVERN.after, for an inn's common room
// ════════════════════════════════════════════════════════════════
const INNLIFE=(()=>{
  const S=()=>GAME.S, esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  // ── the words (all before 1929): two verses each, sung to the two passes ──
  const WORDS={ 'Old Hundredth':[['All people that on earth do dwell,','Sing to the Lord with cheerful voice;','Him serve with mirth, His praise forth tell,','Come ye before Him and rejoice.'],
      ['Know that the Lord is God indeed;','Without our aid He did us make;','We are His folk, He doth us feed,','And for His sheep He doth us take.']],
    'Amazing Grace':[['Amazing grace! how sweet the sound,','That saved a wretch like me!','I once was lost, but now am found,','Was blind, but now I see.'],
      ['’Twas grace that taught my heart to fear,','And grace my fears relieved;','How precious did that grace appear','The hour I first believed!']],
    'What Child Is This':[['What child is this, who, laid to rest,','On Mary’s lap is sleeping?','Whom angels greet with anthems sweet,','While shepherds watch are keeping?'],
      ['This, this is Christ the King,','Whom shepherds guard and angels sing:','Haste, haste to bring Him laud,','The babe, the son of Mary!']] };
  // ── a panel over the game, holding the knight still while it's open ──
  let pane=null, holdI=null, onClose=null;
  function open(title,body,close){ shut(); pane=document.createElement('div'); pane.id='innPane';
    pane.style.cssText='position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:rgba(10,8,6,0.55);font-family:Georgia,serif;color:#3a2a18';
    pane.innerHTML='<div style="background:#f4e6c4;border:3px solid #6a4a28;border-radius:12px;box-shadow:0 8px 30px #000a;padding:14px 16px;max-width:min(560px,94vw);width:100%;max-height:92vh;overflow:auto">'
      +'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:20px">'+title+'</b><button data-x="1" class="x" style="font-size:18px;background:#6a4a28;color:#f4e6c4;border:0;border-radius:8px;padding:4px 12px;cursor:pointer">✕</button></div><div class="ib"></div></div>';
    document.body.appendChild(pane); pane.querySelector('[data-x]').onclick=()=>shut(); pane.addEventListener('keydown',e=>{ if(e.key==='Escape') shut(); });
    onClose=close; try{ ENGINE.hold&&ENGINE.hold(1); holdI=setInterval(()=>{ try{ ENGINE.hold&&ENGINE.hold(1); }catch(e){} },400); }catch(e){} body(pane.querySelector('.ib')); }
  function shut(){ if(holdI){ clearInterval(holdI); holdI=null; } if(pane){ pane.remove(); pane=null; const c=onClose; onClose=null; c&&c(); } }
  addEventListener('keydown',e=>{ if(pane&&(e.key||'').toLowerCase()==='escape'){ e.stopPropagation(); shut(); } },true);   // V396: on the window, so the controller's Ⓑ (sent to the window) closes it too
  const btn=(t,a,extra)=>'<button data-a="'+a+'" style="font:16px Georgia,serif;background:#8a5a2a;color:#fff6e0;border:0;border-radius:8px;padding:8px 14px;margin:4px;cursor:pointer;'+(extra||'')+'">'+t+'</button>';
  // ── the regulars' respect ──
  function won(lv,who,game){ const s=S(); s.innWins=s.innWins||{}; const k=lv.id; s.innWins[k]=(s.innWins[k]||0)+1; const n=s.innWins[k];
    if(n===3){ const nm=lv.name||'the inn'; UI.toast('🍻 The regulars of '+nm+' count you one of their own.',3200); try{ JOURNAL.write('Won three games at the tables of '+nm+'. The regulars raised their mugs to me — no coin, just good company.'); }catch(e){} try{ GAME.gainXp&&GAME.gainXp(60); }catch(e){} }
    GAME.save&&GAME.save(); }
  const respected=lv=>((S().innWins||{})[lv.id]||0)>=3;
  // ═══ DICE ═══
  const PIPS=[[],[[50,50]],[[28,28],[72,72]],[[26,26],[50,50],[74,74]],[[28,28],[72,28],[28,72],[72,72]],[[28,28],[72,28],[50,50],[28,72],[72,72]],[[28,26],[72,26],[28,50],[72,50],[28,74],[72,74]]];
  const die=(v,keep,i,act)=>'<div '+(act?'data-pad="1" data-k="'+i+'"':'')+' style="display:inline-block;width:56px;height:56px;margin:4px;background:#fffaf0;border:2px solid '+(keep?'#c8402e':'#6a4a28')+';border-radius:10px;position:relative;cursor:'+(act?'pointer':'default')+';box-shadow:'+(keep?'0 0 0 3px #f0b040':'none')+'">'
    +PIPS[v].map(([x,y])=>'<span style="position:absolute;left:'+(x-8)+'%;top:'+(y-8)+'%;width:16%;height:16%;border-radius:50%;background:#2a1a0e"></span>').join('')+'</div>';
  function rank(d){ const a=d.slice().sort((x,y)=>x-y), sum=a[0]+a[1]+a[2]; if(a[0]===a[2]) return [3,a[0]*10+sum,'three '+a[0]+'s'];
    if(a[1]===a[0]+1&&a[2]===a[1]+1) return [2,sum,'a run '+a.join('-')]; if(a[0]===a[1]||a[1]===a[2]){ const p=a[1]; return [1,p*10+sum,'a pair of '+p+'s']; } return [0,sum,'nothing — '+sum+' pips']; }
  const cmp=(A,B)=>A[0]-B[0]||A[1]-B[1];
  const r6=()=>1+Math.floor(Math.random()*6);
  function foeKeep(d){ const a=d.slice(), c={}; a.forEach(v=>c[v]=(c[v]||0)+1); const pair=Object.keys(c).find(v=>c[v]>=2); if(pair) return a.map(v=>v==pair);
    const s=a.slice().sort((x,y)=>x-y); if(s[1]===s[0]+1&&s[2]===s[1]+1) return [true,true,true]; if(s[1]===s[0]+1||s[2]===s[1]+1) return a.map(v=>v!==(s[1]===s[0]+1?s[2]:s[0])); return a.map(v=>v>=5); }
  function dice(lv,f){ let G={round:1,me:0,him:0}; let st;
    const newRound=()=>{ st={mine:[r6(),r6(),r6()],keep:[false,false,false],rolled:1,his:null,msg:'Tap the dice to keep, then roll the rest once more.'}; };
    newRound();
    open('🎲 Dice with '+esc(f.who),el=>{ const draw=()=>{ let h='<p style="margin:4px 0 10px">Best of three hands. Three of a kind beats a run beats a pair. <b>You '+G.me+' – '+G.him+' '+esc(f.who.split(' ')[0])+'</b> · hand '+G.round+'</p>';
        h+='<div style="text-align:center"><div style="font-size:13px;opacity:0.8">Your dice</div>'+st.mine.map((v,i)=>die(v,st.keep[i],i,st.rolled===1&&!st.his)).join('')+'</div>';
        if(st.his) h+='<div style="text-align:center;margin-top:6px"><div style="font-size:13px;opacity:0.8">'+esc(f.who)+'</div>'+st.his.map(v=>die(v,false,0,false)).join('')+'</div>';
        h+='<p style="text-align:center;min-height:2.4em">'+st.msg+'</p><div style="text-align:center">';
        if(!st.his) h+=(st.rolled===1?btn('🎲 Roll the rest','roll'):'')+btn('✋ Stand with these','stand'); else if(G.me<2&&G.him<2) h+=btn('Next hand','next'); else h+=btn('Another game','again')+btn('Leave the table','x');
        el.innerHTML=h+'</div>';
        el.querySelectorAll('[data-k]').forEach(d=>d.onclick=()=>{ const i=+d.dataset.k; st.keep[i]=!st.keep[i]; draw(); });
        el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>act(b.dataset.a)); };
      const act=a=>{ if(a==='roll'){ st.mine=st.mine.map((v,i)=>st.keep[i]?v:r6()); st.rolled=2; st.msg='That’s your one re-roll. Stand with what you have.'; draw(); return; }
        if(a==='stand'){ let h=[r6(),r6(),r6()]; const k=foeKeep(h); h=h.map((v,i)=>k[i]?v:r6()); st.his=h; const A=rank(st.mine), B=rank(h), c=cmp(A,B);
          if(c>0){ G.me++; st.msg='You have '+A[2]+'; he has '+B[2]+'. <b>Your hand.</b>'; } else if(c<0){ G.him++; st.msg='You have '+A[2]+'; he has '+B[2]+'. <b>His hand.</b>'; } else st.msg='Both '+A[2]+'. <b>A tie — no one takes it.</b>';
          if(G.me>=2){ st.msg+='<br>🎉 <b>You win the game!</b> “Well thrown, Sir Knight.”'; won(lv,f.who,'dice'); } else if(G.him>=2) st.msg+='<br>He grins and gathers the dice. “Better luck next round, friend.”';
          if(c!==0) G.round++; draw(); return; }
        if(a==='next'){ newRound(); draw(); return; } if(a==='again'){ G={round:1,me:0,him:0}; newRound(); draw(); return; } if(a==='x') shut(); };
      draw(); }); }
  // ═══ DRAUGHTS ═══
  // board: 0 empty, 1 mine, 2 mine crowned, -1 his, -2 his crowned; I am at the bottom (rows 5–7), moving up
  function initBoard(){ const B=[]; for(let r=0;r<8;r++){ B[r]=[]; for(let c=0;c<8;c++) B[r][c]=(r+c)%2===1?(r<3?-1:r>4?1:0):0; } return B; }
  const own=(v,me)=>me?v>0:v<0, inB=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
  function dirs(v){ return Math.abs(v)===2?[[1,1],[1,-1],[-1,1],[-1,-1]]:v>0?[[-1,1],[-1,-1]]:[[1,1],[1,-1]]; }
  function jumps(B,r,c,v,path,out){ let any=false; for(const [dr,dc] of dirs(v)){ const mr=r+dr, mc=c+dc, tr=r+2*dr, tc=c+2*dc; if(!inB(tr,tc)||B[tr][tc]!==0||!B[mr][mc]||own(B[mr][mc],v>0)) continue;
      const cap=B[mr][mc]; B[mr][mc]=0; B[r][c]=0; let nv=v; const crown=(v===1&&tr===0)||(v===-1&&tr===7); if(crown) nv=v*2; B[tr][tc]=nv;
      const p=path.concat([[tr,tc,mr,mc]]); if(crown||!jumps(B,tr,tc,nv,p,out)) out.push(p); B[tr][tc]=0; B[r][c]=v; B[mr][mc]=cap; any=true; } return any; }
  function moves(B,me){ const caps=[], steps=[]; for(let r=0;r<8;r++) for(let c=0;c<8;c++){ const v=B[r][c]; if(!v||!own(v,me)) continue; const o=[]; jumps(B,r,c,v,[],o); o.forEach(p=>caps.push({from:[r,c],path:p}));
      if(!caps.length) for(const [dr,dc] of dirs(v)){ const tr=r+dr, tc=c+dc; if(inB(tr,tc)&&B[tr][tc]===0) steps.push({from:[r,c],path:[[tr,tc]]}); } } return caps.length?caps:steps; }
  function apply(B,m){ const N=B.map(r=>r.slice()); let [r,c]=m.from, v=N[r][c]; N[r][c]=0; m.path.forEach(s=>{ if(s.length>2) N[s[2]][s[3]]=0; r=s[0]; c=s[1]; }); if((v===1&&r===0)||(v===-1&&r===7)) v*=2; N[r][c]=v; return N; }
  function score(B){ let s=0; B.forEach(row=>row.forEach(v=>{ s+=v===-1?-3:v===-2?-5:v===1?3:v===2?5:0; })); return s; }   // lower is better for him
  function foeMove(B){ const ms=moves(B,false); if(!ms.length) return null; let best=null,bs=1e9;
    ms.forEach(m=>{ const N=apply(B,m); const rep=moves(N,true); let worst=-1e9; (rep.length?rep:[null]).forEach(r=>{ const N2=r?apply(N,r):N; const v=score(N2); if(v>worst) worst=v; }); const v=worst+Math.random()*0.8; if(v<bs){ bs=v; best=m; } }); return best; }
  function draughts(lv,f){ let B=initBoard(), sel=null, msg='You are the light pieces. Tap a piece, then where it goes. Captures must be taken.', over=false, busy=false;
    open('⛀ Draughts with '+esc(f.who),el=>{ const draw=()=>{ const ms=over?[]:moves(B,true), from=new Set(ms.map(m=>m.from.join(','))), targ=sel?ms.filter(m=>m.from.join(',')===sel):[];
        let h='<div style="display:grid;grid-template-columns:repeat(8,1fr);width:min(400px,84vw);aspect-ratio:1;margin:0 auto;border:4px solid #5a3a1a">';
        for(let r=0;r<8;r++) for(let c=0;c<8;c++){ const dark=(r+c)%2===1, v=B[r][c], t=targ.find(m=>{ const e=m.path[m.path.length-1]; return e[0]===r&&e[1]===c; });
          h+='<div data-pad="1" data-c="'+r+','+c+'" style="background:'+(dark?(t?'#7a9a4a':'#6a4426'):'#e8d0a0')+';display:flex;align-items:center;justify-content:center;cursor:'+(dark?'pointer':'default')+'">';
          if(v) h+='<div style="width:76%;height:76%;border-radius:50%;background:'+(v>0?'#f4ecd8':'#3a1a12')+';border:3px solid '+(sel===r+','+c?'#f0b040':(v>0?'#b8a078':'#1a0a06'))+';box-shadow:inset 0 -3px 0 #0004;display:flex;align-items:center;justify-content:center;color:'+(v>0?'#a07a2a':'#e8c060')+';font-size:min(4vw,22px)">'+(Math.abs(v)===2?'♛':'')+'</div>';
          h+='</div>'; }
        h+='</div><p style="text-align:center;min-height:2.6em">'+msg+'</p><div style="text-align:center">'+(over?btn('Another game','again'):'')+btn('Leave the table','x')+'</div>';
        el.innerHTML=h;
        el.querySelectorAll('[data-c]').forEach(d=>d.onclick=()=>{ if(over||busy) return; const k=d.dataset.c; if(from.has(k)){ sel=k; draw(); return; }
          const m=targ.find(m=>{ const e=m.path[m.path.length-1]; return e[0]+','+e[1]===k; }); if(!m) return; B=apply(B,m); sel=null;
          if(!moves(B,false).length){ over=true; msg='🎉 <b>You win!</b> “Ha! I never saw that coming.”'; won(lv,f.who,'draughts'); draw(); return; }
          busy=true; msg='He studies the board…'; draw(); setTimeout(()=>{ const fm=foeMove(B); if(fm) B=apply(B,fm); busy=false;
            if(!moves(B,true).length){ over=true; msg='He takes the game. “Good match — come back and try me again.”'; } else msg=fm&&fm.path.some(s=>s.length>2)?'He takes a piece. Your move.':'Your move.'; draw(); },650); });
        el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ if(b.dataset.a==='x') shut(); else { B=initBoard(); sel=null; over=false; msg='A fresh board. Your move.'; draw(); } }); };
      draw(); }); }
  // ═══ THE BARD'S REQUESTS: the room sways and sings; the words come up as the verse goes ═══
  let cap=null;
  function caption(t){ if(!cap){ cap=document.createElement('div'); cap.id='innCap'; cap.style.cssText='position:fixed;left:50%;bottom:16%;transform:translateX(-50%);z-index:40;pointer-events:none;font:italic 20px Georgia,serif;color:#fff6e0;text-shadow:0 2px 6px #000,0 0 2px #000;text-align:center;max-width:90vw;transition:opacity .4s'; document.body.appendChild(cap); }
    cap.style.opacity=t?1:0; if(t) cap.textContent='♪ '+t+' ♪'; }
  function request(lv,i){ if(typeof MINSTRELS==='undefined'||!MINSTRELS.request) return; MINSTRELS.request(i,lv); const nm=MINSTRELS.SONGS[i].name; UI.toast('🎶 “'+nm+'” — the whole room joins in.',2600); }
  function attach(lv,spec){ try{ if(spec.theme!=='inn'||spec.floor) return; const P0=lv.folk.filter(f=>/Patron|Stranger|Traveller|Pilgrim/i.test(f.who||'')), pat=P0.filter(f=>f.sit).concat(P0.filter(f=>!f.sit));
    const bard=lv.folk.find(f=>/bard/i.test(f.who||'')); if(bard) lv.bardAt={x:bard.x,z:bard.z};
    const usedT=new Set(); const prop=(f,kind)=>{ const t=(lv._tabs||[]).reduce((b,q)=>{ const d=Math.hypot(q.x-f.x,q.z-f.z); return d<b[0]?[d,q]:b; },[9,null])[1]; if(!t) return; usedT.add(t); const g=new THREE.Group(); g.position.set(t.x,0.62*0.76+0.02,t.z); lv.room.add(g);
      if(kind==='dice'){ const cup=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.06,0.13,10),new THREE.MeshLambertMaterial({color:0x6a3a1a})); cup.position.set(0.1,0.065,0); g.add(cup); [[-0.08,0.04],[-0.02,-0.06],[0.03,0.07]].forEach(([x,z],k)=>{ const d=new THREE.Mesh(new THREE.BoxGeometry(0.045,0.045,0.045),new THREE.MeshLambertMaterial({color:0xfffaf0})); d.position.set(x,0.023,z); d.rotation.y=k; g.add(d); }); }
      else { const b=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.02,0.4),new THREE.MeshLambertMaterial({color:0x6a4426})); b.position.y=0.01; g.add(b); for(let i=0;i<8;i++){ const w=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,0.012,10),new THREE.MeshLambertMaterial({color:i<4?0xf4ecd8:0x3a1a12})); w.position.set(-0.13+(i%4)*0.09,0.026,i<4?0.13:-0.13); g.add(w); } } };
    // the patrons (not a stranger with business of his own) will play either game; the dice on one table, a board on another
    const players=pat.filter(f=>/Patron|Traveller|Pilgrim/i.test(f.who||'')&&!f.action);
    players.forEach((f,i)=>{ if(i===0) prop(f,'dice'); if(i===1||players.length===1) prop(f,'draughts'); const lines=f.lines||['Evening.'];
      f.label='Play'; f.action=()=>{ if(typeof UI==='undefined'||!UI.sheet){ dice(lv,f); return; }
        UI.sheet({title:f.who,html:'<p class="gm-intro">'+(respected(lv)?'“Ah, it’s you! Sit, sit — the board’s been waiting.”':'“Fancy a game? Just for the fun of it — no coin on this table.”')+'</p>'
          +'<button class="gm-item" data-act="dice"><span>🎲 Dice — best of three hands</span></button><button class="gm-item" data-act="draughts"><span>⛀ Draughts</span></button><button class="gm-item" data-act="lumen"><span>🔥 Lumenfire — the board of the realm</span></button><button class="gm-item" data-act="talk"><span>💬 Talk</span></button>',
          act:a=>{ UI.close(); if(a==='dice') dice(lv,f); else if(a==='draughts') draughts(lv,f); else if(a==='lumen'&&typeof LUMEN3D!=='undefined') LUMEN3D.play(lv,f.who,players.filter(q=>q!==f).map(q=>q.who)); else ENGINE.speak(f.who,lines,f); }}); }; });
    // V308: a Lumenfire board on a table of its own (the one nearest the middle of the room no game is on), to sit down to
    if(typeof LUMEN3D!=='undefined'){ const free=(lv._tabs||[]).filter(t=>!usedT.has(t)), cx=(lv.W||12)/2, cz=(lv.H||10)/2; let t=(free.length?free:(lv._tabs||[])).slice().sort((a,b)=>Math.hypot(a.x-cx,a.z-cz)-Math.hypot(b.x-cx,b.z-cz))[0];
      if(!t&&lv.canMove){ const base=(players[0]||lv.folk[0]||{x:(lv.W||12)/2,z:(lv.H||10)/2}); for(const [dx,dz] of [[1.2,0],[-1.2,0],[0,1.2],[0,-1.2],[1.6,1],[-1.6,1],[1.6,-1],[-1.6,-1],[2.2,0],[-2.2,0]]){ const x=base.x+dx, z=base.z+dz; if([[0,0],[0.5,0],[-0.5,0],[0,0.5],[0,-0.5]].every(([a,b])=>lv.canMove(x+a,z+b,x+a,z+b))&&!lv.folk.some(f=>Math.hypot(f.x-x,f.z-z)<0.9)){ t={x,z,floor:true}; break; } } }
      if(t){ const near=players.slice().sort((a,b)=>Math.hypot(a.x-t.x,a.z-t.z)-Math.hypot(b.x-t.x,b.z-t.z)); LUMEN3D.attach(lv,t,0.62*0.76+0.02,near[0]?near[0].who:'a regular',near.slice(1).map(q=>q.who)); } }
    // while a requested song plays here: everyone seated sways in time, the bard too, and the words come up
    lv.anim.push(()=>{ const R=typeof MINSTRELS!=='undefined'&&MINSTRELS.req; const here=R&&R.lv===lv&&!R.done, b=here?MINSTRELS.beat():null;
      lv.folk.forEach(f=>{ if(!f.sit&&!/bard/i.test(f.who||'')) return; if(here&&b!=null){ if(f._swayP===undefined){ f._swayP=f.pose||null; f.pose=(r,t)=>{ if(f._swayP) f._swayP(r,t); const B=MINSTRELS.beat(); if(B==null) return; r.torso.rotation.z+=Math.sin(B*Math.PI)*0.09; r.head.rotation.x+=Math.max(0,Math.sin(B*Math.PI*2))*0.08; }; } }
        else if(f._swayP!==undefined){ f.pose=f._swayP||undefined; delete f._swayP; } });
      if(here&&b!=null){ const S0=MINSTRELS.SONGS[R.i], W=WORDS[S0.name]; if(W){ const total=S0.notes.reduce((a,n)=>a+n[1],0), lines=W[R.passN?1:0], per=total/lines.length, k=Math.min(lines.length-1,Math.max(0,Math.floor(b/per))); caption(b>=0&&b<total+1?lines[k]:''); } }
      else if(cap&&cap.style.opacity!=='0') caption(''); });
  }catch(e){ console.warn('[innlife]',e); } }
  return {attach,request,dice,draughts,won,WORDS,open,shut,btn};
})();
