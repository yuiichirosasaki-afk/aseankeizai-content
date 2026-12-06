module.exports = (L, a) => {
  const {C, skyline, floor, bank, route, bars, flag} = L;
  return {
    body: skyline('vn', 1060, 530, 0.95, '#D3DBE5') + floor(530) +
      bank(200, 530, 0.8, '#D6CEBE') + bank(870, 530, 1.2) +
      route([[270, 330], [540, 150], [790, 300]], C.red) +
      bars(420, 530, 260, [1.0, 0.55], [C.navy, C.blue], 220) +
      flag('vn', 1100, 300, 0.9, 230),
  };
};
