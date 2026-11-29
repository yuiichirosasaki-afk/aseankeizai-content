module.exports = (L, a) => {
  const {C, floor, ground, hills, skyline, pump, coins, bars, flag, arrow, sun} = L;
  return {
    sun: [1090, 130, 48],
    body: hills(470) + ground(470) + skyline('id', 960, 470, 1.0, '#CBD5E1') +
      pump(300, 470, 1.5) + pump(470, 470, 1.5) +
      coins(650, 470, 6, 1) + coins(720, 470, 3, 1) +
      bars(50, 460, 140, [0.9, 0.55], [C.red, C.gold], 160) +
      flag('id', 820, 300, 0.9, 170),
  };
};
