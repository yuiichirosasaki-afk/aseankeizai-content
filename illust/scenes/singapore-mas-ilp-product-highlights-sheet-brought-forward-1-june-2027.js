module.exports = (L, a) => {
  const {C, skyline, floor, ground, hills, sea, blocks, doc, stamp, coins, safe, bank, bell, arrow, pie, board, factory, chip, phone, warn, barrier, train, track, plane, route, parcel, crane, person, palm, flng, flag, rack} = L;
  return {
    body: skyline('sg', 980, 530, 1, '#CBD5E1') + floor(530) + doc(300, 520, 1.3, -4, 6, [1]) + doc(450, 515, 1.1, 6, 5) + stamp(520, 430, 0.9) + pie(720, 420, 80, 0.46, C.gold),
  };
};
