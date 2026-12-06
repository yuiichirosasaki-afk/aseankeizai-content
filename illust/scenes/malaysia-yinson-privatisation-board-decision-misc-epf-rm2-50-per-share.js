module.exports = (L, a) => {
  const {C, skyline, floor, ground, hills, sea, blocks, doc, stamp, coins, safe, bank, bell, arrow, pie, board, factory, chip, phone, warn, barrier, train, track, plane, route, parcel, crane, person, palm, flng, flag, rack} = L;
  return {
    sun: [1040, 130, 60],
    body: sea(400, [[880, 470, 60], [1000, 560, 90], [700, 600, 80], [200, 600, 60]]) + flng(330, 470, 1.2) + doc(900, 500, 1.0, -6, 5) + stamp(970, 430, 0.9) + coins(1070, 540, 4, 0.9) + flag('my', 760, 160, 0.9, 170),
  };
};
