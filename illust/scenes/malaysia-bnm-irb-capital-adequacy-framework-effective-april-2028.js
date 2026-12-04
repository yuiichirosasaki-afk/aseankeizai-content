module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, safe, board, doc, stamp} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(470) + ground(470) + skyline('my', 150, 470, 0.95, '#C5CDDB') + bank(520, 470, 1.2) +
      doc(740, 530, 1.1, -5, 6) + stamp(840, 480, 0.9) + safe(1000, 520, 1.1) +
      board(700, 120, 330, 200, [0.4, 0.5, 0.58, 0.66, 0.74], C.teal),
  };
};
