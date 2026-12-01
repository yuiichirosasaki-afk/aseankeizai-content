module.exports = (L, a) => {
  const {C, floor, skyline, plane, palm, person, bars, flag, sea, clouds, coins} = L;
  return {
    sun: [1090, 130, 44],
    body: clouds([[300, 150, 1], [700, 110, 0.8]]) + plane(520, 230, 1.2) +
      sea(470, [[100, 490, 90], [380, 505, 110]]) + floor(530) + skyline('th', 960, 530, 1.0, '#CBD5E1') +
      palm(140, 540, 1.1) + palm(230, 545, 0.9) + person(360, 545, 0.95, C.red) + person(430, 545, 0.85, C.gold) +
      bars(580, 540, 160, [0.62, 0.55, 0.5, 0.45], [C.navy, C.navy, C.gold, C.gold], 190) + coins(820, 540, 4, 1.0) +
      flag('th', 1100, 340, 0.9, 175),
  };
};
