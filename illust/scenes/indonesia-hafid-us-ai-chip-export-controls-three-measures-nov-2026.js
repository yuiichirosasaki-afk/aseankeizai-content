module.exports = (L, a) => {
  const {C, floor, skyline, rack, chip, barrier, magnifier, doc, person, flag, signal} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('id', 1010, 530, 1.0, '#CBD5E1') + floor(530) +
      rack(150, 540, 1.1) + rack(250, 540, 1.1) + chip(430, 540, 1.1) +
      barrier(520, 540, 190) + doc(780, 520, 0.9, -4, 5, [1, 3]) + magnifier(880, 520, 0.9) +
      person(640, 545, 0.95, C.navy) + flag('id', 1100, 340, 0.9, 175),
  };
};
