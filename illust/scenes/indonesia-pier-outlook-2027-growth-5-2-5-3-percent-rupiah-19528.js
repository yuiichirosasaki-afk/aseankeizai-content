module.exports = (L, a) => {
  const {C, skyline, floor, ground, hills, sea, blocks, doc, stamp, coins, safe, bank, bell, arrow, pie, board, factory, chip, phone, warn, barrier, train, track, plane, route, parcel, crane, person, palm, flng, flag, rack} = L;
  return {
    body: skyline('id', 1020, 530, 1.1, '#CBD5E1') + floor(530) + board(110, 130, 660, 340, [0.5, 0.55, 0.6, 0.58, 0.65], C.navy, {dash: [0.72, 0.8, 0.86], dcol: '#3E9C6A', total: 8}) + coins(850, 530, 4, 0.8),
  };
};
