module.exports = (L, a) => {
  const {C, ground, sea, flag, skyline, pump, arrow, cship} = L;
  return {
    sun: [1090, 130, 48],
    body: sea(430, [[100, 450, 120], [900, 470, 140]]) + ground(500) + skyline('ph', 120, 500, 1.0, '#C5D0C0') +
      cship(950, 440, 0.8, 1) + pump(450, 500, 1.1) + pump(600, 500, 1.0) +
      arrow(720, 330, 0.8, 'up', C.red) + flag('ph', 1130, 220, 0.8, 120),
  };
};
