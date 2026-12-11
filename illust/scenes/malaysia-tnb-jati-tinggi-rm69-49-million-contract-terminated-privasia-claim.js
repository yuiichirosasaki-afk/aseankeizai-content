module.exports = (L, a) => {
  const {C, floor, pylon, wire, doc, barrier, coins, flag} = L;
  return {
    sun: [1060, 130, 50],
    body: floor(530) + pylon(150, 530, 1.1) + pylon(470, 530, 1.1) +
      doc(680, 500, 0.9, -6, 5, [1]) + barrier(850, 430, 130) + coins(1030, 530, 2, 0.8) +
      flag('my', 1100, 330, 1, 200),
  };
};
