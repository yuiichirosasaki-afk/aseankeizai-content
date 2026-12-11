module.exports = (L, a) => {
  const {C, floor, pylon, wire, house, bulb, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(540) + flag('ph', 60, 350, 1, 190) + pylon(250, 540, 1.2) + pylon(750, 540, 1.2) +
      wire([325, 360], [675, 360], 24) + house(520, 540, 1.1, true) + bulb(1000, 516, 1.5),
  };
};
