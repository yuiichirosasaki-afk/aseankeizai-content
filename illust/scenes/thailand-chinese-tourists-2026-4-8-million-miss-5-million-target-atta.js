module.exports = (L, a) => {
  const {C, hills, ground, clouds, skyline, plane, person, bars} = L;
  return {
    sun: [1080, 130, 46],
    body: hills(430) + clouds([[300, 180, 1], [560, 140, 0.9]]) + ground(540, C.green) +
      plane(800, 200, 1.0) +
      skyline('th', 230, 540, 1.1, '#CBD5E1') +
      person(480, 545, 1.0, C.navy) + person(550, 545, 0.9, C.red) + person(615, 545, 1.0, C.gold) +
      bars(760, 540, 220, [0.78, 0.9], [C.navy, C.red], 240),
  };
};
