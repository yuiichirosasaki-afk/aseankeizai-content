module.exports = (L, a) => {
  const { C, hills, ground, skyline, pylon, wire, bulb, bess, flag } = L;
  return {
    sun: [1080, 130, 54],
    body: hills(510) + ground(510, C.green) +
      skyline('ph', 262, 510, 1.0, '#A9BBA9') +
      flag('ph', 446, 292, 0.8, 272) +
      pylon(570, 510, 1.0) + pylon(900, 510, 0.9) +
      wire([632, 360], [844, 375], 26) +
      bulb(718, 494, 1.0) +
      bess(1010, 510, 0.9),
  };
};
