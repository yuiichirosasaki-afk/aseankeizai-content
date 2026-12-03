module.exports = (L, a) => {
  const {C, ground, flag, skyline, coins, doc, stamp, arrow, bank, safe} = L;
  return {
    sun: [1090, 130, 48],
    body: ground(480) + skyline('ph', 150, 480, 1.1, '#C5D0C0') +
      bank(560, 480, 1.1) + coins(380, 540, 5, 1.0) + coins(760, 540, 7, 1.0) +
      arrow(620, 330, 0.9, 'right', C.gold) + safe(920, 480, 1.0) +
      doc(820, 400, 0.8, 6, 4, [1]) + stamp(850, 340, 0.8) + flag('ph', 1040, 200, 0.9, 140),
  };
};
