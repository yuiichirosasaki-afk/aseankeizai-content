module.exports = (L, a) => {
  const {C, floor, skyline, factory, person, doc, magnifier, coins, bars, flag} = L;
  return {
    sun: [1080, 130, 44],
    body: skyline('id', 880, 530, 1.0, '#CBD5E1') + floor(530) +
      factory(150, 545, 1.2, C.gold) + person(380, 545, 0.95, C.navy) + person(450, 545, 0.85, C.red) +
      doc(620, 520, 1.1, -6, 5, [1, 3]) + magnifier(720, 500, 1.0) +
      bars(260, 300, 150, [0.35, 0.6, 0.95], [C.gold, C.gold, C.red], 140) +
      flag('id', 1060, 340, 0.9, 175),
  };
};
