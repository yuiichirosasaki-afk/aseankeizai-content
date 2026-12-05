module.exports = (L, a) => {
  const {C, hills, ground, factory, crane, car, chip, bars, arrow, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(470) + ground(500) +
      factory(110, 520, 1.3) + factory(320, 520, 1.0) +
      car(570, 520, 0.9, C.red) + chip(800, 500, 0.9) +
      bars(900, 520, 150, [0.35, 0.5, 0.65, 0.85], [C.blue, C.blue, C.blue, C.gold], 200) +
      arrow(1000, 250, 0.8, 'up', C.green) + flag('vn', 1090, 300, 0.8, 150),
  };
};
