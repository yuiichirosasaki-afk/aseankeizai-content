module.exports = (L, a) => {
  const {C, ground, skyline, bank, pylon, wire, crane, sprout, doc, flag, clouds, hills} = L;
  // 地面 y=540。旗は y=340, s=0.8, pole=250 → 540
  return {
    sun: [1090, 120, 44],
    body: hills(470) + clouds([[560, 130, 1]]) + ground(540) +
      skyline('vn', 150, 540, 0.8, '#CBD5E1') +
      bank(450, 540, 0.8) +
      flag('vn', 600, 340, 0.8, 250) +
      pylon(780, 540, 1) + pylon(960, 540, 1) + wire([780, 330], [960, 330], 14) +
      sprout(1100, 540, 1.2),
  };
};
