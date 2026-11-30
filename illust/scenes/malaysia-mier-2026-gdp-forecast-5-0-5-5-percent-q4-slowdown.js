module.exports = (L, a) => {
  const {C, floor, skyline, ground, bars, board, flag, chip, sprout, hills} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(470) + ground(470) + skyline('my', 900, 470, 1.1, '#CBD5E1') +
      board(120, 150, 380, 220, [0.55, 0.7, 0.62, 0.5], C.navy, {dash: [0.45]}) +
      bars(560, 470, 40, [0.55, 0.7, 0.6], [C.navy, C.navy, C.navy], 200) +
      chip(700, 470, 0.9) + sprout(840, 470, 1) + flag('my', 1090, 330, 0.9, 140),
  };
};
