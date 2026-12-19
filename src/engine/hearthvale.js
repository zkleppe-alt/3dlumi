// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  HEARTHVALE (V374) — the valley village, given its hillsides (in the manner of a river village in a wooded vale):
//   • the land: the valley sides raised — a long hillside east of the stream, green downs west above the lake
//     (HEARTHVALE.shape, called from the world's land-builder; the ground is held only where something is built or wet)
//   • up the hills, log-and-shingle houses on stone terraces, deep porches on timber stilts, plank stairs down to the
//     grass, two-storey houses with a balcony over the porch and an outside stair; a barn with a hay loft up a ladder
//   • down in the valley the old cottages keep their looks, each given a porch with a bench and a lantern
//   • a sawmill on the stream (its wheel drives the saw; logs go through by day), plank footbridges, log steps up the hill
//   • a timber palisade and gate on the east road with a walk along it, a watchtower beside it (a ladder, a lookout)
//   • gardens, woodpiles, washing on the line, hens, pigs, goats on the hill, a dog about the lanes
//   • folk on their porches by day (indoors at night), lanterns and windows lit after dark, smoke from the chimneys
//   HEARTHVALE.attach(world,WD) · HEARTHVALE.decor(d) (decor under the new work gives way) · HEARTHVALE.shape(o)
//   Walking via ROOFWALK (save key atHv).
// ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const HEARTHVALE=(function(){
  const sm=u=>{ u=Math.max(0,Math.min(1,u)); return u*u*(3-2*u); };
  // ── the land the valley sides rise to (tile units): east of the stream a long hillside, west the downs above the lake ──
  const lift=(x,y)=>{ let a=0;
    if(y>=56&&y<=130&&x>=118&&x<=168) a+=8.5*sm((x-119)/24)*sm((166-x)/12)*sm((y-56)/12)*sm((130-y)/6);
    if(x<=68&&x>=36&&y>=58&&y<=100) a+=5.0*sm((66-x)/14)*sm((y-58)/8)*sm((100-y)/8);
    return a; };
  const OPEN=new Set([0,1,2,4,7,16,19,33]);
  let CLEAR=[], PADS=[], PADH={};
  function shape(o){ const {U,GR,R1,T}=o, X0=34,X1=170,Y0=52,Y1=132, w=X1-X0+1, h=Y1-Y0+1, FD=new Float32Array(w*h);
    for(let y=0;y<h;y++) for(let x=0;x<w;x++) FD[y*w+x]=OPEN.has(T(x+X0,y+Y0))&&OPEN.has(T(x+X0-1,y+Y0))&&OPEN.has(T(x+X0,y+Y0-1))&&OPEN.has(T(x+X0-1,y+Y0-1))?1e9:0;
    for(let k=0;k<2;k++){ for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const q=y*w+x; if(x) FD[q]=Math.min(FD[q],FD[q-1]+1); if(y) FD[q]=Math.min(FD[q],FD[q-w]+1); if(x&&y) FD[q]=Math.min(FD[q],FD[q-w-1]+1.4); if(y&&x<w-1) FD[q]=Math.min(FD[q],FD[q-w+1]+1.4); }
      for(let y=h-1;y>=0;y--) for(let x=w-1;x>=0;x--){ const q=y*w+x; if(x<w-1) FD[q]=Math.min(FD[q],FD[q+1]+1); if(y<h-1) FD[q]=Math.min(FD[q],FD[q+w]+1); if(x<w-1&&y<h-1) FD[q]=Math.min(FD[q],FD[q+w+1]+1.4); if(y<h-1&&x) FD[q]=Math.min(FD[q],FD[q+w-1]+1.4); } }
    for(let y=Y0;y<=Y1;y++) for(let x=X0;x<=X1;x++){ const a=lift(x,y); if(a<=0) continue; const fd=FD[(y-Y0)*w+(x-X0)]; if(fd<=0) continue;
      const n=0.35*Math.sin(x*0.37+y*0.11)*Math.cos(y*0.29-x*0.07); U[y*R1+x]+=(a+n*a/6)*sm((fd-0.5)/2.5); }
    // the house pads: each house is let into the hill on a level — cut at the back, built up at the front (its stone terrace
    //  and the stilts under its porch take the rest); the pads hold, and the hill above is eased down to them at a walk
    const FIX=new Uint8Array(w*h); PADH={};
    /* V414: a pad never takes the road — the Hilltop Lodge's had held the Trade Road's south lane up at the lodge's own floor,
       a step of three paces' height off the road beside it */
    const ROADT=(x,y)=>{ for(const [a,b] of [[0,0],[-1,0],[0,-1],[-1,-1]]){ const t=T(x+a,y+b); if(t===2||t===12) return true; } return false; };
    PADS.forEach(pd=>{ const [x0,y0,x1,y1]=pd.r; let mn=1e9, mx=-1e9; for(let y=Math.floor(y0);y<=Math.ceil(y1);y++) for(let x=Math.floor(x0);x<=Math.ceil(x1);x++){ const u=U[y*R1+x]; mn=Math.min(mn,u); mx=Math.max(mx,u); }
      let h0=mn+(mx-mn)*pd.k; if(pd.front){ const fx=Math.round(pd.front[0]), fy=Math.round(pd.front[1]); h0=Math.max(h0,U[fy*R1+fx]-0.1); } PADH[pd.id]=h0; for(let y=Math.floor(y0);y<=Math.ceil(y1);y++) for(let x=Math.floor(x0);x<=Math.ceil(x1);x++){ if(ROADT(x,y)) continue; U[y*R1+x]=h0; FIX[(y-Y0)*w+(x-X0)]=1; } });
    // right behind a pad the bank may be steep (a cut, its foot hidden by the house), so a cut doesn't carry up the whole hill
    const PDst=new Float32Array(w*h); for(let q=0;q<w*h;q++) PDst[q]=FIX[q]?0:1e9;
    for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const q=y*w+x; if(x) PDst[q]=Math.min(PDst[q],PDst[q-1]+1); if(y) PDst[q]=Math.min(PDst[q],PDst[q-w]+1); }
    for(let y=h-1;y>=0;y--) for(let x=w-1;x>=0;x--){ const q=y*w+x; if(x<w-1) PDst[q]=Math.min(PDst[q],PDst[q+1]+1); if(y<h-1) PDst[q]=Math.min(PDst[q],PDst[q+w]+1); }
    /* V414: a road through the hill quarter climbs at a walk, even passing a house's cut (it had made a step of 1.6 on the
       Trade Road east of the gate, that a tester tripped on) */
    const GG=(x,y,v)=>ROADT(x,y)?0.4:PDst[(y-Y0)*w+(x-X0)]<=1.5?1.3:Math.max(GR[v],0.52);
    for(let pass=0;pass<2;pass++){
      for(let y=Y0;y<=Y1;y++) for(let x=X0;x<=X1;x++){ if(FIX[(y-Y0)*w+(x-X0)]) continue; const v=y*R1+x, G=GG(x,y,v); U[v]=Math.min(U[v],U[v-1]+G,U[v-R1]+G,U[v-R1-1]+G*1.41,U[v-R1+1]+G*1.41); }
      for(let y=Y1;y>=Y0;y--) for(let x=X1;x>=X0;x--){ if(FIX[(y-Y0)*w+(x-X0)]) continue; const v=y*R1+x, G=GG(x,y,v); U[v]=Math.min(U[v],U[v+1]+G,U[v+R1]+G,U[v+R1+1]+G*1.41,U[v+R1-1]+G*1.41); } }
   
    /* V414: and where the hill's foot was cut lower than the road's top end, the road is built up to meet it — an even ramp,
       not a step (the road's own tiles only, and not beside a house, whose pad holds the road at its door) */
    for(let pass=0;pass<3;pass++){
      for(let y=Y0;y<=Y1;y++) for(let x=X0;x<=X1;x++){ if(PDst[(y-Y0)*w+(x-X0)]<=3||!ROADT(x,y)) continue; const v=y*R1+x; U[v]=Math.max(U[v],U[v-1]-0.4,U[v-R1]-0.4); }
      for(let y=Y1;y>=Y0;y--) for(let x=X1;x>=X0;x--){ if(PDst[(y-Y0)*w+(x-X0)]<=3||!ROADT(x,y)) continue; const v=y*R1+x; U[v]=Math.max(U[v],U[v+1]-0.4,U[v+R1]-0.4); } }
    CLEAR.forEach(([x0,y0,x1,y1])=>{ for(let y=Math.floor(y0);y<=Math.ceil(y1);y++) for(let x=Math.floor(x0);x<=Math.ceil(x1);x++) o.clear&&o.clear(x,y); }); }

  // ═══ the plan (static: the decor and the trees under it give way before the world is drawn) ═══
  const PD=1.7;   // porch depth
  const LANE=2.4;   // V379: a balcony house's side lane: wide enough to walk past its outside stair to the foot of it at the back
  // the log houses: centre, front width w, depth d, which way the front looks, storeys, balcony
  const HOUSES=[
    {id:'saw', x:127.4,z:98.8,stair:'front',k:0.05, w:4.2,d:4.6,face:'W',st:1,name:'The Sawyer’s House',home:'Gideon the sawyer'},
    {id:'cooper',x:138.6,z:107.2,w:4.4,d:5.0,face:'W',st:1,name:'The Cooper’s House',home:'the cooper'},
    {id:'lodge',x:143.0,z:98.8, w:4.6,d:5.0,face:'W',st:2,bal:1,name:'Hilltop Lodge',home:'Old Silas'},
    {id:'goat', x:147.0,z:82.2,w:4.4,d:4.8,face:'S',st:1,name:'Hannah’s House',home:'Hannah the goatherd'},
    {id:'high', x:143.8,z:112.9,stair:'front',w:4.8,d:5.2,face:'W',st:2,bal:1,name:'The High House',home:'the Ashby family'},
    {id:'trap', x:131.6,z:87.6, w:4.4,d:4.6,face:'S',st:1,name:'The Trapper’s House',home:'Jonas the trapper'},
    {id:'watch',x:138.9,z:86.8, w:4.8,d:5.2,face:'S',st:2,bal:1,name:'The Watchman’s House',home:'Caleb the watchman'},
    {id:'down1',x:55.4, z:72.4, w:4.4,d:4.8,face:'E',st:1,name:'The Down House',home:'Phoebe the dairywoman'},
    {id:'down2',x:53.4, z:84.2, w:4.6,d:5.0,face:'E',st:2,bal:1,name:'The Lake House',home:'the Ferrier family'}];
  const ROT={S:0,W:-Math.PI/2,E:Math.PI/2,N:Math.PI};
  const toW=(o,lx,lz)=>{ const f=o.face; return f==='S'?[o.x+lx,o.z+lz]:f==='W'?[o.x-lz,o.z+lx]:f==='E'?[o.x+lz,o.z-lx]:[o.x-lx,o.z-lz]; };
  const rectW=(o,a,b,c,d)=>{ const p=toW(o,a,b), q=toW(o,c,d); return [Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]; };
  // the terrace: the house, its porch, a margin; a balcony house has a lane up its +x side for the outside stair
  const plat=o=>[-o.w/2-0.5,-o.d/2-0.5,o.w/2+0.5+(o.bal?LANE:0),o.d/2+PD];
  const BARN={x:152.0,z:113.6,w:6.0,d:7.0,face:'W'};
  const MILL={x0:119.2,z0:102.8,x1:125.4,z1:108.2};   // the sawmill's deck, out over the east bank
  const TOWER={x:148.6,z:89.4};
  const PAL={x:151.8,z0:86.0,z1:101.6,g0:93.2,g1:96.8};   // the palisade line, and the gate in it on the road
  const BRIDGES=[[[114.9,109.6],[120.6,109.6]],[[120.4,72.6],[126.2,72.6]]];
  const RECTS=[];
  HOUSES.forEach(o=>{ const p=plat(o), r=rectW(o,p[0],p[1],p[2],p[3]); RECTS.push(r); RECTS.push(rectW(o,-1.0,o.d/2+PD,1.0,o.d/2+PD+4)); RECTS.push(rectW(o,-o.w/2-5,o.d/2+PD-1.1,-o.w/2,o.d/2+PD)); });
  RECTS.push(rectW(BARN,-BARN.w/2-0.6,-BARN.d/2-0.6,BARN.w/2+0.6,BARN.d/2+1.4)); RECTS.push([MILL.x0-0.3,MILL.z0-0.6,MILL.x1+1.5,MILL.z1+3.2]);
  RECTS.push([TOWER.x-1.8,TOWER.z-1.8,TOWER.x+1.8,TOWER.z+1.8]); RECTS.push([PAL.x-1.6,PAL.z0-3.2,PAL.x+0.8,PAL.z1+3.2]);
  BRIDGES.forEach(([a,b])=>RECTS.push([Math.min(a[0],b[0])-0.4,a[1]-1.0,Math.max(a[0],b[0])+0.4,a[1]+1.0]));
  CLEAR=RECTS.map(r=>[r[0]-1,r[1]-1,r[2]+1,r[3]+1]);
  HOUSES.forEach(o=>{ PADS.push({id:o.id,k:o.k!==undefined?o.k:0.42,r:rectW(o,-o.w/2-0.6,-o.d/2-0.6,o.w/2+0.6+(o.bal?LANE:0),o.d/2+0.5),front:toW(o,0,o.d/2+PD+0.4)}); });
  PADS.push({id:'barn',k:0.42,r:rectW(BARN,-BARN.w/2-0.5,-BARN.d/2-0.5,BARN.w/2+0.5,BARN.d/2+1.2)});
  PADS.push({id:'mill',k:0.15,r:[MILL.x0+1.2,MILL.z0+0.2,MILL.x1+0.6,MILL.z1+0.4]});
  const inRects=(x,y)=>RECTS.some(r=>x>=r[0]-0.6&&x<=r[2]+0.6&&y>=r[1]-0.6&&y<=r[3]+0.6);
  // the valley cottages' porches: from the data (which side each door looks)
  const PORCH_IDS=['tobias','home1','home2','hv_home1','hv_home2','hv_home3','hv_home4','hv_home5','hv_home6','hv_home7','hv_home8'];
  function porchPlan(b){ const F=b.face, dir=F?F.dir:'S';
    const c=dir==='S'?[b.door.x+0.5,b.y+b.h]:dir==='N'?[F.tx+0.5,b.y]:dir==='E'?[b.x+b.w,F.ty+0.5]:[b.x,F.ty+0.5];
    const n=dir==='S'?[0,1]:dir==='N'?[0,-1]:dir==='E'?[1,0]:[-1,0], len=dir==='S'||dir==='N'?b.w:b.h, wide=Math.min(3.0,len-0.5);
    const along=[-n[1],n[0]], lo=(dir==='S'||dir==='N'?b.x:b.y)+0.25, hi=(dir==='S'||dir==='N'?b.x+b.w:b.y+b.h)-0.25, c0=dir==='S'||dir==='N'?c[0]:c[1];
    const mid=Math.max(lo+wide/2,Math.min(hi-wide/2,c0)), cx=dir==='S'||dir==='N'?mid:c[0], cz=dir==='S'||dir==='N'?c[1]:mid;
    return {b,dir,n,along,cx,cz,wide,door:c,dp:1.6}; }
  const PORCHES=(typeof WORLD_DATA!=='undefined'?WORLD_DATA.buildings:[]).filter(b=>PORCH_IDS.indexOf(b.id)>=0).map(porchPlan);
  PORCHES.forEach(p=>{ const x0=p.cx+p.n[0]*0.0-Math.abs(p.along[0])*p.wide/2, x1=p.cx+p.n[0]*p.dp+Math.abs(p.along[0])*p.wide/2, z0=p.cz-Math.abs(p.along[1])*p.wide/2, z1=p.cz+p.n[1]*p.dp+Math.abs(p.along[1])*p.wide/2;
    p.rect=[Math.min(x0,x1),Math.min(z0,z1),Math.max(x0,x1),Math.max(z0,z1)]; });
  const inPorch=(x,y)=>PORCHES.some(p=>{ const r=p.rect; return x+0.5>=r[0]-0.2&&x+0.5<=r[2]+0.2&&y+0.5>=r[1]-0.2&&y+0.5<=r[3]+0.2; });
  function decor(d){ if(!d||d.x<34||d.x>170||d.y<52||d.y>132) return null; if(inRects(d.x+0.5,d.y+0.5)||inPorch(d.x,d.y)) return ()=>{}; return null; }

  // ═══ the colours ═══
  const C={log:[0x8a5e3a,0x7a5232,0x94683e,0x6e4a2c],logEnd:0xc8a070,core:0x4a3420,shingle:[0x5e4a3a,0x524034,0x6a5646],ridge:0x3e3028,
    stone:[0xa8a298,0xb0aa9e,0xbab4a8,0x8e887e],cap:0xc4beb0,plank:[0x9a7650,0x8a6a44,0xa48056,0x7e6040],wood:0x7a5a3a,woodD:0x4e3826,woodL:0xa88a5e,
    iron:0x2e3034,door:0x5a3a22,win:0x23242c,hay:0xd8b860,leaf:[0x5a9a4a,0x4a8a3e,0x6aaa52,0x7ab85a],earth:0x6a4a30,
    cloth:[0xe8dcc0,0xb84a3a,0x4a6a9a,0xd8c070,0xf0ece0],red:0xa8402e,flower:[0xe8c040,0xd86a8a,0xe8e8f0,0x9a6ad8]};
  const S_=c=>softMat(c);
  const LIT=new THREE.MeshBasicMaterial({color:0xffcf78}), DARK=new THREE.MeshLambertMaterial({color:C.win});

  // ═══ V379: INSIDE THE LOG HOUSES (and under the sawmill's deck). Grid rooms (rooms.js): a hall with the hearth, a bed, the
  //  owner's trade about them; the two-storey houses an upstairs too (by the stair inside, or in off the balcony); one thing in
  //  each worth a look — a gift left out for the knight, or a word to keep (the journal) ═══
  const RM={W:5,'.':12,r:13,T:40,c:41,B:42,b:43,S:44,F:45,K:46,C:47,R:48,P:49,D:50,w:51,U:10,d:11,X:66,x:59,o:9};
  const grid=rows=>rows.map(r=>r.split('').map(ch=>RM[ch]));
  const PLANS={
    saw:{floors:[["WWwWFWwWWWW","WBD....SKKW","Wb.......KW","W..rcTcr..W","WX.r....R.W","WR......PxW","WWWWWoWWWWW"]],
      npcs:[{floor:0,x:6,y:2,name:'Martha',look:'peasantF',lines:['Gideon’s at the saw — you’ll hear him before you see him. Sit, sit. There’s bread.','He carves a dove for every child born in the vale. There’s one on the shelf he’s not given away yet.','Mind the sawdust. It gets everywhere. In the bread, some days!']}],
      find:{f:0,x:7,y:1,kind:'dove',who:'A whittled dove',lines:['A little dove, whittled out of pale birch, every feather cut. A tag on its foot: “for the next one born.”','“And Jesus… saw the Spirit of God descending like a dove.” — Matthew 3:16'],journal:'In the Sawyer’s House in Hearthvale, a whittled dove on the shelf: Gideon carves one for every child born in the vale. “The Spirit of God descending like a dove.” (Matthew 3:16)'}},
    cooper:{floors:[["WWwWFWwWWWW","WBD...SRRRW","Wb.......RW","W...cTc...W","WR.......KW","WRR..P.xxKW","WWWWWoWWWWW"]],
      npcs:[{floor:0,x:7,y:4,name:'Eli the cooper',look:'peasant',lines:['Staves, hoops and patience — that’s a barrel. Rush any one of the three and it leaks.','Every hoop I set, I say a word for the one who’ll fill it. Wine for a wedding, salt pork for the winter, rainwater for a widow.']}],
      find:{f:0,x:8,y:3,kind:'stave',who:'A stave on the bench',lines:['A barrel-stave with words burned into it, ready for a wedding cask: “A threefold cord is not quickly broken.” — Ecclesiastes 4:12'],journal:'Eli the cooper of Hearthvale burns a verse into the casks he makes for weddings: “A threefold cord is not quickly broken.” (Ecclesiastes 4:12) — a man, a woman, and the Lord.'}},
    lodge:{floors:[["WWwWFWwWWWW","WS.......UW","W.........W","WC.cTc.rr.W","W.....rr..W","WRP.....P.W","WWWWWoWWWWW"],["WWwWWwWWW","WBD....dW","Wb..rr..W","W...rr.SW","WX.....PW","WWWWWoWWW"]],
      npcs:[{floor:0,x:6,y:2,name:'Dinah',look:'peasantF',lines:['Father Silas built every wall of this lodge himself. He’ll tell you so, more than once.','Go on up if you like — the view from the balcony is the best in the vale.']}],
      find:{f:1,x:6,y:3,kind:'book',who:'Old Silas’s Bible',lines:['A Bible worn soft as cloth, open on the bed-shelf. A pressed harebell marks Psalm 90:','“Let the beauty of the Lord our God be upon us: and establish thou the work of our hands upon us.”'],journal:'In Hilltop Lodge, Old Silas’s Bible, a harebell pressed at Psalm 90:17: “establish thou the work of our hands.” He built the lodge log by log and prayed over every one.'}},
    goat:{floors:[["WWwWFWwWWWW","WBDBD...SPW","Wb.b......W","W..cTc..R.W","WX.......xW","WR..P...RRW","WWWWWoWWWWW"]],
      npcs:[{floor:0,x:6,y:4,name:'Little Tom',look:'child',lines:['Hannah says I’m not to let the kid goats in the house. That one’s not a kid goat, it’s a visitor.','There’s cheese in the basket for you! Hannah said if a knight came by.']}],
      find:{f:0,x:2,y:3,kind:'basket',who:'A basket by the hearth',give:'potion',lines:['A basket with a cloth over it and a note: “For the knight, if he comes by — goat’s-milk cheese and a flask of honey-milk. God keep you. — Hannah.”','(You take the flask: a healing draught.)'],journal:'Hannah the goatherd left a basket out for me in her house up the hill at Hearthvale: cheese and a flask of honey-milk. “Given to hospitality.” (Romans 12:13)'}},
    high:{floors:[["WWwWFWwWWWW","WSS......UW","W.........W","W.cTTc....W","W..cc...rrW","WRP....C..W","WWWWWoWWWWW"],["WWwWWwWWW","WBDBD..dW","Wb.b....W","W...rr..W","WXX..P.SW","WWWWWoWWW"]],
      npcs:[{floor:0,x:7,y:2,name:'Mother Ashby',look:'peasantF',lines:['Six of us under this roof and the hens besides. It’s never quiet and I wouldn’t have it any other way.','The twins are upstairs, supposed to be napping. They are not napping.'] },{floor:1,x:5,y:2,name:'The Ashby twins',look:'child',lines:['We drew you! On the slate! Don’t look yet. All right, look.','Mama says Jesus let the children come to Him and didn’t send them off. So you can’t send us off either.']}],
      find:{f:1,x:6,y:4,kind:'slate',who:'The twins’ slate',lines:['A slate covered in chalk: a knight on a very tall horse, a sun with a face, and underneath, in careful letters:','“Suffer the little children to come unto me, and forbid them not.” — Mark 10:14'],journal:'The Ashby twins at the High House in Hearthvale drew me on their slate, under the words “Suffer the little children to come unto me.” (Mark 10:14) The horse was very tall.'}},
    trap:{floors:[["WWwWFWwWWWW","WBD..rr.S.W","Wb...rr...W","W..cTc..R.W","WX......xxW","WR.P....x.W","WWWWWoWWWWW"]],
      npcs:[{floor:0,x:7,y:2,name:'Leah',look:'peasantF',lines:['Jonas sets his lines in the high wood and walks them every dawn. I mend what he wears out — which is everything.','He left something on the chest for you. He said you’d know what to do with it.']}],
      find:{f:0,x:2,y:4,kind:'pouch',who:'A pouch on the chest',give:'gold',lines:['A leather pouch, a note tied to it in Jonas’s big hand: “Bounty for the wolf that took the Ashbys’ lambs. I don’t want money for keeping the hill safe. Give it to someone who needs it more — or use it on the road.”','(You take the pouch: 20 gold.)'],journal:'Jonas the trapper of Hearthvale wouldn’t keep the bounty for the wolf he killed — he left it for me to give to someone who needs it more.'}},
    watch:{floors:[["WWwWFWwWWWW","WS.......UW","W..rrr....W","W.cTc..C..W","W.........W","WRP....X.PW","WWWWWoWWWWW"],["WWwWWwWWW","WBD....dW","Wb......W","WS.cT...W","WX...P..W","WWWWWoWWW"]],
      npcs:[{floor:0,x:6,y:4,name:'Judith',look:'elder',lines:['My Caleb keeps the tower, and I keep Caleb fed. Somebody has to watch the watchman.','His logbook’s upstairs on the desk. He writes in it every night, even when nothing happens.']}],
      find:{f:1,x:5,y:3,kind:'log',who:'Caleb’s watch-book',lines:['A logbook, every night entered in a careful hand: “Clear. Wind from the west. Nothing on the road.” Night after night. On the first page:','“Watchman, what of the night? The watchman said, The morning cometh.” — Isaiah 21:11-12'],journal:'Caleb the watchman of Hearthvale keeps a log of every night from his tower: “Watchman, what of the night? … The morning cometh.” (Isaiah 21:11-12)'}},
    down1:{floors:[["WWwWFWwWWWW","WBD....KKKW","Wb........W","W..cTc..R.W","WRR.......W","WRP..X..RRW","WWWWWoWWWWW"]],
      npcs:[{floor:0,x:7,y:2,name:'Phoebe the dairywoman',look:'peasantF',lines:['Churning since dawn. Butter won’t come if you hurry it — like most good things.','Take a crock with you — there, by the door. I always make too much.']}],
      find:{f:0,x:5,y:4,kind:'crock',who:'A butter crock',give:'potion',lines:['A crock of new butter wrapped in a cloth, and beside it a stoppered flask: “For whoever’s on the road. — P.”','(You take the flask: a healing draught.)'],journal:'Phoebe the dairywoman on the Hearthvale downs always makes too much butter, so there’s always some for whoever’s on the road.'}},
    down2:{floors:[["WWwWFWwWWWW","WSS......UW","W.........W","W..cTTc...W","W.rr...C..W","WP.....RX.W","WWWWWoWWWWW"],["WWwWWwWWW","WBD.BD.dW","Wb..b...W","W..rr...W","WX...PS.W","WWWWWoWWW"]],
      npcs:[{floor:0,x:5,y:2,name:'Master Ferrier',look:'peasant',lines:['We keep the lake ferry-rope and the boats. The water’s been kind to us, mostly.','Our eldest went to sea, off past Saltmere. His letters come twice a year. My wife reads them till the ink wears off.']}],
      find:{f:1,x:3,y:4,kind:'boat',who:'A model boat and a letter',lines:['A little carved boat on the chest, and a letter folded under it, from the Ferriers’ son at sea:','“They that go down to the sea in ships… they cry unto the Lord in their trouble, and he bringeth them out of their distresses. He maketh the storm a calm.” — Psalm 107'],journal:'The Ferriers’ son writes home from the sea to the Lake House at Hearthvale. He copied out Psalm 107 for them: “He maketh the storm a calm.”'}},
    mill:{name:'Under the Sawmill',floors:[["WWwWWWWwWWW","WxxK...KKxW","Wx.......xW","W...R.R...W","WR........W","WRR..P..xxW","WWWWWoWWWWW"]],
      npcs:[{floor:0,x:3,y:4,name:'Asher the mill-boy',look:'child',lines:['I grease the gears. Mister Gideon says a squeak is the mill asking for help.','The wheel turns the shaft, the shaft turns the cogs, the cogs push the saw up and down. All from the stream! Isn’t it wonderful?']}],
      find:{f:0,x:8,y:3,kind:'file',who:'A saw-file on the bench',lines:['A saw-file worn to a sliver, G. cut in its handle, hung on its own nail. Under the nail, carved in the beam:','“Whatsoever thy hand findeth to do, do it with thy might.” — Ecclesiastes 9:10'],journal:'Under Hearthvale’s sawmill, Gideon’s worn-out saw-file hangs on its own nail under the words: “Whatsoever thy hand findeth to do, do it with thy might.” (Ecclesiastes 9:10)'}}};
  function findProp(par,kind,x,z){ const g=group(x,0,z,par), M=c=>softMat(c);
    const top=y=>{ B(0.5,0.42,0.4,M(0x7a5a3a),0,0,0,g); return 0.42; };   // a little stand or stool to set it on
    if(kind==='dove'){ const y=top(); Sp(0.08,M(0xf2eee4),0,y+0.08,0,g,6,5).scale.set(1,0.8,1.5); Sp(0.05,M(0xf2eee4),0,y+0.16,0.09,g,6,5); B(0.18,0.02,0.08,M(0xe8e2d4),0,y+0.1,-0.02,g); }
    else if(kind==='stave'){ const y=top(); const s=B(0.14,0.03,0.7,M(0xb08a5a),0,y,0,g); s.rotation.y=0.3; }
    else if(kind==='book'||kind==='log'){ const y=top(); B(0.34,0.06,0.26,M(kind==='book'?0x5a2a1a:0x3a4a6a),0,y,0,g); B(0.3,0.02,0.24,M(0xf4eedc),0,y+0.06,0,g); }
    else if(kind==='basket'){ Cy(0.2,0.16,0.24,10,M(0xb8904a),0,0,0,g); B(0.36,0.03,0.36,M(0xe8e0d0),0,0.24,0,g); Cy(0.04,0.04,0.14,6,M(0xd8c0a0),0.08,0.26,0,g); }
    else if(kind==='slate'){ const y=top(); B(0.44,0.03,0.32,M(0x2a2e34),0,y,0,g); B(0.44,0.035,0.02,M(0x8a6a44),0,y,0.16,g); }
    else if(kind==='pouch'){ Sp(0.1,M(0x7a4a2a),0,0.1,0,g,7,5); }
    else if(kind==='crock'){ Cy(0.14,0.16,0.26,10,M(0xc8b49a),0,0,0,g); Cy(0.04,0.04,0.18,6,M(0xd8c8a0),0.22,0,0,g); }
    else if(kind==='boat'){ const y=top(); B(0.4,0.08,0.12,M(0x8a5a3a),0,y,0,g); B(0.02,0.3,0.02,M(0x5a3a20),0,y+0.08,0,g); B(0.02,0.2,0.18,M(0xf0ece0),0,y+0.12,0.08,g); B(0.18,0.01,0.12,M(0xf4eedc),0.2,y,0.14,g); }
    else if(kind==='file'){ const y=top(); B(0.04,0.02,0.36,M(0x8a8c90),0,y,0,g); B(0.05,0.05,0.12,M(0x6a4a2a),0,y,-0.22,g); }
    g.traverse(m=>{ if(m.isMesh) m.userData.keepScale=true; }); return g; }
  function rooms(world,MILLD){ if(typeof ENGINE==='undefined'||typeof gridRoom!=='function') return; const S=()=>GAME.S;
    const give=(F,id)=>{ const s=S(); s.hvFind=s.hvFind||{}; if(s.hvFind[id]){ ENGINE.speak(F.who,[F.lines[0]]); return; } s.hvFind[id]=1;
      if(F.give==='potion'){ const pot=(typeof SYS!=='undefined'&&SYS.POTIONS)?Object.keys(SYS.POTIONS)[0]:null; if(pot){ s.inventory=s.inventory||{}; s.inventory[pot]=(s.inventory[pot]||0)+1; } }
      if(F.give==='gold') s.gold=(s.gold||0)+20;
      ENGINE.speak(F.who,F.lines,null,()=>{ try{ if(typeof JOURNAL!=='undefined') JOURNAL.write(F.journal,{place:'Hearthvale'}); }catch(e){} try{ GAME.gainXp(25); }catch(e){} try{ GAME.changed&&GAME.changed(); GAME.save(); ENGINE.hud&&ENGINE.hud(); }catch(e){} }); };
    const out=(o,y,lx)=>lv=>{ const s=S(); s.atHv=true; s.atHvY=y; const [x,z]=toW(o,lx,o.d/2+(lx?0.45:0.75)); return {x,z,face:ROT[o.face],yaw:ROT[o.face]}; };
    const near=at=>lv=>at(lv)?Object.assign({face:Math.PI,yaw:0},at(lv)):lv.spawn;
    const add=(id,P0,name,exits)=>{ const L=n=>'in:hvl_'+id+':'+n, fl=P0.floors;
      fl.forEach((rows,n)=>ENGINE.add({id:L(n),lazy:()=>{ const G=grid(rows), lv=gridRoom({id:L(n),name,town:'Hearthvale',theme:'home',grid:G,npcs:P0.npcs,floor:n,exit:exits[n]||null,zone:fl.length>1?(n===0?'Downstairs':'Upstairs'):'',
          stairs:{up:fl[n+1]?{level:L(n+1),spawn:near(l=>l.downAt)}:null,down:n>0?{level:L(n-1),spawn:near(l=>l.upAt)}:null}});
        const F=P0.find; if(F&&F.f===n){ const x=F.x+0.5, z=F.y+0.5; findProp(lv.room,F.kind,x,z); lv.spots.push({x,z:z+0.55,r:1.0,label:'Look',who:F.who,action:()=>give(F,id)}); }
        if(id==='mill'){ const cg=group(lv.W/2,1.6,1.05,lv.room), M=c=>softMat(c); const wheel=group(0,0,0,cg); const rim=new THREE.Mesh(new THREE.TorusGeometry(0.9,0.09,6,20),M(0x6a4a2a)); wheel.add(rim);
          for(let k=0;k<4;k++){ const sp=B(0.1,1.8,0.08,M(0x5a3a20),0,-0.9,0,wheel); sp.position.set(0,0,0); sp.rotation.z=k*Math.PI/4; } for(let k=0;k<16;k++){ const a=k*Math.PI/8, t=B(0.16,0.2,0.12,M(0x7a5a3a),0,0,0,wheel); t.position.set(Math.cos(a)*1.02,Math.sin(a)*1.02-0.1,0); t.rotation.z=a; }
          Cy(0.12,0.12,0.5,8,M(0x3a2a1a),0,-0.25,0,cg).rotation.x=Math.PI/2; cg.traverse(m=>{ if(m.isMesh) m.userData.keepScale=true; }); lv.anim.push((t)=>{ wheel.rotation.z=-t*0.9; }); }
        return lv; }})); };
    HOUSES.forEach(o=>{ const P0=PLANS[o.id]; if(!P0) return; const ex=[{level:'world',spawn:out(o,o.H,0)}]; if(o.bal&&P0.floors[1]) ex.push({level:'world',spawn:out(o,o.balY,0.9)}); add(o.id,P0,o.name,ex); });
    // under the sawmill's deck: a hatch to go down by
    if(MILLD&&MILLD.H!==undefined){ const hx=MILL.x0+0.85, hz=MILL.z0+0.85, Hs=MILLD.H, g=group(hx,Hs,hz,world.scene); B(0.9,0.04,0.9,softMat(0x4a3420),0,0,0,g); B(0.8,0.03,0.08,softMat(0x2e3034),0,0.04,0.2,g); B(0.8,0.03,0.08,softMat(0x2e3034),0,0.04,-0.2,g); Sp(0.05,0x2e3034,0.25,0.07,0,g,5,4);
      world.spots.push({x:hx,z:hz,r:0.9,label:'Go down',who:'The hatch',hide:()=>Math.abs(ENGINE.P.y-Hs)>0.6,action:()=>ENGINE.go('in:hvl_mill:0')});
      add('mill',PLANS.mill,PLANS.mill.name,[{level:'world',spawn:lv=>{ const s=S(); s.atHv=true; s.atHvY=Hs; return {x:hx+0.9,z:hz+0.2,face:Math.PI/2,yaw:Math.PI/2}; }}]); } }
  function attach(world,WD){ try{ attach0(world,WD); }catch(e){ console.warn('hearthvale',e); } }
  function attach0(world,WD){ if(!world||!world.scene||world.hearthvale) return; if(!(WD.buildings||[]).some(b=>b.id==='hv_mill')) return;
    const scene=world.scene, G0=world.ground, SURF=[], RAMP=[], OBU=[], OBG=[], LAD=[], ANIM=[], NIGHT=[], DAYF=[], SG=group(0,0,0,scene), MOV=group(0,0,0,scene);
    const gy=(x,z)=>G0(x,z), box=(x0,z0,x1,z1)=>OBG.push({x0:Math.min(x0,x1),z0:Math.min(z0,z1),x1:Math.max(x0,x1),z1:Math.max(z0,z1)});
    const ramp=(a,b,w,ya,yb,kind,extra)=>{ const r=Object.assign({a,b,w,ya,yb,kind},extra||{}); ROOFWALK.prep(r); RAMP.push(r); return r; };
    const isNight=()=>{ const n=((GAME.S&&GAME.S.dayFrac)||0.5)%1; return n<0.235||n>0.79; };
    const gMax=r=>{ let m=-1e9; for(let x=r[0];x<=r[2]+0.01;x+=0.5) for(let z=r[1];z<=r[3]+0.01;z+=0.5) m=Math.max(m,gy(Math.min(x,r[2]),Math.min(z,r[3]))); return m; };
    const gMin=r=>{ let m=1e9; for(let x=r[0];x<=r[2]+0.01;x+=0.5) for(let z=r[1];z<=r[3]+0.01;z+=0.5) m=Math.min(m,gy(Math.min(x,r[2]),Math.min(z,r[3]))); return m; };
    // a log lying along x (or z) in a group
    const logX=(g,len,x,y,z,c,r)=>{ const m=Cy(r||0.14,r||0.14,len,6,S_(c),0,0,0,g); m.rotation.z=Math.PI/2; m.position.set(x,y,z); return m; };
    const logZ=(g,len,x,y,z,c,r)=>{ const m=Cy(r||0.14,r||0.14,len,6,S_(c),0,0,0,g); m.rotation.x=Math.PI/2; m.position.set(x,y,z); return m; };
    const post=(g,x,y0,y1,z,r,c)=>Cy(r||0.09,(r||0.09)*1.1,Math.max(0.05,y1-y0),6,S_(c||C.woodD),x,y0,z,g);
    const lamp=(g,x,y,z)=>{ B(0.22,0.3,0.22,C.iron,x,y,z,g); const fl=Sp(0.08,glow(0xffd27a),x,y+0.15,z,g,6,5); fl.userData.keep=true; NIGHT.push(fl); B(0.28,0.04,0.28,C.iron,x,y+0.3,z,g); return fl; };
    const smoke=(x,y,z)=>{ const puffs=[]; for(let k=0;k<4;k++){ const pf=Sp(0.26,0xa4a4a8,x,y,z,MOV,7,5); pf.material=pf.material.clone(); pf.material.transparent=true; pf.material.depthWrite=false; puffs.push({m:pf,t:k/4}); }
      ANIM.push(dt=>puffs.forEach(p=>{ p.t=(p.t+dt*0.12)%1; p.m.position.set(x+p.t*0.8,y+p.t*3.2,z-p.t*0.4); p.m.scale.setScalar(0.5+p.t*2.2); p.m.material.opacity=0.38*(1-p.t); })); };
    const winMesh=(g,w,h,x,y,z,ry)=>{ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.05),DARK); m.position.set(x,y+h/2,z); m.rotation.y=ry||0; m.userData.keep=true; g.add(m); NIGHT.push({win:m}); return m; };
    // ═══ a log house on its terrace ═══
    function logHouse(o){ const pr=plat(o), PR=rectW(o,pr[0],pr[1],pr[2],pr[3]), HR=rectW(o,-o.w/2,-o.d/2,o.w/2,o.d/2);
      const H=(PADH[o.id]!==undefined?PADH[o.id]:gMax(PR))+0.3, g0=gMin(PR)-0.35; o.H=H;
      const g=group(o.x,0,o.z,SG); g.rotation.y=ROT[o.face]; const W2=o.w/2, D2=o.d/2, WH=o.st===2?5.0:2.75, top=H+WH;
      // the terrace: dressed stone under the house, a timber deck on stilts under the porch
      B(o.w+1.0+(o.bal?LANE:0),H-g0,o.d+1.0,S_(C.stone[1]),(o.bal?LANE/2:0),g0,-0.0,g); for(let k=0;k*0.5<H-g0-0.2;k++) B(o.w+1.04+(o.bal?LANE:0),0.04,o.d+1.04,S_(C.stone[3]),(o.bal?LANE/2:0),g0+0.45+k*0.5,0,g);
      B(o.w+1.06+(o.bal?LANE:0),0.12,o.d+1.06,S_(C.cap),(o.bal?LANE/2:0),H-0.12,0,g);
      // (the stone runs to the porch's back edge; the porch is planks)
      for(let i=0;i<Math.round((pr[2]-pr[0])/0.3);i++){ const x=pr[0]+0.15+i*0.3; B(0.28,0.07,PD-0.5,S_(C.plank[i%4]),x,H-0.07,D2+0.5+(PD-0.5)/2,g); }
      [[pr[0]+0.15,D2+PD-0.15],[pr[2]-0.15,D2+PD-0.15],[0,D2+PD-0.15],[pr[0]+0.15,D2+0.55],[pr[2]-0.15,D2+0.55]].forEach(([x,z])=>{ const [wx,wz]=toW(o,x,z); post(g,x,gy(wx,wz)-0.2,H,z,0.11); });
      B(pr[2]-pr[0],0.14,0.16,S_(C.woodD),(pr[0]+pr[2])/2,H-0.3,D2+PD-0.15,g);
      // the walls: logs notched at the corners, the core behind them
      B(o.w-0.12,WH,o.d-0.12,S_(C.core),0,H,0,g);
      for(let i=0;i*0.27<WH-0.05;i++){ const y=H+0.14+i*0.27; [-1,1].forEach(s=>logX(g,o.w+0.55,0,y,s*D2,C.log[(i+(s>0?1:0))%4])); [-1,1].forEach(s=>logZ(g,o.d+0.55,s*W2,y+0.135,0,C.log[(i+2+(s>0?1:0))%4])); }
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{ for(let i=0;i*0.27<WH-0.05;i+=2) Cy(0.145,0.145,0.03,6,S_(C.logEnd),a*(W2+0.27),H+0.14+i*0.27-0.015,b*D2,g).rotation.z=Math.PI/2; });
      // the door, the windows (lit at night), shutters and flower boxes
      B(1.1,2.05,0.1,S_(C.woodD),0,H,D2+0.12,g); B(0.86,1.9,0.1,S_(C.door),0,H,D2+0.16,g); Sp(0.05,C.iron,0.3,H+1.0,D2+0.23,g,5,4);
      const wins=[[-W2+0.85,H+1.0],[W2-0.85,H+1.0]]; if(o.st===2){ wins.push([-W2+0.85,H+3.4]); }
      wins.forEach(([x,y])=>{ winMesh(g,0.62,0.66,x,y,D2+0.16); B(0.76,0.08,0.1,S_(C.woodD),x,y-0.06,D2+0.18,g); B(0.76,0.08,0.1,S_(C.woodD),x,y+0.66,D2+0.18,g);
        [-1,1].forEach(s=>{ const sh=B(0.34,0.7,0.05,S_(C.red),x+s*0.52,y-0.02,D2+0.2,g); });
        if(y<H+2){ B(0.7,0.18,0.22,S_(C.wood),x,y-0.24,D2+0.3,g); for(let f=0;f<4;f++) Sp(0.07,S_(C.flower[(f+Math.round(x*3))%4]),x-0.24+f*0.16,y-0.03,D2+0.32,g,5,4); } });
      [-1,1].forEach(s=>{ winMesh(g,0.6,0.6,s*(W2+0.16),H+1.05,0,Math.PI/2); if(o.st===2) winMesh(g,0.6,0.6,s*(W2+0.16),H+3.45,-0.6,Math.PI/2); });
      if(o.st===2){ B(0.9,1.9,0.1,S_(C.door),0.9,H+2.78,D2+0.16,g); }
      // the roof: a steep gable, its ridge front to back, shingled, crossed horns at the gable peaks
      const ov=0.45, half=W2+ov, rh=Math.max(1.8,o.w*0.42), sl=Math.hypot(half,rh), an=Math.atan2(rh,half);
      [-1,1].forEach(s=>{ const p=B(sl+0.1,0.12,o.d+1.1,S_(C.shingle[0]),0,0,0,g); p.position.set(s*half/2,top+rh/2-0.06,0); p.rotation.z=-s*an;
        for(let k=1;k<6;k++){ const t=k/6, q=B(0.08,0.06,o.d+1.12,S_(C.shingle[k%3]),0,0,0,g); q.position.set(s*half*(1-t),top+rh*t+0.04,0); q.rotation.z=-s*an; } });
      [-1,1].forEach(s=>{ const gb=prism(o.w+0.3,rh,0.1,S_(C.plank[1])); gb.position.set(0,top,s*(D2+0.05)); g.add(gb); for(let k=0;k<6;k++){ B(0.05,rh*(1-Math.abs(k-2.5)/3),0.12,S_(C.woodD),-W2+0.4+k*(o.w-0.8)/5,top,s*(D2+0.06),g); }
        [-1,1].forEach(t=>{ const hn=B(0.12,1.0,0.1,S_(C.woodD),0,0,0,g); hn.position.set(t*0.22,top+rh+0.3,s*(D2+0.5)); hn.rotation.z=t*0.6; }); });
      logZ(g,o.d+1.2,0,top+rh+0.02,0,C.ridge,0.1);
      // the chimney: field stone up the back corner, smoking
      { const cx=W2-0.7, cz=-D2+0.7; B(0.75,top+rh+0.6-H,0.75,S_(C.stone[2]),cx,H,cz,g); B(0.9,0.12,0.9,S_(C.cap),cx,top+rh+0.6,cz,g); const [wx,wz]=toW(o,cx,cz); smoke(wx,top+rh+0.9,wz); }
      // the porch: posts, a lean-to (or the balcony over it), a rail, a bench and a lantern
      const pfr=D2+PD-0.15, py=o.bal?H+2.8:H+2.35;
      [pr[0]+0.15,-1.0,1.0,pr[2]-0.15].forEach(x=>{ if(o.bal||Math.abs(x)>0.5) post(g,x,H,py,pfr,0.09,C.wood); });
      if(o.bal){ for(let i=0;i<Math.round((pr[2]-pr[0])/0.3);i++) B(0.28,0.08,PD+0.1,S_(C.plank[(i+1)%4]),pr[0]+0.15+i*0.3,py-0.08,D2+PD/2,g);
        B(pr[2]-pr[0],0.16,0.16,S_(C.woodD),(pr[0]+pr[2])/2,py-0.24,pfr,g);
        for(let x=pr[0]+0.15;x<=pr[2]-0.1;x+=0.32) post(g,x,py,py+0.85,pfr,0.03,C.woodL); B(pr[2]-pr[0],0.07,0.1,S_(C.woodL),(pr[0]+pr[2])/2,py+0.85,pfr,g);
        for(let z=D2+0.2;z<=pfr;z+=0.32) post(g,pr[0]+0.15,py,py+0.85,z,0.03,C.woodL); B(0.1,0.07,PD,S_(C.woodL),pr[0]+0.15,py+0.85,D2+PD/2,g);
        // the outside stair up the +x side, from the terrace's back corner to the balcony
        const sx=W2+0.5+LANE-0.48, n=13; for(let i=0;i<n;i++){ const z=-D2+0.1+(o.d+0.1)*(i+0.5)/n; B(0.7,0.07,(o.d+0.1)/n+0.02,S_(C.plank[i%4]),sx,H+(py-H)*(i+1)/n-0.07,z,g); }
        [-1,1].forEach(s=>{ const L=Math.hypot(o.d+0.1,py-H), st=B(0.06,0.2,L,S_(C.woodD),0,0,0,g); st.position.set(sx+s*0.37,(H+py)/2-0.1,0); st.rotation.x=-Math.atan2(py-H,o.d+0.1); });
        post(g,sx+0.37,H,py+0.9,-D2+0.1,0.04,C.woodD); }
      else { const lz=D2-0.02; [-1,1].forEach(()=>{}); const L2=Math.hypot(PD+0.1,0.3), pa=B(pr[2]-pr[0]+0.3,0.1,L2+0.2,S_(C.shingle[1]),(pr[0]+pr[2])/2,0,0,g); pa.position.set((pr[0]+pr[2])/2,py+0.18,D2+PD/2); pa.rotation.x=Math.atan2(0.3,PD); }
      // a bench against the wall, a lantern by the door, a barrel
      B(1.3,0.08,0.4,S_(C.woodL),-1.45,H+0.4,D2+0.45,g); [-0.55,0.55].forEach(dx=>B(0.08,0.4,0.34,S_(C.woodD),-1.45+dx,H,D2+0.45,g));
      lamp(g,0.72,H+1.7,D2+0.3); if(!o.bal){ Cy(0.24,0.26,0.62,8,S_(C.wood),W2-0.35,H,D2+0.5,g); Cy(0.25,0.25,0.04,8,S_(C.iron),W2-0.35,H+0.42,D2+0.5,g); }
      // the stair down to the grass: off the porch front, or off its end along the hill (whichever is the shorter way down)
      { const zc=D2+PD-0.55, opt=side=>{ let L=1.0; for(let k=0;k<4;k++){ const [wx,wz]=side?toW(o,pr[0]-L,zc):toW(o,0,D2+PD+L); L=Math.max(0.6,Math.min(8,(H-gy(wx,wz))/0.72)); } return L; };
        const Lf=opt(0), Ls=opt(1), side=o.stair==='front'?false:o.stair==='side'?true:Ls<Lf-0.3; o.sideStair=side; const L=side?Ls:Lf;
        const [ax,az]=side?toW(o,pr[0]+0.45,zc):toW(o,0,D2+PD-0.45), [bx,bz]=side?toW(o,pr[0]-L,zc):toW(o,0,D2+PD+L), yb=gy(bx,bz); o.stairFoot=[bx,bz]; ramp([bx,bz],[ax,az],0.95,yb,H,'stair',{ground:1});
        const n=Math.max(2,Math.round((H-yb)/0.2));
        for(let i=0;i<n;i++){ const u=1-(i+0.5)/n, y=yb+(H-yb)*(i+1)/n;
          if(side){ const x=pr[0]-L*u; B(L/n+0.03,0.07,0.95,S_(C.plank[i%4]),x,y-0.07,zc,g); const [wx,wz]=toW(o,x,zc); if(i%3===0) [-0.45,0.45].forEach(dz=>post(g,x,gy(wx,wz)-0.1,y,zc+dz,0.05)); }
          else { const z=D2+PD+L*u; B(0.95,0.07,L/n+0.03,S_(C.plank[i%4]),0,y-0.07,z,g); const [wx,wz]=toW(o,0,z); if(i%3===0) [-0.45,0.45].forEach(dx=>post(g,dx,gy(wx,wz)-0.1,y,z,0.05)); } }
        [-1,1].forEach(s=>{ const st=B(side?Math.hypot(L,H-yb)+0.1:0.07,0.22,side?0.07:Math.hypot(L,H-yb)+0.1,S_(C.woodD),0,0,0,g);
          if(side){ st.position.set(pr[0]-L/2,(H+yb)/2-0.1,zc+s*0.5); st.rotation.z=Math.atan2(H-yb,L); } else { st.position.set(s*0.5,(H+yb)/2-0.1,D2+PD+L/2); st.rotation.x=Math.atan2(H-yb,L); } });
        // the rails: along the porch front (a gap for a front stair), and along its open end (a gap for a side stair)
        (side?[[pr[0]+0.15,pr[2]-0.15]]:[[pr[0]+0.15,-0.55],[0.55,pr[2]-0.15]]).forEach(([a,b])=>{ if(b-a<0.2) return; B(b-a,0.07,0.08,S_(C.woodL),(a+b)/2,H+0.82,pfr,g); for(let x=a;x<=b+0.01;x+=0.36) post(g,x,H,H+0.82,pfr,0.03,C.woodL); });
        (side?[[D2+0.55,zc-0.5]]:[[D2+0.55,pfr]]).forEach(([a,b])=>{ if(b-a<0.2) return; B(0.08,0.07,b-a,S_(C.woodL),pr[0]+0.1,H+0.82,(a+b)/2,g); for(let z=a;z<=b+0.01;z+=0.36) post(g,pr[0]+0.1,H,H+0.82,z,0.03,C.woodL); }); }
      // the walk: the terrace (house, porch, the balcony's stair lane), the house itself a wall up there
      SURF.push({x0:PR[0],z0:PR[1],x1:PR[2],z1:PR[3],h:H,step:0.6});   // V379: step on wherever the hill is near level with it
      OBU.push({x0:HR[0]-0.05,z0:HR[1]-0.05,x1:HR[2]+0.05,z1:HR[3]+0.05,y0:H-3,y1:H+20});
      if(!o.bal){ const c=rectW(o,W2-0.35-0.3,D2+0.2,W2-0.35+0.3,D2+0.8); OBU.push({x0:c[0],z0:c[1],x1:c[2],z1:c[3],y0:H-0.2,y1:H+0.7}); }   // the barrel
      { const c=rectW(o,-2.15,D2+0.25,-0.75,D2+0.65); OBU.push({x0:c[0],z0:c[1],x1:c[2],z1:c[3],y0:H-0.2,y1:H+0.5}); }       // the bench
      [pr[0]+0.15,pr[2]-0.15].forEach(x=>{ const c=rectW(o,x-0.1,pfr-0.1,x+0.1,pfr+0.1); OBU.push({x0:c[0],z0:c[1],x1:c[2],z1:c[3],y0:H-0.5,y1:H+3}); });
      if(o.bal){ const BR=rectW(o,pr[0],D2+0.02,pr[2],D2+PD); SURF.push({x0:BR[0],z0:BR[1],x1:BR[2],z1:BR[3],h:py}); const sx=W2+0.5+LANE-0.48;
        const [a1,a2]=toW(o,sx,-D2+0.15), [b1,b2]=toW(o,sx,D2+0.35); ramp([a1,a2],[b1,b2],0.72,H,py,'stair'); o.balY=py;
        const c=rectW(o,sx-0.36,-D2+0.1+(o.d+0.1)*0.45,sx+0.36,D2+0.05); OBU.push({x0:c[0],z0:c[1],x1:c[2],z1:c[3],y0:H+0.45,y1:py-0.6,low:1}); }
      box(PR[0],PR[1],PR[2],PR[3]);
      // the door: closed; who lives here
      { const [dx,dz]=toW(o,0,D2+0.5); world.spots.push({x:dx,z:dz,r:1.0,label:'Go in',who:o.name,hide:()=>Math.abs(ENGINE.P.y-H)>0.6,action:()=>ENGINE.go('in:hvl_'+o.id+':0')});
        if(o.bal){ const [ux,uz]=toW(o,0.9,D2+0.45); world.spots.push({x:ux,z:uz,r:0.9,label:'Go in',who:o.name+' (upstairs)',hide:()=>Math.abs(ENGINE.P.y-py)>0.6,action:()=>ENGINE.go('in:hvl_'+o.id+':1')}); } }
      o.g=g; o.top=top; o.rh=rh; return o; }
    HOUSES.forEach(o=>{ try{ logHouse(o); }catch(e){ console.warn('hv house',o.id,e); } });

    // ═══ the barn: plank walls, a great door, a hay loft open at the gable, a ladder up to it ═══
    { const o=BARN, R=rectW(o,-o.w/2,-o.d/2,o.w/2,o.d/2), H=(PADH.barn!==undefined?PADH.barn:gMax(R))+0.15, g0=gMin(R)-0.3, g=group(o.x,0,o.z,SG); g.rotation.y=ROT[o.face]; o.H=H;
      const W2=o.w/2, D2=o.d/2, WH=3.0, LY=H+2.5, rh=2.6, LYa_=H+WH+0.42;
      B(o.w+0.2,H-g0,o.d+0.2,S_(C.stone[1]),0,g0,0,g);
      for(let i=0;i<Math.round(o.w/0.32);i++){ const x=-W2+0.16+i*0.32; [-1,1].forEach(s=>B(0.3,WH,0.08,S_(C.plank[(i+(s>0?1:0))%4]),x,H,s*D2,g)); }
      for(let i=0;i<Math.round(o.d/0.32);i++){ const z=-D2+0.16+i*0.32; [-1,1].forEach(s=>B(0.08,WH,0.3,S_(C.plank[(i+2)%4]),s*W2,H,z,g)); }
      B(o.w-0.2,WH,o.d-0.2,S_(C.core),0,H,0,g);
      // the great doors, the loft opening above with its hay, the hoist beam
      B(2.4,2.3,0.08,S_(C.wood),0,H,D2+0.06,g); [-1,1].forEach(s=>{ const dg=B(0.08,2.0,1.2,S_(C.woodD),0,0,0,g); dg.position.set(s*1.2,H+1.0,D2+0.06); });
      const la=prism(o.w+0.2,rh,0.08,S_(C.plank[1])); la.position.set(0,H+WH,D2+0.04); g.add(la); B(1.8,1.4,0.1,0x1a1612,0,H+WH+0.1,D2+0.08,g);
      for(let k=0;k<6;k++) B(0.5,0.42,0.7,S_(C.hay),(k%2?1:-1)*1.45,H+WH+0.34,D2-0.6-Math.floor(k/2)*0.75,g); B(1.8,0.08,o.d-0.6,S_(C.plank[0]),0,LYa_-0.08,0,g);
      B(0.14,0.14,1.4,S_(C.woodD),0,H+WH+rh-0.5,D2+0.6,g); Cy(0.015,0.015,1.2,3,0x8a7a5a,0,H+WH+rh-1.7,D2+1.2,g);
      const ab=prism(o.w+0.2,rh,0.08,S_(C.plank[2])); ab.position.set(0,H+WH,-D2-0.04); g.add(ab);
      const ov=0.5, half=W2+ov, sl=Math.hypot(half,rh), an=Math.atan2(rh,half);
      [-1,1].forEach(s=>{ const p=B(sl+0.1,0.12,o.d+1.0,S_(C.shingle[2]),0,0,0,g); p.position.set(s*half/2,H+WH+rh/2-0.06,0); p.rotation.z=-s*an; });
      logZ(g,o.d+1.1,0,H+WH+rh,0,C.ridge,0.1);
      // the loft landing outside the opening, on brackets, the ladder up to it from the yard
      for(let i=0;i<7;i++) B(0.3,0.08,1.1,S_(C.plank[i%4]),-0.9+i*0.3,LY+WH-2.5+0.42-0.08,D2+0.55,g);
      const LYa=H+WH+0.42; [-0.95,0.95].forEach(x=>{ const br=B(0.1,0.1,1.2,S_(C.woodD),x,LYa-0.3,D2+0.5,g); br.rotation.x=0.5; });
      [-0.95,0.95].forEach(x=>post(g,x,LYa,LYa+0.85,D2+1.08,0.03,C.woodL)); B(1.95,0.06,0.07,S_(C.woodL),0,LYa+0.85,D2+1.08,g);
      const LR=rectW(o,-1.05,D2+0.02,1.05,D2+1.1); SURF.push({x0:LR[0],z0:LR[1],x1:LR[2],z1:LR[3],h:LYa});
      const IN=rectW(o,-0.85,-D2+0.6,0.85,D2+0.05); SURF.push({x0:IN[0],z0:IN[1],x1:IN[2],z1:IN[3],h:LYa});   // into the loft through the opening
      const OB=rectW(o,-W2-0.1,-D2-0.1,W2+0.1,D2+0.05); OBU.push({x0:OB[0],z0:OB[1],x1:OB[2],z1:OB[3],y0:H-1,y1:LYa+0.3});
      // ladder (the +x side of the landing, down to the yard)
      { const lx=1.3, lz=D2+0.6; [-0.22,0.22].forEach(d=>B(0.06,LYa-H+0.9,0.06,S_(C.woodD),lx,H-0.05,lz+d,g)); for(let k=0;k*0.3<LYa-H;k++) B(0.05,0.04,0.46,S_(C.woodL),lx,H+0.25+k*0.3,lz,g);
        const [wx,wz]=toW(o,lx,lz), [nx,nz]=(()=>{ const p=toW(o,lx+1,lz), q=toW(o,lx,lz); return [p[0]-q[0],p[1]-q[1]]; })();
        LAD.push({x:wx,z:wz,nx,nz,lo:gy(wx+nx,wz+nz),hi:LYa,loUp:false,who:'The hay-loft ladder'}); }
      box(R[0]-0.1,R[1]-0.1,R[2]+0.1,R[3]+0.1);
      // hay bales stacked in the yard, a cart
      for(let k=0;k<4;k++){ const [wx,wz]=toW(o,-W2-1.0,-1.0+k*0.75); B(0.55,0.45,0.7,S_(C.hay),0,0,0,SG).position.set(wx,gy(wx,wz),wz); }
      o.g=g; o.LYa=LYa; }

    // ═══ the sawmill: a deck out over the east bank, a waterwheel in the stream, a frame saw that runs by day ═══
    const MILLD={};
    { const M=MILL, Hs=(PADH.mill!==undefined?PADH.mill:gMax([M.x0+1.6,M.z0,M.x1,M.z1]))+0.4, g=group(0,0,0,SG), cz=(M.z0+M.z1)/2; MILLD.H=Hs;
      for(let i=0;i<Math.round((M.x1-M.x0)/0.3);i++){ const x=M.x0+0.15+i*0.3; B(0.28,0.08,M.z1-M.z0,S_(C.plank[i%4]),x,Hs-0.08,cz,g); }
      for(let x=M.x0+0.2;x<=M.x1;x+=1.5) [M.z0+0.15,M.z1-0.15].forEach(z=>post(g,x,gy(x,z)-0.8,Hs,z,0.12));
      // the shed roof on posts
      const RY=Hs+3.0; [[M.x0+0.3,M.z0+0.3],[M.x1-0.3,M.z0+0.3],[M.x0+0.3,M.z1-0.3],[M.x1-0.3,M.z1-0.3],[(M.x0+M.x1)/2,M.z0+0.3],[(M.x0+M.x1)/2,M.z1-0.3]].forEach(([x,z])=>{ post(g,x,Hs,RY,z,0.1,C.wood); OBU.push({x0:x-0.14,z0:z-0.14,x1:x+0.14,z1:z+0.14,y0:Hs-0.5,y1:RY}); });
      const rh=1.3, half=(M.z1-M.z0)/2+0.4, sl=Math.hypot(half,rh), an=Math.atan2(rh,half);
      [-1,1].forEach(s=>{ const p=B(M.x1-M.x0+0.8,0.1,sl+0.1,S_(C.shingle[1]),0,0,0,g); p.position.set((M.x0+M.x1)/2,RY+rh/2,cz+s*half/2); p.rotation.x=s*an; });
      logX(g,M.x1-M.x0+0.9,(M.x0+M.x1)/2,RY+rh,cz,C.ridge,0.09);
      // the saw bench along z, the frame and blade (moving), the carriage with its log
      const bx=(M.x0+M.x1)/2+0.3; B(0.9,0.6,M.z1-M.z0-0.6,S_(C.woodD),bx,Hs,cz,g); OBU.push({x0:bx-0.55,z0:M.z0+0.2,x1:bx+0.55,z1:M.z1-0.2,y0:Hs-0.5,y1:Hs+1.2});
      [-0.55,0.55].forEach(d=>post(g,bx+d,Hs,Hs+2.6,cz,0.08,C.wood)); B(1.3,0.16,0.18,S_(C.woodD),bx,Hs+2.6,cz,g);
      const blade=group(bx,Hs+1.1,cz,MOV); B(1.0,0.1,0.12,S_(C.woodD),0,1.0,0,blade); B(1.0,0.1,0.12,S_(C.woodD),0,-0.05,0,blade); B(0.03,1.05,0.1,0xc8ccd0,0,-0.05,0,blade); [-0.45,0.45].forEach(d=>B(0.06,1.05,0.06,S_(C.wood),d,-0.05,0,blade));
      const lg=group(bx,Hs+0.78,M.z1-0.5,MOV), logM=Cy(0.24,0.24,2.6,8,S_(C.log[0]),0,0,0,lg); logM.rotation.x=Math.PI/2; logM.position.set(0,0,-1.3); const cut=B(0.02,0.4,2.6,S_(C.logEnd),0,-0.2,-1.3,lg);
      // the wheel in the stream, its shaft to the deck
      const wx=118.1, wz=cz, wy=Math.max(-0.2,gy(wx,wz))+1.15, wheel=group(wx,wy,wz,MOV);
      for(let k=0;k<10;k++){ const a=k/10*Math.PI*2, sp=B(0.06,1.25,0.08,S_(C.woodD),0,0,0,wheel); sp.position.set(0,Math.sin(a)*0.6,Math.cos(a)*0.6); sp.rotation.x=-a; const pd=B(0.5,0.32,0.06,S_(C.wood),0,0,0,wheel); pd.position.set(0,Math.sin(a)*1.15,Math.cos(a)*1.15); pd.rotation.x=-a; }
      const rim=new THREE.Mesh(new THREE.TorusGeometry(1.0,0.06,5,16),S_(C.woodD)); rim.rotation.y=Math.PI/2; [-0.22,0.22].forEach(d=>{ const r2=rim.clone(); r2.position.x=d; wheel.add(r2); });
      logX(g,M.x0-wx+0.6,(wx+M.x0)/2,wy,wz,C.woodD,0.08); [wz-0.5,wz+0.5].forEach(z=>post(g,wx,gy(wx,z)-0.6,wy+0.2,z+(z<wz?-0.15:0.15),0.08));
      // logs waiting on the bank, planks sawn and stacked
      for(let k=0;k<5;k++){ const lx=M.x1+1.6+(k%3)*0.5+(k>2?0.25:0), lz=(M.z0+M.z1)/2+0.6, ly=gy(lx,lz)+0.22+Math.floor(k/3)*0.42; logZ(SG,3.0,lx,ly,lz,C.log[k%4],0.22); } box(M.x1+1.2,(M.z0+M.z1)/2-1.0,M.x1+3.0,(M.z0+M.z1)/2+2.2);
      const stack=group(M.x1-0.6,Hs,M.z0+0.9,SG); for(let k=0;k<5;k++) B(0.9,0.08,2.0,S_(C.plank[k%4]),0,k*0.09,0,stack); OBU.push({x0:M.x1-1.1,z0:M.z0+0.0,x1:M.x1-0.1,z1:M.z0+1.9,y0:Hs-0.5,y1:Hs+0.6});
      const sawdust=Co(0.5,0.35,8,S_(0xd8b880),M.x1-0.7,Hs,M.z1-0.7,SG);
      SURF.push({x0:M.x0,z0:M.z0,x1:M.x1,z1:M.z1,h:Hs,step:0.6}); box(M.x0,M.z0,M.x1,M.z1);
      // steps down off the deck's east side to the yard
      { const ax=M.x1, az=M.z0+1.3, L=Math.max(0.6,(Hs-gy(M.x1+1.2,az))/0.6), yb=gy(M.x1+L,az); ramp([M.x1+L,az],[ax-0.45,az],1.0,yb,Hs,'stair',{ground:1}); const n=Math.max(2,Math.round((Hs-yb)/0.2));
        for(let i=0;i<n;i++) B(L/n+0.03,0.07,1.0,S_(C.plank[i%4]),ax+L*(1-(i+0.5)/n),yb+(Hs-yb)*(i+1)/n-0.07,az,g); }
      let ph=0, adv=0;
      ANIM.push(dt=>{ const run=!isNight(); wheel.rotation.x-=dt*1.4; if(!run) return; ph+=dt*7; blade.position.y=Hs+1.1+Math.sin(ph)*0.22; adv+=dt*0.22; if(adv>3.4) adv=0; lg.position.z=M.z1-0.5-adv; cut.scale.z=Math.min(1,Math.max(0.01,(adv-0.3)/2.6)); cut.position.z=-1.3+(1-cut.scale.z)*1.3*0; });
      MILLD.bx=bx; MILLD.cz=cz; }

    // ═══ the footbridges over the stream: plank decks on an arch of beams ═══
    BRIDGES.forEach(([a,b])=>{ const ya=gy(a[0],a[1]), yb=gy(b[0],b[1]), sag=-0.45, g=group(0,0,0,SG), L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.round(L/0.3);
      ramp(a,b,1.3,ya+0.05,yb+0.05,'walk',{ground:1,sag});
      for(let i=0;i<n;i++){ const u=(i+0.5)/n, x=a[0]+(b[0]-a[0])*u, z=a[1]+(b[1]-a[1])*u, y=ya+0.05+(yb-ya)*u-sag*Math.sin(Math.PI*u); B(L/n+0.02,0.07,1.3,S_(C.plank[i%4]),x,y-0.07,z,g); if(i%3===1) [-0.68,0.68].forEach(o=>post(g,x,y,y+0.8,z+o,0.035,C.woodL)); if(i%4===0) [-0.5,0.5].forEach(o=>post(g,x,Math.min(y,-0.3)-0.4,y-0.05,z+o,0.07)); }
      [-0.68,0.68].forEach(o=>{ for(let i=0;i<n;i++){ const u0=i/n, u1=(i+1)/n, y0=ya+(yb-ya)*u0-sag*Math.sin(Math.PI*u0)+0.85, y1=ya+(yb-ya)*u1-sag*Math.sin(Math.PI*u1)+0.85; const r=B(L/n+0.02,0.06,0.07,S_(C.woodL),a[0]+(b[0]-a[0])*(u0+u1)/2,(y0+y1)/2,a[1]+o,g); r.rotation.z=Math.atan2(y1-y0,L/n); } }); shade(g); });

    // ═══ the watchtower: four legs, braced, a platform with a roof, a ladder on the village side ═══
    const TW={};
    { const t=TOWER, gb=gy(t.x,t.z), Ht=gb+7.0, g=group(t.x,0,t.z,SG); TW.H=Ht;
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{ const x=a*1.05, z=b*1.05; const lg=Cy(0.13,0.16,Ht-gy(t.x+x,t.z+z)+0.3,6,S_(C.log[1]),x,gy(t.x+x,t.z+z)-0.3,z,g); post(g,x,Ht,Ht+2.4,z,0.08,C.wood); box(t.x+x-0.2,t.z+z-0.2,t.x+x+0.2,t.z+z+0.2); OBU.push({x0:t.x+x-0.18,z0:t.z+z-0.18,x1:t.x+x+0.18,z1:t.z+z+0.18,y0:Ht-1,y1:Ht+3}); });
      for(let k=0;k<3;k++){ const y0=gb+0.6+k*2.1; [-1,1].forEach(s=>{ const br=B(0.08,0.1,2.9,S_(C.woodD),0,0,0,g); br.position.set(s*1.05,y0+1.0,0); br.rotation.x=0.62*(k%2?1:-1); const b2=B(2.9,0.1,0.08,S_(C.woodD),0,0,0,g); b2.position.set(0,y0+1.0,s*1.05); b2.rotation.z=0.62*(k%2?-1:1); }); }
      for(let i=0;i<9;i++) B(0.29,0.1,2.6,S_(C.plank[i%4]),-1.2+i*0.3,Ht-0.1,0,g);
      [-1,1].forEach(s=>{ B(2.6,0.07,0.07,S_(C.woodL),0,Ht+0.9,s*1.25,g); B(0.07,0.07,2.6,S_(C.woodL),s*1.25,Ht+0.9,0,g); for(let k=-2;k<=2;k++){ post(g,k*0.55,Ht,Ht+0.9,s*1.25,0.03,C.woodL); if(!(s<0&&Math.abs(k)<1)) post(g,s*1.25,Ht,Ht+0.9,k*0.55,0.03,C.woodL); } });
      const rf=Co(2.25,1.6,4,S_(C.shingle[0]),0,Ht+2.4,0,g); rf.rotation.y=Math.PI/4; Sp(0.1,C.iron,0,Ht+4.05,0,g,5,4);
      // the brazier, lit at night
      Cy(0.22,0.12,0.3,8,C.iron,0.75,Ht,-0.75,g); const fire=Sp(0.18,glow(0xffa040),t.x+0.75,Ht+0.36,t.z-0.75,MOV,6,5); NIGHT.push(fire);
      // the ladder up the west side
      { const lx=-1.3; [-0.22,0.22].forEach(d=>B(0.06,Ht-gb+0.95,0.06,S_(C.woodD),lx,gb-0.05,d,g)); for(let k=0;k*0.3<Ht-gb;k++) B(0.05,0.04,0.46,S_(C.woodL),lx,gb+0.3+k*0.3,0,g);
        LAD.push({x:t.x+lx,z:t.z,nx:-1,nz:0,lo:gy(t.x+lx-0.95,t.z),hi:Ht,loUp:false,who:'The watchtower ladder'}); }
      SURF.push({x0:t.x-1.25,z0:t.z-1.25,x1:t.x+1.25,z1:t.z+1.25,h:Ht});
      TW.look={x:t.x-0.5,z:t.z+0.4,y:Ht,face:-Math.PI/2,name:'The Hearthvale watchtower',view:'The whole vale below you: the stream winding past the mill and the sawmill, the cottages with their porches, the chapel on its green, the houses climbing the hillside — and the east road running off through the gate toward the desert.',r:1.0};
      world.spots.push({x:TW.look.x,z:TW.look.z,r:1.1,label:'Look out',who:TW.look.name,hide:()=>Math.abs(ENGINE.P.y-Ht)>0.7,action:()=>{ if(typeof IMMERSE!=='undefined'&&IMMERSE.sitLook) IMMERSE.sitLook(TW.look); }}); }

    // ═══ the palisade and the east gate: sharpened logs, a walk along the inside, the walk carried over the gate ═══
    const PW={};
    { const p=PAL, g=group(0,0,0,SG), WX=p.x-0.95, wy=z=>gy(WX,z)+2.25;
      const NODES=[p.z0,89.8,p.g0,p.g1,99.0,p.z1].map(z=>[z,wy(z)]); const gH=Math.max(wy(p.g0),wy(p.g1))+0.2; NODES[2][1]=gH; NODES[3][1]=gH;
      for(let z=p.z0;z<=p.z1+0.01;z+=0.36){ if(z>p.g0+0.1&&z<p.g1-0.1) continue; const y=gy(p.x,z)-0.4, h=3.5+((Math.round(z*7)%3)*0.15); Cy(0.18,0.19,h,6,S_(C.log[Math.round(z*3)%4]),p.x,y,z,g); Co(0.19,0.45,6,S_(C.logEnd),p.x,y+h,z,g); }
      [[p.z0,p.g0],[p.g1,p.z1]].forEach(([a,b])=>box(p.x-0.3,a,p.x+0.3,b));
      for(let i=0;i<NODES.length-1;i++){ const [za,ya]=NODES[i], [zb,yb]=NODES[i+1]; ramp([WX,za],[WX,zb],0.9,ya,yb,'walk');
        const n=Math.max(1,Math.round((zb-za)/0.3)); for(let k=0;k<n;k++){ const u=(k+0.5)/n; B(0.9,0.07,(zb-za)/n+0.02,S_(C.plank[k%4]),WX,ya+(yb-ya)*u-0.07,za+(zb-za)*u,g); }
        if(i!==2) for(let z=za+0.6;z<zb;z+=1.5){ const y=ya+(yb-ya)*(z-za)/(zb-za); post(g,WX-0.4,gy(WX-0.4,z)-0.2,y,z,0.07); box(WX-0.52,z-0.12,WX-0.28,z+0.12); } }
      // over the gate: a lintel and the walk on it, the gate leaves standing open, a lantern each side
      B(1.2,0.4,p.g1-p.g0+1.0,S_(C.log[2]),p.x-0.3,gH-0.4,(p.g0+p.g1)/2,g); [p.g0-0.1,p.g1+0.1].forEach(z=>{ post(g,p.x-0.2,gy(p.x,z)-0.3,gH+1.2,z,0.2,C.log[3]); lamp(g,p.x-0.55,gy(p.x,z)+2.1,z+(z<95?0.3:-0.3)); });
      [-1,1].forEach(s=>{ const lv=group(p.x-0.2,gy(p.x,95),s<0?p.g0+0.05:p.g1-0.05,g); for(let k=0;k<5;k++) B(0.36,2.5,0.1,S_(C.plank[k%4]),-0.25-k*0.36,0,0,lv); B(1.8,0.14,0.14,S_(C.woodD),-0.95,0.5,0.05,lv); B(1.8,0.14,0.14,S_(C.woodD),-0.95,1.9,0.05,lv); lv.rotation.y=s*0.3; });
      // the sign over the gate
      { const sg=B(2.6,0.55,0.08,S_(C.woodL),p.x+0.35,gH+0.25,(p.g0+p.g1)/2,g); sg.rotation.y=Math.PI/2; }
      // the stairs up at each end
      [[p.z0,-1],[p.z1,1]].forEach(([z,s])=>{ const yTop=NODES[s<0?0:NODES.length-1][1], L=Math.max(1.0,(yTop-gy(WX,z+s*3))/0.62), zf=z+s*L, yb=gy(WX,zf); ramp([WX,zf],[WX,z],0.9,yb,yTop,'stair',{ground:1});
        const n=Math.max(2,Math.round((yTop-yb)/0.2)); for(let i=0;i<n;i++){ const u=(i+0.5)/n; B(0.9,0.07,L/n+0.03,S_(C.plank[i%4]),WX,yb+(yTop-yb)*(i+1)/n-0.07,zf-s*L*u,g); } PW['s'+s]=[WX,zf]; });
      PW.WX=WX; PW.NODES=NODES; PW.gH=gH; }

    // ═══ the valley cottages' porches ═══
    PORCHES.forEach(p=>{ try{ const b=p.b, ys=gy(p.cx+p.n[0]*0.4,p.cz+p.n[1]*0.4), Hp=ys+0.3, g=group(p.cx,0,p.cz,SG); g.rotation.y=Math.atan2(p.n[0],p.n[1]); p.H=Hp;
      // local: +z out from the wall, x along it
      const W2=p.wide/2, dp=p.dp;
      for(let i=0;i<Math.round(p.wide/0.3);i++) B(0.28,0.08,dp,S_(C.plank[i%4]),-W2+0.15+i*0.3,Hp-0.08,dp/2,g);
      B(p.wide,Hp-ys+0.25,0.12,S_(C.woodD),0,ys-0.25,dp-0.06,g); [-W2,W2].forEach(x=>B(0.12,Hp-ys+0.25,dp,S_(C.woodD),x,ys-0.25,dp/2,g));
      B(1.0,0.07,0.36,S_(C.plank[2]),0,Hp-0.17,dp+0.2,g);   // the step
      [-W2+0.1,W2-0.1].forEach(x=>post(g,x,Hp,Hp+2.05,dp-0.12,0.07,C.wood));
      const L2=Math.hypot(dp+0.2,0.28), pa=B(p.wide+0.3,0.09,L2,S_(C.shingle[(b.id.length)%3]),0,0,0,g); pa.position.set(0,Hp+2.2,dp/2); pa.rotation.x=Math.atan2(0.28,dp);
      B(p.wide,0.12,0.12,S_(C.woodD),0,Hp+1.98,dp-0.12,g);
      [[-W2+0.1,-0.5],[0.5,W2-0.1]].forEach(([a,c])=>{ if(c-a<0.3) return; B(c-a,0.06,0.07,S_(C.woodL),(a+c)/2,Hp+0.78,dp-0.12,g); for(let x=a;x<=c+0.01;x+=0.35) post(g,x,Hp,Hp+0.78,dp-0.12,0.025,C.woodL); });
      // a bench (and on some a rocking chair), a lantern on the post, pots of flowers
      const bx=-W2+0.85; B(1.1,0.08,0.38,S_(C.woodL),bx,Hp+0.4,0.32,g); [-0.45,0.45].forEach(d=>B(0.07,0.4,0.32,S_(C.woodD),bx+d,Hp,0.32,g)); B(1.1,0.4,0.05,S_(C.woodL),bx,Hp+0.5,0.12,g);
      p.seat=[bx,0.42]; lamp(g,W2-0.1,Hp+1.6,dp-0.3);
      [W2-0.35].forEach(x=>{ Cy(0.16,0.12,0.26,8,S_(0xa8643a),x,Hp,0.35,g); for(let f=0;f<3;f++) Sp(0.08,S_(C.flower[(f+b.id.length)%4]),x-0.08+f*0.08,Hp+0.32,0.35,g,5,4); });
      // the walk: the deck, stepped onto from anywhere along its open sides, the door at its back
      const a=[p.cx,p.cz], bb=[p.cx+p.n[0]*dp,p.cz+p.n[1]*dp]; ramp(a,bb,p.wide,Hp,Hp,'walk',{ground:1,porch:1});
      const toWp=(lx,lz)=>{ const c=Math.cos(g.rotation.y), s=Math.sin(g.rotation.y); return [p.cx+lx*c+lz*s,p.cz-lx*s+lz*c]; }; p.toW=toWp;
      // V379: the townsfolk walk round the porch's sides and rails and come up through the gap at its front (they'd gone straight through)
      const lbox=(ax,az,bx2,bz2)=>{ const p1=toWp(ax,az), p2=toWp(bx2,bz2); box(Math.min(p1[0],p2[0]),Math.min(p1[1],p2[1]),Math.max(p1[0],p2[0]),Math.max(p1[1],p2[1])); };
      lbox(-W2-0.08,0.15,-W2+0.08,dp); lbox(W2-0.08,0.15,W2+0.08,dp); lbox(-W2,dp-0.2,-0.55,dp-0.04); lbox(0.55,dp-0.2,W2,dp-0.04);
      { const q=toWp(bx,0.32), r=toWp(bx+0.6,0.55), s2=toWp(bx-0.6,0.12); OBU.push({x0:Math.min(r[0],s2[0]),z0:Math.min(r[1],s2[1]),x1:Math.max(r[0],s2[0]),z1:Math.max(r[1],s2[1]),y0:Hp-0.3,y1:Hp+0.6}); }
    }catch(e){ console.warn('hv porch',p.b.id,e); } });

    // ═══ yards: gardens, woodpiles, washing lines, a hen house; log steps up the hill ═══
    const YG=group(0,0,0,SG);
    const fence=(x0,z0,x1,z1,gap)=>{ const sides=[[x0,z0,x1,z0],[x1,z0,x1,z1],[x1,z1,x0,z1],[x0,z1,x0,z0]];
      sides.forEach(([ax,az,bx,bz],si)=>{ const L=Math.hypot(bx-ax,bz-az), n=Math.max(1,Math.round(L/1.1)); for(let i=0;i<=n;i++){ const u=i/n, x=ax+(bx-ax)*u, z=az+(bz-az)*u; if(gap&&si===gap[0]&&Math.abs(u-0.5)<0.18) continue; post(YG,x,gy(x,z)-0.1,gy(x,z)+0.9,z,0.05,C.woodD); }
        for(let i=0;i<n;i++){ const u=(i+0.5)/n; if(gap&&si===gap[0]&&Math.abs(u-0.5)<0.2) continue; const x=ax+(bx-ax)*u, z=az+(bz-az)*u, y=gy(x,z); [0.4,0.75].forEach(h=>{ const r=B(L/n,0.05,0.05,S_(C.woodL),0,0,0,YG); r.position.set(x,y+h,z); r.rotation.y=-Math.atan2(bz-az,bx-ax); }); } });
      box(x0-0.08,z0-0.08,x1+0.08,z0+0.08); box(x1-0.08,z0,x1+0.08,z1); box(x0-0.08,z1-0.08,x1+0.08,z1+0.08); box(x0-0.08,z0,x0+0.08,z1); };
    const garden=(x0,z0,x1,z1)=>{ fence(x0,z0,x1,z1); for(let z=z0+0.5;z<z1-0.3;z+=0.6) for(let x=x0+0.45;x<x1-0.3;x+=0.5){ const y=gy(x,z); const k=Math.round(x*7+z*3)%4; Sp(0.17,S_(C.leaf[k]),x,y+0.12,z,YG,6,4).scale.y=0.7; }
      B(x1-x0-0.3,0.04,z1-z0-0.3,S_(C.earth),(x0+x1)/2,gy((x0+x1)/2,(z0+z1)/2)-0.02,(z0+z1)/2,YG);
      for(let k=0;k<3;k++){ const x=x1-0.5, z=z0+0.6+k*0.5; Cy(0.02,0.03,1.5,4,S_(C.woodD),x,gy(x,z),z,YG); } };
    const woodpile=(x,z,ry)=>{ const g=group(x,gy(x,z),z,YG); g.rotation.y=ry||0; for(let r=0;r<4;r++) for(let k=0;k<6-r;k++){ const l=Cy(0.11,0.11,1.1,6,S_(C.log[(k+r)%4]),0,0,0,g); l.rotation.x=Math.PI/2; l.position.set(-0.6+k*0.22+r*0.11,0.11+r*0.19,0); }
      B(1.5,0.06,0.5,S_(C.shingle[1]),0.05,0.95,0,g).rotation.x=0.1; box(x-0.75,z-0.4,x+0.75,z+0.4); };
    const WASH=[];
    const washing=(ax,az,bx,bz)=>{ const ya=gy(ax,az), yb=gy(bx,bz); [[ax,az,ya],[bx,bz,yb]].forEach(([x,z,y])=>{ post(YG,x,y-0.1,y+1.75,z,0.05,C.woodD); box(x-0.1,z-0.1,x+0.1,z+0.1); });
      const L=Math.hypot(bx-ax,bz-az), ln=Cy(0.008,0.008,L,3,0xd8d0c0,0,0,0,YG); ln.rotation.z=Math.PI/2; ln.rotation.y=-Math.atan2(bz-az,bx-ax); ln.position.set((ax+bx)/2,(ya+yb)/2+1.7,(az+bz)/2);
      const n=Math.floor(L/0.55); for(let i=0;i<n;i++){ const u=(i+0.6)/(n+0.2), x=ax+(bx-ax)*u, z=az+(bz-az)*u, y=ya+(yb-ya)*u+1.68; const c=group(x,y,z,MOV); c.rotation.y=-Math.atan2(bz-az,bx-ax);
        const cl=B(0.42,0.5+(i%2)*0.15,0.02,S_(C.cloth[(i+Math.round(ax))%5]),0,-(0.5+(i%2)*0.15),0,c); WASH.push({c,ph:i*0.9+ax}); } };
    ANIM.push((dt,t)=>WASH.forEach(w=>{ w.c.rotation.x=Math.sin(t*1.7+w.ph)*0.22+0.12; }));
    const coop=(x,z,ry)=>{ const g=group(x,gy(x,z),z,YG); g.rotation.y=ry||0; B(1.3,0.8,1.0,S_(C.plank[1]),0,0.35,0,g); [-0.5,0.5].forEach(a=>[-0.4,0.4].forEach(b=>post(g,a,0,0.35,b,0.04))); const r=prism(1.5,0.5,1.2,S_(C.shingle[0])); r.position.set(0,1.15,0); g.add(r);
      const rp=B(0.3,0.04,0.7,S_(C.woodL),0,0,0,g); rp.position.set(0.75,0.18,0); rp.rotation.z=0.45; B(0.25,0.3,0.04,0x1a1612,0.4,0.5,0.51,g); box(x-0.75,z-0.6,x+0.75,z+0.6); };
    const steps=(pts)=>{ for(let i=0;i<pts.length-1;i++){ const [ax,az]=pts[i], [bx,bz]=pts[i+1], L=Math.hypot(bx-ax,bz-az), n=Math.max(1,Math.round(L/0.75)), an=Math.atan2(bz-az,bx-ax);
        for(let k=0;k<n;k++){ const u=(k+0.5)/n, x=ax+(bx-ax)*u, z=az+(bz-az)*u, y=gy(x,z); const l=Cy(0.08,0.08,1.2,5,S_(C.log[k%4]),0,0,0,YG); l.rotation.set(0,-an+Math.PI/2,Math.PI/2); l.position.set(x,y+0.02,z);
          const tr=B(1.15,0.04,0.6,S_(0x8a7a5a),0,0,0,YG); tr.position.set(x+Math.cos(an)*0.32,y-0.01,z+Math.sin(an)*0.32); tr.rotation.y=-an+Math.PI/2; } } };
    // (placed about the houses)
    const hp=id=>HOUSES.find(h=>h.id===id);
    { const o=hp('cooper'); garden(o.x-1.0,o.z+3.4,o.x+2.2,o.z+5.6); woodpile(o.x+3.6,o.z-1.2,Math.PI/2); }
    { const o=hp('saw'); woodpile(o.x+3.6,o.z+1.0,Math.PI/2); coop(o.x+4.2,o.z-1.9,Math.PI/2); }
    { const o=hp('lodge'); washing(o.x+4.3,o.z-2.2,o.x+4.5,o.z+1.8); }
    { const o=hp('goat'); garden(o.x-6.2,o.z-2.0,o.x-3.4,o.z+1.2); }
    { const o=hp('high'); washing(o.x-2.0,o.z-4.4,o.x+2.4,o.z-4.6); woodpile(o.x+0.4,o.z+4.7,0); }
    { const o=hp('trap'); woodpile(o.x-3.4,o.z-0.8,Math.PI/2); const rk=group(o.x+3.4,gy(o.x+3.4,o.z),o.z,YG); [-0.7,0.7].forEach(d=>post(rk,d,0,1.7,0,0.05,C.woodD)); B(1.6,0.06,0.06,S_(C.woodD),0,1.55,0,rk); for(let k=0;k<3;k++) B(0.32,0.5,0.03,S_([0x8a6a4a,0x6a5a4a,0x9a7a5a][k]),-0.45+k*0.45,1.0,0,rk); box(o.x+2.6,o.z-0.2,o.x+4.2,o.z+0.2); }
    { const o=hp('watch'); garden(o.x-1.4,o.z-6.4,o.x+2.0,o.z-4.0); }
    { const o=hp('down1'); garden(o.x-2.0,o.z+3.4,o.x+1.8,o.z+6.0); woodpile(o.x-3.6,o.z,Math.PI/2); washing(o.x+2.0,o.z-3.8,o.x+5.6,o.z-3.4); }
    { const o=hp('down2'); woodpile(o.x-3.8,o.z+0.6,Math.PI/2); coop(o.x+1.0,o.z-4.8,0); }
    // valley yards
    washing(79.4,79.4,79.6,76.0); garden(100.2,101.6,104.0,104.4); woodpile(92.0,99.2,0); washing(111.2,78.6,114.6,78.8);
    // log steps: from the south footbridge up the hillside past the cooper's, and up to the high houses
    steps([[121.4,109.6],[124.6,109.8],[127.6,108.4]]); steps([[128.6,109.0],[131.4,111.2],[134.6,112.4]]);

    // ═══ animals: hens, pigs in a pen, goats on the hill, a dog about the lanes ═══
    const BEASTS=[];
    const beast=(kind,x,z,R,speed,make)=>{ const g=group(x,gy(x,z),z,MOV); make(g); const H={g,kind,cx:x,cz:z,R,sp:speed,tx:x,tz:z,wait:Math.random()*4,ph:Math.random()*6}; if(typeof ANIM3!=='undefined'&&ANIM3.on&&kind!=='dog') try{ ANIM3.dress(g,kind,{}); }catch(e){} BEASTS.push(H); return H; };
    const hen=g=>{ Sp(0.16,0xf0ece0,0,0.2,0,g,6,5).scale.set(0.8,0.8,1.1); Sp(0.08,0xf0ece0,0,0.36,0.14,g,5,4); B(0.05,0.06,0.04,0xd84030,0,0.43,0.15,g); B(0.04,0.03,0.06,0xe8b040,0,0.36,0.24,g); [-0.05,0.05].forEach(x=>B(0.02,0.12,0.02,0xe8b040,x,0,0,g)); };
    const pig=g=>{ Sp(0.32,0xe8a8a0,0,0.36,0,g,7,5).scale.set(0.85,0.8,1.3); Sp(0.18,0xe8a8a0,0,0.4,0.4,g,6,5); Cy(0.08,0.08,0.06,6,0xd88a84,0,0.36,0.56,g).rotation.x=Math.PI/2; [[-0.15,-0.2],[0.15,-0.2],[-0.15,0.2],[0.15,0.2]].forEach(([x,z])=>B(0.08,0.2,0.08,0xd8948c,x,0,z,g)); };
    const goat=g=>{ Sp(0.26,0xece4d4,0,0.55,0,g,7,5).scale.set(0.8,0.85,1.4); Sp(0.14,0xece4d4,0,0.78,0.38,g,6,5); [-1,1].forEach(s=>{ const h=Co(0.03,0.22,4,0x8a7a6a,s*0.06,0.86,0.34,g); h.rotation.x=-0.5; }); B(0.05,0.12,0.05,0xd8d0c0,0,0.62,0.48,g);
      [[-0.12,-0.22],[0.12,-0.22],[-0.12,0.22],[0.12,0.22]].forEach(([x,z])=>B(0.06,0.36,0.06,0xd8d0c0,x,0,z,g)); };
    const dog=g=>{ const b=B(0.24,0.24,0.62,0x8a5a32,0,0.3,0,g); const hd=group(0,0.6,0.36,g); B(0.22,0.2,0.24,0x8a5a32,0,-0.05,0,hd); B(0.12,0.1,0.14,0x6a4428,0,-0.07,0.17,hd); Sp(0.03,0x1a1a1a,0,-0.04,0.25,hd,4,3); [-1,1].forEach(s=>B(0.06,0.14,0.08,0x5a3a22,s*0.09,0.1,-0.02,hd));
      const legs=[]; [[-0.08,-0.22],[0.08,-0.22],[-0.08,0.22],[0.08,0.22]].forEach(([x,z])=>{ const l=group(x,0.32,z,g); B(0.07,0.32,0.07,0x7a4e2c,0,-0.32,0,l); legs.push(l); }); const tail=group(0,0.48,-0.31,g); B(0.05,0.05,0.26,0x8a5a32,0,0,-0.12,tail).rotation.x=-0.6; g.userData.legs=legs; g.userData.tail=tail; };
    // hens round the coops and the valley; pigs in a pen by the barn; goats on the hill above Hannah's; the dog
    { const o=hp('saw'); for(let k=0;k<4;k++) beast('chicken',o.x+4.6+k*0.4,o.z-0.6,1.4,0.5,hen); }
    { const o=hp('down2'); for(let k=0;k<3;k++) beast('chicken',o.x+1.0+k*0.4,o.z-6.4,1.6,0.5,hen); }
    for(let k=0;k<3;k++) beast('chicken',98+k*0.5,84.6,2.6,0.5,hen);
    { const px=BARN.x-1.0, pz=BARN.z+5.6; fence(px-1.8,pz-1.4,px+1.8,pz+1.4); const tr=B(1.0,0.25,0.35,S_(C.woodD),px+1.0,gy(px+1.0,pz-0.9),pz-0.9,YG); for(let k=0;k<2;k++) beast('pig',px-0.6+k*1.0,pz+0.3,1.0,0.35,pig); }
    { const gx=153.6, gz=77.6; fence(gx-3.2,gz-2.4,gx+3.2,gz+2.4,[3]); for(let k=0;k<4;k++) beast('goat',gx-1.5+k,gz-0.5+(k%2),2.0,0.45,goat); }
    const DOG=beast('dog',108,92,0,1.6,dog); DOG.route=[[108,92],[96,92.4],[86,92.4],[86,89.6],[96,86.4],[112,93.2],[119.8,94.6],[124,94.4],[120.4,97.4],[124,94.4],[114,93.4]]; DOG.ri=0;
    ANIM.push((dt,t)=>{ BEASTS.forEach(H=>{ const g=H.g; if(H.kind==='dog'){ const [tx,tz]=H.route[H.ri], dx=tx-g.position.x, dz=tz-g.position.z, d=Math.hypot(dx,dz);
          if(H.wait>0){ H.wait-=dt; g.userData.tail.rotation.y=Math.sin(t*14)*0.6; g.userData.legs.forEach(l=>l.rotation.x=0); return; }
          if(d<0.2){ H.ri=(H.ri+1)%H.route.length; if(Math.random()<0.35) H.wait=2+Math.random()*4; return; }
          const s=Math.min(d,H.sp*dt); g.position.x+=dx/d*s; g.position.z+=dz/d*s; g.position.y=gy(g.position.x,g.position.z); g.rotation.y=Math.atan2(dx,dz); H.ph+=dt*12; g.userData.legs.forEach((l,i)=>l.rotation.x=Math.sin(H.ph+(i%2?Math.PI:0)+(i>1?Math.PI/2:0))*0.6); g.userData.tail.rotation.y=Math.sin(t*10)*0.4; return; }
        if(H.wait>0){ H.wait-=dt; return; }
        const dx=H.tx-g.position.x, dz=H.tz-g.position.z, d=Math.hypot(dx,dz); if(d<0.1){ H.wait=1+Math.random()*5; const a=Math.random()*6.28, r=Math.random()*H.R; H.tx=H.cx+Math.cos(a)*r; H.tz=H.cz+Math.sin(a)*r; return; }
        const s=Math.min(d,H.sp*dt); g.position.x+=dx/d*s; g.position.z+=dz/d*s; g.position.y=gy(g.position.x,g.position.z); g.rotation.y=Math.atan2(dx,dz); }); });

    // ═══ people: on their porches by day (indoors at night), at work ═══
    const FOLK=[];
    const sitter=(x,z,y,face,who,look,lines,sit)=>{ try{ const f=addPerson(world,scene,look,x,z,y,who,lines,{rest:face}); if(!f) return; f.still=true; f.y=y; f.rest=face; if(f.g){ f.g.position.y=y; f.g.rotation.y=face; } if(sit) f.sit=true; FOLK.push(f); return f; }catch(e){ console.warn('hv folk',who,e); } };
    const PORCH_SIT_Y=0.24;
    const porchSeat=(id,who,look,lines)=>{ const p=PORCHES.find(q=>q.b.id===id); if(!p||!p.toW) return; const [x,z]=p.toW(p.seat[0]+0.2,0.36); sitter(x,z,p.H+PORCH_SIT_Y,Math.atan2(p.n[0],p.n[1]),who,look,lines,true); };   /* V413: up on the bench's seat, not on the boards in front of it */
    porchSeat('hv_home2','Grandmother Lois','peasantF',['Sit a while, if your legs are tired. I’ve sat on this porch fifty summers.','I taught my daughter her letters from the Psalms, and she taught hers. “Thy word is a lamp unto my feet.”','The new houses up the hill? Young folk like a view. I like my own front step.']);
    porchSeat('hv_home6','Uncle Barnabas','peasant',['Whittling a whistle for the miller’s boy. Hold still and you’ll hear it when it’s done.','Barnabas means “son of encouragement”. I try to live up to it — come by any time you need a kind word.','The sawmill’s brought work to the vale. Good timber off the hill, good planks for the porches.']);
    porchSeat('hv_home7','Keturah','peasantF',['Shelling peas for supper. The garden’s been good to us this year.','“Consider the lilies of the field, how they grow.” I do, every morning, out here.','If you see Farmer Eli, tell him the peas are ready and so is his pie.']);
    porchSeat('tobias','Old Jethro','elder',['Tobias lets me sit on his porch. Best spot in the vale for watching the road.','I’ve seen knights come through before. None so polite as you.','When the bell rings on the Lord’s day, I’m first through the chapel door. Slowest, too.']);
    { const o=hp('lodge'); const [x,z]=toW(o,-1.25,o.d/2+0.42); sitter(x,z,o.H+PORCH_SIT_Y,ROT[o.face],'Old Silas','elder',['Built this lodge with my own hands, log by log, when the hill was all trees.','From my balcony I can see the whole vale. Go on up and look — the stair’s round the side.','“I will lift up mine eyes unto the hills.” I just never had to lift them far.'],true); }
    { const o=hp('goat'); const [x,z]=toW(o,-1.25,o.d/2+0.42); sitter(x,z,o.H+PORCH_SIT_Y,ROT[o.face],'Hannah the goatherd','peasantF',['My goats are up on the hill — the gate’s on the far side of their pen. Mind the billy, he butts.','Goat’s milk, goat’s cheese, and a goat’s opinion about everything.','I named the little white one Abigail. She’s wiser than the rest of them put together.'],true); }
    // at work: the sawyer at his saw, the watchman on his tower, a girl on the barn's loft landing feeding the goats hay
    const worker=(x,z,y,face,who,look,lines)=>sitter(x,z,y,face,who,look,lines,false);
    worker(MILLD.bx-0.9,MILLD.cz-0.6,MILLD.H,Math.PI/2,'Gideon the sawyer','peasant',['Mind the blade! The stream does the work — the wheel turns, the saw runs, and I feed it oak.','Every porch in this valley is planked from my saw. Good, honest boards.','Gideon in the Book threshed wheat in a winepress, hiding. I saw logs in the open and sing while I do it.']);
    worker(TOWER.x+0.5,TOWER.z-0.4,TW.H,-Math.PI/2,'Caleb the watchman','soldier',['All quiet on the east road. A merchant’s cart this morning, a shepherd at noon.','My namesake went up into the hills at eighty-five and said “give me this mountain”. I only climb this ladder.','You can see the whole vale from up here. Have a look out — I’ll mind the road.']);
    worker(PW.WX,98.2,(PW.NODES[4][1]+PW.NODES[5][1])/2,Math.PI/2,'A gate guard','soldier',['The palisade’s new, but the timber’s good — Gideon cut every stake.','We open the gate at dawn and keep a lantern lit all night.']);
    { const o=BARN; const [x,z]=toW(o,-1.5,-o.d/2-1.2); worker(x,z,gy(x,z),ROT[o.face]+Math.PI,'Mercy','child',['I’m helping Hannah with the goats! I get to climb the hay-loft ladder.','The loft smells like summer. Go up and see — but don’t fall in the hay.']); }
    // folk go in at night and come out in the morning
    // V379: at night the porch-sitters and the workers aren't just gone — they're indoors, in the house they sit by (or their own up the
    //  hill), by the hearth and then abed, with the rest of the household (rooms.js reads ROUTINE.residents for a home's room at night)
    const HOMEOF={'Grandmother Lois':'hv_home2','Uncle Barnabas':'hv_home6','Keturah':'hv_home7','Old Jethro':'hv_home4','Old Silas':'hvl_lodge','Hannah the goatherd':'hvl_goat','Gideon the sawyer':'hvl_saw','Mercy':'hvl_goat'};
    if(typeof ROUTINE!=='undefined'&&ROUTINE.addResident) FOLK.forEach(f=>{ const id=HOMEOF[f.who]; if(!id) return; const look=f.look||(/Lois|Keturah|Hannah/.test(f.who)?'peasantF':/Silas|Jethro/.test(f.who)?'elder':/Mercy/.test(f.who)?'child':'peasant');
      ROUTINE.addResident(id,{who:f.who.replace(' the goatherd',''),key:'hv:'+id+':'+look,town:'Hearthvale',lines:(f.lines||[]).slice(0,1).concat(['Come in out of the dark, knight. There’s room by the fire.']),idle:'clasped'}); });
    let wasNight=null; const setFolk=n=>{ FOLK.forEach(f=>{ if(!f.g) return; const out=!n||/watchman|gate guard/.test(f.who); f.g.visible=out; const k=world.folk.indexOf(f); if(out&&k<0) world.folk.push(f); if(!out&&k>=0) world.folk.splice(k,1); }); };

    mergeStatic(SG);
    // night: lanterns and the brazier lit, windows glowing; day: the folk out
    world.anim.push((t,dt)=>{ dt=Math.min(0.1,dt||0.016); const P=ENGINE.P; if(Math.abs(P.x-100)>90||Math.abs(P.z-90)>70) return; const tt=performance.now()/1000;
      const n=isNight(); if(n!==wasNight){ wasNight=n; NIGHT.forEach(q=>{ if(q.win) q.win.material=n?LIT:DARK; else q.visible=n; }); setFolk(n); }
      ANIM.forEach(f=>f(dt,tt)); });
    const W=ROOFWALK.attach(world,{box:[34,52,170,132],SURF,RAMP,OBU,OBG,LAD,key:'atHv',ladWho:'A ladder'});
    // ═══ V379: the log houses and the mill, inside (folk at home; the two-storey houses have an upstairs, in by the balcony too; something in each to find) ═══
    try{ rooms(world,MILLD); }catch(e){ console.warn('hv rooms',e); }
    world.hearthvale={get up(){ return W.up; },set up(v){ W.up=v; },surf:W.surf,cm:W.cm,SURF,RAMP,OBG,OBU,LAD,HOUSES,BARN,MILL:MILLD,TW,PW,PORCHES,FOLK,BEASTS}; }
  return {attach,decor,shape};
})();
