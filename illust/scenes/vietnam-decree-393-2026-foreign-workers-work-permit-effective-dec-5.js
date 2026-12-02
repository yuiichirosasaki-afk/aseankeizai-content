module.exports = (L, a) => {
  const {C, floor, skyline, doc, stamp, person, flag, env} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('vn', 960, 520, 1.1, '#CBD5E1') + floor(520) +
      doc(330, 470, 1.4, -6, 6, [1, 3]) + doc(500, 480, 1.2, 5, 5, [2]) + stamp(620, 500, 1.1) +
      person(160, 530, 0.95, C.navy) + person(760, 530, 0.95, C.gold) +
      flag('vn', 1060, 280, 0.9, 180),
  };
};
