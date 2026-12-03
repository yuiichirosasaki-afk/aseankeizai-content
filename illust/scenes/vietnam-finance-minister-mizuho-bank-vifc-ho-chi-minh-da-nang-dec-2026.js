module.exports = (L, a) => {
  const {C, ground, skyline, bank, coins, flag, arrow, person} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('vn', 960, 520, 1.2, '#CBD5E1') + ground(520) +
      bank(300, 530, 1.4) + coins(520, 530, 4, 1.0) + arrow(640, 430, 0.9, 'right', C.gold) +
      person(220, 530, 0.95, C.navy) + person(120, 530, 0.95, C.red) + flag('vn', 1110, 340, 0.9, 170),
  };
};
