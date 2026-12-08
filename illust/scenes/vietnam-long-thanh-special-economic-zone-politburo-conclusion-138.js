module.exports = (L, a) => {
  const {C, floor, skyline, plane, chip, bank, coins, flag} = L;
  return {
    sun: [1080, 130, 46],
    body: skyline('vn', 900, 530, 0.9, '#CBD5E1') + floor(530) +
      plane(690, 175, 1.0) + chip(250, 444, 1.0) + coins(430, 530, 4, 0.8) + bank(570, 530, 0.55) +
      flag('vn', 1110, 359, 0.9, 190),
  };
};
