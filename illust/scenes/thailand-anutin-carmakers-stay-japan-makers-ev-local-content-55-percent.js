module.exports = (L, a) => {
  const {C, skyline, ground, hills, factory, car, charger, flag, bars, arrow, clouds} = L;
  return {
    sun: [1080, 130, 46],
    body: hills(470) + skyline('th', 1000, 520, 0.85, '#D6C9B0') + ground(520) + clouds([[640, 150, 1]]) +
      factory(120, 520, 1.3) + car(420, 520, 1.1, C.navy) + car(620, 520, 1.1, C.teal, true) +
      charger(760, 520, 1) + flag('th', 560, 340, 0.8, 90),
  };
};
