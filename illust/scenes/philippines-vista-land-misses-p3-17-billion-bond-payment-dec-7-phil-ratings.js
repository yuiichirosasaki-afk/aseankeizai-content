module.exports = (L, a) => {
  const {C, floor, blocks, house, doc, warn, coins, flag} = L;
  return {
    sun: [1060, 130, 50],
    body: floor(530) + blocks(70, 530, [[0, 70, 190], [80, 60, 130], [150, 80, 230], [240, 60, 160]], '#A3ADC4') +
      house(460, 530, 1.0, false) + doc(650, 500, 0.9, -5, 5, [2]) + warn(800, 480, 1) +
      coins(930, 530, 2, 0.9) + flag('ph', 1090, 330, 1, 200),
  };
};
