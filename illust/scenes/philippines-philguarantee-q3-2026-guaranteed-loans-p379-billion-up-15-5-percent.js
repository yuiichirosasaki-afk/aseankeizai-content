module.exports = (L, a) => {
  const {C, skyline, floor, house, safe, coins, bars, arrow, stamp, flag, person} = L;
  return {
    sun: [1080, 120, 44],
    body: skyline('ph', 190, 530, 0.9, '#CBD5E1') + floor(530) + house(430, 530, 1.2, true) + house(560, 530, 1, false) +
      safe(720, 530, 1.1) + coins(860, 530, 4, 0.9) + bars(960, 530, 180, [0.45, 0.6, 0.85], [C.navy, C.navy, C.gold], 260) +
      arrow(1130, 250, 0.7, 'up', '#3E9C6A') + person(350, 530, 1, C.navy),
  };
};
