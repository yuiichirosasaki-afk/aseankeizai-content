module.exports = (L, a) => {
  const {C, ground, skyline, plane, person, palm, clouds, flag, parcel} = L;
  return {
    sun: [1090, 130, 44],
    body: clouds([[350, 170, 1], [760, 130, 0.8]]) + ground(530) + skyline('vn', 880, 530, 1.1, '#CBD5E1') +
      plane(440, 290, 1.6) + palm(150, 540, 1.2) + person(280, 545, 1, C.red) + person(350, 545, 1, C.navy) +
      person(420, 545, 0.9, C.gold) + parcel(560, 540, 1, C.gold) + flag('vn', 1090, 360, 0.9, 170),
  };
};
