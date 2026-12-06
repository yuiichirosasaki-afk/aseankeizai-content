module.exports = (L, a) => {
  const {C, skyline, floor, ground, hills, sea, blocks, doc, stamp, coins, safe, bank, bell, arrow, pie, board, factory, chip, phone, warn, barrier, train, track, plane, route, parcel, crane, person, palm, flng, flag, rack} = L;
  return {
    sun: [1050, 130, 56],
    body: hills(470) + ground(470) + skyline('vn', 900, 470, 1) + factory(130, 480, 1.1) + factory(340, 480, 0.9) + parcel(560, 480, 0.9) + route([[200, 330], [400, 250], [620, 360]], C.navy),
  };
};
