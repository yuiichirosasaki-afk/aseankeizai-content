module.exports = (L, a) => {
  const {C, skyline, floor, ground, hills, sea, blocks, doc, stamp, coins, safe, bank, bell, arrow, pie, board, factory, chip, phone, warn, barrier, train, track, plane, route, parcel, crane, person, palm, flng, flag, rack} = L;
  return {
    sun: [1060, 130, 56],
    body: hills(470) + ground(470) + palm(70, 480, 1) + palm(150, 476, 0.8) + factory(420, 490, 1.3, '#B98AE0') + parcel(720, 490, 1) + parcel(800, 494, 0.9) + parcel(760, 440, 0.8) + flag('my', 1000, 190, 0.9, 170),
  };
};
