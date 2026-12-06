module.exports = (L, a) => {
  const {C, skyline, floor, ground, hills, sea, blocks, doc, stamp, coins, safe, bank, bell, arrow, pie, board, factory, chip, phone, warn, barrier, train, track, plane, route, parcel, crane, person, palm, flng, flag, rack} = L;
  return {
    body: ground(500) + skyline('vn', 900, 500, 0.9) + crane(230, 500, 0.9) + parcel(430, 520, 1) + parcel(510, 524, 0.9) + plane(640, 230, 1) + route([[300, 420], [600, 140], [900, 300]], C.navy),
  };
};
