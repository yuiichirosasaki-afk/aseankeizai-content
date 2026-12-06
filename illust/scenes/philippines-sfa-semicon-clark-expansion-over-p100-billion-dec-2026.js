module.exports = (L, a) => {
  const {C, skyline, floor, ground, hills, sea, blocks, doc, stamp, coins, safe, bank, bell, arrow, pie, board, factory, chip, phone, warn, barrier, train, track, plane, route, parcel, crane, person, palm, flng, flag, rack} = L;
  return {
    sun: [1060, 140, 60],
    body: hills(470) + ground(470) + factory(130, 480, 1.2) + factory(340, 480, 1.0) + chip(650, 420, 1.4) + arrow(860, 450, 0.7, 'up', C.red) + coins(1000, 480, 5, 0.9) + flag('ph', 1080, 190, 0.9, 170),
  };
};
