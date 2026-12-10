// ════════════════════════════════════════════════════════════════
//  SETTINGS (V364) — what the ☰ → System page sets besides the old switches:
//   · difficulty, kept with each hero (GAME.S.diff): Story (blows land at half weight, and out of a fight he slowly mends),
//     Normal, Hard (blows land harder, and chests give fewer potions). Change it any time.
//   · brightness and field of view, kept on this device (localStorage 'klk3d_settings').
//  SETTINGS.dmg() · SETTINGS.potions(q) · SETTINGS.mend() · SETTINGS.bright/fov (get/set) · SETTINGS.apply()
// ════════════════════════════════════════════════════════════════
const SETTINGS=(function(){
  const DIFF={story:{name:'Story',dmg:0.5,pot:1,mend:true,blurb:'for the journey and the world — blows land at half weight, and out of a fight you slowly mend'},
              normal:{name:'Normal',dmg:1,pot:1,mend:false,blurb:'the game as it is meant to be played'},
              hard:{name:'Hard',dmg:1.4,pot:0.5,mend:false,blurb:'blows land harder, and the catacomb chests hold fewer potions'}};
  let dev={bright:1,fov:55,amb:1,rumble:true,calm:false}; try{ const s=JSON.parse(localStorage.getItem('klk3d_settings')||'null'); if(s) dev=Object.assign(dev,s); }catch(e){}
  const save=()=>{ try{ localStorage.setItem('klk3d_settings',JSON.stringify(dev)); }catch(e){} };
  const S=()=>{ try{ return typeof GAME!=='undefined'&&GAME.S?GAME.S:{}; }catch(e){ return {}; } }, D=()=>DIFF[S().diff]||DIFF.normal;
  function apply(){ try{ if(typeof ENGINE==='undefined'||!ENGINE.renderer) return false; }catch(e){ return false; }   /* (ENGINE is declared after this file: not yet, at first) */
    const c=ENGINE.renderer.domElement; c.style.filter=Math.abs(dev.bright-1)<0.01?'':`brightness(${dev.bright.toFixed(2)})`;
    ENGINE.fov0=dev.fov; const cam=ENGINE.cam; if(cam&&!(ENGINE.fp)&&Math.abs(cam.fov-dev.fov)>0.01){ cam.fov=dev.fov; cam.updateProjectionMatrix(); } return true; }
  setTimeout(function boot(){ if(!apply()) setTimeout(boot,300); },0);
  // Story: out of a fight (no blow taken for 8 seconds), he slowly mends — 2% every two seconds
  let hitAt=0; setInterval(()=>{ try{ if(!D().mend||typeof GAME==='undefined'||!GAME.S) return; const s=GAME.S; if(s.hp>0&&s.hp<s.maxHp&&performance.now()-hitAt>8000){ s.hp=Math.min(s.maxHp,s.hp+Math.max(1,Math.round(s.maxHp*0.02))); if(typeof ENGINE!=='undefined'&&ENGINE.hud) ENGINE.hud(); } }catch(e){} },2000);
  // the old test switches are gone: everyone sees the painted art, the rolling meadows, the true-scale world and the motion-captured knight
  try{ [['klk3d_art','classic'],['klk3d_look2','0'],['klk3d_view','classic'],['klk3d_mocap','0']].forEach(([k,old])=>{ if(localStorage.getItem(k)===old) localStorage.removeItem(k); }); }catch(e){}
  return { DIFF, get diff(){ return S().diff||'normal'; }, setDiff(k){ if(DIFF[k]){ S().diff=k; if(GAME.save) GAME.save(); } },
    dmg:()=>D().dmg, potions:q=>D().pot>=1?q:Math.floor(q*D().pot), mend:()=>D().mend,
    get bright(){ return dev.bright; }, set bright(v){ dev.bright=Math.max(0.6,Math.min(1.5,Math.round(v*100)/100)); save(); apply(); },
    set hitAt(v){ hitAt=v; },
    get rumble(){ return dev.rumble!==false; }, set rumble(v){ dev.rumble=!!v; save(); },
    get calm(){ return !!dev.calm; }, set calm(v){ dev.calm=!!v; save(); },
    get amb(){ return dev.amb; }, set amb(v){ dev.amb=Math.max(0,Math.min(1,Math.round(v*100)/100)); save(); },
    get fov(){ return dev.fov; }, set fov(v){ dev.fov=Math.max(45,Math.min(80,Math.round(v))); save(); apply(); }, apply };
})();
