module.exports = (L, a) => {
  const {C, hills, ground, shop, bell, sprout, skyline, route, flag, clouds, doc, stamp} = L;
  return {
    sun: [1060, 130, 46],
    body: hills(470, '#B8C6D3') + ground(470, C.green) + clouds([[620, 170, 1]]) +
      skyline('my', 930, 470, 1.0) +
      shop(130, 565, 1.2, C.teal) + shop(290, 565, 1.1, C.gold) +
      bell(560, 565, 1.1) +
      sprout(780, 565, 1.1) +
      flag('my', 1070, 270, 0.8, 250),
  };
};
