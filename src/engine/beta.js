// ════════════════════════════════════════════════════════════════
//  BETA (V383) — the beta-test notice and the feedback button:
//   · a welcome card the first time the game is opened on this device (it says this is a beta, what that means, and where to send
//     feedback); a tester may leave a name or nickname, kept on the device and sent with their notes
//   · a small "BETA · V… · 💬 Feedback" pill at the top of the screen while playing (or press F8)
//   · the feedback panel: what kind of note, the note, and (if left ticked) where they are, their level, and their device —
//     sent straight to the developer's Google Form from inside the game; offline, notes wait and are sent when the game is next
//     online. If no form is set yet (BETA.CFG.form), the note is copied to paste instead.
//  On a short (landscape phone) screen the pill, and the camp and lyre buttons, sit in the top row so the quest card stays clear (V385).
//  BETA.welcome(done) · BETA.open() · BETA.up (true while a card is open) · BETA.CFG
// ════════════════════════════════════════════════════════════════
const BETA=(function(){
  // Where notes go: a Google Form's "formResponse" address and the ids of its fields — type, note, details, and (optional) name — as
  // {action:'https://docs.google.com/forms/d/e/…/formResponse', fields:{type:'entry.N',note:'entry.N',details:'entry.N',name:'entry.N'}}.
  // Set (V384) to the developer's form; with it null, Send opens an email draft to CFG.email instead.
  const CFG={ form:/*FORM*/{action:'https://docs.google.com/forms/d/e/1FAIpQLSeeD7wZTY4CJXxPecGe0IqhHenP38lkoBSDJ-p5T0E3ysGbLQ/formResponse',fields:{type:'entry.612007814',note:'entry.1575516180',details:'entry.1579490428',name:'entry.1430311151'}}/*END*/, email:'RestfulKnightGames@gmail.com' };
  const KS='klk3d_beta_seen', KN='klk3d_beta_name', KQ='klk3d_fb_queue';
  const get=k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } }, put=(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} };
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const VER=()=>window.KLK_VER||'dev';
  let up=false, card=null, pill=null, kind='bug', welcomeDone=null;
  const CSS=`#betaPill{position:fixed;top:6px;left:50%;transform:translateX(-50%);z-index:700;display:flex;align-items:center;gap:8px;padding:5px 12px;border-radius:16px;background:rgba(20,14,34,.72);border:1px solid rgba(242,193,78,.5);color:#ffe9c0;font:600 11px/1 system-ui,sans-serif;letter-spacing:.06em;cursor:pointer;user-select:none;-webkit-user-select:none;backdrop-filter:blur(3px)}
#betaPill:hover{background:rgba(60,40,90,.85)}#betaPill b{color:#f2c14e}#betaPill .v{opacity:.65;font-weight:500}#betaPill[hidden]{display:none}
#betaCard{position:fixed;inset:0;z-index:9800;display:flex;align-items:center;justify-content:center;background:rgba(6,3,12,.72);font-family:var(--f-body,system-ui,sans-serif);color:#f3ead6;opacity:0;transition:opacity .3s}
#betaCard.on{opacity:1}#betaCard .box{width:min(560px,92vw);max-height:92vh;overflow:auto;box-sizing:border-box;padding:22px 24px;background:linear-gradient(#1b1430,#120c22);border:1px solid #5a4a7a;border-radius:14px;box-shadow:0 12px 50px rgba(0,0,0,.6)}
#betaCard h2{margin:0 0 4px;font-family:var(--f-display,Georgia,serif);font-weight:400;font-size:clamp(20px,3vw,28px);color:#f2c14e;letter-spacing:.04em}
#betaCard .tag{display:inline-block;padding:2px 8px;border-radius:10px;background:#e94560;color:#fff;font:700 11px/1.5 system-ui;letter-spacing:.12em;vertical-align:middle;margin-right:8px}
#betaCard p{margin:10px 0;line-height:1.5;font-size:15px;color:#e8dcbb}#betaCard .sm{font-size:13px;color:#a698c4}
#betaCard .chips{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}#betaCard .chip{padding:7px 12px;border-radius:18px;border:1px solid #4a3e66;background:#1d1636;color:#cbbfe0;font-size:14px;cursor:pointer}
#betaCard .chip.sel{background:rgba(233,69,96,.25);border-color:#e94560;color:#fff}
#betaCard textarea,#betaCard input[type=text]{width:100%;box-sizing:border-box;background:#0a0612;color:#f3ead6;border:1px solid #5a4a7a;border-radius:8px;padding:10px;font:15px/1.4 system-ui,sans-serif;user-select:text;-webkit-user-select:text}
#betaCard textarea{height:130px;resize:vertical}#betaCard label.ck{display:flex;gap:8px;align-items:flex-start;margin:10px 0;font-size:13px;color:#bfb2d8;line-height:1.4}
#betaCard .row{display:flex;gap:10px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap}#betaCard button{padding:10px 18px;border-radius:9px;border:1px solid #5a4a7a;background:#241b3e;color:#f3ead6;font:600 14px system-ui,sans-serif;cursor:pointer}
#betaCard button.go{background:#c8932f;border-color:#f2c14e;color:#1a1008}#betaCard button:disabled{opacity:.45;cursor:default}#betaCard .msg{margin-top:10px;font-size:14px;color:#8fd692}#betaCard .msg.bad{color:#ff9a8a}
#betaCard details{margin:6px 0;font-size:12px;color:#8f82ab}#betaCard details pre{white-space:pre-wrap;margin:6px 0 0;font:11px/1.4 monospace;color:#a698c4}
#betaCard .row{position:sticky;bottom:-22px;margin:14px -24px -22px;padding:10px 24px 14px;background:linear-gradient(rgba(18,12,34,.0),#120c22 30%)}
@media (max-height:520px){#betaCard .box{padding:12px 16px;max-height:96vh}#betaCard h2{font-size:19px}#betaCard p{font-size:13px;margin:6px 0;line-height:1.4}#betaCard .sm{font-size:12px}
#betaCard .chips{margin:8px 0;gap:6px}#betaCard .chip{padding:5px 10px;font-size:13px}#betaCard textarea{height:64px;font-size:14px;padding:8px}#betaCard input[type=text]{padding:7px;font-size:14px}
#betaCard label.ck{margin:6px 0;font-size:12px}#betaCard .row{margin:8px -16px -12px;padding:8px 16px 10px;bottom:-12px}#betaCard button{padding:8px 14px}}
@media (max-height:500px){#betaPill{left:auto;transform:none;right:calc(186px + env(safe-area-inset-right,0px));top:calc(8px + env(safe-area-inset-top,0px));padding:5px 10px;font-size:10px}
#campBtn,#lyreBtn{top:calc(6px + env(safe-area-inset-top,0px))!important;bottom:auto!important;left:auto!important;width:40px!important;height:40px!important;font-size:18px!important}
#campBtn{right:calc(138px + env(safe-area-inset-right,0px))!important}#lyreBtn{right:calc(92px + env(safe-area-inset-right,0px))!important}}`;
  function css(){ if(document.getElementById('betaCss')) return; const st=document.createElement('style'); st.id='betaCss'; st.textContent=CSS; document.head.appendChild(st); }
  // ── what goes along with a note ──
  function context(){ const o={}; try{ const L=ENGINE.level, P=ENGINE.P, S=GAME.S||{}; o.version=VER(); o.place=L&&(L.id||L.name)||''; o.pos=P?Math.round(P.x)+','+Math.round(P.z):''; o.knight=(S.name||'')+(S.level?' Lv '+S.level:''); o.chapels=S.chapels!=null?S.chapels:(S.cleansed?Object.keys(S.cleansed).length:''); o.time=S.dayFrac!=null?Math.round(S.dayFrac*24*10)/10+'h':''; o.gfx=(typeof HUD!=='undefined'&&HUD.tier)||''; }catch(e){}
    try{ o.screen=innerWidth+'x'+innerHeight+'@'+(devicePixelRatio||1); o.ua=navigator.userAgent; o.lang=navigator.language; o.app=window.matchMedia&&matchMedia('(display-mode: standalone)').matches?'installed':'browser'; }catch(e){}
    return o; }
  const ctxText=c=>Object.entries(c).filter(([k,v])=>v!==''&&v!=null).map(([k,v])=>k+': '+v).join('\n');
  // ── sending: a Google Form, queued if offline ──
  function post(item){ const F=CFG.form; if(!F||!F.action) return Promise.reject(new Error('no form')); const fd=new URLSearchParams(); const f=F.fields||{};
    if(f.type) fd.set(f.type,item.type); if(f.note) fd.set(f.note,item.note); if(f.details) fd.set(f.details,item.details); if(f.name&&item.name) fd.set(f.name,item.name);
    return fetch(F.action,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:fd.toString()}); }
  function queue(){ try{ return JSON.parse(get(KQ)||'[]'); }catch(e){ return []; } }
  function flush(){ const q=queue(); if(!q.length||!CFG.form||navigator.onLine===false) return; put(KQ,'[]'); q.forEach(it=>post(it).catch(()=>{ const r=queue(); r.push(it); put(KQ,JSON.stringify(r.slice(-30))); })); }
  addEventListener('online',flush); setTimeout(flush,6000);
  // ── a card ──
  function shut(){ if(!card) return; const c=card; card=null; up=false; window.BETA_UP=false; c.classList.remove('on'); setTimeout(()=>{ c.parentNode&&c.parentNode.removeChild(c); },320); updatePill(); }
  function mount(html){ css(); if(card) shut(); card=document.createElement('div'); card.id='betaCard'; card.innerHTML='<div class="box">'+html+'</div>'; document.body.appendChild(card); up=true; window.BETA_UP=true; try{ document.exitPointerLock&&document.exitPointerLock(); }catch(e){} requestAnimationFrame(()=>card&&card.classList.add('on')); updatePill(); return card; }
  // keys typed into a card belong to the card, not the knight
  addEventListener('keydown',e=>{ if(!up||!card) return; const tg=e.target&&e.target.tagName; e.stopImmediatePropagation(); if((e.key||'').toLowerCase()==='escape'){   /* V396: the controller's Ⓑ sends 'escape' */ e.preventDefault(); const f=card.querySelector('[data-esc]'); if(f) f.click(); else shut(); } else if(tg!=='TEXTAREA'&&tg!=='INPUT'&&(e.key===' '||e.key==='Enter')&&e.target.tagName!=='BUTTON'){ const f=card.querySelector('.go'); if(f&&!f.disabled){ e.preventDefault(); f.click(); } } },true);
  addEventListener('keyup',e=>{ if(up) e.stopImmediatePropagation(); },true);
  addEventListener('keypress',e=>{ if(up) e.stopImmediatePropagation(); },true);
  function welcome(done){ if(get(KS)==='1'){ if(done) done(); return false; } welcomeDone=done||null; const nm=get(KN)||'';
    const c=mount(`<h2><span class="tag">BETA</span>Kingdom’s Last Knight</h2><div class="sm">Beta test · ${esc(VER())}</div>
      <p><b>Thank you for helping test the game!</b> It is still being built, so you will probably meet bugs, rough spots, and things that change from one version to the next.</p>
      <p>If something looks wrong, feels confusing, or you have an idea, tell the developer right here: tap <b>💬 Feedback</b> at the top of the screen (or press <b>F8</b>). It takes ten seconds: write a note and it goes straight to the developer, with the details he needs.</p>
      <p class="sm">We try to keep saves working between versions, but in a beta it is wise to back them up now and then: ☰ → System → Saves → Export save file.</p>
      <p class="sm" style="margin-bottom:4px">Your name or nickname (optional, so the developer knows who to thank):</p><input type="text" id="betaName" maxlength="40" placeholder="e.g. Sam" value="${esc(nm)}" autocomplete="off">
      <div class="row"><button class="go" data-ok>Begin the journey</button></div>`);
    const ok=()=>{ const v=(c.querySelector('#betaName').value||'').trim().slice(0,40); if(v) put(KN,v); put(KS,'1'); shut(); const f=welcomeDone; welcomeDone=null; if(f) f(); };
    c.querySelector('[data-ok]').onclick=ok; c.querySelector('[data-ok]').dataset.esc='1'; c.querySelector('[data-ok]').setAttribute('data-esc','1'); return true; }
  const KINDS=[['bug','🐞 Something is broken'],['idea','💡 An idea'],['confusing','🤔 Confusing'],['love','👍 I liked this']];
  function open(){ if(up) return; const ctx=context(); let sent=false;
    const c=mount(`<h2>💬 Send feedback</h2><div class="sm">Beta test · ${esc(VER())}</div>
      <div class="chips">${KINDS.map(([k,l])=>`<span class="chip${k===kind?' sel':''}" data-k="${k}">${l}</span>`).join('')}</div>
      <textarea id="betaNote" maxlength="2000" placeholder="What happened? What were you doing? What did you expect?"></textarea>
      <label class="ck"><input type="checkbox" id="betaCtx" checked> <span>Include where I am, my level and my device, so the developer can find the problem. (No account details are sent.)</span></label>
      <details><summary>What gets sent</summary><pre id="betaCtxTxt">${esc(ctxText(ctx))}</pre></details>
      <div class="msg" id="betaMsg" hidden></div>
      <div class="row"><button data-esc data-cancel>Close</button><button class="go" data-send>Send</button></div>`);
    c.querySelectorAll('.chip').forEach(ch=>ch.onclick=()=>{ kind=ch.dataset.k; c.querySelectorAll('.chip').forEach(x=>x.classList.toggle('sel',x===ch)); });
    const note=c.querySelector('#betaNote'), msg=c.querySelector('#betaMsg'), btn=c.querySelector('[data-send]'); setTimeout(()=>note.focus(),60);
    c.querySelector('[data-cancel]').onclick=shut; c.addEventListener('mousedown',e=>{ if(e.target===c) shut(); });
    btn.onclick=()=>{ const txt=note.value.trim(); if(!txt){ msg.hidden=false; msg.className='msg bad'; msg.textContent='Please write a few words first.'; return; }
      const withCtx=c.querySelector('#betaCtx').checked, item={type:(KINDS.find(k=>k[0]===kind)||KINDS[0])[1].replace(/^\S+\s/,''),note:txt,details:withCtx?ctxText(ctx):'(not included)',name:get(KN)||'',at:new Date().toISOString(),ver:VER()};
      btn.disabled=true; msg.hidden=false; msg.className='msg'; msg.textContent='Sending…';
      if(!CFG.form){ const all=`[${item.type}] ${txt}\n\n${item.details}${item.name?'\nfrom: '+item.name:''}`, subj='[Last Knight beta '+VER()+'] '+item.type, body=all.length>1700?all.slice(0,1700)+'…':all;   // no form yet: an email draft to the games' address
        try{ navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText(all).catch(()=>{}); }catch(e){}
        const a=document.createElement('a'); a.href='mailto:'+CFG.email+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body); a.style.display='none'; document.body.appendChild(a); a.click(); setTimeout(()=>a.remove(),500);
        msg.textContent='Your email app should open with the note ready to send to '+CFG.email+'. If it doesn’t, your note has been copied: paste it into an email to that address.'; btn.disabled=false; return; }
      if(navigator.onLine===false){ const q=queue(); q.push(item); put(KQ,JSON.stringify(q.slice(-30))); msg.textContent='You’re offline — saved, and it will be sent when the game is next online. Thank you!'; setTimeout(shut,2200); return; }
      post(item).then(()=>{ sent=true; msg.textContent='Sent — thank you! 🙏'; try{ if(typeof UI!=='undefined'&&UI.toast) UI.toast('💬 Feedback sent — thank you!'); }catch(e){} setTimeout(shut,1400); },()=>{ const q=queue(); q.push(item); put(KQ,JSON.stringify(q.slice(-30))); msg.className='msg'; msg.textContent='Couldn’t reach the form just now — saved, and it will be sent later. Thank you!'; setTimeout(shut,2200); }); }; }
  // ── the pill ──
  function updatePill(){ if(!pill) return; const on=!window.TITLE_UP&&!window.INTRO_UP&&!up&&gameOn(); pill.hidden=!on; }
  function gameOn(){ try{ return !!(ENGINE.level&&GAME.S); }catch(e){ return false; } }
  function mkPill(){ css(); pill=document.createElement('div'); pill.id='betaPill'; pill.hidden=true; pill.title='Send feedback (F8)'; pill.innerHTML='<b>BETA</b><span class="v">'+esc(VER())+'</span><span>💬 Feedback</span>'; pill.onclick=open; document.body.appendChild(pill); setInterval(updatePill,500); }
  addEventListener('keydown',e=>{ if(e.key==='F8'&&!e.repeat&&!up&&!window.TITLE_UP&&!window.INTRO_UP){ e.preventDefault(); open(); } });
  if(document.readyState==='loading') addEventListener('DOMContentLoaded',mkPill); else mkPill();
  return {CFG,welcome,open,get up(){ return up; },context,flush};
})();
