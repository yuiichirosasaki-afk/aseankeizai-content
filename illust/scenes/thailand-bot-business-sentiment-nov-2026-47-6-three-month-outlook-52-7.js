module.exports = (L, a) => {
  const {C, clouds, ground, hills, factory, car, board, arrow, bank, flag, thermo} = L;
  return {
    sun: [1090, 130, 44],
    body: clouds([[350, 160, 1], [800, 130, 0.8]]) + hills(500) + ground(520) +
      factory(110, 520, 1.2) + car(360, 530, 0.9, C.red) + car(580, 530, 0.9, C.navy) +
      board(780, 200, 280, 190, [0.5, 0.2, 0.42, 0.8], C.navy, {dash: [0.8], dcol: C.red}) +
      arrow(740, 470, 0.5, 'up', C.gold) + flag('th', 1090, 380, 0.9, 150),
  };
};
