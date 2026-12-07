module.exports = (L, a) => {
  const {C, sea, ground, flng, gasPlant, skyline, bars, pump, flag, cship} = L;
  return {
    sun: [1090, 130, 46],
    body: sea(400, [[120, 450, 70], [320, 480, 60], [560, 470, 80]]) + flng(260, 400, 1.2) +
      skyline('my', 1010, 470, 0.9, '#CBD5E1') + ground(470) + gasPlant(120, 540, 1.0) +
      bars(430, 570, 230, [0.3, 0.5, 0.45, 0.8], [C.navy, C.navy, C.gold, C.red], 140) + pump(760, 560, 1.0) + flag('my', 1100, 330, 0.8, 150),
  };
};
