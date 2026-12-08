module.exports = (L, a) => {
  const {C, skyline, floor, bank, coins, note, tag, arrow, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('my', 900, 530, 1.1, '#CBD5E1') + floor(530) +
      bank(190, 545, 1.2) +
      coins(470, 530, 7, 1.1) + coins(560, 530, 4, 1.1) +
      note(690, 470, 1, -8, C.teal) +
      arrow(400, 300, 0.7, 'up', C.red) + flag('my', 1090, 360, 0.9, 175),
  };
};
