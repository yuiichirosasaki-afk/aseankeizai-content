module.exports = (L, a) => {
  const {C, skyline, floor, ground, hills, sea, blocks, doc, stamp, coins, safe, bank, bell, arrow, pie, board, factory, chip, phone, warn, barrier, train, track, plane, route, parcel, crane, person, palm, flng, flag, rack} = L;
  return {
    body: skyline('id', 170, 530, 0.9, '#CBD5E1') + floor(530) + bank(520, 530, 1.2) + person(780, 530, 1, C.navy) + person(860, 530, 1, '#5B6B85') + coins(990, 530, 4, 0.9) + flag('id', 1080, 340, 0.8, 190),
  };
};
