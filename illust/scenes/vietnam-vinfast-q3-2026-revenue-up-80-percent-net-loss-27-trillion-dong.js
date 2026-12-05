module.exports = (L, a) => {
  const {C, ground, skyline, car, charger, bars, flag, factory, clouds} = L;
  return {
    sun: [1090, 130, 44],
    body: clouds([[600, 150, 1]]) + ground(530) + skyline('vn', 880, 530, 1.1, '#CBD5E1') +
      factory(120, 540, 1.1, C.gold) + car(430, 545, 1.5, C.blue, true) + charger(600, 545, 1) +
      bars(740, 530, 150, [0.3, 0.75], [C.gray, C.red], 200) + flag('vn', 1090, 360, 0.9, 170),
  };
};
