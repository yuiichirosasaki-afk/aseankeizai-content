module.exports = (L, a) => {
  const {C, skyline, floor, ground, hills, sea, blocks, doc, stamp, coins, safe, bank, bell, arrow, pie, board, factory, chip, phone, warn, barrier, train, track, plane, route, parcel, crane, person, palm, flng, flag, rack} = L;
  return {
    body: skyline('sg', 960, 540, 1, '#CBD5E1') + floor(540) + phone(300, 340, 1.1, '<rect x="-42" y="-20" width="84" height="22" rx="5" fill="#E1E8F0"/>') + warn(520, 540, 1) + bank(700, 540, 0.9),
  };
};
