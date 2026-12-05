module.exports = (L, a) => {
  const {C, floor, skyline, shop, person, board, thermo, arrow, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('th', 960, 530, 1.1, '#CBD5E1') + floor(530) +
      shop(160, 545, 1.2, C.navy) + person(340, 545, 0.95, C.red) + person(410, 545, 0.85, C.gray) +
      person(480, 545, 0.95, C.teal) +
      board(620, 330, 280, 170, [0.75, 0.7, 0.6, 0.55, 0.4], C.red) + flag('th', 1090, 340, 0.9, 175),
  };
};
