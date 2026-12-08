module.exports = (L, a) => {
  const {C, skyline, floor, bank, bell, doc, stamp, flag, arrow, bars} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('th', 960, 530, 1.0, '#D6C9B0') + floor(530) +
      bank(190, 545, 1.2) + bell(430, 330, 1) +
      doc(620, 450, 1, -4, 5, [1, 3]) + stamp(700, 480, 0.8) +
      bars(820, 530, 110, [0.9, 0.55], [C.gray, C.teal], 160) +
      arrow(560, 250, 0.7, 'left', C.red) + flag('th', 1090, 360, 0.9, 175),
  };
};
