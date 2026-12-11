module.exports = (L, a) => {
  const {C, floor, bank, doc, board, person, flag} = L;
  return {
    sun: [640, 140, 38],
    body: floor(530) + bank(330, 530, 1.15) +
      flag('id', 60, 260, 0.9, 300) +
      doc(620, 500, 0.9, 0, 6, [1, 3]) + doc(765, 500, 0.8, 4, 5) +
      board(840, 130, 300, 210, [0.3, 0.4, 0.52, 0.68, 0.85], '#3E9C6A') +
      person(930, 545, 0.95, C.navy) + person(1010, 545, 0.9, C.gold),
  };
};
