module.exports = (L, a) => {
  const {C, floor, skyline, rack, barrier, doc, chip, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('my', 1000, 530, 1.0, '#CBD5E1') + floor(530) +
      rack(150, 545, 1.0) + rack(270, 545, 1.0) + barrier(400, 545, 200) +
      chip(720, 520, 0.9) + doc(600, 400, 0.75, -6, 5, [1, 3]) +
      flag('my', 1090, 340, 0.9, 175),
  };
};
