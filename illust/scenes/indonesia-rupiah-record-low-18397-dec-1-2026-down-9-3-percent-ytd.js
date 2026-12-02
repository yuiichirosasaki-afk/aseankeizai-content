module.exports = (L, a) => {
  const {C, ground, hills, skyline, bank, coins, arrow, candles, flag, person} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(470) + ground(520) + skyline('id', 960, 520, 0.9, '#CBD5E1') +
      bank(280, 520, 1.3) +
      candles(560, 320, 260, 170, [[0.9,0.75],[0.75,0.6],[0.65,0.45],[0.5,0.35],[0.4,0.2]]) +
      arrow(880, 300, 1.1, 'down', C.red) +
      coins(120, 530, 3, 0.8) + person(515, 530, 0.9, C.navy) + flag('id', 1040, 250, 0.9, 150),
  };
};
