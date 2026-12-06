module.exports = (L, a) => {
  const {C, skyline, floor, ground, hills, sea, blocks, doc, stamp, coins, safe, bank, bell, arrow, pie, board, factory, chip, phone, warn, barrier, train, track, plane, route, parcel, crane, person, palm, flng, flag, rack} = L;
  return {
    sun: [1060, 130, 56],
    body: hills(430) + ground(430) + track(520) + train(110, 520, 0.9, 5) + skyline('th', 900, 430, 0.9) + warn(1080, 520, 0.8),
  };
};
