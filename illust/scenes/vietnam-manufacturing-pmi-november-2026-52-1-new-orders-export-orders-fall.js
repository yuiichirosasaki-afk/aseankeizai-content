module.exports = (L, a) => {
  const {C, floor, skyline, factory, bars, person, parcel, arrow, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('vn', 980, 530, 1.1, '#CBD5E1') + floor(530) +
      factory(90, 540, 1.3, C.gold) + bars(480, 520, 260, [0.55, 0.62, 0.7, 0.68], [C.navy, C.navy, C.navy, C.red], 220) +
      parcel(350, 540, 1, C.gold) + person(420, 545, 0.9, C.navy) + flag('vn', 1090, 340, 0.9, 175),
  };
};
