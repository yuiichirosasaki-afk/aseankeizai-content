module.exports = (L, a) => {
  const {C, skyline, floor, ground, hills, sea, blocks, doc, stamp, coins, safe, bank, bell, arrow, pie, board, factory, chip, phone, warn, barrier, train, track, plane, route, parcel, crane, person, palm, flng, flag, rack} = L;
  return {
    body: floor(540) + phone(300, 340, 1.1, '<rect x="-42" y="-20" width="84" height="22" rx="5" fill="#E1E8F0"/><rect x="-42" y="10" width="84" height="22" rx="5" fill="#E1E8F0"/>') + barrier(520, 540, 200) + coins(800, 540, 4, 0.9) + skyline('th', 1000, 540, 0.8, '#D6C9B0'),
  };
};
