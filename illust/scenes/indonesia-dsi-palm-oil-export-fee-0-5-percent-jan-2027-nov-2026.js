module.exports = (L, a) => {
  const {C, sea, palm, cship, doc, stamp, coins, flag, floor, parcel, arrow} = L;
  return {
    sun: [1080, 110, 46],
    body: sea(430, [[120, 470, 90], [520, 500, 100], [820, 480, 80]]) +
      floor(540) +
      palm(130, 540, 1.3) + palm(250, 540, 1.0) +
      cship(560, 440, 1.2, 1) +
      parcel(430, 540, 0.9, C.gold) + parcel(500, 540, 0.9, C.gold) +
      doc(850, 520, 0.9, -4, 5, [1, 3]) + stamp(930, 500, 0.7) +
      coins(1010, 540, 4, 0.8) + flag("id", 1100, 300, 0.7, 150),
  };
};
