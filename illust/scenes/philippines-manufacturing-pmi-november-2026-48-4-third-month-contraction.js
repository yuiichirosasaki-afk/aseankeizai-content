module.exports = (L, a) => {
  const {C, floor, skyline, factory, bars, arrow, person, flag, parcel} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('ph', 940, 530, 1, '#CBD5E1') + floor(530) +
      factory(110, 530, 1.3, '#F2C14E') + parcel(420, 540, 0.9, C.gold) + parcel(480, 540, 0.8, C.gold) +
      bars(560, 540, 200, [0.7, 0.6, 0.5, 0.38], [C.navy, C.navy, C.red, C.red], 200) +
      arrow(820, 330, 0.9, 'down', C.red) + person(840, 545, 0.95, C.navy) +
      flag('ph', 1090, 330, 0.8, 170),
  };
};
