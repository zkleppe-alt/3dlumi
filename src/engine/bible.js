// ═════════════════════════════════════════════════════════════════════════════════════════════════════════
//  BIBLE (V398) — the whole King James Bible, to carry and read, like a Bible app. Zak: "a full Bible you can access and
//  read — just like a Bible app — kinda builds on the idea of having the word with you. After you cleanse the chapel the
//  general should give it to you — he found it and had an extra copy you should have." "After the chapel is cleansed he
//  walks up to you and gives it to you." Read by book and chapter, search, bookmarks and highlights.
//  Text: the 1769 KJV (public domain), from the npm package `kjv` (data/vendor/kjv), packed by tools/kjv_pack.py into
//  KJV_GZ (gzip, base64) and unpacked the first time it's opened. '#' marks a paragraph, [..] the translators' italics.
//  State: GAME.S.bible = {have, b, c, fs, hl:{'b.c.v':colour}, bm:['b.c.v', …]}.  Opened from the 📖 button or ☰ Items.
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════
const BIBLE=(function(){
  const S=()=>GAME.S, st=()=>{ const s=S(); s.bible=s.bible||{}; const b=s.bible; b.hl=b.hl||{}; b.bm=b.bm||[]; if(b.b===undefined){ b.b=42; b.c=1; } b.fs=b.fs||19; return b; };
  const has=()=>{ try{ return !!(GAME.S&&GAME.S.bible&&GAME.S.bible.have); }catch(e){ return false; } };
  let D=null, loading=null;
  function load(){ if(D) return Promise.resolve(D); if(loading) return loading;
    loading=(async()=>{ if(typeof KJV_GZ==='undefined') throw new Error('no text'); if(typeof DecompressionStream==='undefined') throw new Error('old browser');
      const bin=atob(KJV_GZ), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i);
      const txt=await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text(); D=JSON.parse(txt); return D; })();
    loading.catch(()=>{ loading=null; }); return loading; }
  const NT0=39;   // Matthew
  // ── V400: the Greek under the English. Words you have learned from Mario are underlined in the New Testament; tap one for
  //    the Greek word used there and what it means (KJV_GK, from tools/kjv_greek.py and the CrossWire KJV's Strong's tagging) ──
  let GK=null, gkLoading=null;
  function loadGK(){ if(GK) return Promise.resolve(GK); if(gkLoading) return gkLoading; if(typeof KJV_GK==='undefined') return Promise.resolve(null);
    gkLoading=(async()=>{ const bin=atob(KJV_GK), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i);
      GK=JSON.parse(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text()); return GK; })(); gkLoading.catch(()=>{ gkLoading=null; }); return gkLoading; }
  const learned=()=>{ const set=new Set(); try{ if(typeof GREEK!=='undefined') (GREEK.st().done||[]).forEach(x=>set.add(x)); }catch(e){} try{ ((GAME.S.school&&GAME.S.school.done)||[]).forEach(x=>set.add(x)); }catch(e){} return set; };
  const TL={α:'a',β:'b',γ:'g',δ:'d',ε:'e',ζ:'z',η:'ē',θ:'th',ι:'i',κ:'k',λ:'l',μ:'m',ν:'n',ξ:'x',ο:'o',π:'p',ρ:'r',σ:'s',ς:'s',τ:'t',υ:'u',φ:'ph',χ:'ch',ψ:'ps',ω:'ō'};
  const tl=w=>[...w].map(c=>TL[c]!==undefined?TL[c]:c).join('').replace(/ou/g,'ou').replace(/^u/,'hu');
  function linked(t,B,C,V,LS){ const toks=t.replace(/^#\s*/,'').split(' '), L=GK&&GK.v[B+'.'+C+'.'+V], map={};
    if(L) for(const [i,vi,fi] of L) if(LS.has(GK.voc[vi][4])) map[i]=vi+','+fi;
    let ital=false, out='', open=null;
    toks.forEach((tk,i)=>{ const st=tk.includes('['); if(st) ital=true; let h=esc(tk.replace(/[\[\]]/g,'')); if(ital) h='<i>'+h+'</i>'; if(tk.includes(']')) ital=false;
      const g=map[i]; if(open&&g!==open){ out+='</span>'; open=null; } if(i) out+=' '; if(g&&g!==open){ out+=`<span class="gw" data-pad="1" data-g="${g}">`; open=g; } out+=h; });
    if(open) out+='</span>'; return out; }
  let pop=null;
  function showWord(el){ const [vi,fi]=el.dataset.g.split(',').map(Number), w=GK.voc[vi], f=GK.f[fi]||'', L=(typeof GREEK!=='undefined'&&GREEK.lessons||[]).find(x=>x.id===w[4]);
    hidePop(); const bd=box.querySelector('.bd'); pop=document.createElement('div'); pop.className='gpop';
    pop.innerHTML=`<div class="gl" lang="el">${esc(w[1])}</div><div class="gt">${esc(w[2])} — <b>${esc(w[3])}</b></div>`
      +(f&&f!==w[1].normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()?`<div class="gf">In this verse: <span lang="el">${esc(f)}</span> <span class="ds">(${esc(tl(f))})</span></div>`:'')
      +`<div class="gs">${esc(w[0].replace('G','Strong’s G'))} · ${L?'learned with Mario: '+esc(L.title):'learned at the Tower School'}</div>`;
    bd.appendChild(pop); const r=el.getBoundingClientRect(), br=bd.getBoundingClientRect(); let x=r.left-br.left+bd.scrollLeft, y=r.bottom-br.top+bd.scrollTop+6;
    x=Math.max(6,Math.min(x,bd.clientWidth-pop.offsetWidth-6)); pop.style.left=x+'px'; pop.style.top=y+'px'; el.classList.add('on'); pop._el=el; }
  function hidePop(){ if(pop){ if(pop._el) pop._el.classList.remove('on'); pop.remove(); pop=null; } }
  const SHORT={'Song of Solomon':'Song of Songs'};
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const fmt=t=>esc(t.replace(/^#\s*/,'')).replace(/\[([^\]]*)\]/g,'<i>$1</i>');
  const HL={gold:'rgba(242,201,76,.42)',green:'rgba(120,200,120,.38)',blue:'rgba(110,170,240,.38)',rose:'rgba(240,140,170,.38)'};
  let box=null, view='read', sel=null, q='', results=null, flash=null;
  const CSS=`#bibleBox{position:fixed;inset:0;z-index:100000;display:flex;justify-content:center;align-items:stretch;background:rgba(6,8,14,.72);backdrop-filter:blur(3px)}
#bibleBox[hidden]{display:none}
#bibleBox .bk{position:relative;display:flex;flex-direction:column;width:min(760px,100vw);height:100%;background:#f6efdf;color:#2a2018;box-shadow:0 0 40px rgba(0,0,0,.5)}
#bibleBox .hd{display:flex;align-items:center;gap:6px;padding:calc(8px + env(safe-area-inset-top,0px)) 10px 8px;background:#3a2a1c;color:#f2e2b0;flex-wrap:wrap}
#bibleBox .hd .tt{font:700 17px 'Gentium Plus','Noto Serif',Georgia,serif;margin-right:auto;white-space:nowrap}
#bibleBox .hd button{background:rgba(255,255,255,.08);color:#f2e2b0;border:1px solid rgba(242,193,78,.45);border-radius:8px;padding:6px 10px;font:600 14px var(--f-body,system-ui);cursor:pointer}
#bibleBox .hd button.on{background:#f2c14e;color:#2a2018}
#bibleBox .bd{position:relative;flex:1;overflow:auto;padding:14px 22px 90px;-webkit-overflow-scrolling:touch}
#bibleBox h2{font:700 26px 'Gentium Plus','Noto Serif',Georgia,serif;text-align:center;margin:6px 0 2px;color:#5a2a1a}
#bibleBox h3{font:600 15px var(--f-body,system-ui);text-align:center;margin:0 0 14px;color:#8a6a4a;letter-spacing:.08em;text-transform:uppercase}
#bibleBox .tx{font-family:'Gentium Plus','Noto Serif',Georgia,serif;line-height:1.7;text-align:justify;hyphens:auto}
#bibleBox .v{cursor:pointer;border-radius:4px;padding:1px 0;transition:background .3s}
#bibleBox .v sup{font:700 .58em var(--f-body,system-ui);color:#a0784a;margin:0 2px 0 4px}
#bibleBox .v.sel{outline:2px dashed #a0784a;outline-offset:1px}
#bibleBox .v.bm sup::before{content:'★';color:#c8962a;margin-right:1px}
#bibleBox .v.fl{background:rgba(242,201,76,.75)!important}
#bibleBox .v.padfocus{outline:3px solid #f2c14e}
#bibleBox .pg{display:block;height:.55em}
#bibleBox .nav{display:flex;justify-content:space-between;gap:10px;margin:22px 0 0}
#bibleBox .nav button,#bibleBox .grid button,#bibleBox .row button{background:#ead9b4;border:1px solid #c8a878;color:#3a2a1c;border-radius:8px;padding:8px 12px;font:600 15px var(--f-body,system-ui);cursor:pointer}
#bibleBox .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:6px;margin:6px 0 18px}
#bibleBox .grid.ch{grid-template-columns:repeat(auto-fill,minmax(52px,1fr))}
#bibleBox .grid button.cur{background:#f2c14e}
#bibleBox .lbl{font:700 13px var(--f-body,system-ui);letter-spacing:.1em;text-transform:uppercase;color:#8a6a4a;margin:12px 0 4px}
#bibleBox .bar{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom,0px));display:flex;gap:6px;align-items:center;background:#3a2a1c;padding:8px 10px;border-radius:14px;box-shadow:0 6px 20px rgba(0,0,0,.4);flex-wrap:wrap;justify-content:center;max-width:94%}
#bibleBox .bar[hidden]{display:none}
#bibleBox .bar .ref{color:#f2e2b0;font:700 14px var(--f-body,system-ui);margin-right:4px}
#bibleBox .bar button{width:34px;height:34px;border-radius:50%;border:2px solid rgba(255,255,255,.5);cursor:pointer;font:700 15px var(--f-body,system-ui)}
#bibleBox .bar button.w{width:auto;border-radius:10px;padding:0 10px;background:#ead9b4;color:#3a2a1c;border-color:#c8a878}
#bibleBox .srch{display:flex;gap:6px;margin:4px 0 12px}
#bibleBox .srch input{flex:1;font:16px var(--f-body,system-ui);padding:9px 10px;border-radius:8px;border:1px solid #c8a878;background:#fffaf0;color:#2a2018}
#bibleBox .hit{display:block;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid #e2d2b0;padding:9px 4px;cursor:pointer;color:#2a2018;font:16px/1.5 'Gentium Plus','Noto Serif',Georgia,serif}
#bibleBox .hit b{font:700 13px var(--f-body,system-ui);color:#8a5a2a;display:block}
#bibleBox .hit mark{background:rgba(242,201,76,.6);color:inherit}
#bibleBox .gw{border-bottom:2px dotted #b8862a;cursor:help}#bibleBox .gw.on{background:rgba(242,201,76,.5);border-radius:3px}
#bibleBox .gpop{position:absolute;z-index:5;max-width:min(320px,88%);background:#2e2218;color:#f6efdf;border-radius:12px;padding:10px 14px;box-shadow:0 8px 24px rgba(0,0,0,.45);font:14px/1.45 var(--f-body,system-ui)}
#bibleBox .gpop .gl{font:600 28px/1.2 'Gentium Plus','Noto Serif','Times New Roman',serif;color:#f2c14e}#bibleBox .gpop .gt{margin:2px 0 4px}#bibleBox .gpop .gf{color:#e8d8b8}#bibleBox .gpop .gf span[lang]{font:600 17px 'Gentium Plus','Noto Serif',serif}#bibleBox .gpop .gs,#bibleBox .gpop .ds{color:#b8a888;font-size:12px}#bibleBox .gpop .gs{margin-top:5px}
#bibleBox .gnote{text-align:center;color:#8a6a4a;font:13px var(--f-body,system-ui);margin:-8px 0 12px}
#bibleBox .note{color:#8a6a4a;font:15px var(--f-body,system-ui);text-align:center;margin:18px 0}
@media (max-width:560px){#bibleBox .bd{padding:12px 14px 96px}#bibleBox .hd .tt{font-size:15px}#bibleBox .hd button{padding:5px 8px;font-size:13px}}
#bibleBtn{position:fixed;left:calc(26px + env(safe-area-inset-left,0px));bottom:calc(min(264px, 100vh - 176px) + 66px + env(safe-area-inset-bottom,0px));width:56px;height:56px;border-radius:50%;border:1px solid rgba(242,193,78,.8);background:rgba(22,32,46,.6);color:#f2e2b0;font:700 24px var(--f-body,system-ui);cursor:pointer;z-index:30}
@media (max-height:500px){#bibleBtn{display:none!important}}`;
  function mount(){ if(box) return; const s=document.createElement('style'); s.textContent=CSS; document.head.appendChild(s);
    box=document.createElement('div'); box.id='bibleBox'; box.hidden=true; document.body.appendChild(box);
    box.addEventListener('click',onClick); box.addEventListener('keydown',e=>{ if(e.target&&e.target.id==='bSearch'&&e.key==='Enter'){ e.preventDefault(); doSearch(e.target.value); } e.stopPropagation(); });
    addEventListener('keydown',e=>{ if(!box||box.hidden) return; const k=(e.key||'').toLowerCase(), typing=e.target&&e.target.tagName==='INPUT';
      if(k==='escape'){ e.preventDefault(); e.stopImmediatePropagation(); if(sel){ sel=null; render(); } else close(); return; }
      if(typing) return; e.stopImmediatePropagation();
      if(view==='read'&&(k==='arrowright'||k==='d')) step(1); else if(view==='read'&&(k==='arrowleft'||k==='a')) step(-1); },true);
    const btn=document.createElement('button'); btn.id='bibleBtn'; btn.className='act'; btn.textContent='📖'; btn.hidden=true; btn.setAttribute('aria-label','Open your Bible'); document.body.appendChild(btn);
    btn.addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopPropagation(); open(); });
    setInterval(()=>{ try{ const vis=id=>{ const e=document.getElementById(id); return !!e&&!e.hidden&&e.getClientRects().length>0; }; btn.hidden=!has()||!ENGINE.level||vis('gm')||vis('sheet')||!box.hidden||!!ENGINE.busy||vis('lyre'); }catch(e){} },500); }
  const ref=(b,c,v)=>`${D.b[b]} ${c}${v?':'+v:''}`;
  const key=(b,c,v)=>b+'.'+c+'.'+v;
  async function open(to){ mount(); if(!has()) return; box.hidden=false; window.BIBLE_UP=true; if(ENGINE.K&&ENGINE.K.sheathe) try{}catch(e){}
    box.innerHTML='<div class="bk"><div class="bd"><p class="note">Opening…</p></div></div>';
    try{ await load(); loadGK().then(g=>{ if(g&&box&&!box.hidden&&view==='read') render(); }).catch(()=>{}); }catch(e){ box.innerHTML='<div class="bk"><div class="hd"><span class="tt">📖 Holy Bible</span><button data-act="x" class="x">✕</button></div><div class="bd"><p class="note">This browser can’t open the Bible’s text. A newer browser will.</p></div></div>'; return; }
    const b=st(); if(to){ b.b=to[0]; b.c=to[1]; flash=to[2]||null; view='read'; } sel=null; render(); }
  function close(){ if(!box) return; box.hidden=true; window.BIBLE_UP=false; sel=null; try{ GAME.save(); }catch(e){} }
  function step(d){ const b=st(); let B=b.b, C=b.c+d; if(C<1){ B--; if(B<0){ B=0; C=1; } else C=D.t[B].length; } else if(C>D.t[B].length){ B++; if(B>=D.b.length){ B=D.b.length-1; C=D.t[B].length; } else C=1; } b.b=B; b.c=C; sel=null; render(true); }
  function head(){ const T=(id,l)=>`<button data-act="v:${id}" class="${view===id?'on':''}">${l}</button>`;
    return `<div class="hd"><span class="tt">📖 Holy Bible · KJV</span>${T('read','Read')}${T('books','Books')}${T('search','🔍')}${T('marked','★')}<button data-act="fs:-1" aria-label="Smaller text">A−</button><button data-act="fs:1" aria-label="Larger text">A+</button><button data-act="x" class="x" aria-label="Close">✕</button></div>`; }
  function render(top){ const b=st(); let body='';
    if(view==='read'){ const ch=D.t[b.b][b.c-1]||[], LS=learned(), gkOn=!!GK&&b.b>=NT0&&LS.size>0;
      body=`<h2>${esc(SHORT[D.b[b.b]]||D.b[b.b])}</h2><h3>Chapter ${b.c}</h3>${gkOn?'<p class="gnote">Words you’ve learned in Greek are underlined — tap one.</p>':''}<div class="tx" style="font-size:${b.fs}px">`+ch.map((t,i)=>{ const v=i+1, k=key(b.b,b.c,v), h=b.hl[k], cls='v'+(b.bm.includes(k)?' bm':'')+(sel===v?' sel':'')+(flash===v?' fl':'');
        return (t[0]==='#'&&i?'<span class="pg"></span>':'')+`<span class="${cls}" data-pad="1" data-v="${v}" style="${h?'background:'+HL[h]:''}"><sup>${v}</sup>${gkOn?linked(t,b.b,b.c,v,LS):fmt(t)}</span> `; }).join('')+'</div>'
        +`<div class="nav"><button data-act="prev">‹ ${esc(prevRef())}</button><button data-act="next">${esc(nextRef())} ›</button></div>`;
    } else if(view==='books'){ const pick=b._pick===undefined?b.b:b._pick;
      body=`<div class="lbl">The Old Testament</div><div class="grid">${D.b.slice(0,NT0).map((n,i)=>`<button data-act="book:${i}" class="${i===pick?'cur':''}">${esc(n)}</button>`).join('')}</div>`
        +`<div class="lbl">The New Testament</div><div class="grid">${D.b.slice(NT0).map((n,j)=>{ const i=j+NT0; return `<button data-act="book:${i}" class="${i===pick?'cur':''}">${esc(n)}</button>`; }).join('')}</div>`;
      if(b._pick!==undefined) body=`<div class="lbl">${esc(D.b[pick])} — choose a chapter</div><div class="grid ch">${D.t[pick].map((_,c)=>`<button data-act="ch:${pick}:${c+1}" class="${pick===b.b&&c+1===b.c?'cur':''}">${c+1}</button>`).join('')}</div><div class="row"><button data-act="books">‹ All the books</button></div>`;
    } else if(view==='search'){
      body=`<div class="srch"><input id="bSearch" type="search" placeholder="A word or a phrase…" value="${esc(q)}" autocomplete="off"><button data-act="go" class="row" style="background:#ead9b4;border:1px solid #c8a878;border-radius:8px;padding:8px 12px;font:600 15px var(--f-body,system-ui)">Search</button></div>`;
      if(results){ body+=`<p class="note" style="margin:4px 0 8px;text-align:left">${results.n===0?'No verses found.':results.n>results.list.length?`${results.n} verses — the first ${results.list.length}:`:`${results.n} verse${results.n===1?'':'s'}:`}</p>`
        +results.list.map(([B,C,V])=>{ const t=fmt(D.t[B][C-1][V-1]); return `<button class="hit" data-act="go:${B}:${C}:${V}"><b>${esc(ref(B,C,V))}</b>${mark(t)}</button>`; }).join(''); }
      else body+='<p class="note">Search the whole Bible — every verse with a word or a phrase in it.</p>';
    } else if(view==='marked'){ const bm=b.bm.slice().sort(cmp), hl=Object.keys(b.hl).sort(cmp);
      const item=k=>{ const [B,C,V]=k.split('.').map(Number), t=(D.t[B]&&D.t[B][C-1]&&D.t[B][C-1][V-1])||''; return `<button class="hit" data-act="go:${B}:${C}:${V}" ${b.hl[k]?`style="background:${HL[b.hl[k]]}"`:''}><b>${esc(ref(B,C,V))}</b>${fmt(t)}</button>`; };
      body=`<div class="lbl">★ Bookmarks</div>${bm.length?bm.map(item).join(''):'<p class="note">Tap a verse, then ★ to keep your place.</p>'}<div class="lbl">Highlights</div>${hl.length?hl.map(item).join(''):'<p class="note">Tap a verse and choose a colour to highlight it.</p>'}`; }
    const bar=view==='read'&&sel?`<div class="bar"><span class="ref">${esc(ref(b.b,b.c,sel))}</span>${Object.entries(HL).map(([n,c])=>`<button data-act="hl:${n}" style="background:${c.replace(/[\d.]+\)$/,'1)')}" aria-label="Highlight ${n}"></button>`).join('')}<button data-act="hl:" class="w">Clear</button><button data-act="bm" class="w">${b.bm.includes(key(b.b,b.c,sel))?'★ Unmark':'☆ Bookmark'}</button><button data-act="unsel" class="w">✕</button></div>`:'';
    hidePop(); const sc=box.querySelector('.bd'), y=sc&&!top?sc.scrollTop:0;
    box.innerHTML=`<div class="bk">${head()}<div class="bd">${body}</div>${bar}</div>`;
    const bd=box.querySelector('.bd'); bd.scrollTop=y;
    if(flash&&view==='read'){ const el=bd.querySelector(`[data-v="${flash}"]`); if(el) el.scrollIntoView({block:'center'}); const f=flash; flash=null; setTimeout(()=>{ const e2=box.querySelector(`[data-v="${f}"]`); if(e2) e2.classList.remove('fl'); },1800); }
    if(view==='search'){ const inp=box.querySelector('#bSearch'); if(inp&&!results) setTimeout(()=>inp.focus(),30); } }
  const cmp=(a,b)=>{ const A=a.split('.').map(Number), B=b.split('.').map(Number); return A[0]-B[0]||A[1]-B[1]||A[2]-B[2]; };
  const prevRef=()=>{ const b=st(); return b.c>1?ref(b.b,b.c-1):b.b>0?ref(b.b-1,D.t[b.b-1].length):''; };
  const nextRef=()=>{ const b=st(); return b.c<D.t[b.b].length?ref(b.b,b.c+1):b.b<D.b.length-1?ref(b.b+1,1):''; };
  let rx=null; const mark=t=>rx?t.replace(rx,m=>`<mark>${m}</mark>`):t;
  function doSearch(s){ q=(s||'').trim(); if(q.length<2){ results={n:0,list:[]}; render(true); return; }
    const words=q.toLowerCase().replace(/[^a-z' ]/g,' ').split(/\s+/).filter(Boolean), phrase=q.toLowerCase();
    rx=new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi');
    const list=[]; let n=0; for(let B=0;B<D.t.length;B++) for(let C=0;C<D.t[B].length;C++){ const ch=D.t[B][C]; for(let V=0;V<ch.length;V++){ const t=ch[V].replace(/[\[\]#]/g,'').toLowerCase(); if(t.includes(phrase)||(words.length>1&&words.every(w=>t.includes(w)))){ n++; if(list.length<250) list.push([B,C+1,V+1]); } } }
    results={n,list}; render(true); }
  function onClick(e){ const gw=e.target.closest('.gw'); if(gw&&GK){ e.preventDefault(); if(pop&&pop._el===gw) hidePop(); else showWord(gw); return; } if(pop){ const inPop=e.target.closest('.gpop'); hidePop(); if(inPop) return; }
    const a=e.target.closest('[data-act]'), v=e.target.closest('[data-v]'), b=st();
    if(a){ const s=a.dataset.act; e.preventDefault();
      if(s==='x') return close();
      if(s.startsWith('v:')){ view=s.slice(2); b._pick=undefined; sel=null; if(view==='search'&&!q) results=null; return render(true); }
      if(s.startsWith('fs:')){ b.fs=Math.max(14,Math.min(30,b.fs+(+s.slice(3))*2)); return render(); }
      if(s==='prev') return step(-1); if(s==='next') return step(1);
      if(s.startsWith('book:')){ b._pick=+s.slice(5); return render(true); }
      if(s==='books'){ b._pick=undefined; return render(true); }
      if(s.startsWith('ch:')){ const [,B,C]=s.split(':').map(Number); b.b=B; b.c=C; b._pick=undefined; view='read'; return render(true); }
      if(s==='go'){ const inp=box.querySelector('#bSearch'); return doSearch(inp?inp.value:''); }
      if(s.startsWith('go:')){ const [,B,C,V]=s.split(':').map(Number); b.b=B; b.c=C; flash=V; view='read'; sel=null; return render(true); }
      if(s.startsWith('hl:')&&sel){ const k=key(b.b,b.c,sel), c=s.slice(3); if(c) b.hl[k]=c; else delete b.hl[k]; sel=null; try{ GAME.save(); }catch(e){} return render(); }
      if(s==='bm'&&sel){ const k=key(b.b,b.c,sel), i=b.bm.indexOf(k); if(i>=0) b.bm.splice(i,1); else b.bm.push(k); sel=null; try{ GAME.save(); }catch(e){} return render(); }
      if(s==='unsel'){ sel=null; return render(); }
      return; }
    if(v&&view==='read'){ const n=+v.dataset.v; sel=sel===n?null:n; render(); } }

  // ── General Aiden's gift: once his chapel is cleansed, he walks up to you in the realm and gives you his spare Bible ──
  let giving=false;
  setInterval(()=>{ try{ if(giving||typeof GAME==='undefined'||!GAME.S) return; const s=GAME.S; if(has()||!(s.chapels>0)) return; const L=ENGINE.level;
      if(!L||L.id!=='world'||ENGINE.busy||ENGINE.holdMode||(typeof UI!=='undefined'&&UI.open)||!document.getElementById('say').hidden||window.BETA_UP) return;
      if(L.riding&&L.riding.mounted) return; if(typeof COMBAT!=='undefined'&&COMBAT.near&&COMBAT.near()) return;
      giving=true; give(L); }catch(e){ giving=false; } },1500);
  function give(L){ const P=ENGINE.P, fx=Math.sin(P.face||0), fz=Math.cos(P.face||0); let sx=P.x+fx*7, sz=P.z+fz*7;
    const ok=(x,z)=>L.canMove?L.canMove(x,z,x,z):true; if(!ok(sx,sz)){ sx=P.x-fx*6; sz=P.z-fz*6; } if(!ok(sx,sz)){ sx=P.x+2.5; sz=P.z; }
    let f=null; try{ f=addPerson(L,L.scene,'general',sx,sz,L.ground(sx,sz),'General Aiden',[],{tint:(typeof WORLD_DATA!=='undefined'&&WORLD_DATA.generalTints&&WORLD_DATA.generalTints[0])||null,mute:true}); }catch(e){}
    const say=()=>ENGINE.speak('General Aiden',['“Knight! Wait — I hoped I’d catch you on the road.”','He is out of breath and smiling, and there is colour in his face again. He puts a heavy book into your hands, bound in worn brown leather.','“When they chained me, they threw my things in the crypt with me. Down there in the dark I found two of these — my own, and one the old priest had kept for the next soldier who asked. I have read mine back to life. This one is yours.”','“It is the whole of it: the Law and the Prophets, the Psalms, the Gospels, the letters. Everything we only had in pieces on the waystones.”','“‘Thy word have I hid in mine heart, that I might not sin against thee.’ Carry it. Read it at every fire. It will carry you.”'],null,()=>{
      const b=st(); b.have=true; GAME.save(); giving=false;
      UI.toast('📖 The Holy Bible — open it with the 📖 button or from ☰ Items',4200);
      if(typeof JOURNAL!=='undefined') JOURNAL.write('General Aiden walked up to me on the road and gave me a Bible — the whole of it, Genesis to Revelation. He found two in the crypt where they chained him, and he says one was always meant for me. "Thy word have I hid in mine heart." (Psalm 119:11)',{place:'Hearthvale',once:'bible:gift'});
      if(f){ const t0=performance.now(), g=f.g; L.anim.push(function bye(){ const u=(performance.now()-t0)/1000; if(u<0.6) return; if(u>5){ try{ g.parent&&g.parent.remove(g); const i=L.folk.indexOf(f); if(i>=0) L.folk.splice(i,1); }catch(e){} const j=L.anim.indexOf(bye); if(j>=0) L.anim.splice(j,1); return; }
        f.walking=true; const a=g.rotation.y; g.position.x+=Math.sin(a)*0.045; g.position.z+=Math.cos(a)*0.045; f.x=g.position.x; f.z=g.position.z; g.position.y=L.ground(f.x,f.z); if(u>4) g.traverse(o=>{ if(o.material&&!o.material._fade){ o.material=o.material.clone(); o.material._fade=1; o.material.transparent=true; } if(o.material&&o.material._fade) o.material.opacity=Math.max(0,1-(u-4)); }); });
        g.rotation.y=Math.atan2(g.position.x-P.x,g.position.z-P.z); } });
    if(!f){ say(); return; }
    // he walks up to you
    const t0=performance.now(), g=f.g; let done=false; f.walking=true;
    L.anim.push(function come(){ if(done) return; const dx=P.x-g.position.x, dz=P.z-g.position.z, d=Math.hypot(dx,dz); g.rotation.y=Math.atan2(dx,dz);
      if(d>1.7&&performance.now()-t0<6000){ const s=Math.min(0.06,d-1.7); g.position.x+=dx/d*s; g.position.z+=dz/d*s; f.x=g.position.x; f.z=g.position.z; g.position.y=L.ground(f.x,f.z); return; }
      done=true; f.walking=false; const j=L.anim.indexOf(come); if(j>=0) L.anim.splice(j,1); P.face=Math.atan2(-dx,-dz); say(); });
    UI.toast('Someone is calling your name…',2000); }
  return {open,close,has,load,get up(){ return !!box&&!box.hidden; }};
})();
