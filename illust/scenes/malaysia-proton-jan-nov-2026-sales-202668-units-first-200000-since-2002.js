module.exports = (L, a) => {
  const {C, ground, flag, skyline, car, factory, arrow, bars, charger} = L;
  return {
    sun: [1090, 130, 48],
    body: ground(480) + skyline('my', 160, 480, 1.1, '#C5D0C0') +
      factory(330, 480, 0.9, C.gold) + car(580, 500, 1.1, C.red, false) + car(840, 500, 1.1, C.navy, true) +
      charger(1010, 500, 1.0) + bars(300, 280, 160, [0.35, 0.55, 0.8, 1], [C.blue, C.blue, C.blue, C.gold], 130) +
      arrow(760, 300, 0.8, 'up', C.teal) + flag('my', 1110, 200, 0.9, 140),
  };
};
