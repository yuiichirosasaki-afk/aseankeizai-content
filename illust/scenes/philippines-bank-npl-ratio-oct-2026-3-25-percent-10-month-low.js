module.exports = (L, a) => {
  const {C, skyline, floor, ground, hills, sea, blocks, doc, stamp, coins, safe, bank, bell, arrow, pie, board, factory, chip, phone, warn, barrier, train, track, plane, route, parcel, crane, person, palm, flng, flag, rack} = L;
  return {
    body: floor(540) + bank(330, 540, 1.2) + board(620, 140, 380, 250, [0.8, 0.72, 0.66, 0.58, 0.52], C.navy) + arrow(1090, 340, 0.7, 'down', '#3E9C6A') + coins(760, 540, 4, 0.9),
  };
};
