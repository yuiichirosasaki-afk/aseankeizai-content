module.exports = (L, a) => {
  const {C, floor, factory, crane, doc, gavel, coins, flag} = L;
  return {
    sun: [1060, 130, 50],
    body: floor(530) + factory(130, 530, 1.2, C.teal) + crane(430, 530, 0.8) +
      doc(680, 500, 0.9, -6, 5, [1, 3]) + gavel(850, 440, 0.8) + coins(995, 530, 4, 0.9) +
      flag('my', 1090, 330, 1, 200),
  };
};
