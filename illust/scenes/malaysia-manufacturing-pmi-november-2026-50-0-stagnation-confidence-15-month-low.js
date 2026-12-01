module.exports = (L, a) => {
  const {C, floor, skyline, factory, flag, cship, sea, clouds} = L;
  return {
    sun: [1080, 130, 46],
    body: skyline('my', 1000, 470, 1.1, '#CBD5E1') + floor(470) +
      factory(120, 470, 1.4, C.gold) + factory(380, 470, 1.0, C.gold) +
      sea(500, [[560, 520, 160], [820, 545, 200]]) +
      cship(700, 495, 1.0, 1) +
      flag('my', 900, 330, 0.8, 150),
  };
};
