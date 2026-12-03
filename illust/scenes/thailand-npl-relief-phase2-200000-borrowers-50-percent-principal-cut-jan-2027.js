module.exports = (L, a) => {
  const {C, ground, doc, stamp, coins, person, flag, bank, arrow} = L;
  return {
    sun: [1090, 120, 44],
    body: ground(520) + bank(200, 530, 1.3) + person(380, 530, 0.95, C.navy) + doc(540, 520, 1.2, -4, 6, [2]) +
      stamp(700, 480, 1.0) + coins(860, 530, 3, 0.9) + arrow(960, 440, 0.9, 'down', C.teal) + flag('th', 1110, 330, 0.9, 170),
  };
};
