module.exports = (L, a) => {
  const {C, ground, blocks, skyline, palm, flag, crane, person} = L;
  return {
    sun: [1060, 130, 46],
    body: skyline('vn', 120, 470, 1.0, '#CBD5E1') + ground(470) +
      blocks(430, 500, [[0, 60, 180], [80, 60, 220], [380, 70, 160]], '#B8C2D4') +
      blocks(300, 500, [[0, 80, 400]], C.navy) + crane(700, 500, 1.2, C.gold) +
      blocks(780, 500, [[0, 70, 140], [90, 60, 190]], '#B8C2D4') +
      palm(880, 500, 1.0) + person(940, 520, 1.0, C.red) + person(980, 520, 1.0, C.navy) + flag('vn', 1070, 330, 0.9, 170),
  };
};
