module.exports = (L, a) => {
  const {C, hills, ground, sea, cship, crane, parcel, sprout, palm, bars, flag, coins, clouds} = L;
  return {
    sun: [1080, 130, 52],
    body: hills(400) + ground(400, C.green) + sea(470, [[160, 560, 70], [420, 600, 80], [760, 570, 60]]) +
      palm(80, 420, 1) + palm(170, 410, 0.8) + sprout(300, 410, 1.1) + sprout(360, 412, 0.9) +
      crane(560, 470, 0.9) + parcel(500, 470, 0.7, C.gold) + parcel(620, 470, 0.7, C.red) +
      cship(840, 500, 0.8, 1) +
      bars(930, 400, 200, [0.5, 0.7, 0.9], [C.teal, C.gold, C.navy], 220) +
      flag('vn', 1100, 190, 0.8, 150),
  };
};
