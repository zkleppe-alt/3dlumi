// ════════════════════════════════════════════════════════════════
//  HOMELIB (V310) — the knight's suite at the Homestead made a quiet library, and its balcony a real one. Zak: "not a place of
//  the knight's glory, but homely and restful — a cozy library with his journal entries and scriptures, a warm place for the
//  princess and knight to rest"; things appear as they're earned; "the balcony actually overlooks the Homestead".
//   · Bookcases along the south wall. On the first, the knight's own journal: a leather volume for every six pages written
//     (Read: the journal). The rest are the family's books.
//   · The lectern with the family Bible, and the verses gathered on the road: every verse the knight has read on a standing
//     stone, a shrine, a cell wall, or heard from someone, is copied into the book (Read: all of them, where and when); the
//     latest eight hang framed above the bookcases, lettered on parchment.
//   · Before the fire: a braided rug, a low table with the teapot and two cups, a footstool, a knitted blanket over the arm of a
//     chair, candles on the mantel, a basket of logs, the cat asleep on the rug. Of an evening (after the wedding) the Princess
//     sits in the far armchair (homehold.js); the near one is yours.
//   · The glazed doors in the south wall open onto the farmhouse's own balcony, out in the world, over the porch: you stand on
//     its deck (world.ground and canMove held to it), look out over the yard, the barn and the fields; "Go in" brings you back.
//    HOMELIB.room(lv, L)       — roomlife.js HOMESTEAD.post, floor 2
//    HOMELIB.attachWorld(W)    — cities/luminar.js, after MARKET
//    HOMELIB.verses()          — the gathered verses [{r ref, t text, w who, d day}]
// ════════════════════════════════════════════════════════════════
const HOMELIB=(()=>{
  const S=()=>GAME.S, E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  // ── the verses: whatever the knight reads or hears with a reference to the Scriptures is copied down ──
  const BOOKS='Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|Samuel|Kings|Chronicles|Ezra|Nehemiah|Esther|Job|Psalms?|Proverbs|Ecclesiastes|Song of Solomon|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|Corinthians|Galatians|Ephesians|Philippians|Colossians|Thessalonians|Timothy|Titus|Philemon|Hebrews|James|Peter|Jude|Revelation';
  const REF=new RegExp('((?:[1-3] )?(?:'+BOOKS+')) (\\d{1,3}):(\\d{1,3}(?:[–-]\\d{1,3})?)');
  const clean=s=>String(s).replace(/<[^>]+>/g,'').replace(/^[\s—–\-“"'‘(]+|[\s—–\-”"'’),.]+$/g,'').trim();
  function gather(lines,who){ try{ const s=S(); if(!s) return; const L=(Array.isArray(lines)?lines:[lines]).map(x=>typeof x==='string'?x:'');
      L.forEach((ln,i)=>{ const m=REF.exec(ln.replace(/<[^>]+>/g,'')); if(!m) return; const ref=m[1]+' '+m[2]+':'+m[3]; s.verses=s.verses||[]; if(s.verses.some(v=>v.r===ref)) return;
        let t=clean(ln.replace(/<[^>]+>/g,'').slice(0,m.index)); const q=/“([^”]{12,})”/.exec(ln); if(q) t=q[1];
        if(t.length<12&&i>0) t=clean(L[i-1]); const q2=/“([^”]{12,})”/.exec(t); if(q2) t=q2[1];
        if(t.length<12) return; if(t.length>320) t=t.slice(0,317)+'…';
        s.verses.push({r:ref,t,w:String(who||'').replace(/<[^>]+>/g,'').slice(0,40),d:s.jDay||s.day||1}); if(s.verses.length>300) s.verses.shift(); }); }catch(e){} }
  if(typeof ENGINE!=='undefined'&&ENGINE.speak){ const sp=ENGINE.speak; ENGINE.speak=function(who,lines){ gather(lines,who); return sp.apply(this,arguments); }; }
  // what the journal already holds (verses written into it before the library kept them)
  function backfill(){ const s=S(); if(!s||s.versesBF) return; s.versesBF=1; (s.journal||[]).forEach(e=>gather([e.x],e.p||'The journal')); }
  const verses=()=>{ backfill(); return (S().verses||[]).slice(); };
  function readVerses(){ const V=verses().reverse(); let h=`<p class="gm-intro">${V.length?`The family Bible lies open on the lectern, and between its pages the verses you have met on the road, copied out in your own hand — ${V.length} of them, newest first.`:'The family Bible lies open on the lectern. Between its pages there is room for the verses you meet on the road — on standing stones, shrine walls, in the mouths of friends.'}</p>`;
    V.forEach(v=>{ h+=`<div style="margin:10px 0;padding:10px 12px;border-radius:8px;background:linear-gradient(135deg,rgba(239,224,184,.10),rgba(216,192,138,.06));border:1px solid rgba(232,199,102,.25)"><div style="font:italic 15px/1.5 Georgia,serif">“${E(v.t)}”</div><div class="ds" style="margin-top:4px">— ${E(v.r)}${v.w?' · '+E(v.w):''} · day ${v.d}</div></div>`; });
    UI.sheet({title:'📜 Verses gathered on the road',html:h}); }

  // ── the room ──
  const M=c=>typeof mt==='function'?mt(c):new THREE.MeshLambertMaterial({color:c});
  function frameTex(v){ const c=document.createElement('canvas'); c.width=320; c.height=224; const x=c.getContext('2d');
    const g=x.createRadialGradient(160,112,20,160,112,200); g.addColorStop(0,'#f6ead0'); g.addColorStop(1,'#d8bf8c'); x.fillStyle=g; x.fillRect(0,0,320,224);
    x.strokeStyle='rgba(120,80,30,.5)'; x.lineWidth=2; x.strokeRect(10,10,300,204);
    x.fillStyle='#3a2410'; x.textAlign='center'; let size=v.t.length>140?15:v.t.length>80?17:20; x.font='italic '+size+'px Georgia, serif';
    const words=('“'+v.t+'”').split(' '), lines=[]; let cur=''; words.forEach(w=>{ const t=cur?cur+' '+w:w; if(x.measureText(t).width>272){ lines.push(cur); cur=w; } else cur=t; }); if(cur) lines.push(cur);
    const keep=lines.slice(0,Math.floor(150/(size*1.3))); if(keep.length<lines.length) keep[keep.length-1]+=' …';
    const y0=112-(keep.length*size*1.3)/2-10; keep.forEach((l,i)=>x.fillText(l,160,y0+size*1.1+i*size*1.3));
    x.font='bold 15px Georgia, serif'; x.fillStyle='#7a2a1a'; x.fillText(v.r,160,200);
    const t=new THREE.CanvasTexture(c); t.anisotropy=4; return t; }
  function room(lv,L){ try{ const an=lv.anim, K=typeof PROP_IN!=='undefined'?PROP_IN:0.68, oak=0x5a3a22, dk=0x3e2814;
      const books=[0x7a2a2a,0x2a4a6a,0x3a5a2a,0x6a4a2a,0x5a2a4a,0x8a6a2a,0x2a3a4a,0x6a2a1a,0x4a3a2a];
      // the bookcases along the south wall (tall, deep shelves full of books), the journal's case first
      const bookcase=(x0,x1,journal)=>{ const w=x1-x0, cx=(x0+x1)/2, z=7.78, H=1.75, g=group(cx,0,z,L); B(w,H,0.4,oak,0,0,0,g); B(w+0.06,0.08,0.44,dk,0,H,0,g); B(w-0.08,H-0.12,0.02,0x2a1a0e,0,0.06,0.17,g);
        const shelves=4; let jn=journal?Math.min(24,Math.ceil(((S().journal||[]).length)/6)):0;
        for(let s=0;s<shelves;s++){ const y=0.12+s*(H-0.2)/shelves; B(w-0.06,0.035,0.36,dk,0,y,-0.01,g); let px=-w/2+0.08, k=0;
          while(px<w/2-0.1){ const bw=0.05+((s*7+k*3)%5)*0.012, bh=0.3+((s*5+k*11)%7)*0.025; let col=books[(s*3+k)%books.length], lean=0;
            if(journal&&s===shelves-1&&k<jn){ col=0x5a3418; } else if(journal&&s===shelves-1&&k>=jn){ px+=bw+0.004; k++; continue; }
            if(((s+k)%9)===8){ lean=0.25; }
            const bk=B(bw,bh,0.24,col,px+bw/2,y+0.035,-0.04,g); if(lean){ bk.rotation.z=lean; bk.position.x+=0.04; }
            if(journal&&s===shelves-1&&k<jn){ B(bw+0.004,0.025,0.245,0xc8a040,px+bw/2,y+0.035+bh*0.78,-0.04,g); B(bw+0.004,0.025,0.245,0xc8a040,px+bw/2,y+0.035+bh*0.22,-0.04,g); }
            px+=bw+0.006; k++; } }
        // a candle and a small cross on the top of each case
        Cy(0.04,0.045,0.14,8,0xf0e8d0,-w/2+0.2,H+0.08,0,g); const fl=Co(0.025,0.07,5,glow(0xffd27a),-w/2+0.2,H+0.24,0,g); an.push(t=>{ fl.scale.y=1+Math.sin(t*12+x0)*0.2; });
        g.rotation.y=Math.PI; return g; };
      bookcase(2.05,5.95,true); bookcase(8.05,11.0,false);
      lv.spots.push({x:3.5,z:6.9,r:1.0,label:'Read',who:'Your journal',action:()=>{ const n=(S().journal||[]).length; if(typeof JOURNAL!=='undefined'&&n) JOURNAL.open(); else ENGINE.speak('Your journal',['A shelf kept clear for your own journal. Nothing in it yet — the pages fill in the quiet moments on the road.']); }});
      lv.spots.push({x:9.5,z:6.9,r:1.0,label:'Browse',who:'The family’s books',action:()=>{ const P=[
          ['The Psalter your grandmother read from — its corners soft with thumbing. A pressed violet marks the Twenty-third.','“He maketh me to lie down in green pastures: he leadeth me beside the still waters.” — Psalm 23:2'],
          ['A farrier’s almanac, eleven years out of date, its margins full of Father’s notes about the weather.'],
          ['A book of the old tales of Luminar. Someone — you, long ago — drew a dragon on the flyleaf. It is not a good dragon.'],
          ['“Come unto me, all ye that labour and are heavy laden, and I will give you rest.” — Matthew 11:28','On the flyleaf, in Mother’s hand: “For when you come home.”']];
        ENGINE.speak('The family’s books',P[Math.floor(Math.random()*P.length)]); }});
      // the latest verses, framed, over the bookcases
      const V=verses().slice(-8), slots=[2.6,3.55,4.5,5.45,8.6,9.55,10.5,7.0];
      V.forEach((v,i)=>{ const x=slots[i]; const zz=i===7?1.06:7.6, y=i===7?2.45:2.42, g=group(x,y,zz,L); if(i===7) g.rotation.y=0; else g.rotation.y=Math.PI;
        B(0.84,0.62,0.04,0x6a4426,0,-0.31,0,g); const p=new THREE.Mesh(new THREE.PlaneGeometry(0.74,0.52),new THREE.MeshBasicMaterial({map:frameTex(v)})); p.position.set(0,0,0.025); g.add(p); });
      if(V.length) lv.spots.push({x:7.0,z:6.6,r:1.4,label:'Look',who:'The framed verses',action:()=>ENGINE.speak('The framed verses',V.slice().reverse().slice(0,3).map(v=>'“'+v.t+'” — '+v.r).concat(['(The rest are copied into the book on the lectern.)']))});
      // the lectern with the family Bible
      { const g=group(2.55,0,3.2,L); g.rotation.y=Math.PI*0.75; Cy(0.2,0.24,0.06,10,dk,0,0,0,g); Cy(0.05,0.06,1.0,8,oak,0,0.06,0,g); const top=B(0.52,0.04,0.4,oak,0,1.08,0,g); top.rotation.x=-0.35;
        const bk=group(0,1.13,0.02,g); bk.rotation.x=-0.35; B(0.48,0.04,0.34,0x5a1a14,0,0,0,bk); [-0.11,0.11].forEach(x=>B(0.21,0.02,0.31,0xf4ecd8,x,0.04,0,bk)); B(0.01,0.025,0.3,0xa8201a,0.0,0.055,0.02,bk);
        lv.spots.push({x:2.9,z:3.7,r:0.95,label:'Read',who:'The family Bible',action:readVerses}); }
      // before the fire: the braided rug, a low table with the teapot and two cups, a footstool, a blanket, the cat, logs, candles
      { const rug=new THREE.Mesh(new THREE.CylinderGeometry(1.45,1.45,0.02,40),M(0x8a4a3a)); rug.scale.z=0.62; rug.position.set(7.0,0.012,3.55); L.add(rug);
        [1.2,0.92,0.62,0.32].forEach((r,i)=>{ const ring=new THREE.Mesh(new THREE.TorusGeometry(r,0.04,4,40),M([0xc8a060,0x5a6a8a,0xb85a3a,0xd8c090][i])); ring.rotation.x=Math.PI/2; ring.scale.y=0.62; ring.position.set(7.0,0.025,3.55); L.add(ring); });
        const t=group(7.0,0,3.25,L); B(0.62,0.05,0.38,oak,0,0.34,0,t); [[-0.26,-0.15],[0.26,-0.15],[-0.26,0.15],[0.26,0.15]].forEach(([x,z])=>B(0.04,0.34,0.04,dk,x,0,z,t));
        Sp(0.09,0x3a5a8a,-0.08,0.47,0,t,10,8).scale.y=0.85; Cy(0.012,0.02,0.1,5,0x3a5a8a,0.02,0.47,0,t).rotation.z=-1.0; Cy(0.03,0.03,0.015,8,0x3a5a8a,-0.08,0.545,0,t);
        [[0.17,0.08],[0.19,-0.1]].forEach(([x,z])=>{ Cy(0.04,0.032,0.06,10,0xf0e8d8,x,0.39,z,t); Cy(0.034,0.034,0.004,10,0x7a4a2a,x,0.448,z,t); });
        B(0.14,0.03,0.1,0xd8b878,-0.22,0.39,0.08,t);   // a slice of cake
        const fs=group(6.2,0,3.95,L); Cy(0.2,0.18,0.22,12,0x7a2028,0,0.06,0,fs); [[-0.12,-0.12],[0.12,-0.12],[-0.12,0.12],[0.12,0.12]].forEach(([x,z])=>Cy(0.02,0.02,0.08,5,dk,x,0,z,fs));
        const bl=group(8.5,0,2.6,L); bl.rotation.y=Math.atan2(7-8.5,2.2-2.6)+Math.PI; const blk=B(0.16,0.42,0.5,0x5a7a5a,0.39,0.36,0.0,bl); for(let i=0;i<4;i++) B(0.165,0.04,0.505,0xe8dcc0,0.39,0.42+i*0.1,0,bl);
        // the cat, asleep, curled on the rug
        const cat=group(7.65,0.02,4.05,L); cat.rotation.y=0.6; const fur=0x6a5a4a; const body=Sp(0.16,fur,0,0.09,0,cat,10,8); body.scale.set(1.2,0.6,1.0); const hd=Sp(0.08,fur,0.13,0.1,0.09,cat,8,6);
        [[-1,0.06],[1,0.12]].forEach(([sd,x])=>{ const e=Co(0.03,0.06,4,fur,0.13+sd*0.04,0.18,0.09,cat); e.rotation.z=sd*0.3; }); const tail=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.025,5,12,Math.PI*1.2),M(fur)); tail.rotation.x=Math.PI/2; tail.position.y=0.04; cat.add(tail);
        an.push(t=>{ body.scale.y=0.6+Math.sin(t*1.6)*0.025; });
        lv.spots.push({x:7.65,z:4.6,r:0.8,label:'Pet',who:'The cat',action:()=>{ ENGINE.speak('The cat',[['It opens one eye, considers you, and closes it again. A slow purr starts up, like a far-off millstone.','It stretches one paw towards the fire and goes on sleeping. Some creatures have mastered rest.','A purr. The cat has decided you may stay.'][Math.floor(Math.random()*3)]]); }});
        const lb=group(9.25,0,1.95,L); Cy(0.24,0.2,0.3,10,0xb08a50,0,0,0,lb); for(let i=0;i<5;i++){ const l=Cy(0.05,0.05,0.42,7,0x6a4428,-0.12+i*0.06,0.32,0,lb); l.rotation.x=Math.PI/2; }
        [6.45,7.55].forEach((x,i)=>{ Cy(0.035,0.035,0.18+i*0.05,8,0xf0e8d0,x,1.24,1.98,L); const f=Co(0.022,0.06,5,glow(0xffd27a),x,1.45+i*0.05,1.98,L); an.push(t=>{ f.scale.y=1+Math.sin(t*13+x)*0.25; }); }); }
      // the glazed doors in the south wall, out onto the balcony
      { const g=group(7.0,0,7.98,L); B(1.3,2.15,0.12,0x2e1e10,0,0,0,g); [-0.31,0.31].forEach(x=>{ const gl=B(0.54,1.9,0.03,glow(0x9ec4e8),x,0.1,-0.04,g); B(0.06,1.9,0.05,0x4a2e18,x,0.1,-0.06,g); [0.55,1.05,1.55].forEach(y=>B(0.54,0.04,0.05,0x4a2e18,x,y,-0.06,g)); });
        B(0.07,2.0,0.07,0x4a2e18,0,0.05,-0.07,g); [-0.15,0.15].forEach(x=>Sp(0.025,0xd8b04a,x,1.05,-0.1,g,6,5));
        lv.spots.push({x:7.0,z:7.2,r:0.95,label:'Balcony',who:'Out onto the balcony',action:()=>out()}); }
    }catch(e){ console.warn('[homelib room]',e); } }

  // ═══ THE BALCONY, OUT IN THE WORLD ═══
  let W=null, BAL=null;   // {x0,x1,z0,z1,y, b}
  function geom(){ const D=typeof WORLD_DATA!=='undefined'?WORLD_DATA:null, b=D&&D.buildings.find(q=>q.id==='home_house'); if(!b) return null;
    const w=b.w-0.4, d=b.h-0.3, back=0.95, cx=b.x+b.w/2, cz=b.y+b.h/2, zf=d/2-back, bz=d/2+0.02;
    const base=W.ground(b.door.x+0.5,b.door.y+1.3);
    return {x0:cx-w/2+0.3,x1:cx+w/2-0.3,z0:cz+zf+0.22,z1:cz+bz-0.16,y:base+1.6+0.19,cx,doorZ:cz+zf+0.25,b}; }
  const inBal=(x,z,m)=>BAL&&x>BAL.x0-(m||0)&&x<BAL.x1+(m||0)&&z>BAL.z0-(m||0)&&z<BAL.z1+(m||0);
  const on=()=>!!(S()&&S().onBalc)&&ENGINE.level===W;
  function out(){ if(!W) return; BAL=BAL||geom(); if(!BAL) return; S().onBalc=1; ENGINE.go('world',{x:BAL.cx-0.6,z:(BAL.z0+BAL.z1)/2,face:0});
    setTimeout(()=>{ const f=(S().dayFrac||0)%1; UI.toast(f>0.79||f<0.26?'🌙 The yard is dark below, the barn a black shape; over it all, the stars.':'🌄 The whole of the Homestead lies below you: the yard, the barn, the fields running down to the road.',3200); },900); }
  function attachWorld(w){ W=w; BAL=geom(); if(!BAL) return;
    const g0=W.ground; W.ground=(x,z)=>(on()&&inBal(x,z,0.45))?BAL.y:g0(x,z);
    const cm=W.canMove; W.canMove=(fx,fz,tx,tz)=>{ if(on()) return inBal(tx,tz,0)||(!inBal(fx,fz,0)&&Math.hypot(tx-BAL.cx,tz-(BAL.z0+BAL.z1)/2)<Math.hypot(fx-BAL.cx,fz-(BAL.z0+BAL.z1)/2)); return cm(fx,fz,tx,tz); };
    // the farmhouse's own door (below) is out of reach while you're up here
    const fixDoor=()=>{ W.spots.forEach(s=>{ if(s._hlFix||s.who!=='The Family Farmhouse') return; s._hlFix=true; const h=s.hide; s.hide=()=>on()||(h?h():false); }); };
    fixDoor(); setTimeout(fixDoor,3000);
    W.spots.push({x:BAL.cx,z:BAL.doorZ,r:0.9,label:'Go in',who:'Your rooms',hide:()=>!on(),action:()=>{ S().onBalc=0; ENGINE.go('in:home_house:2',{x:7.0,z:7.1,face:Math.PI}); }});
    W.spots.push({x:BAL.cx-1.55,z:BAL.doorZ+0.2,r:0.8,label:'Sit',who:'The little table',hide:()=>!on(),action:()=>{ if(ENGINE.holding) return; ENGINE.hold(5,'sit'); const f=(S().dayFrac||0)%1;
        UI.toast(f>0.79||f<0.26?'You sit at the little table under the stars. Somewhere below, the mule shifts in its stall.':'You sit at the little table in the sun. A lark goes up over the fields. Nothing at all is needed of you.',2600); }});
    // stepping off the deck by any other way (fast travel, a door) ends being up here
    W.anim.push(()=>{ const s=S(); if(!s||!s.onBalc) return; if(ENGINE.level!==W) return; const P=ENGINE.P; if(!inBal(P.x,P.z,1.2)) s.onBalc=0; }); }
  return {room,attachWorld,verses,gather,readVerses,get BAL(){ return BAL; }};
})();
