module.exports = (L, a) => {
  const {C, floor, skyline, palm, person, plane, bars, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('vn', 1000, 530, 1.0, '#CBD5E1') + floor(530) +
      plane(600, 200, 1.0) +
      palm(110, 530, 1.1) + palm(230, 530, 0.85) +
      person(350, 545, 0.95, C.navy) + person(420, 545, 0.85, C.gold) +
      bars(560, 530, 220, [0.25, 0.37, 0.52, 0.78], [C.blue, C.blue, C.blue, C.red], 200) +
      flag('vn', 800, 300, 0.9, 255),
  };
};
