module.exports = (L, a) => {
  const {C, floor, factory, chip, magnifier, board, flag} = L;
  return {
    sun: [1090, 120, 44],
    body: floor(540) + factory(70, 540, 1.2, '#BFE3C9') +
      flag('my', 330, 330, 0.9, (540 - 330) / 0.9) +
      `<rect x="420" y="470" width="220" height="70" rx="6" fill="${C.navy}"/><rect x="420" y="464" width="220" height="10" fill="#5B6B85"/>` +
      chip(530, 387, 0.9) + magnifier(720, 360, 0.9) +
      board(840, 250, 300, 200, [0.2, 0.3, 0.26, 0.5, 0.85], '#3E9C6A'),
  };
};
