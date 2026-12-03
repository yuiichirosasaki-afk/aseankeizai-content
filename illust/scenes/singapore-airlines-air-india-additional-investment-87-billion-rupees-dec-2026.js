module.exports = (L, a) => {
  const {C, ground, skyline, plane, coins, safe, arrow, flag, clouds} = L;
  return {
    sun: [1090, 120, 44],
    body: clouds([[300, 180, 1], [820, 230, 0.9]]) + skyline('sg', 330, 520, 1.1, '#CBD5E1') + ground(520) +
      plane(640, 250, 1.8) + safe(860, 530, 1.1) + coins(1000, 530, 5, 0.9) +
      arrow(560, 440, 0.9, 'right', C.gold) + flag('sg', 130, 350, 0.9, 170),
  };
};
