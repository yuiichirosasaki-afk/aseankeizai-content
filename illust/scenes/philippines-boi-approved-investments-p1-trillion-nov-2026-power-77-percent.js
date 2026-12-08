module.exports = (L, a) => {
  const {C, hills, ground, turbine, solar, pylon, doc, stamp, coins} = L;
  return {
    sun: [1080, 130, 46],
    body: hills(470) + ground(470, C.green) +
      turbine(150, 520, 0.9) + turbine(300, 545, 0.7) + solar(430, 500, 170) + solar(450, 548, 170) +
      pylon(720, 580, 0.8) + doc(900, 525, 1.0, -4, 5) + stamp(980, 440, 0.8) + coins(1090, 545, 5, 0.9),
  };
};
