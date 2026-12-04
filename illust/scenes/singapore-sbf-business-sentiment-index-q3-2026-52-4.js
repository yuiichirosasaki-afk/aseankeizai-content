module.exports = (L, a) => {
  const {C, hills, ground, skyline, board, arrow, person} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(470) + ground(470) + skyline('sg', 130, 470, 0.95, '#C5CDDB') +
      board(560, 150, 420, 250, [0.62, 0.58, 0.6, 0.54, 0.5], C.navy) + arrow(1070, 300, 0.7, 'down', C.red) +
      person(640, 530, 1, C.navy) + person(720, 532, 1, '#5B6B85') + person(800, 530, 1, C.gold),
  };
};
