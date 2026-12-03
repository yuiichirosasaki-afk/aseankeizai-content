module.exports = (L, a) => {
  const {C, ground, flag, skyline, factory, person, doc, stamp, parcel} = L;
  return {
    sun: [1080, 130, 52],
    body: ground(480) + skyline('th', 130, 480, 0.9, '#C5D0C0') +
      factory(760, 480, 1.2, C.gold) +
      person(300, 520, 1.1, C.navy, '#FFFFFF') + person(390, 520, 1.1, C.teal, '#FFFFFF') + person(480, 520, 1.1, C.red, '#FFFFFF') +
      doc(620, 540, 0.95, -6, 5, [0]) + stamp(660, 470, 0.9) +
      parcel(960, 520, 0.9, C.gold) + flag('th', 1070, 330, 1.0, 190),
  };
};
