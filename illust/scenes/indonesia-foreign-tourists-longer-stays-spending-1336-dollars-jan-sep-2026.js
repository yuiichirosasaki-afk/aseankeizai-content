module.exports = (L, a) => {
  const {C, floor, skyline, plane, palm, person, coins, bars, flag, sea, clouds} = L;
  return {
    sun: [1090, 130, 44],
    body: clouds([[300, 150, 1], [700, 110, 0.8]]) + plane(520, 230, 1.2) +
      sea(470, [[100, 490, 90], [380, 505, 110]]) + floor(530) + skyline('id', 1000, 530, 1.0, '#CBD5E1') +
      palm(140, 540, 1.1) + palm(230, 545, 0.9) + person(360, 545, 0.95, C.red) + person(430, 545, 0.85, C.gold) +
      bars(600, 540, 160, [0.4, 0.5, 0.62], [C.gold, C.gold, C.red], 190) + coins(860, 540, 5, 1.0) +
      flag('id', 1110, 340, 0.9, 175),
  };
};
