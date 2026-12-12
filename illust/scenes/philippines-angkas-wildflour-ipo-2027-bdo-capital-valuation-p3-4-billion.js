module.exports = (L, a) => {
  const {C, floor, shop, person, bell, coins, board, flag} = L;
  return {
    sun: [1090, 120, 40],
    body: floor(540) + shop(100, 540, 1.0, C.teal) + person(330, 540, 1.0, C.navy, C.gold) + person(390, 540, 0.9, C.red) +
      bell(570, 320, 0.95) + coins(570, 540, 4, 0.9) +
      board(730, 150, 300, 220, [0.2, 0.3, 0.28, 0.5, 0.75], '#3E9C6A') + flag('ph', 1090, 380, 0.9, 178),
  };
};
