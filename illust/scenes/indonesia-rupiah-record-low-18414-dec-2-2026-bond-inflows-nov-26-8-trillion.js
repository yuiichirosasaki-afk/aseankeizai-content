module.exports = (L, a) => {
  const {C, floor, skyline, bank, coins, flag, arrow, note} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('id', 880, 530, 1.1, '#CBD5E1') + floor(530) +
      bank(220, 545, 1.2) +
      coins(480, 535, 9, 1.0) + note(620, 520, 1.0, -10, C.gold) +
      arrow(380, 300, 0.8, 'down', C.red) + arrow(620, 330, 0.8, 'up', C.teal) +
      flag('id', 1090, 360, 0.9, 175),
  };
};
