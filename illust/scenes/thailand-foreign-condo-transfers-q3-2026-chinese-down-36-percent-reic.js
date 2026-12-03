module.exports = (L, a) => {
  const {C, ground, sea, blocks, palm, person, flag, arrow} = L;
  return {
    sun: [1090, 120, 44],
    body: sea(440, [[100, 470, 90], [700, 490, 110]]) + ground(520) +
      blocks(180, 520, [[0, 80, 220], [90, 80, 300], [180, 80, 180]], '#CBD5E1') +
      palm(660, 520, 1.2) + palm(740, 520, 1.0) + person(560, 530, 0.95, C.navy) + person(850, 530, 0.95, C.red) +
      flag('th', 1110, 330, 0.9, 170),
  };
};
