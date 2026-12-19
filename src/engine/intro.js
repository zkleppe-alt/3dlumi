// ════════════════════════════════════════════════════════════════
//  INTRO (V383; V415 a storybook of paper puppets) — the opening of the 2D game, told as a short illustrated clip: the six beats of its story crawl (Luminar in
//  its light · Abaddon tears open the dark · Sir Aldric rides out and does not return · Lady Elara ill at the homestead with the
//  twins · Tobias takes the child to Hearthvale and raises him on the sword and the Word · the shadow creeps toward home), each a moving cut-paper picture drawn in code (self-made, no image files),
//  then a verse. Played when a NEW knight is begun from the title. Click / Enter / Ⓐ → next picture · Esc / Skip / Ⓑ → skip.
//  INTRO.play(done[,{at:seconds}]) · INTRO.up
// ════════════════════════════════════════════════════════════════
const INTRO=(function(){
  const BEATS=[
    {t:"Long ago, the kingdom of <b>Luminar</b> shone bright under heaven’s grace.",d:8.5},
    {t:"Then the demon king <b>Abaddon</b> tore open the dark, and his legions fell upon the land. Ten towns were seized, their faithful generals struck down.",d:11},
    {t:"Your father, the knight <b>Sir Aldric</b>, rode out to answer the darkness — and never returned.",d:8.5},
    {t:"Your mother, <b>Lady Elara</b>, fell ill and stayed at the homestead with your newborn brother and sister.",d:9.5},
    {t:"So your grandfather <b>Tobias</b> took you, just three years old, to the quiet village of Hearthvale, and raised you in the sword and the Word.",d:10},
    {t:"Now the shadow creeps toward home. The call has come to you, the kingdom’s last knight…",d:9.5},
    {t:"“Finally, my brethren, be strong in the Lord, and in the power of his might.”<div class=ref>Ephesians 6:10</div>",d:7,verse:1}];
  const TOT=BEATS.reduce((a,b)=>a+b.d,0), FADE=0.9, W=1280, H=720, TAU=Math.PI*2;
  let played=false, frz=false, el=null, cv=null, cx=null, raf=0, t0=0, up=false, doneCb=null, cur=-1, skipTo=-1, offs=0, padPrev={}, fin=false;
  const rnd=n=>{ const x=Math.sin(n*127.1+311.7)*43758.5453; return x-Math.floor(x); };
  const sm=u=>{ u=Math.max(0,Math.min(1,u)); return u*u*(3-2*u); };
  const mix=(a,b,k)=>a+(b-a)*k;
  // ── brushes ──
  function sky(c,stops){ const g=c.createLinearGradient(0,0,0,H); stops.forEach(([p,col])=>g.addColorStop(p,col)); c.fillStyle=g; c.fillRect(-60,-60,W+120,H+300); }
  function glow(c,x,y,r,col,a){ const g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,col.replace('A',a)); g.addColorStop(1,col.replace('A',0)); c.fillStyle=g; c.fillRect(x-r,y-r,r*2,r*2); }
  function ridge(c,y0,amp,fq,seed,col,dr){ c.beginPath(); c.moveTo(-60,H+240); for(let x=-60;x<=W+60;x+=14){ const u=x+(dr||0); c.lineTo(x,y0+Math.sin(u*fq+seed)*amp+Math.sin(u*fq*2.3+seed*1.7)*amp*0.45+Math.sin(u*fq*5.1+seed)*amp*0.12); } c.lineTo(W+60,H+240); c.closePath(); c.fillStyle=col; c.fill(); }
  function rays(c,x,y,t,col,n,len){ c.save(); c.translate(x,y); c.globalCompositeOperation='lighter'; for(let i=0;i<n;i++){ const a=i/n*TAU+t*0.05, w=0.05+0.03*Math.sin(t*0.6+i*2.1); c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(a-w)*len,Math.sin(a-w)*len); c.lineTo(Math.cos(a+w)*len,Math.sin(a+w)*len); c.closePath(); c.fillStyle=col; c.fill(); } c.restore(); }
  function cloud(c,x,y,s,col,a){ c.save(); c.globalAlpha=a; c.fillStyle=col; for(let i=0;i<5;i++){ c.beginPath(); c.ellipse(x+(i-2)*34*s,y+Math.abs(i-2)*-6*s,52*s,26*s,0,0,TAU); c.fill(); } c.restore(); }
  function stars(c,n,seed,a,t){ c.fillStyle='#fff'; for(let i=0;i<n;i++){ const x=rnd(i+seed)*W, y=rnd(i*3+seed)*H*0.55, tw=0.5+0.5*Math.sin(t*1.6+i); c.globalAlpha=a*(0.3+0.7*tw); c.fillRect(x,y,rnd(i+9)<0.2?3:2,rnd(i+9)<0.2?3:2); } c.globalAlpha=1; }
  function pine(c,x,y,s,col){ c.fillStyle=col; for(let i=0;i<4;i++){ c.beginPath(); const w=(46-i*8)*s, yy=y-(i*26+34)*s; c.moveTo(x-w,yy+34*s); c.lineTo(x,yy-12*s); c.lineTo(x+w,yy+34*s); c.fill(); } c.fillRect(x-4*s,y-16*s,8*s,18*s); }
  function oak(c,x,y,s,col){ c.fillStyle=col; c.fillRect(x-6*s,y-60*s,12*s,62*s); [[0,-90,44],[-30,-70,32],[30,-72,34],[8,-116,30]].forEach(([a,b,r])=>{ c.beginPath(); c.arc(x+a*s,y+b*s,r*s,0,TAU); c.fill(); }); }
  function house(c,x,y,w,h,wall,roof,lit,t){ c.fillStyle=wall; c.fillRect(x-w/2,y-h,w,h); c.fillStyle=roof; c.beginPath(); c.moveTo(x-w/2-6,y-h); c.lineTo(x,y-h-w*0.5); c.lineTo(x+w/2+6,y-h); c.closePath(); c.fill();
    if(lit){ c.fillStyle='#ffd27a'; c.globalAlpha=lit; c.fillRect(x-w*0.2,y-h*0.7,w*0.18,h*0.3); c.fillRect(x+w*0.06,y-h*0.7,w*0.18,h*0.3); c.globalAlpha=1; } }
  function castle(c,x,y,s,col,lit){ c.fillStyle=col; c.fillRect(x-90*s,y-90*s,180*s,90*s); [-90,-60,60,90].forEach(a=>{ c.fillRect(x+a*s-14*s,y-150*s,28*s,150*s); c.beginPath(); c.moveTo(x+a*s-20*s,y-150*s); c.lineTo(x+a*s,y-190*s); c.lineTo(x+a*s+20*s,y-150*s); c.fill(); });
    c.fillRect(x-30*s,y-170*s,60*s,170*s); c.beginPath(); c.moveTo(x-40*s,y-170*s); c.lineTo(x,y-235*s); c.lineTo(x+40*s,y-170*s); c.fill(); for(let i=-4;i<=4;i++) c.fillRect(x+i*18*s-6*s,y-100*s,12*s,12*s);
    c.fillStyle='#ffd27a'; c.globalAlpha=lit; [[-6,-130],[ -78,-110],[72,-110],[-6,-60]].forEach(([a,b])=>c.fillRect(x+a*s-4*s,y+b*s,9*s,16*s)); c.globalAlpha=1;
    c.strokeStyle='#f2c14e'; c.lineWidth=2*s; c.beginPath(); c.moveTo(x,y-235*s); c.lineTo(x,y-262*s); c.moveTo(x-8*s,y-252*s); c.lineTo(x+8*s,y-252*s); c.stroke(); }
  // ── V415: THE PUPPETS. Every player in the story is a paper puppet: cut card with a pale cut edge, jointed at little
  //  brass pins, held up from below the page on a wooden rod (the walkers and riders) or hung on a thread from above (the
  //  flyers). Each throws a soft shadow on the painted backdrop behind it, and bobs as a hand would hold it. ──
  let SHK=1;   // device pixels per scene unit (set per page), so the shadows keep their size
  function shOn(c,a,d){ c.shadowColor='rgba(30,16,6,'+(a||0.34)+')'; c.shadowBlur=(d||7)*SHK; c.shadowOffsetX=(d||7)*0.6*SHK; c.shadowOffsetY=(d||7)*0.9*SHK; }
  function piece(c,col,path,o){ o=o||{}; c.save(); shOn(c,o.sa,o.sd); c.fillStyle=col; c.beginPath(); path(c); c.fill(); c.restore();
    if(o.edge!==0){ c.save(); c.strokeStyle=o.edge||'rgba(255,248,228,.55)'; c.lineWidth=o.ew||2.2; c.lineJoin='round'; c.beginPath(); path(c); c.stroke(); c.restore(); } }
  function pin(c,x,y,r){ r=r||3.4; c.fillStyle='#c9a24a'; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); c.fillStyle='#7a5a1a'; c.beginPath(); c.arc(x+r*0.25,y+r*0.25,r*0.38,0,TAU); c.fill(); }
  function rod(c,x,y){ c.save(); c.lineCap='round'; c.strokeStyle='#6e4a2a'; c.lineWidth=6; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+1400); c.stroke(); c.strokeStyle='rgba(255,220,170,.35)'; c.lineWidth=1.6; c.beginPath(); c.moveTo(x-1.4,y+4); c.lineTo(x-1.4,y+1400); c.stroke(); pin(c,x,y,3); c.restore(); }
  function thread(c,x,y,a){ c.save(); c.strokeStyle='rgba(245,238,220,'+(a===undefined?0.55:a)+')'; c.lineWidth=1.2; c.beginPath(); c.moveTo(x,y); c.lineTo(x+2,y-1600); c.stroke(); c.restore(); }
  const RR=(c,x,y,w,h,r)=>{ c.moveTo(x+r,y); c.lineTo(x+w-r,y); c.quadraticCurveTo(x+w,y,x+w,y+r); c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h); c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r); c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y); };
  function limb(c,col,px,py,a,w,len,o){ c.save(); c.translate(px,py); c.rotate(a); piece(c,col,k=>RR(k,-w/2,-w/2,w,len+w/2,w/2),o); if(o&&o.foot) piece(c,o.foot,k=>RR(k,-w/2-1,len-4,w+(o.toe||8),10,4),{ew:1.6}); c.restore(); pin(c,px,py); }
  function dove(c,x,y,s,t){ const f=Math.sin(t*5+x*0.01)*0.7; c.save(); c.translate(x,y); c.scale(s,s); thread(c,0,-4,0.4);
    piece(c,'#fffaf0',k=>{ k.moveTo(-26,2); k.quadraticCurveTo(-4,-10,18,-2); k.quadraticCurveTo(26,0,30,-4); k.lineTo(26,4); k.quadraticCurveTo(4,10,-26,2); },{sd:4,edge:'rgba(150,140,120,.5)',ew:1.2});
    c.save(); c.translate(-2,-2); c.rotate(-0.5-f); piece(c,'#f4efe2',k=>{ k.moveTo(0,0); k.quadraticCurveTo(-10,-22,-30,-26); k.quadraticCurveTo(-18,-8,0,0); },{sd:3,edge:'rgba(150,140,120,.5)',ew:1.2}); c.restore(); pin(c,-2,-2,1.8); c.restore(); }
  // the knight: card legs, a blue tabard with a gold cross, a red cloak, a steel helm and plume; o.raise lifts the sword
  //  arm, o.ride seats him (no rod of his own: he rides on his horse's), o.walk swings his legs
  function knight(c,x,y,s,col,o){ o=o||{}; const t=o.t||0, wd=o.wind||0, bob=o.ride?0:Math.sin(t*2.2)*3; c.save(); c.translate(x,y+bob); c.scale(s*(o.flip?-1:1),s); c.rotate(Math.sin(t*1.7)*0.025);
    if(!o.ride) rod(c,0,-100);
    piece(c,'#8e2a2a',k=>{ k.moveTo(-16,-150); k.bezierCurveTo(-38,-112,-30-wd,-52,-48-wd*2.2,-8+Math.sin(t*2)*4); k.lineTo(-8,-18); k.lineTo(8,-124); k.closePath(); });
    const sw=o.walk?Math.sin(t*6)*0.32:0, ride=o.ride?-1.1:0;
    limb(c,'#55596a',-6,-82,ride+sw+0.04,12,74,{foot:'#2e2a2a'}); 
    piece(c,'#3d5a8a',k=>{ k.moveTo(-21,-154); k.lineTo(21,-154); k.lineTo(17,-74); k.lineTo(-17,-74); k.closePath(); });
    c.fillStyle='#e8c25a'; c.fillRect(-3,-142,6,40); c.fillRect(-12,-130,24,6);
    piece(c,'#7a5a3a',k=>RR(k,-18,-86,36,8,3),{ew:1.4});
    limb(c,'#55596a',7,-82,ride*0.85-sw-0.04,12,74,{foot:'#2e2a2a'});
    piece(c,'#9aa3b0',k=>{ k.arc(0,-171,17,0,TAU); }); c.fillStyle='#232733'; c.fillRect(-12,-174,24,4); c.fillRect(-1.5,-174,3,12);
    piece(c,'#b23a32',k=>{ k.moveTo(0,-186); k.quadraticCurveTo(16+wd,-206,32+wd*1.6,-180); k.quadraticCurveTo(14,-190,2,-182); k.closePath(); },{ew:1.6});
    const ra=o.raise?-2.75+Math.sin(t*3)*0.05:-0.45+Math.sin(t*1.9)*0.06;   // the sword arm, swinging on its pin
    c.save(); c.translate(17,-146); c.rotate(ra); piece(c,'#55596a',k=>RR(k,-6,-6,12,56,6));
    if(o.sword){ piece(c,'#dfe4ea',k=>{ k.moveTo(-3.5,58); k.lineTo(3.5,58); k.lineTo(3.5,150); k.lineTo(0,162); k.lineTo(-3.5,150); k.closePath(); },{edge:'rgba(120,130,150,.7)',ew:1.4}); piece(c,'#c9a24a',k=>RR(k,-12,50,24,6,3),{ew:1.2}); }
    c.restore(); pin(c,17,-146);
    piece(c,'#9aa3b0',k=>RR(k,-26,-150,14,40,6),{ew:1.6});   // the shield arm's pauldron
    c.restore(); }
  function horse(c,x,y,s,col,t){ c.save(); c.translate(x,y+Math.sin(t*9)*2.5); c.scale(s,s); rod(c,6,-70); const g=Math.sin(t*9);
    [[-44,g,'#5e3a22'],[30,-g,'#5e3a22']].forEach(([lx,ph,cl])=>limb(c,cl,lx,-66,ph*0.45,11,60,{foot:'#2a1a10',toe:2}));
    piece(c,'#4a2c1a',k=>{ k.moveTo(-58,-86); k.quadraticCurveTo(-94,-72,-88,-30); k.lineTo(-78,-42); k.quadraticCurveTo(-74,-68,-54,-72); k.closePath(); });
    piece(c,'#8a5a36',k=>{ k.ellipse(0,-80,62,27,0,0,TAU); });
    piece(c,'#8a5a36',k=>{ k.moveTo(38,-94); k.quadraticCurveTo(64,-134,84,-136); k.lineTo(106,-118); k.lineTo(90,-104); k.quadraticCurveTo(72,-96,58,-70); k.closePath(); });
    c.strokeStyle='#4a2c1a'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(44,-96); c.quadraticCurveTo(62,-128,82,-136); c.stroke();
    c.fillStyle='#1a1008'; c.beginPath(); c.arc(90,-122,3,0,TAU); c.fill();
    piece(c,'#3d5a8a',k=>{ k.moveTo(-26,-106); k.lineTo(24,-106); k.lineTo(20,-74); k.lineTo(-22,-74); k.closePath(); },{edge:'#e8c25a',ew:2});
    [[-24,-g,'#8a5a36'],[50,g,'#8a5a36']].forEach(([lx,ph,cl])=>limb(c,cl,lx,-64,ph*0.45,12,62,{foot:'#2a1a10',toe:2}));
    c.restore(); }
  // the demons hang on threads from the dark above, their wings pinned to flap
  function demon(c,x,y,s,col,t,ph){ c.save(); c.translate(x,y+Math.sin(t*2.6+ph)*4); c.scale(s,s); c.rotate(Math.sin(t*1.3+ph)*0.08); thread(c,0,-48,0.35); const f=Math.sin(t*4+ph)*0.5;
    [-1,1].forEach(sd=>{ c.save(); c.translate(sd*8,-18); c.rotate(sd*(-0.2+f*0.6)); piece(c,'#5a2452',k=>{ k.moveTo(0,0); k.quadraticCurveTo(sd*50,-46,sd*104,-22); k.lineTo(sd*84,-8); k.lineTo(sd*70,4); k.lineTo(sd*50,-2); k.lineTo(sd*30,8); k.quadraticCurveTo(sd*14,6,0,6); k.closePath(); },{edge:'rgba(255,150,170,.35)',sd:5}); c.restore(); pin(c,sd*8,-18,2.4); });
    piece(c,'#3a1638',k=>{ k.ellipse(0,0,16,30,0,0,TAU); },{edge:'rgba(255,150,170,.4)'}); piece(c,'#3a1638',k=>{ k.arc(0,-36,13,0,TAU); },{edge:'rgba(255,150,170,.4)'});
    [-1,1].forEach(sd=>piece(c,'#1e0a1c',k=>{ k.moveTo(sd*6,-44); k.quadraticCurveTo(sd*20,-70,sd*10,-76); k.quadraticCurveTo(sd*12,-60,sd*2,-48); k.closePath(); },{edge:0}));
    c.fillStyle='#ff5a3a'; c.shadowColor='#ff3a2a'; c.shadowBlur=8*SHK; c.fillRect(-8,-40,5,4); c.fillRect(3,-40,5,4); c.restore(); }
  // a person: a card robe, a round face, hair (and a beard), one arm on a pin; o.sit seats them on a bench
  function figure(c,x,y,s,robe,skin,hair,o){ o=o||{}; const t=performance.now()/1000+(x*0.01); c.save(); c.translate(x,y+(o.sit?0:Math.sin(t*2.1)*2)); c.scale(s,s); c.rotate(o.sit?0:Math.sin(t*1.6)*0.02);
    rod(c,0,-40);
    piece(c,robe,k=>{ k.moveTo(-18,-72); k.lineTo(18,-72); k.lineTo(o.sit?28:22,0); k.lineTo(o.sit?-28:-22,0); k.closePath(); });
    c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(-20,-30,40,5);
    piece(c,skin,k=>{ k.arc(0,-88,14,0,TAU); });
    if(o.beard) piece(c,hair,k=>{ k.moveTo(-12,-86); k.quadraticCurveTo(-8,-56,0,-52); k.quadraticCurveTo(8,-56,12,-86); k.quadraticCurveTo(0,-78,-12,-86); },{ew:1.4});
    piece(c,hair,k=>{ k.arc(0,-90,14.5,Math.PI*1.02,TAU*0.995); k.closePath(); },{ew:1.4});
    c.fillStyle='#2a1a10'; c.fillRect(-6,-91,3,3); c.fillRect(3,-91,3,3);
    c.save(); c.translate(14,-66); c.rotate((o.sit?-0.9:-0.25)+Math.sin(t*1.8)*0.12); piece(c,robe,k=>RR(k,-5,-5,10,40,5)); piece(c,skin,k=>{ k.arc(0,38,5,0,TAU); },{ew:1}); c.restore(); pin(c,14,-66,2.6);
    c.restore(); }
  // the painted scenery is cut card too: each hill, house, tree and cloud throws its little shadow on the one behind
  { const F=(fn,a,d)=>function(c,...r){ c.save(); shOn(c,a,d); fn(c,...r); c.restore(); };
    ridge=F(ridge,0.3,6); house=F(house,0.3,5); castle=F(castle,0.32,7); pine=F(pine,0.3,5); oak=F(oak,0.3,5); cloud=F(cloud,0.16,6); }
  // ── the six pictures; each draws its own scene for t seconds in, p = 0..1 through it ──
  function scene0(c,t,p){ sky(c,[[0,'#6f9ee0'],[0.45,'#f6c98a'],[0.7,'#ffe3a8'],[1,'#ffd08a']]); const sx=880-p*60,sy=230; glow(c,sx,sy,420,'rgba(255,236,170,A)',0.9); rays(c,sx,sy,t,'rgba(255,240,190,0.10)',9,1100);
    cloud(c,200+t*6,150,1.3,'#fff4dc',0.8); cloud(c,640+t*4,95,1,'#fff4dc',0.7); cloud(c,1050+t*5,170,1.2,'#ffe9c4',0.6);
    ridge(c,430,40,0.004,1.2,'#9db2d8',t*1.5); ridge(c,470,34,0.006,2.4,'#7f9a8e',t*3);
    castle(c,640,520-p*6,1.25,'#5a4a68',0.9); ridge(c,520,26,0.007,3.1,'#6f9a52',t*5); ridge(c,570,22,0.009,0.5,'#4f8a46',t*9);
    for(let i=0;i<7;i++){ const x=80+i*190+rnd(i)*40; house(c,x,590+Math.sin(i)*14,60+rnd(i+4)*26,40+rnd(i+2)*14,'#e8d4aa','#b35b3a',0.9,t); }
    for(let i=0;i<4;i++) oak(c,60+i*330+rnd(i)*50,640,1.5,'#3c7a3c'); for(let i=0;i<5;i++) dove(c,200+((t*40+i*230)%1000),180+Math.sin(t+i)*30+i*18,0.8+i*0.1,t); }
  function scene1(c,t,p){ sky(c,[[0,'#14031a'],[0.5,'#4a0d2c'],[1,'#a82a2a']]); stars(c,70,5,0.5*(1-p*0.6),t); const rx=640,ry=170; const rw=40+sm(p*3)*190;
    glow(c,rx,ry,520,'rgba(255,70,50,A)',0.35+sm(p*2)*0.45); c.save(); c.beginPath(); c.moveTo(rx,ry-rw*1.6); for(let i=1;i<=10;i++){ c.lineTo(rx+(i%2?-1:1)*rw*0.22*(i%3+1),ry-rw*1.6+i*rw*0.32); } for(let i=10;i>=0;i--){ c.lineTo(rx+(i%2?1:-1)*rw*0.5*(0.4+rnd(i)),ry-rw*1.6+i*rw*0.32+6); } c.closePath(); c.fillStyle='#ffb35a'; c.shadowColor='#ff4a2a'; c.shadowBlur=40; c.fill(); c.restore();
    for(let i=0;i<14;i++){ const k=((t*0.18+i*0.071)%1), x=rx+(rnd(i)-0.5)*1500*k+Math.sin(t+i)*20, y=ry+k*430+rnd(i+3)*50, s=0.35+k*1.1; if(k>0.04) demon(c,x,y,s,'#12040e',t,i); }
    ridge(c,500,26,0.006,1,'#2a0a1c',t*2); ridge(c,545,22,0.009,2,'#14050e',t*4);
    for(let i=0;i<10;i++){ const x=60+i*124, lit=sm(1-(p*1.25-i*0.075)*2.2); house(c,x,590,46,30,'#241018','#160810',Math.max(0,lit)*(0.65+0.35*Math.sin(t*5+i)),t); if(lit<0.5&&lit>0){ glow(c,x,560,40,'rgba(255,120,60,A)',0.5); } if(lit<=0) glow(c,x,590,60,'rgba(255,60,40,A)',0.18); }
    ridge(c,640,16,0.011,4,'#08020a',t*7); }
  function scene2(c,t,p){ sky(c,[[0,'#1b1238'],[0.55,'#6a3a62'],[0.78,'#f08a5a'],[1,'#ffcf8a']]); stars(c,60,2,0.7,t); glow(c,260,430,300,'rgba(255,190,110,A)',0.6);
    ridge(c,400,50,0.005,2,'#4a3a66',t*2); ridge(c,460,34,0.007,5,'#2f2548',t*5); const rx=1040-p*40; glow(c,rx,360,260,'rgba(255,60,50,A)',0.3+0.2*Math.sin(t)); ridge(c,520,22,0.008,6,'#1c1530',t*9);
    for(let i=0;i<6;i++) pine(c,40+i*250+rnd(i)*60,610,1.7,'#120d22'); c.fillStyle='#1c1530'; c.beginPath(); c.moveTo(-60,640); c.quadraticCurveTo(500,570,W+60,600); c.lineTo(W+60,H+240); c.lineTo(-60,H+240); c.fill();
    c.fillStyle='#4a3a55'; c.beginPath(); c.moveTo(330,H+240); c.quadraticCurveTo(520,600,900,590); c.lineTo(930,592); c.quadraticCurveTo(560,618,470,H+240); c.fill();
    const k=sm(p*1.05), x=mix(260,820,k), y=mix(660,596,k), s=mix(1.5,0.55,k); c.globalAlpha=1-sm((p-0.82)*6); horse(c,x,y,s,'#0c0816',t); knight(c,x+4*s,y-74*s,s*0.78,'#0c0816',{wind:12,t,sword:'#0c0816',ride:1}); c.globalAlpha=1;
    c.fillStyle='#f2c14e'; c.globalAlpha=0.9; c.fillRect(90,480,4,160); c.beginPath(); c.moveTo(94,486); c.lineTo(150+Math.sin(t*2)*6,496); c.lineTo(94,516); c.fill(); c.globalAlpha=1; }
  function sceneE(c,t,p){ sky(c,[[0,'#0b1030'],[0.6,'#26305e'],[1,'#4a4a7a']]); stars(c,110,7,0.9,t); c.fillStyle='#f6efd2'; c.beginPath(); c.arc(1040,236,34,0,TAU); c.fill(); glow(c,1040,236,170,'rgba(246,239,210,A)',0.25);
    ridge(c,430,40,0.005,4,'#2a3260',t*1.5); ridge(c,500,26,0.008,1,'#1c2448',t*3);
    for(let i=0;i<5;i++){ const x=880+i*60; house(c,x,520,26,16,'#141a36','#0e1228',0.7,t); }
    c.fillStyle='#151b36'; c.beginPath(); c.moveTo(-60,560); c.quadraticCurveTo(500,520,W+60,560); c.lineTo(W+60,H+240); c.lineTo(-60,H+240); c.fill();
    // the farmhouse, a light in the window and the door open
    c.fillStyle='#232a4a'; c.fillRect(150,390,320,190); c.fillStyle='#1a2040'; c.beginPath(); c.moveTo(130,392); c.lineTo(310,280); c.lineTo(490,392); c.closePath(); c.fill(); c.fillRect(400,300,30,60);
    c.fillStyle='#ffd27a'; c.fillRect(190,440,56,46); c.fillRect(380,440,56,46); glow(c,218,463,90,'rgba(255,200,110,A)',0.45); glow(c,408,463,90,'rgba(255,200,110,A)',0.45);
    c.fillStyle='#ffcf7a'; c.fillRect(282,470,56,110); glow(c,310,525,160,'rgba(255,200,110,A)',0.55);
    for(let i=0;i<5;i++){ const k=(t*0.1+i*0.2)%1; c.fillStyle='rgba(200,200,220,'+(0.35*(1-k))+')'; c.beginPath(); c.arc(415+Math.sin(t+i)*10+k*30,295-k*120,8+k*24,0,TAU); c.fill(); }
    // Lady Elara in the doorway with the two babies
    figure(c,310,580,1.25,'#6a5a8a','#e8c8a8','#7a4a2a',{}); c.fillStyle='#e8dcc4'; c.beginPath(); c.ellipse(298,500,12,8,0.3,0,TAU); c.fill(); c.beginPath(); c.ellipse(322,500,12,8,-0.3,0,TAU); c.fill();
    // a path away down the hill, and the old man leading the little one by the hand
    c.fillStyle='#2a3258'; c.beginPath(); c.moveTo(330,580); c.quadraticCurveTo(620,620,980,560); c.lineTo(1000,566); c.quadraticCurveTo(640,650,380,720); c.lineTo(300,720); c.fill();
    const k=sm(p*0.9), x=mix(470,820,k), y=mix(640,600,k), sc=mix(1.25,0.85,k);
    figure(c,x,y,1.7*sc,'#6a5a46','#e6b98e','#d9d9d4',{beard:1}); c.strokeStyle='#7a5230'; c.lineWidth=6*sc; c.lineCap='round'; c.beginPath(); c.moveTo(x+22*sc,y-120*sc); c.lineTo(x+34*sc,y); c.stroke();
    figure(c,x-46*sc,y,0.85*sc,'#3d5a8a','#eec3a0','#6a4a2a',{}); c.lineWidth=4*sc; c.beginPath(); c.moveTo(x-38*sc,y-50*sc); c.lineTo(x-16*sc,y-74*sc); c.stroke();
    const lx=x+40*sc, ly=y-60*sc; glow(c,lx,ly,60*sc,'rgba(255,210,120,A)',0.8); c.fillStyle='#ffd27a'; c.fillRect(lx-4*sc,ly-6*sc,8*sc,12*sc); }
  function scene3(c,t,p){ sky(c,[[0,'#2b2a58'],[0.5,'#c76a6a'],[0.8,'#ffbf7a'],[1,'#ffe0a8']]); stars(c,40,9,0.5,t); glow(c,320,430,420,'rgba(255,200,120,A)',0.7);
    ridge(c,430,40,0.005,3,'#7b6a98',t*2); ridge(c,490,28,0.008,6,'#4c5a58',t*4); ridge(c,545,20,0.01,2,'#2f4a3c',t*6);
    house(c,300,590,300,150,'#a4744a','#6e3a2c',0,t); c.fillStyle='#6e3a2c'; c.fillRect(398,380,34,70); c.fillStyle='#3a2418'; c.fillRect(240,520,70,70); c.fillStyle='#ffd27a'; c.fillRect(350,520,60,44); glow(c,380,545,120,'rgba(255,200,110,A)',0.5);
    for(let i=0;i<6;i++){ const k=(t*0.12+i*0.2)%1; c.fillStyle='rgba(225,215,210,'+(0.5*(1-k))+')'; c.beginPath(); c.arc(415+Math.sin(t+i)*12+k*40,375-k*140,10+k*30,0,TAU); c.fill(); }
    ridge(c,606,14,0.012,5,'#223a2c',t*8); c.fillStyle='#223a2c'; c.fillRect(-60,620,W+120,260);
    figure(c,720,640,1.8,'#7a3b3b','#e6b98e','#d9d9d4',{sit:1,beard:1}); c.fillStyle='#4a2c1c'; c.fillRect(690,586,70,10); figure(c,840,640,1.15,'#3d5a8a','#eec3a0','#6a4a2a',{});
    const bx=780, by=540; glow(c,bx,by,150,'rgba(255,225,130,A)',0.7+0.15*Math.sin(t*3)); c.save(); c.translate(bx,by); c.rotate(-0.12); c.fillStyle='#f6d98a'; c.fillRect(-26,-14,52,34); c.fillStyle='#7a3b3b'; c.fillRect(-28,-16,4,38); c.strokeStyle='#b6893a'; c.lineWidth=1.5; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(-18,-6+i*7); c.lineTo(18,-6+i*7); c.stroke(); } c.restore();
    c.strokeStyle='#8a5a30'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(862,600); c.lineTo(900,540+Math.sin(t*2.5)*8); c.stroke(); c.fillStyle='#fdd'; c.globalAlpha=0; c.globalAlpha=1;
    for(let i=0;i<16;i++){ const k=(t*0.15+i*0.123)%1; c.fillStyle='rgba(255,220,130,'+(0.8*Math.sin(k*3.14))+')'; c.fillRect(520+rnd(i)*500+Math.sin(t+i)*14,640-k*300,3,3); } }
  function scene4(c,t,p){ sky(c,[[0,'#0a0f2a'],[0.55,'#2a2c5a'],[0.85,'#e69a6a'],[1,'#ffd08a']]); stars(c,90,4,0.9*(1-sm(p*1.4)*0.7),t); const dg=sm((p-0.35)*2.2); glow(c,640,470,620,'rgba(255,190,110,A)',0.25+dg*0.6);
    ridge(c,420,46,0.005,1.5,'#3a3a68',t*2); ridge(c,470,34,0.008,3.2,'#242a50',t*3); for(let i=0;i<9;i++){ const x=70+i*140; house(c,x,520+Math.sin(i)*8,44,28,'#1c2040','#12162e',0.8+0.2*Math.sin(t*2+i),t); }
    ridge(c,560,22,0.007,2,'#141a34',t*5); const kx=mix(560,500,sm(p)), sc=1.45; for(let i=0;i<8;i++){ const k=(t*0.05+i*0.11)%1; c.fillStyle='rgba(16,4,28,0.30)'; c.beginPath(); c.ellipse(1300-k*900-i*20,640+rnd(i)*50,320,50+rnd(i)*20,0,0,TAU); c.fill(); }
    c.fillStyle='#0e1226'; c.beginPath(); c.moveTo(-60,660); c.quadraticCurveTo(400,560,W+60,650); c.lineTo(W+60,H+240); c.lineTo(-60,H+240); c.fill();
    const rs=sm((p-0.45)*3); knight(c,kx,612,sc,'#07091a',{wind:8,t,raise:rs>0.4,sword:rs>0.4?'#07091a':null}); if(rs>0){ const gx=kx+38*sc,gy=612-286*sc; glow(c,gx+10,gy,260*rs,'rgba(255,235,170,A)',0.85); rays(c,gx+10,gy,t,'rgba(255,240,190,0.10)',10,700*rs); c.fillStyle='rgba(255,250,225,'+rs+')'; c.save(); c.translate(gx+8,gy+8); c.fillRect(-2,-60,4,120); c.fillRect(-26,-18,52,4); c.restore(); } }
  function scene5(c,t,p){ c.fillStyle='#05030a'; c.fillRect(-60,-60,W+120,H+300); const a=sm(p*2); glow(c,640,320,420,'rgba(242,193,78,A)',0.25*a); c.save(); c.globalAlpha=a; c.fillStyle='#f2c14e'; c.shadowColor='#f2c14e'; c.shadowBlur=34; c.fillRect(634,210,12,190); c.fillRect(580,256,120,12); c.restore(); stars(c,50,11,0.5,t); }
  // ════ V415: THE STORYBOOK. The pictures are a puppet show on the right-hand page of an old book, the words printed on the
  //  left. The book lies closed on a table, its cover swings open on a title page, and every picture after comes with a
  //  page turned (the picture just played lifts and folds over, its back carrying the next words). On a tall phone screen
  //  the book is read top to bottom instead: the picture above the spine, the words below. ════
  const COVER=3.6, TURN=1.05, TT=COVER+TOT;
  const DFONT=(()=>{ try{ return getComputedStyle(document.documentElement).getPropertyValue('--f-display').trim()||'Georgia,serif'; }catch(e){ return 'Georgia,serif'; } })(), BFONT='"Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif';
  let LY=null, grain=null, pgA=[], pgTitle=null, pgEnd=null, pgCover=null, pic=null, picOld=null, oldFor=-1;
  // where each picture looks: its middle, sliding with the action (the scenes were painted wide)
  const FOCUS=[()=>640,()=>640,p=>mix(400,760,sm(p)),p=>mix(330,640,sm(p*0.95)),()=>560,()=>560,()=>640];
  function mk(w,h){ const k=document.createElement('canvas'); k.width=Math.max(2,Math.round(w)); k.height=Math.max(2,Math.round(h)); return k; }
  function grainTex(){ const k=mk(256,256), g=k.getContext('2d'), d=g.createImageData(256,256); for(let i=0;i<d.data.length;i+=4){ const v=200+Math.random()*55; d.data[i]=v; d.data[i+1]=v*0.96; d.data[i+2]=v*0.86; d.data[i+3]=Math.random()<0.5?14:0; } g.putImageData(d,0,0);
    g.strokeStyle='rgba(120,90,50,.07)'; for(let i=0;i<70;i++){ g.lineWidth=0.6; g.beginPath(); const x=Math.random()*256, y=Math.random()*256, a=Math.random()*TAU; g.moveTo(x,y); g.quadraticCurveTo(x+Math.cos(a)*8,y+Math.sin(a)*8+3,x+Math.cos(a)*16,y+Math.sin(a)*16); g.stroke(); } return k; }
  // a sheet of the book's paper; gut = the edge that runs into the binding ('l','r','t','b')
  function paper(g,w,h,gut,tone){ g.fillStyle=tone||'#f3e6c4'; g.fillRect(0,0,w,h); if(grain){ g.save(); g.globalAlpha=1; g.fillStyle=g.createPattern(grain,'repeat'); g.fillRect(0,0,w,h); g.restore(); }
    const e=g.createRadialGradient(w/2,h/2,Math.min(w,h)*0.3,w/2,h/2,Math.max(w,h)*0.75); e.addColorStop(0,'rgba(160,110,50,0)'); e.addColorStop(1,'rgba(150,100,40,.22)'); g.fillStyle=e; g.fillRect(0,0,w,h);
    const L=Math.min(w,h)*0.16, gr=gut==='l'?g.createLinearGradient(0,0,L,0):gut==='r'?g.createLinearGradient(w,0,w-L,0):gut==='t'?g.createLinearGradient(0,0,0,L):g.createLinearGradient(0,h,0,h-L);
    gr.addColorStop(0,'rgba(70,40,15,.38)'); gr.addColorStop(0.35,'rgba(90,55,20,.12)'); gr.addColorStop(1,'rgba(90,55,20,0)'); g.fillStyle=gr; g.fillRect(0,0,w,h); }
  function ornament(g,x,y,w,col){ g.save(); g.strokeStyle=col; g.fillStyle=col; g.lineWidth=Math.max(1,w*0.012); g.beginPath(); g.moveTo(x-w/2,y); g.lineTo(x-w*0.08,y); g.moveTo(x+w*0.08,y); g.lineTo(x+w/2,y); g.stroke();
    g.beginPath(); g.moveTo(x,y-w*0.06); g.lineTo(x+w*0.05,y); g.lineTo(x,y+w*0.06); g.lineTo(x-w*0.05,y); g.closePath(); g.fill(); [-1,1].forEach(s=>{ g.beginPath(); g.arc(x+s*w*0.5,y,w*0.018,0,TAU); g.fill(); }); g.restore(); }
  // the words of a picture, set on its page: a great red-and-gold initial, then the text; the verse centred in italic
  function textPage(i){ const {pw,ph,pr,port}=LY, w=pw*pr, h=ph*pr, k=mk(w,h), g=k.getContext('2d'); paper(g,w,h,port?'t':'r'); const b=BEATS[i];
    const m=w*0.13, top=h*(port?0.12:0.14), cw=w-m*2; ornament(g,w/2,top-h*0.035,w*0.42,'rgba(140,40,30,.75)');
    const raw=b.t.replace(/<div class=ref>(.*?)<\/div>/,''), ref=(b.t.match(/<div class=ref>(.*?)<\/div>/)||[])[1]||'';
    const toks=[]; let gap=true; raw.split(/(<b>.*?<\/b>)/).forEach(s=>{ if(!s) return; const bd=/^<b>/.test(s); s.replace(/<\/?b>/g,'').split(/(\s+)/).forEach(wd=>{ if(!wd) return; if(/^\s+$/.test(wd)){ gap=true; return; } toks.push({w:wd,b:bd,glue:!gap&&toks.length>0}); gap=false; }); });   // a comma after a name keeps to it
    let fs=Math.min(h*(port?0.068:0.056),w*0.07); const fit=()=>{ const lines=[]; let line=[], lw=0, first=!b.verse; const capW=b.verse?0:fs*2.9;
        g.font=fs+'px '+BFONT; const sp=g.measureText(' ').width;
        for(const tk of toks){ if(/^\s+$/.test(tk.w)) continue; g.font=(tk.b?'bold ':'')+(b.verse?'italic ':'')+fs+'px '+BFONT; const ww=g.measureText(tk.w).width, avail=cw-(lines.length<2&&!b.verse?capW:0);
          if(line.length&&!tk.glue&&lw+sp+ww>avail){ lines.push(line); line=[]; lw=0; } line.push(Object.assign({ww},tk)); lw+=(line.length>1&&!tk.glue?sp:0)+ww; } if(line.length) lines.push(line); return {lines,sp}; };
    let L=fit(); while(L.lines.length*fs*1.5>h*0.66&&fs>8){ fs*=0.93; L=fit(); }
    let y=top+h*0.06+fs; if(b.verse) y=h*0.5-(L.lines.length*fs*1.55)/2+fs*0.7;
    if(!b.verse){ const cs=fs*2.6, cx0=m, cy0=y-fs*1.05; g.save(); g.fillStyle='#7e1f1a'; g.fillRect(cx0,cy0,cs,cs); g.strokeStyle='#c9a24a'; g.lineWidth=Math.max(1.5,fs*0.08); g.strokeRect(cx0+fs*0.12,cy0+fs*0.12,cs-fs*0.24,cs-fs*0.24);
      g.fillStyle='#f2d58a'; g.font=Math.round(cs*0.78)+'px '+DFONT; g.textAlign='center'; g.textBaseline='middle'; g.fillText(L.lines[0][0].w[0],cx0+cs/2,cy0+cs*0.54); g.restore(); L.lines[0][0]=Object.assign({},L.lines[0][0],{w:L.lines[0][0].w.slice(1)}); }
    g.textBaseline='alphabetic';
    L.lines.forEach((ln,li)=>{ let x=m+(!b.verse&&li<2?fs*2.9:0); if(b.verse){ let tw=0; ln.forEach((tk,j)=>{ g.font='italic '+fs+'px '+BFONT; tw+=g.measureText(tk.w).width+(j&&!tk.glue?L.sp:0); }); x=w/2-tw/2; }
      ln.forEach((tk,j)=>{ g.font=(tk.b?'bold ':'')+(b.verse?'italic ':'')+fs+'px '+BFONT; g.fillStyle=tk.b?'#8a2a1c':'#3a2614'; if(j&&!tk.glue) x+=L.sp; g.fillText(tk.w,x,y); x+=g.measureText(tk.w).width; }); y+=fs*(b.verse?1.55:1.5); });
    if(ref){ g.font='bold '+Math.round(fs*0.62)+'px '+BFONT; g.fillStyle='#8a2a1c'; g.textAlign='center'; g.fillText(ref.toUpperCase().split('').join(String.fromCharCode(8202)),w/2,y+fs*0.5); g.textAlign='left'; }
    if(b.verse) ornament(g,w/2,h*0.8,w*0.3,'rgba(140,40,30,.6)');
    g.font=Math.round(h*0.03)+'px '+BFONT; g.fillStyle='rgba(70,45,20,.65)'; g.textAlign='center'; g.fillText(String(2+i*2),w/2,h*0.955); return k; }
  function titlePage(){ const {pw,ph,pr,port}=LY, w=pw*pr, h=ph*pr, k=mk(w,h), g=k.getContext('2d'); paper(g,w,h,port?'b':'l'); g.textAlign='center';
    g.fillStyle='#7e1f1a'; g.font=Math.round(Math.min(h*0.085,w*0.1))+'px '+DFONT; g.fillText('The Kingdom’s',w/2,h*0.34); g.fillText('Last Knight',w/2,h*0.34+Math.min(h*0.1,w*0.115));
    ornament(g,w/2,h*0.53,w*0.5,'rgba(140,40,30,.8)'); g.fillStyle='#5a3a1a'; g.font='italic '+Math.round(Math.min(h*0.038,w*0.04))+'px '+BFONT; g.fillText('a tale told in the old way, with puppets,',w/2,h*0.62); g.fillText('for the one who would carry the light',w/2,h*0.62+Math.min(h*0.052,w*0.065));
    // the shield and cross, small, at the foot of the page
    const sx=w/2, sy=h*0.8, s=Math.min(w,h)*0.06; g.fillStyle='#3d5a8a'; g.beginPath(); g.moveTo(sx-s,sy-s); g.lineTo(sx+s,sy-s); g.lineTo(sx+s,sy); g.quadraticCurveTo(sx+s*0.9,sy+s*0.9,sx,sy+s*1.3); g.quadraticCurveTo(sx-s*0.9,sy+s*0.9,sx-s,sy); g.closePath(); g.fill(); g.strokeStyle='#c9a24a'; g.lineWidth=s*0.12; g.stroke(); g.fillStyle='#e8c25a'; g.fillRect(sx-s*0.12,sy-s*0.75,s*0.24,s*1.6); g.fillRect(sx-s*0.55,sy-s*0.35,s*1.1,s*0.24); return k; }
  function endPaper(){ const {pw,ph,pr,port}=LY, w=pw*pr, h=ph*pr, k=mk(w,h), g=k.getContext('2d'); g.fillStyle='#6a2a22'; g.fillRect(0,0,w,h);
    g.strokeStyle='rgba(232,194,90,.22)'; g.lineWidth=Math.max(1,w*0.004); const n=9, st=w/n; for(let y=-st;y<h+st;y+=st) for(let x=-st;x<w+st;x+=st){ g.beginPath(); g.arc(x+((y/st)%2?st/2:0),y,st*0.28,0,TAU); g.stroke(); g.beginPath(); g.moveTo(x,y-st*0.12); g.lineTo(x,y+st*0.12); g.moveTo(x-st*0.08,y-st*0.03); g.lineTo(x+st*0.08,y-st*0.03); g.stroke(); }
    const gr=port?g.createLinearGradient(0,h,0,h*0.8):g.createLinearGradient(w,0,w*0.84,0); gr.addColorStop(0,'rgba(0,0,0,.45)'); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.fillRect(0,0,w,h); return k; }
  function coverArt(){ const {pw,ph,pr}=LY, w=pw*pr, h=ph*pr, k=mk(w,h), g=k.getContext('2d'); const lg=g.createLinearGradient(0,0,w,h); lg.addColorStop(0,'#6e3a22'); lg.addColorStop(1,'#4a2414'); g.fillStyle=lg; g.fillRect(0,0,w,h);
    if(grain){ g.save(); g.globalAlpha=0.5; g.fillStyle=g.createPattern(grain,'repeat'); g.fillRect(0,0,w,h); g.restore(); }
    const b=Math.min(w,h)*0.06; g.strokeStyle='#c9a24a'; g.lineWidth=Math.max(2,b*0.12); g.strokeRect(b,b,w-b*2,h-b*2); g.lineWidth=Math.max(1,b*0.05); g.strokeRect(b*1.4,b*1.4,w-b*2.8,h-b*2.8);
    [[b,b],[w-b,b],[b,h-b],[w-b,h-b]].forEach(([x,y])=>{ g.fillStyle='#c9a24a'; g.beginPath(); g.arc(x,y,b*0.35,0,TAU); g.fill(); });
    g.textAlign='center'; g.fillStyle='#e8c25a'; g.shadowColor='rgba(0,0,0,.5)'; g.shadowOffsetY=2; g.shadowBlur=4; const fs=Math.min(h*0.085,w*0.105); g.font=Math.round(fs)+'px '+DFONT; g.fillText('The Kingdom’s',w/2,h*0.3); g.fillText('Last Knight',w/2,h*0.3+fs*1.15);
    g.shadowColor='transparent'; const sx=w/2, sy=h*0.63, s=Math.min(w,h)*0.13; g.fillStyle='#2e4470'; g.beginPath(); g.moveTo(sx-s,sy-s); g.lineTo(sx+s,sy-s); g.lineTo(sx+s,sy); g.quadraticCurveTo(sx+s*0.9,sy+s*0.9,sx,sy+s*1.3); g.quadraticCurveTo(sx-s*0.9,sy+s*0.9,sx-s,sy); g.closePath(); g.fill(); g.strokeStyle='#c9a24a'; g.lineWidth=s*0.1; g.stroke(); g.fillStyle='#e8c25a'; g.fillRect(sx-s*0.12,sy-s*0.75,s*0.24,s*1.6); g.fillRect(sx-s*0.55,sy-s*0.35,s*1.1,s*0.24);
    const sp=g.createLinearGradient(0,0,w*0.08,0); sp.addColorStop(0,'rgba(0,0,0,.45)'); sp.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=sp; g.fillRect(0,0,w*0.08,h); return k; }
  // the puppet show for picture i, t seconds in, painted into k (a page): a framed stage with the scene behind it
  function picPage(k,i,t,p){ const {pw,ph,pr,port}=LY, w=k.width, h=k.height, g=k.getContext('2d'); g.setTransform(1,0,0,1,0,0); paper(g,w,h,port?'b':'l');
    const mx=w*0.075, my=h*0.075, fx=mx, fy=my, fw=w-mx*2, fh=h-my*2-h*0.035; const sc=fh/720*(1.02+0.03*p); SHK=sc;
    g.save(); g.beginPath(); g.rect(fx,fy,fw,fh); g.clip(); g.translate(fx+fw/2,fy+fh/2); g.scale(sc,sc); g.translate(-FOCUS[i](p),-438); SC[i](g,t,p); g.restore();
    g.save(); g.globalAlpha=0.55; g.globalCompositeOperation='multiply'; g.fillStyle=g.createPattern(grain,'repeat'); g.fillRect(fx,fy,fw,fh); g.restore();
    const ig=g.createRadialGradient(fx+fw/2,fy+fh/2,Math.min(fw,fh)*0.35,fx+fw/2,fy+fh/2,Math.max(fw,fh)*0.72); ig.addColorStop(0,'rgba(40,20,5,0)'); ig.addColorStop(1,'rgba(40,20,5,.35)'); g.fillStyle=ig; g.fillRect(fx,fy,fw,fh);
    g.strokeStyle='#5a3a1a'; g.lineWidth=Math.max(1.5,w*0.005); g.strokeRect(fx,fy,fw,fh); g.strokeStyle='rgba(90,58,26,.5)'; g.lineWidth=Math.max(1,w*0.002); g.strokeRect(fx-w*0.012,fy-w*0.012,fw+w*0.024,fh+w*0.024);
    g.font=Math.round(h*0.03)+'px '+BFONT; g.fillStyle='rgba(70,45,20,.65)'; g.textAlign='center'; g.fillText(String(3+i*2),w/2,h*0.955); }
  // the book's place on the screen: two pages either side of the spine (or above and below it on a tall screen)
  function layout(){ if(!cv) return; const w=innerWidth, h=innerHeight, pr=Math.min(devicePixelRatio||1,1.5); cv.width=Math.round(w*pr); cv.height=Math.round(h*pr);
    const port=h>w*1.05; let pw,ph; if(port){ pw=Math.min(w*0.9,h*0.42*1.2); ph=pw/1.2; } else { ph=Math.min(h*0.8,w*0.43/0.9); pw=ph*0.9; }
    LY={port,pw,ph,pr,sx:w/2,sy:port?h*0.47:h*0.47}; if(!grain) grain=grainTex(); pgA=[]; pgTitle=titlePage(); pgEnd=endPaper(); pgCover=coverArt(); pic=mk(pw*pr,ph*pr); picOld=mk(pw*pr,ph*pr); oldFor=-1; }
  const pageA=i=>pgA[i]||(pgA[i]=textPage(i));
  // a page's rectangle in screen px: side 'A' (the words: left / below) or 'B' (the picture: right / above); dx,dy shift the whole book
  function rectOf(side,dx,dy){ const {port,pw,ph,pr,sx,sy}=LY; if(port) return side==='B'?[(sx-pw/2+dx)*pr,(sy-ph+dy)*pr]:[(sx-pw/2+dx)*pr,(sy+dy)*pr]; return side==='A'?[(sx-pw+dx)*pr,(sy-ph/2+dy)*pr]:[(sx+dx)*pr,(sy-ph/2+dy)*pr]; }
  // the turning leaf: th 0 → π, front (a 'B' page) lifting off and folding over the spine, back (an 'A' page) landing
  function leaf(c,front,back,th,dx,dy){ const {port,pw,ph,pr,sx,sy}=LY, W2=pw*pr, H2=ph*pr, cs=Math.cos(th), sn=Math.sin(th), ax=(sx+dx)*pr, ay=(sy+dy)*pr, k=0.1*sn;
    const img=cs>=0?front:back, a=Math.abs(cs); if(a<0.004) return; c.save();
    if(!port){ if(cs>=0){ c.setTransform(a,-k*H2/W2,0,1,ax,ay-H2/2); c.drawImage(img,0,0); } else { c.setTransform(a,k*H2/W2,0,1,ax,ay-H2/2); c.drawImage(img,-W2,0); } }
    else { if(cs>=0){ c.setTransform(1,0,-k*W2/H2,a,ax-W2/2,ay); c.drawImage(img,0,-H2); } else { c.setTransform(1,0,k*W2/H2,a,ax-W2/2,ay); c.drawImage(img,0,0); } }
    const sh=c.createLinearGradient(...(port?[0,cs>=0?-H2:H2,0,0]:[cs>=0?W2:-W2,0,0,0])); sh.addColorStop(0,'rgba(0,0,0,'+(0.05+0.25*sn)+')'); sh.addColorStop(1,'rgba(0,0,0,'+(0.25*sn)+')'); c.fillStyle=sh;
    if(!port) c.fillRect(cs>=0?0:-W2,0,W2,H2); else c.fillRect(0,cs>=0?-H2:0,W2,H2);
    c.restore(); }
  // the table, the book's boards and the edges of its pages
  function table(c,w,h){ const g=c.createRadialGradient(w*0.5,h*0.4,0,w*0.5,h*0.5,Math.max(w,h)*0.8); g.addColorStop(0,'#5a3a22'); g.addColorStop(0.6,'#3a2414'); g.addColorStop(1,'#140a05'); c.fillStyle=g; c.fillRect(0,0,w,h);
    c.strokeStyle='rgba(20,10,4,.25)'; c.lineWidth=Math.max(1,h*0.002); for(let i=0;i<14;i++){ const y=h*(i+0.5)/14; c.beginPath(); c.moveTo(0,y); for(let x=0;x<=w;x+=w/24) c.lineTo(x,y+Math.sin(x*0.004+i*1.7)*h*0.008); c.stroke(); } }
  function boards(c,open,dx,dy){ const {port,pw,ph,pr,sx,sy}=LY, m=Math.min(pw,ph)*0.025*pr, W2=pw*pr, H2=ph*pr, [bx,by]=rectOf('B',dx,dy), [ax,ay]=rectOf('A',dx,dy);
    c.save(); c.shadowColor='rgba(0,0,0,.55)'; c.shadowBlur=30*pr; c.shadowOffsetY=12*pr; c.fillStyle='#4a2414';
    const r=open?(port?[bx-m,by-m,W2+m*2,H2*2+m*2]:[ax-m,ay-m,W2*2+m*2,H2+m*2]):[bx-m*0.3,by-m*0.3,W2+m,H2+m]; c.fillRect(...r); c.restore();
    c.fillStyle='#e6d4ac'; const e=m*0.55; if(open){ if(port){ c.fillRect(bx-e,by-e,W2+e*2,H2*2+e*2); } else { c.fillRect(ax-e,ay-e*0.6,W2*2+e*2,H2+e*1.6); } } else c.fillRect(bx,by+e*0.2,W2+e,H2+e*0.6);
    c.strokeStyle='rgba(120,90,50,.35)'; c.lineWidth=1; for(let i=1;i<4;i++){ const o=e*i/4; if(open&&!port){ c.strokeRect(ax-o,ay-o*0.6,W2*2+o*2,H2+o*1.6); } } }
  function drawPage(c,img,side,dx,dy){ const [x,y]=rectOf(side,dx,dy); c.drawImage(img,x,y); }
  function frame(){ if(!up) return; raf=requestAnimationFrame(frame); pollPad(); let T=frz?offs:(performance.now()-t0)/1000+offs; if(skipTo>=0){ if(T<skipTo){ offs+=skipTo-T; T=skipTo; } skipTo=-1; }
    if(T>=TT){ finish(); return; }
    const c=cx, w=cv.width, h=cv.height; c.setTransform(1,0,0,1,0,0); table(c,w,h);
    if(T<COVER){ cur=-1; const op=sm((T-0.9)/1.5), sl=sm((T-0.7)/1.8), {port,pw,ph}=LY, dx=port?0:-(1-sl)*pw/2, dy=port?(1-sl)*ph/2:0;
      boards(c,op>=0.5,dx,dy); drawPage(c,pgTitle,'B',dx,dy); if(op>=0.5) drawPage(c,pgEnd,'A',dx,dy); if(op<1) leaf(c,pgCover,pgEnd,op*Math.PI,dx,dy); }
    else { let i=0, s=COVER; while(i<BEATS.length-1&&T>=s+BEATS[i].d){ s+=BEATS[i].d; i++; } const lt=T-s, b=BEATS[i], p=lt/b.d; cur=i;
      boards(c,true,0,0);
      picPage(pic,i,lt,p); const tr=lt<TURN?sm(lt/TURN):1;
      if(tr<1){ if(oldFor!==i){ oldFor=i; if(i===0) picOld.getContext('2d').drawImage(pgTitle,0,0); else picPage(picOld,i-1,BEATS[i-1].d,1); }
        drawPage(c,i===0?pgEnd:pageA(i-1),'A',0,0); drawPage(c,pic,'B',0,0); leaf(c,picOld,pageA(i),tr*Math.PI,0,0); }
      else { drawPage(c,pageA(i),'A',0,0); drawPage(c,pic,'B',0,0); } }
    // candlelight: warm in the middle, dark at the corners
    c.setTransform(1,0,0,1,0,0); const g=c.createRadialGradient(w/2,h*0.45,Math.min(w,h)*0.3,w/2,h/2,Math.max(w,h)*0.75); g.addColorStop(0,'rgba(255,190,110,0)'); g.addColorStop(1,'rgba(0,0,0,.6)'); c.fillStyle=g; c.fillRect(0,0,w,h);
    const fe=Math.max(0,1-(TT-T)/0.9); if(fe>0){ c.fillStyle='rgba(0,0,0,'+fe+')'; c.fillRect(0,0,w,h); } }
  const startOf=i=>{ let s=COVER; for(let j=0;j<i;j++) s+=BEATS[j].d; return s; };
  const SC=[scene0,scene1,scene2,sceneE,scene3,scene4,scene5];
  const CSS=`#intro{position:fixed;inset:0;z-index:9400;background:#140a05;overflow:hidden;cursor:pointer;user-select:none;-webkit-user-select:none;opacity:0;transition:opacity .6s}
#intro.on{opacity:1}#intro canvas{position:absolute;inset:0;width:100%;height:100%}
#intro .skip{position:absolute;right:2.2vw;top:calc(12px + env(safe-area-inset-top,0px));padding:8px 16px;border:1px solid rgba(255,233,192,.45);border-radius:20px;color:#ffe9c0;background:rgba(0,0,0,.35);font:13px/1 system-ui,sans-serif;letter-spacing:.08em}
#intro .hint{position:absolute;left:0;right:0;bottom:calc(2.2vh + env(safe-area-inset-bottom,0px));text-align:center;color:rgba(255,233,192,.55);font:12px/1 system-ui,sans-serif;letter-spacing:.1em}`;
  function pollPad(){ try{ const gp=navigator.getGamepads?[...navigator.getGamepads()].find(g=>g&&g.connected):null; if(!gp) return; const b=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed); const a=b(0)||b(9), x=b(1)||b(8); if(a&&!padPrev.a) next(); if(x&&!padPrev.x) finish(); padPrev={a,x}; }catch(e){} }
  function next(){ if(!up) return; if(cur>=BEATS.length-1){ finish(); return; } skipTo=startOf(cur+1); }   /* the next page (from the cover: the first) */
  function key(e){ if(!up) return; const k=e.key; if(k==='Escape'){ e.preventDefault(); e.stopImmediatePropagation(); finish(); } else if(k==='Enter'||k===' '||k==='ArrowRight'||k==='j'||k==='z'){ e.preventDefault(); e.stopImmediatePropagation(); next(); } else e.stopImmediatePropagation(); }
  function finish(){ if(!up||fin) return; fin=true; el.classList.remove('on'); setTimeout(()=>{ up=false; window.INTRO_UP=false; cancelAnimationFrame(raf); removeEventListener('keydown',key,true); removeEventListener('resize',layout); if(el&&el.parentNode) el.parentNode.removeChild(el); el=null; const f=doneCb; doneCb=null; if(f) try{ f(); }catch(e){ console.error(e); } },620); }
  function play(done,o){ if(up||/[?&]nointro/.test(location.search)||window.NO_INTRO){ if(done) done(); return false; } doneCb=done||null; fin=false; cur=-1; skipTo=-1; offs=(o&&o.at)||0; frz=!!(o&&o.freeze); padPrev={};
    if(!document.getElementById('introCss')){ const st=document.createElement('style'); st.id='introCss'; st.textContent=CSS; document.head.appendChild(st); }
    el=document.createElement('div'); el.id='intro'; el.innerHTML='<canvas></canvas><div class="skip">Skip ▸</div><div class="hint">Click or Ⓐ to turn the page · Esc or Ⓑ to skip</div>'; document.body.appendChild(el);
    cv=el.querySelector('canvas'); cx=cv.getContext('2d'); layout(); addEventListener('resize',layout); addEventListener('keydown',key,true);
    el.addEventListener('click',e=>{ if(e.target.classList.contains('skip')) finish(); else next(); }); up=true; played=true; window.INTRO_UP=true; t0=performance.now(); requestAnimationFrame(()=>el&&el.classList.add('on')); raf=requestAnimationFrame(frame); return true; }
  return {play,get up(){ return up; },get played(){ return played; },BEATS,total:TT,_finish:finish};
})();
