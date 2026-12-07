module.exports = (L, a) => {
  const {C, floor, skyline, person, brain, rack, arrow, bars, doc, route, flag} = L;
  return {
    sun: [1080, 130, 50],
    body: floor(540) + skyline('th', 1000, 540, 1.0, '#CBD5E1') +
      person(130, 540, 1.05, C.navy) + person(200, 540, 1.05, C.teal) + person(270, 540, 1.05, C.gold) + person(340, 540, 1.05, C.blue) +
      brain(560, 330, 1.2) + rack(700, 540, 1.0) +
      route([[360, 420], [450, 300], [520, 340]], C.navy, true) +
      bars(780, 540, 160, [0.35, 0.5, 0.7, 0.9], [C.gray, C.gray, C.teal, C.teal], 260) +
      arrow(930, 300, 0.7, 'up', C.teal) + doc(600, 535, 0.8, -6, 4, [0]) + flag('th', 1100, 330, 0.8, 160),
  };
};
