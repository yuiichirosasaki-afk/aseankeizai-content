module.exports = (L, a) => {
  const {C, floor, skyline, doc, gavel, house} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('vn', 1020, 540, 1.1, '#CBD5E1') + floor(540) +
      doc(170, 510, 1, -5, 6) + doc(330, 510, 0.9, 6, 5, [2]) + gavel(520, 398, 1) + house(720, 540, 1.2, true),
  };
};
