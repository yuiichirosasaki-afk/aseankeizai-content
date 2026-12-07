module.exports = (L, a) => {
  const {C, skyline, floor, shop, person, bars, tag, pump, flag, arrow} = L;
  return {
    sun: [1090, 120, 42],
    body: skyline('sg', 980, 480, 1.0, '#CBD5E1') + floor(480) +
      shop(110, 540, 1.2, C.red) + shop(310, 540, 1.0, C.teal) + person(450, 545, 0.9, C.navy) + person(510, 548, 0.85, C.gold) +
      pump(620, 545, 1.0) + tag(760, 400, 0.8, -8) +
      bars(840, 560, 200, [0.5, 0.52, 0.5, 0.55], [C.navy, C.navy, C.navy, C.gold], 150) + flag('sg', 1100, 320, 0.8, 150),
  };
};
