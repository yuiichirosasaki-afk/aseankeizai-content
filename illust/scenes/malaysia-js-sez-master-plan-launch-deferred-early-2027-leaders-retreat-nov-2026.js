module.exports = (L, a) => {
  const {C, clouds, skyline, ground, hills, blocks, crane, doc, stamp, flag, person, coins, route, g} = L;
  return {
    sun: [1090, 130, 50],
    body: clouds([[620, 140, 1], [860, 210, 0.7]]) + hills(470) +
      skyline('sg', 930, 470, 0.9, '#C5D0C0') + ground(470, C.green) +
      blocks(540, 470, [[0, 60, 150], [80, 70, 210], [170, 55, 120]], '#8FA3B8') +
      crane(420, 470, 1.0, C.gold) +
      doc(300, 560, 0.9, -4, 5, [1]) + stamp(410, 545, 0.8) +
      person(120, 570, 1.0, C.navy) + person(1110, 570, 1.0, '#5B6B85') +
      flag('my', 120, 330, 0.8, 170) + flag('sg', 1110, 380, 0.8, 150),
  };
};
