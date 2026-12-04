module.exports = (L, a) => {
  const {C, hills, ground, bank, bars, arrow, coins, flag, skyline, clouds, doc, stamp} = L;
  return {
    sun: [1080, 130, 52],
    body: hills(420) + ground(420, C.green) + clouds([[640, 150, 1], [860, 210, 0.8]]) +
      skyline('vn', 80, 420, 0.9, C.navy) +
      bank(470, 430, 1.1) +
      doc(690, 400, 0.9, -6, 5, [1]) + stamp(740, 380, 0.8) +
      bars(900, 420, 170, [0.4, 0.6, 0.85], [C.teal, C.gold, C.navy], 220) +
      arrow(1010, 250, 0.9, 'up', C.red) +
      coins(660, 500, 5, 1) +
      flag('vn', 1070, 190, 0.7, 130),
  };
};
