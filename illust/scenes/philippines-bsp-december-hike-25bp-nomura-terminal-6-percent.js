module.exports = (L, a) => {
  const {C, floor, skyline, bank, bars, arrow, tag, thermo, person, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('ph', 930, 530, 1, '#CBD5E1') + floor(530) +
      bank(170, 530, 1.05) +
      bars(400, 500, 260, [0.45, 0.55, 0.7, 0.85], [C.blue, C.blue, C.red, C.gold], 280) +
      tag(740, 250, 0.9, -8) +
      thermo(900, 520, 1.1, 0.75) + person(340, 545, 0.95, C.navy) +
      flag('ph', 1090, 360, 0.9, 170),
  };
};
