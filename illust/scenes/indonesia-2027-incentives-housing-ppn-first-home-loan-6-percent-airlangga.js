module.exports = (L, a) => {
  const {C, hills, ground, house, person, coins, tag, flag, skyline, clouds} = L;
  return {
    sun: [1040, 130, 50],
    body: hills(450) + ground(450, C.green) + clouds([[640, 170, 1]]) +
      skyline('id', 800, 450, 1.0) +
      house(150, 560, 1.2, true) + house(300, 565, 1.05, true) + house(450, 560, 1.15, false) +
      tag(615, 548, 0.5, -8) + coins(740, 570, 6, 1.0) +
      person(930, 570, 0.95, C.navy) + person(1000, 570, 0.9, C.red) +
      flag('id', 1080, 300, 0.8, 187.5),
  };
};
