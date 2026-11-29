module.exports = (L, a) => {
  const {C, clouds, hills, ground, plane, person, doc, barrier, flag, floor, skyline, env} = L;
  return {
    sun: [1090, 130, 50],
    body: clouds([[700, 150, 1], [420, 200, 0.8]]) + hills(470) + skyline('ph', 980, 470, 1.0, '#C5D0C0') + ground(470, '#B9C3B0') +
      plane(620, 280, 1.6) + plane(280, 340, 0.6) +
      person(180, 570, 1.0, C.navy, C.gold) + person(250, 570, 1.0, C.navy, C.gold) + person(320, 570, 1.0, C.navy, C.gold) + person(390, 570, 1.0, C.navy, C.gold) +
      doc(560, 565, 0.9, -5, 4, [1]) + env(700, 560, 0.55) + flag('ph', 1110, 340, 0.8, 150),
  };
};
