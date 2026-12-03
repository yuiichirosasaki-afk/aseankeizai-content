module.exports = (L, a) => {
  const {C, floor, skyline, bank, sprout, arrow, bars, flag, coins} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('my', 900, 530, 1.1, '#CBD5E1') + floor(530) +
      bank(210, 545, 1.2) +
      bars(520, 520, 260, [0.35, 0.5, 0.7], [C.navy, C.navy, C.gold], 200) +
      arrow(660, 280, 0.8, 'up', C.red) + sprout(420, 530, 1) + flag('my', 1090, 360, 0.9, 175),
  };
};
