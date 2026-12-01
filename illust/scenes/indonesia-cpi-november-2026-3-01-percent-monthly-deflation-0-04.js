module.exports = (L, a) => {
  const {C, floor, skyline, stall, person, thermo, board, arrow, flag, coins} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('id', 960, 530, 1, '#CBD5E1') + floor(530) +
      stall(150, 545, 1.0, C.red) + person(290, 545, 0.95, C.navy) + person(350, 545, 0.85, C.gold) +
      board(470, 150, 320, 220, [0.5, 0.62, 0.7, 0.66, 0.6], C.navy) +
      thermo(700, 520, 1.1, 0.5) + coins(560, 545, 3, 0.9) + arrow(820, 360, 0.8, 'down', C.teal) +
      flag('id', 1100, 340, 0.9, 175),
  };
};
