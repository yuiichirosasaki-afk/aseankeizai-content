module.exports = (L, a) => {
  const {C, floor, bank, doc, gavel, coins, flag} = L;
  return {
    sun: [1090, 120, 42],
    body: floor(530) + bank(260, 530, 1.1) +
      doc(560, 492, 1.2, -4, 6, [2, 4]) +
      gavel(790, 425, 0.8) +
      coins(930, 530, 3, 0.9) +
      flag('my', 1080, 330, 0.8, 250),
  };
};
