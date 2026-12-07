module.exports = (L, a) => {
  const {C, floor, skyline, bank, thermo, arrow, board, flag, coins, tag} = L;
  return {
    sun: [1100, 120, 46],
    body: floor(540) + skyline('ph', 1000, 540, 1.0, '#CBD5E1') +
      bank(250, 540, 1.2) + thermo(520, 500, 1.0, 0.8) +
      board(640, 150, 320, 210, [0.9, 0.82, 0.74, 0.7], C.red, {dash: [0.62, 0.52], dcol: C.navy}) +
      arrow(700, 420, 0.6, 'down', C.red) + tag(420, 300, 0.9, -8) +
      coins(840, 540, 4, 0.9) + flag('ph', 1090, 330, 0.8, 160),
  };
};
