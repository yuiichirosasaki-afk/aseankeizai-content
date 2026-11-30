module.exports = (L, a) => {
  const {C, ground, skyline, coins, rack, brain, sprout, route, clouds, merge, tag} = L;
  return {
    sun: [1080, 120, 50],
    body: clouds([[640, 110, 1.1], [900, 170, 0.8]]) + ground(470, '#C9B68A') +
      skyline('sg', 120, 470, 1.0, '#C5D0DC') +
      coins(520, 470, 14, 1.2) + coins(610, 470, 11, 1.1) + rack(700, 470, 1.0) +
      coins(960, 470, 2, 1.0) + sprout(1060, 470, 1.0) + coins(1120, 470, 1, 0.9) +
      tag(560, 250, 0.8, -8),
  };
};
