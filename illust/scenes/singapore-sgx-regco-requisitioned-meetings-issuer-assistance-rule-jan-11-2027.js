module.exports = (L, a) => {
  const {C, floor, skyline, bank, person, gavel, doc, stamp} = L;
  return {
    sun: [1090, 120, 44],
    body: floor(540) + skyline('sg', 1020, 540, 0.7, '#CBD5E1') + bank(200, 540, 1.2) +
      person(400, 540, 1, C.navy) + person(465, 540, 1, '#5B6B85') + person(530, 540, 1, C.gold) +
      gavel(640, 480, 0.6) + doc(790, 540, 0.9, -4, 5, [1, 3]),
  };
};
