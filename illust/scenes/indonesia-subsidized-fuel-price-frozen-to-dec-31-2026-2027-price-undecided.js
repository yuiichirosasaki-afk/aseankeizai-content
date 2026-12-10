module.exports = (L, a) => {
  const { C, hills, ground, skyline, pump, flag, coins } = L;
  return {
    sun: [1060, 130, 54],
    body: hills(510) + ground(510, C.green) +
      skyline('id', 262, 510, 1.0, '#A9BBA9') +
      pump(530, 510, 0.9) + pump(690, 510, 0.9) +
      flag('id', 830, 330, 1, 180) +
      coins(985, 510, 5, 1.0) + coins(1090, 510, 3, 1.0),
  };
};
