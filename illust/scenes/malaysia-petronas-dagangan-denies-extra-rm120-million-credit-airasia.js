module.exports = (L, a) => {
  const {C, floor, skyline, plane, doc, stamp, coins, note, barrier, flag, pump, magnifier} = L;
  return {
    sun: [1090, 130, 46],
    body: floor(540) + skyline('my', 960, 540, 1.05, '#CBD5E1') +
      plane(300, 230, 1.3) + pump(150, 540, 1.0) +
      doc(470, 520, 1.0, -6, 5, [2]) + barrier(600, 540, 150) +
      coins(760, 540, 4, 0.9) + note(690, 540, 0.8, 8, C.gold) + magnifier(560, 380, 0.8) +
      flag('my', 1090, 330, 0.8, 160),
  };
};
