module.exports = (L, a) => {
  const {C, ground, skyline, bank, bars, arrow, coins, thermo, flag, clouds} = L;
  // 地面 y=540。旗は y + s*pole = 540 に合わせる（s=0.8, y=360 → pole=225）
  return {
    sun: [1090, 120, 44],
    body: clouds([[620, 130, 1], [900, 190, 0.8]]) + ground(540) +
      skyline('sg', 760, 540, 0.8, '#CBD5E1') +
      bank(170, 540, 0.9) +
      flag('sg', 330, 360, 0.8, 225) +
      bars(470, 540, 150, [0.35, 0.5, 0.62], [C.navy, C.navy, C.gold], 190) +
      arrow(545, 300, 0.8, 'up', C.red) +
      coins(1060, 540, 5, 0.9),
  };
};
