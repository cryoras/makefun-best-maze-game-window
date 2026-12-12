// SPDX-License-Identifier: MIT
// These reproducible editorial states use the same collection, reveal and finish logic as play.
Atlas.shot = name => {
  const A = Atlas;
  A.start(name === 'late' ? 4 : name === 'complete' ? 1 : name === 'map' ? 0 : 2, Number(new URLSearchParams(location.search).get('seed')) || 261213);
  const s = A.s, m = s.maze;
  const visit = id => { const c = m.cells[id]; s.x = c.x + .5; s.y = c.y + .5; A.enter(id); A.reveal(); };
  if (name === 'late') for (const guard of m.guards) for (const id of A.path(m, s.cell, guard.id)) visit(id);
  let targets = m.items.filter(it => it.type === 'key').map(it => it.id);
  if (name === 'late') targets = targets.slice(0, 2);
  if (name === 'map') targets = targets.slice(0, 1);
  for (const target of targets) for (const id of A.path(m, s.cell, target)) visit(id);
  const exitPath = A.path(m, s.cell, m.exit);
  const count = name === 'complete' ? Math.max(0, exitPath.length - 1) : name === 'map' ? 0 : Math.floor(exitPath.length * .45);
  for (const id of exitPath.slice(0, count)) visit(id);
  s.time = name === 'late' ? 163 : 87;
  s.oil = name === 'late' ? 42 : 68;
  s.steps = Math.max(s.steps, name === 'late' ? 186 : 94);
  for (const id of [...s.visits.keys()].filter((_, i) => i % (name === 'map' ? 3 : 7) === 0)) s.chalk.add(id);
  s.compasses = 2;
  s.pulse = name === 'map' ? 5 : 0;
  s.notice = name === 'map' ? 'Compass bearing active. Chalk remembers your return route.' : name === 'late' ? `${s.keys}/3 brass keys. The wardens still own these corridors.` : 'Brass keys secured. Find your way to the amber gate.';
  s.noticeTime = 5;
  if (name === 'complete') {
    // Final values exist before the real finish call, so storage matches the card.
    s.mode = 'playing'; visit(m.exit);
  } else { s.mode = 'playing'; A.overlay(); }
  A.hud(); A.draw(); A.shotFrozen = true;
};
