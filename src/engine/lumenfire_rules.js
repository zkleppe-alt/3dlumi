// ════════════════════════════════════════════════════════════════
//  LUMENFIRE RULES (V308) — Zak's tabletop game "Lumenfire" (prototype v0.2, Knights of Luminar), its rules engine and its
//  computer players, taken as they are from his prototype page (claude.ai artifact "Lumenfire Prototype"). Played in the inns
//  on a real board with carved pieces by engine/lumen3d.js. Globals: Lumenfire, LumenAI.
// ════════════════════════════════════════════════════════════════
// Lumenfire v0.1 rules engine (shared by simulator and playable page)
(function (root) {
  const CLASSES = {
    Torchbearer: { mv: 2, atk: 0, def: 1, icon: 'T' },
    Guardian:    { mv: 1, atk: 1, def: 2, icon: 'G' },
    Striker:     { mv: 2, atk: 2, def: 1, icon: 'S' },
    Ranger:      { mv: 2, atk: 1, def: 1, icon: 'R' },
    Stryker:     { mv: 3, atk: 1, def: 1, icon: 'Y' },
    Psalmist:    { mv: 2, atk: 1, def: 1, icon: 'P' },
    // Kingdom's Last Knight roster
    Valor:       { mv: 2, atk: 2, def: 1, icon: 'V' },
    Guard:       { mv: 1, atk: 1, def: 2, icon: 'G' },
    Faith:       { mv: 2, atk: 1, def: 2, icon: 'F' },
    Templar:     { mv: 2, atk: 2, def: 2, icon: 'T' },
  };
  const SHIELD = { Guardian: 1, Guard: 1 }, HEALER = { Psalmist: 1, Faith: 1 }, CHARGE = { Stryker: 1, Valor: 1 };
  const DEFAULTS = {
    players: 2, rings: 5, spokes: 16,
    turnMode: 'alternate',   // 'single' | 'alternate' | 'army'
    heal: 'literal',         // 'literal' (as written) | 'downed'
    healOn: 5,
    ignite: 'tbOnly',        // 'tbOnly' | 'anyCarrier'
    ownGoalBlock: true,      // true = units may stand on their own goal (as written)
    hitOn: 5,
    tbDef: 1, tbMove: 2, rangerRange: 3,
    flex: 'Striker',
    roster: 'v01',           // 'v01' | 'klk'
    engage: false,           // moving next to an enemy ends movement (Templar exempt)
    flank: false,            // +1 attack die per other friend next to the target (max 2)
    rangerMelee: false,
    lastStanding: false,     // 4 players: a burned castle knocks that player out; last one left wins
    torchFall: 'drop',       // 'drop' on the spot | 'home': your piece nearest your castle takes it up
    faith: 'heal',           // 'heal' (needs heal:'downed') | 'bless': reroll one failed die next to a Faith Knight
    rangerPin: false,        // a Ranger may shoot the Torchbearer once another enemy stands next to it
    rangerHitsTB: false,     // Rangers ignore the Torchbearer surround rule
    tbSurround: 0,           // Torchbearer only attackable when this many enemies are next to it      // Ranger may also strike an adjacent enemy
    maxRounds: 40,
  };
  const HOMES = { 2: [0, 8], 4: [0, 4, 8, 12] };
  const COLORS = ['#d9473f', '#4f86d6', '#5aa457', '#a774cf'];
  const NAMES = ['North', 'South', 'East', 'West'];

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildBoard(rings, spokes) {
    const id = (r, p) => 1 + (r - 1) * spokes + (((p % spokes) + spokes) % spokes);
    const n = 1 + rings * spokes;
    const adj = Array.from({ length: n }, () => []);
    const nodes = [{ r: 0, p: 0 }];
    const link = (a, b) => { adj[a].push(b); adj[b].push(a); };
    for (let r = 1; r <= rings; r++) for (let p = 0; p < spokes; p++) nodes.push({ r, p });
    for (let r = 1; r <= rings; r++) for (let p = 0; p < spokes; p++) {
      link(id(r, p), id(r, p + 1));
      if (r === 1) link(0, id(1, p)); else link(id(r, p), id(r - 1, p));
    }
    // all-pairs distances
    const dist = [];
    for (let s = 0; s < n; s++) {
      const d = new Array(n).fill(99); d[s] = 0; const q = [s];
      while (q.length) { const x = q.shift(); for (const y of adj[x]) if (d[y] > d[x] + 1) { d[y] = d[x] + 1; q.push(y); } }
      dist.push(d);
    }
    return { n, adj, nodes, id, dist, rings, spokes };
  }

  function newGame(cfgIn, seed) {
    const cfg = Object.assign({}, DEFAULTS, cfgIn || {});
    const B = buildBoard(cfg.rings, cfg.spokes);
    const R = cfg.rings, sp = cfg.spokes, step = sp / 16;
    const homes = HOMES[cfg.players].map(h => h * step);
    const order = cfg.players === 4 ? [0, 2, 1, 3] : [0, 1]; // clockwise N,E,S,W
    const players = homes.map((h, i) => ({
      i, home: h, goal: B.id(R, h), color: COLORS[i], name: cfg.players === 4 ? ['North', 'East', 'South', 'West'][i] : NAMES[i],
    }));
    const units = [];
    const roster = cfg.roster === 'klk' ? [
      ['Torchbearer', R - 1, 0], ['Guard', R - 1, -1], ['Faith', R - 1, 1],
      ['Valor', R, -1], ['Templar', R, 1], ['Ranger', R, -2], [cfg.flex, R, 2],
    ] : [
      ['Torchbearer', R - 1, 0], ['Guardian', R - 1, -1], ['Psalmist', R - 1, 1],
      ['Striker', R, -1], ['Stryker', R, 1], ['Ranger', R, -2], [cfg.flex, R, 2],
    ];
    players.forEach(pl => roster.forEach(([cls, r, off]) => {
      units.push({ id: units.length, owner: pl.i, cls, node: B.id(r, pl.home + off), alive: true, downed: false,
        acted: false, torch: cls === 'Torchbearer' ? pl.i : null, healedRound: -1 });
    }));
    const s = {
      cfg, B, players, units, torches: players.map(p => ({ owner: p.i, node: null })),
      turn: 0, round: 1, actions: 0, winner: null, draw: false, log: [], rand: rng(seed || (Date.now() & 0xffff)),
      stats: { attacks: 0, kills: 0, tbDeaths: 0, heals: 0, blocks: 0 },
    };
    log(s, `${players[0].name} moves first.`);
    return s;
  }

  function log(s, m) { s.log.push(m); if (s.log.length > 200) s.log.shift(); }
  const C = (s, u) => {
    const c = Object.assign({}, CLASSES[u.cls]);
    if (u.cls === 'Torchbearer') { c.def = s.cfg.tbDef; c.mv = s.cfg.tbMove; }
    return c;
  };
  const occ = (s, node) => s.units.find(u => u.alive && u.node === node);
  const isGoal = (s, node) => s.players.find(p => p.goal === node && !p.out);

  function canActivate(s, u) {
    if (!u.alive || u.downed || u.owner !== s.turn || s.winner !== null) return false;
    if (s.cfg.turnMode === 'single') return true;
    return !u.acted;
  }

  function moveTargets(s, u, mv) {
    mv = mv === undefined ? C(s, u).mv : mv;
    const res = new Map(); const q = [[u.node, 0]]; const seen = new Set([u.node]);
    while (q.length) {
      const [x, d] = q.shift(); if (d === mv) continue;
      if (x !== u.node && engaged(s, u, x)) continue; // must stop next to an enemy
      for (const y of s.B.adj[x]) {
        if (seen.has(y) || occ(s, y)) continue;
        seen.add(y); res.set(y, d + 1); q.push([y, d + 1]);
      }
    }
    if (!s.cfg.ownGoalBlock) res.delete(s.players[u.owner].goal);
    return [...res.keys()];
  }

  function engaged(s, u, node) {
    if (!s.cfg.engage || u.cls === 'Templar') return false;
    return s.B.adj[node].some(y => { const e = occ(s, y); return e && e.owner !== u.owner && !e.downed; });
  }

  function rangedDist(s, from, to, max) { // shortest path whose intermediate spaces are all empty
    const q = [[from, 0]]; const seen = new Set([from]);
    while (q.length) {
      const [x, d] = q.shift(); if (d >= max) continue;
      for (const y of s.B.adj[x]) {
        if (seen.has(y)) continue; seen.add(y);
        if (y === to) return d + 1;
        if (!occ(s, y)) q.push([y, d + 1]);
      }
    }
    return 99;
  }

  function attackTargets(s, u, from) {
    from = from === undefined ? u.node : from;
    const c = C(s, u); if (!c.atk) return [];
    return s.units.filter(t => t.alive && t.owner !== u.owner && (u.cls === 'Ranger'
      ? (s.B.dist[from][t.node] >= 2 && rangedDist(s, from, t.node, s.cfg.rangerRange) <= s.cfg.rangerRange) || (s.cfg.rangerMelee && s.B.dist[from][t.node] === 1)
      : s.B.dist[from][t.node] === 1) && tbExposed(s, u, t, from));
  }
  // Viking-chess rule: the Torchbearer can only be struck from next to it, and only once
  // at least cfg.tbSurround enemies (the attacker included) stand next to it.
  function tbExposed(s, u, t, from) {
    const k = s.cfg.tbSurround; if (!k || t.cls !== 'Torchbearer' || t.downed) return true;
    if (s.cfg.rangerHitsTB && u.cls === 'Ranger') return true;
    const ranged = s.cfg.rangerPin && u.cls === 'Ranger';
    if (s.B.dist[from][t.node] !== 1 && !ranged) return false;
    // the attacker counts as one of the besiegers (a Ranger counts from range when rangerPin is on)
    const n = s.units.filter(e => e.alive && !e.downed && e.owner !== t.owner && e !== u && s.B.dist[e.node][t.node] === 1).length + 1;
    return n >= k;
  }

  function support(s, t) {
    return s.units.find(g => g.alive && !g.downed && SHIELD[g.cls] && g.owner === t.owner && g !== t && s.B.dist[g.node][t.node] === 1);
  }

  function torchOf(s, u) { return u.torch; }
  function canIgnite(s, u) {
    if (u.torch !== u.owner) return false;
    if (s.cfg.ignite === 'tbOnly' && u.cls !== 'Torchbearer') return false;
    const g = isGoal(s, u.node); return !!g && g.i !== u.owner && u.arrived !== s.actions;
  }
  function canPickup(s, u) {
    const t = s.torches[u.owner]; return t.node === u.node && u.torch === null;
  }
  function healTargets(s, u) {
    if (!HEALER[u.cls] || s.cfg.heal !== 'downed') return [];
    return s.units.filter(t => t.alive && t.downed && t.owner === u.owner && s.B.dist[u.node][t.node] === 1 && t.healedRound !== s.round);
  }

  function roll(s, n) { const r = []; for (let i = 0; i < n; i++) r.push(1 + Math.floor(s.rand() * 6)); return r; }

  function remove(s, t) {
    t.alive = false; s.stats.kills++;
    if (t.cls === 'Torchbearer') s.stats.tbDeaths++;
    if (t.torch !== null) {
      const o = t.torch; t.torch = null;
      const heirs = s.units.filter(x => x.alive && !x.downed && x.owner === o && x.torch === null);
      if (s.cfg.torchFall === 'home' && heirs.length) {
        const g = s.players[o].goal; heirs.sort((a, b) => s.B.dist[a.node][g] - s.B.dist[b.node][g]);
        heirs[0].torch = o; log(s, `${s.players[o].name}'s flame returns home — the ${heirs[0].cls} takes it up.`);
      } else { s.torches[o].node = t.node; log(s, `${s.players[t.owner].name}'s torch falls to the ground!`); }
    }
  }

  function flankers(s, u, t) {
    if (!s.cfg.flank) return 0;
    return Math.min(2, s.units.filter(f => f.alive && !f.downed && f !== u && f.owner === u.owner && C(s, f).atk && s.B.dist[f.node][t.node] === 1).length);
  }
  function dice(s, u, t) { // [attack dice, defense dice]
    const g = support(s, t);
    return [C(s, u).atk + flankers(s, u, t), t.downed ? 0 : C(s, t).def + (g ? 1 : 0)];
  }
  function attack(s, u, t) {
    const g = support(s, t), fl = flankers(s, u, t);
    const [aN, dN] = dice(s, u, t);
    const a = roll(s, aN), d = roll(s, dN);
    if (s.cfg.faith === 'bless') { // a Faith Knight (or a friend next to one) rerolls one failed die
      const blessed = x => s.units.some(f => f.alive && !f.downed && f.cls === 'Faith' && f.owner === x.owner && (f === x || s.B.dist[f.node][x.node] === 1));
      for (const [arr, x] of [[a, u], [d, t]]) if (blessed(x)) { const i = arr.findIndex(v => v < s.cfg.hitOn); if (i >= 0) arr[i] = roll(s, 1)[0]; }
    }
    const hits = a.filter(x => x >= s.cfg.hitOn).length, blocks = d.filter(x => x >= s.cfg.hitOn).length;
    s.stats.attacks++;
    let res;
    if (hits > blocks) {
      if (s.cfg.heal === 'downed' && !t.downed) { t.downed = true; res = 'DOWNED'; }
      else { remove(s, t); res = 'DEFEATED'; }
    } else res = 'survives';
    log(s, `${s.players[u.owner].name} ${u.cls} → ${s.players[t.owner].name} ${t.cls}: atk [${a.join(',')}] vs def [${d.join(',')}]${fl ? ` (+${fl} flank)` : ''}${g ? ' (+shield)' : ''} — ${res}`);
    return { a, d, hits, blocks, res };
  }

  // action: {type, unit, dest?, target?}
  function apply(s, act) {
    if (s.winner !== null) return;
    if (act.type === 'endTurn') { endTurn(s); return; }
    const u = s.units[act.unit];
    if (!canActivate(s, u)) throw new Error('cannot activate');
    s.actions++;
    const P = s.players[u.owner].name;
    let out = null;
    switch (act.type) {
      case 'move':
        if (!moveTargets(s, u).includes(act.dest)) throw new Error('bad move');
        u.node = act.dest; u.arrived = s.actions; log(s, `${P} ${u.cls} moves.`);
        if (act.target !== undefined && act.target !== null) {
          if (!CHARGE[u.cls]) throw new Error('only charge units');
          const t = s.units[act.target];
          if (!attackTargets(s, u).includes(t)) throw new Error('bad target');
          out = attack(s, u, t);
        }
        break;
      case 'attack': {
        const t = s.units[act.target];
        if (!attackTargets(s, u).includes(t)) throw new Error('bad target');
        out = attack(s, u, t); break;
      }
      case 'pickup':
        if (!canPickup(s, u)) throw new Error('no torch');
        u.torch = u.owner; s.torches[u.owner].node = null; log(s, `${P} ${u.cls} takes up the torch.`); break;
      case 'ignite':
        if (!canIgnite(s, u)) throw new Error('cannot ignite');
        {
          const fallen = isGoal(s, u.node);
          if (s.cfg.lastStanding && s.players.filter(p => !p.out).length > 2) {
            fallen.out = true;
            for (const x of s.units) if (x.alive && x.owner === fallen.i) { x.alive = false; x.torch = null; }
            s.torches[fallen.i].node = null;
            log(s, `🔥 ${P} burns ${fallen.name}'s stronghold — ${fallen.name} is out!`);
            u.acted = true; checkElim(s); if (s.winner === null) endTurn(s); return out;
          }
          s.winner = u.owner; log(s, `🔥 ${P} ignites ${fallen.name}'s stronghold and WINS!`); return out;
        }
      case 'heal': {
        const t = s.units[act.target];
        if (!healTargets(s, u).includes(t)) throw new Error('bad heal');
        const r = roll(s, 1)[0]; t.healedRound = s.round;
        if (r >= s.cfg.healOn) { t.downed = false; s.stats.heals++; }
        log(s, `${P} ${u.cls} prays over ${t.cls}: [${r}] — ${r >= s.cfg.healOn ? 'restored!' : 'no effect'}`); break;
      }
      case 'pass': log(s, `${P} ${u.cls} holds.`); break;
      default: throw new Error('unknown');
    }
    u.acted = true;
    checkElim(s);
    if (s.winner !== null) return out;
    const mode = s.cfg.turnMode;
    if (mode !== 'army' || !s.units.some(x => canActivate(s, x))) endTurn(s);
    return out;
  }

  function checkElim(s) {
    for (const p of s.players) if (!p.out && !s.units.some(u => u.alive && u.owner === p.i)) { p.out = true; log(s, `${p.name}'s army has fallen — ${p.name} is out!`); }
    const live = s.players.filter(p => !p.out);
    if (live.length === 1) { s.winner = live[0].i; log(s, `${live[0].name} is the last army standing and WINS.`); }
  }

  function endTurn(s) {
    // downed units of the player whose turn is ending that weren't restored are lost
    if (s.cfg.heal === 'downed') for (const u of s.units) if (u.alive && u.downed && u.owner === s.turn) { remove(s, u); log(s, `${s.players[u.owner].name} ${u.cls} is lost.`); }
    checkElim(s); if (s.winner !== null) return;
    const n = s.players.length, mode = s.cfg.turnMode;
    const alive = p => s.units.some(u => u.alive && u.owner === p);
    if (mode === 'alternate') {
      for (let k = 1; k <= n; k++) {
        const p = (s.turn + k) % n;
        if (s.units.some(u => u.alive && !u.downed && u.owner === p && !u.acted)) { s.turn = p; return; }
      }
      newRound(s); return;
    }
    let p = s.turn;
    for (let k = 1; k <= n; k++) { p = (s.turn + k) % n; if (alive(p)) break; }
    if (p <= s.turn) { s.turn = p; newRound(s, true); } else s.turn = p;
  }

  function newRound(s, keepTurn) {
    s.round++;
    for (const u of s.units) u.acted = false;
    if (!keepTurn) {
      s.turn = s.round % 2 === 0 && s.cfg.players === 2 ? 1 : 0; // alternate who starts each round
      if (!s.units.some(u => u.alive && !u.downed && u.owner === s.turn)) s.turn = (s.turn + 1) % s.players.length;
    }
    if (s.round > s.cfg.maxRounds) { s.winner = -1; s.draw = true; log(s, 'Round limit reached — draw.'); return; }
    if (s.cfg.turnMode !== 'single') log(s, `Round ${s.round} — ${s.players[s.turn].name} to play.`);
  }

  root.Lumenfire = { CLASSES, SHIELD, HEALER, CHARGE, dice, flankers, engaged, DEFAULTS, newGame, moveTargets, attackTargets, canActivate, canIgnite, canPickup, healTargets, apply, C, occ, isGoal, support, rangedDist };
})(typeof window !== 'undefined' ? window : module.exports);
// Heuristic AI for Lumenfire. style: 'balanced' | 'rush' | 'turtle'
(function (root) {
  const L = root.Lumenfire || require('./engine.js').Lumenfire;
  const binom = (n, k, p) => { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return c * p ** k * (1 - p) ** (n - k); };
  function pkill(a, d, p) { let s = 0; for (let h = 0; h <= a; h++) for (let x = 0; x <= d; x++) if (h > x) s += binom(a, h, p) * binom(d, x, p); return s; }

  function carrierOf(s, owner) { return s.units.find(u => u.alive && u.torch === owner); }
  function enemyGoals(s, owner) { return s.players.filter(p => p.i !== owner && !p.out).map(p => p.goal); }

  function threat(s, me, node) { // expected chance an enemy can hit this node next turn (rough)
    let t = 0;
    for (const e of s.units) {
      if (!e.alive || e.downed || e.owner === me.owner) continue;
      const c = L.C(s, e); if (!c.atk) continue;
      const d = s.B.dist[e.node][node];
      const reach = e.cls === 'Ranger' ? c.mv + s.cfg.rangerRange : c.mv + 1;
      if (d <= reach) t += pkill(c.atk, L.C(s, me).def, (7 - s.cfg.hitOn) / 6);
    }
    return t;
  }

  function scoreActions(s, u, style) {
    const p = (7 - s.cfg.hitOn) / 6, out = [];
    const me = s.players[u.owner];
    const myCarrier = carrierOf(s, u.owner);
    const enemyCarriers = s.units.filter(x => x.alive && x.torch !== null && x.owner !== u.owner);
    const goals = enemyGoals(s, u.owner);
    const D = s.B.dist;
    const value = t => (t.torch !== null ? 60 : 10) + (t.downed ? 5 : 0);
    const atkScore = (from, t) => {
      const saved = u.node; u.node = from; const [a, d] = L.dice(s, u, t); u.node = saved;
      return 100 * pkill(a, d, p) * value(t);
    };
    if (L.canIgnite(s, u)) out.push({ a: { type: 'ignite', unit: u.id }, v: 1e6 });
    if (L.canPickup(s, u)) out.push({ a: { type: 'pickup', unit: u.id }, v: 5000 });
    for (const t of L.healTargets(s, u)) out.push({ a: { type: 'heal', unit: u.id, target: t.id }, v: 100 * ((7 - s.cfg.healOn) / 6) * value(t) * 1.2 });
    for (const t of L.attackTargets(s, u)) out.push({ a: { type: 'attack', unit: u.id, target: t.id }, v: atkScore(u.node, t) });

    const nearestGoal = n => Math.min(...goals.map(g => D[n][g]));
    const posVal = n => {
      if (u.torch === u.owner && (s.cfg.ignite === 'anyCarrier' || u.cls === 'Torchbearer')) {
        const w = style === 'rush' ? 60 : style === 'turtle' ? 15 : 35;
        const tw = style === 'rush' ? 15 : style === 'turtle' ? 80 : 40;
        return -w * nearestGoal(n) - tw * threat(s, u, n) + (goals.includes(n) ? 200 : 0);
      }
      let v = 0;
      // dropped own torch: go get it
      const ot = s.torches[u.owner];
      if (ot.node !== null) v -= 30 * D[n][ot.node];
      // intercept enemy carriers, especially those near my goal
      for (const ec of enemyCarriers) {
        const urgency = 1 + Math.max(0, 6 - D[ec.node][me.goal]);
        v -= (style === 'turtle' ? 8 : 5) * urgency * Math.max(0, D[n][ec.node] - (u.cls === 'Ranger' ? 2 : 1));
        if (style !== 'rush') {
          // stand in the carrier's road to my castle
          const g = me.goal, onRoad = D[ec.node][n] + D[n][g] === D[ec.node][g] && D[ec.node][n] <= 3;
          if (onRoad) v += 6 * urgency;
          // complete a pin: be the second piece next to the carrier
          if (D[n][ec.node] === 1) {
            const pinned = s.B.adj[ec.node].some(y => { const f = L.occ(s, y); return f && f !== u && f.owner === u.owner; });
            v += pinned ? 40 : 15;
          }
        }
      }
      // block own goal when an enemy carrier is close (only possible if allowed)
      if (n === me.goal) {
        const close = enemyCarriers.some(ec => D[ec.node][me.goal] <= L.C(s, ec).mv * 2 + 1);
        if (close) v += 900; else v -= 5;
      }
      // escort own carrier
      if (myCarrier && myCarrier !== u) v -= (style === 'rush' ? 6 : 3) * Math.max(0, D[n][myCarrier.node] - 1);
      if (u.cls === 'Torchbearer') v -= 0; // torchless TB
      v -= 10 * threat(s, u, n) / (L.SHIELD[u.cls] ? 2 : 1);
      // formation: stay next to friends (shield, flank)
      if (s.cfg.flank || s.cfg.engage) v += 2 * s.B.adj[n].filter(y => { const f = L.occ(s, y); return f && f !== u && f.owner === u.owner; }).length;
      // seek combat: approach nearest enemy
      const foes = s.units.filter(e => e.alive && e.owner !== u.owner);
      if (foes.length) v -= (style === 'turtle' ? 1 : 3) * Math.min(...foes.map(e => D[n][e.node]));
      return v;
    };
    const here = posVal(u.node);
    for (const dest of L.moveTargets(s, u)) {
      const mv = posVal(dest) - here;
      if (L.CHARGE[u.cls]) {
        const saved = u.node; u.node = dest;
        let best = null, bv = 0;
        for (const t of L.attackTargets(s, u)) { const v = atkScore(dest, t); if (v > bv) { bv = v; best = t; } }
        u.node = saved;
        out.push({ a: { type: 'move', unit: u.id, dest, target: best ? best.id : null }, v: mv + bv });
      } else out.push({ a: { type: 'move', unit: u.id, dest }, v: mv });
    }
    out.push({ a: { type: 'pass', unit: u.id }, v: -1 });
    return out;
  }

  function choose(s, style) {
    let best = null;
    for (const u of s.units) if (L.canActivate(s, u)) for (const c of scoreActions(s, u, style)) {
      const v = c.v + s.rand() * 2; if (!best || v > best.v) best = { a: c.a, v };
    }
    return best ? best.a : { type: 'endTurn' };
  }
  root.LumenAI = { choose, pkill };
})(typeof window !== 'undefined' ? window : module.exports);
