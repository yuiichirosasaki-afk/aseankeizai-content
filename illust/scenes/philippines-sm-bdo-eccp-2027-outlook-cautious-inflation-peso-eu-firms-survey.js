module.exports = (L, a) => {
  const {C, floor, shop, thermo, bars, bank, flag} = L;
  return {
    sun: [1060, 130, 50],
    body: floor(530) + shop(90, 530, 1.0, C.blue) + thermo(360, 490, 1.0, 0.8) +
      bars(520, 530, 150, [0.7, 0.54], [C.navy, C.gold], 190) + bank(860, 530, 0.9) +
      flag('ph', 1090, 330, 1, 200),
  };
};
