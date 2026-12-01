// ════════════════════════════════════════════════════════════════
//  INNPLAN (V301) — each village's inn its own common room. Every plan keeps what the inn's people and doors need where it
//  was (the bar along the north with the keeper behind it, the stair up in the north-east corner, the door in the south wall,
//  the bard's corner, the notice board, the way through to the keeper's room on the east); what changes is everything else:
//  Ironhold's long feasting tables under two iron wheels, Saltmere's taproom of little tables under strung floats and nets,
//  Thornwood's one great board down the middle, Dusthaven's rugs and cushions round low brass tables, Crystalpeak's pilgrims'
//  table by the big fire, Ashfield's new tables in rows, Stormgate's booths and gilt chandeliers on a carpet, Shadowmere's
//  dim booths under glowing lanterns. Hearthvale keeps the one it has (WORLD_DATA.siRooms.inn0).
//  INNPLAN(town) → a room for objectRoom, or null
// ════════════════════════════════════════════════════════════════
const INNPLAN=(()=>{
  const BASE={W:16,H:11,door:[7,8],keep:[7,1],stairs:[[14,1,10]]};
  const COMMON=[['bar',5,2,6,1],['bard',1,9],['board',3,10,1,1,0]];
  const C=(x,y)=>['chair',x,y], T=(x,y,w,h)=>['table',x,y,w||1,h||1];
  const P={
    1:{ wall:[['hearth',1,2],['kegs',5,6],['window',12]], objs:[['armchair',1,3],['hearthrug',1,2,4,2,0],
        ['btable',2,5,4,1],C(2,4),C(4,4),C(3,6),C(5,6),['btable',9,5,4,1],C(9,4),C(11,4),C(10,6),C(12,6),
        T(2,8,2,1),C(1,8),C(4,8),T(10,8,2,1),C(12,8),['kegs2',12,9,2,1],['wheel',2,5,4,1,0],['wheel',9,5,4,1,0]] },
    2:{ wall:[['hearth',1,2],['kegs',5,6],['nets',11]], objs:[['armchair',1,3],['hearthrug',1,2,3,2,0],
        T(2,5),C(1,5),C(3,5),T(5,6),C(4,6),C(6,6),T(10,5),C(9,5),C(11,5),T(12,7),C(11,7),C(13,7),T(3,8),C(2,8),C(4,8),
        ['booth',14,4,1,3],['barrel',10,8],['kegs2',11,9,2,1],['floats',2,4,11,1,0]] },
    3:{ wall:[['hearth',1,2],['kegs',5,6],['window',12]], objs:[['armchair',1,3],['armchair',3,3],['hearthrug',1,2,4,3,0],
        ['btable',5,6,5,1],C(5,5),C(7,5),C(9,5),C(5,7),C(9,7),['booth',14,4,1,4],['btable',13,5,1,2],T(2,8),C(1,8),C(3,8),
        ['kegs2',11,9,2,1],['plant',13,9],['plant',1,6]] },
    4:{ wall:[['hearth',1,2],['kegs',5,6],['carpetw',11]], objs:[['rugs',2,5,5,3,0],['lowtable',4,6],['cushions',3,5,3,3,0],
        ['rugs',9,5,5,3,0],['lowtable',11,6],['cushions',10,5,3,3,0],['brass',2,4,11,1,0],['pot',13,9],['pot',1,6],['kegs2',10,9,2,1]] },
    5:{ wall:[['hearth',1,2],['kegs',5,6],['window',12]], objs:[['armchair',1,3],['armchair',3,4],['hearthrug',1,2,4,3,0],
        ['btable',4,6,7,1],C(4,5),C(6,5),C(9,5),C(4,7),C(5,7),C(10,7),['booth',14,4,1,4],['btable',13,5,1,2],T(2,8),C(3,8),
        ['kegs2',11,9,2,1],['wheel',4,6,7,1,0]] },
    6:{ wall:[['hearth',1,2],['kegs',5,6],['window',12]], objs:[['armchair',1,3],['armchair',3,3],['hearthrug',1,2,4,2,0],
        T(2,5,2,1),C(1,5),C(4,5),T(2,7,2,1),C(1,7),C(4,7),T(10,5,2,1),C(9,5),C(12,5),T(10,7,2,1),C(9,7),C(12,7),
        ['kegs2',11,9,2,1],['plant',13,9],['wheel',5,4,6,1,0]] },
    7:{ wall:[['hearth',1,2],['kegs',5,6],['window',12]], objs:[['armchair',2,3],['booth',1,4,1,4],['btable',2,5,1,2],['booth',14,4,1,4],['btable',13,5,1,2],
        T(5,5,2,1),C(4,5),C(7,5),T(9,5,2,1),C(8,5),C(11,5),['carpet',5,7,6,2,0],['chandelier',5,5,2,1,0],['chandelier',9,5,2,1,0],['kegs2',11,9,2,1],['plant',13,9]] },
    8:{ wall:[['hearth',1,2],['kegs',5,6],['window',12]], objs:[['armchair',1,3],['booth',14,4,1,4],['btable',13,5,1,2],
        T(3,6,2,1),C(2,6),C(5,6),T(9,7,2,1),C(9,6),C(11,7),['brass',3,4,9,1,0],['kegs2',11,9,2,1],['hearthrug',1,2,3,2,0]] } };
  return town=>{ const p=P[town]; if(!p||window.NO_INNPLAN) return null; return Object.assign({},BASE,{wall:p.wall,objs:COMMON.concat(p.objs)}); };
})();
