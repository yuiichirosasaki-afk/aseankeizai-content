module.exports = (L, a) => {
  const {C, floor, skyline, stall, person, thermo, arrow, coins, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('vn', 880, 530, 1.0, '#CBD5E1') + floor(530) +
      stall(120, 545, 0.95, C.red) + person(260, 545, 0.95, C.navy) +
      thermo(430, 540, 1.0, 0.4) + arrow(560, 420, 1.0, 'down', C.teal) +
      coins(680, 540, 4, 0.9) + flag('vn', 1100, 340, 0.85, 224),
  };
};
