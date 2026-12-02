// ════════════════════════════════════════════════════════════════
//  NIGHTLIFE (V306) — the villages after dark. A house's windows light up warm once its people are home of an evening,
//  stay lit until they go to bed (about 22:30), and light again before dawn while they're getting up; the inns are lit all
//  night, the shops until closing (about 21:00); an empty house stays dark. (The lanes' lanterns are decorations placed by
//  tools/lanelamps.py and lit by DAYNIGHT like every lantern.)
//    NIGHTLIFE.windows(b, group)  — village3.js, for each kit house built: its glass meshes are remembered by the building
//    NIGHTLIFE.tick()             — from the world's anim, about twice a second
// ════════════════════════════════════════════════════════════════
const NIGHTLIFE=(()=>{
  const REG=new Map();   // building id → {b, meshes:[{m, dark}]}
  const LIT=new THREE.MeshBasicMaterial({color:0xffc070}), LITD=new THREE.MeshBasicMaterial({color:0xd89850});   // two warmths, so a row of houses isn't all one colour
  const WD=()=>typeof WORLD_DATA!=='undefined'?WORLD_DATA:null;
  function theme(b){ const D=WD(), J=D&&D.interiors[b.interior||b.id]; return J?J.theme:null; }
  function windows(b,H){ try{ const ms=[]; H.traverse(o=>{ if(o.isMesh&&o.material&&o.material.userData&&o.material.userData.glass) ms.push({m:o,dark:o.material}); }); if(!ms.length) return;
      REG.set(b.id,{b,ms,th:theme(b),warm:(b.x*7+b.y*3)%2?LIT:LITD,on:null}); }catch(e){} }
  function peopleIn(b,th){ if(th==='inn') return true; const R=typeof ROUTINE!=='undefined'&&ROUTINE.residents?ROUTINE.residents(b.id):[];
    if(R.some(f=>f.R&&f.R.ph==='in')) return true;
    const D=WD(), J=D&&D.interiors[b.interior||b.id]; return !!(J&&(J.npcs||[]).some(q=>!/cat|dog|hound|goat|hen/i.test(q.name||''))); }   // someone who lives indoors
  let t0=0;
  function tick(){ const now=performance.now(); if(now-t0<500) return; t0=now; const f=((typeof GAME!=='undefined'&&GAME.S.dayFrac)||0.5)%1;
    const dusk=f>=0.79||f<0.272, late=f>=0.94||f<0.235;   // dark enough for lamps; the small hours (lights out but for the inns)
    for(const [id,E] of REG){ const m0=E.ms[0].m; let q=m0; while(q.parent) q=q.parent; if(!q.isScene){ REG.delete(id); continue; }   // a house let go with its chunk
      let on=false;
      if(dusk){ if(E.th==='inn') on=true; else if(E.th==='shop') on=f>=0.79&&f<0.875; else if(E.th==='chapel'||E.b.style==='chapel') on=false; else on=!late&&peopleIn(E.b,E.th); }
      if(on===E.on) continue; E.on=on; E.ms.forEach(x=>{ x.m.material=on?E.warm:x.dark; }); } }
  return {windows,tick,get count(){ return REG.size; }};
})();
