module.exports = (L, a) => {
  const {C, ground, hills, skyline, chip, factory, bars} = L;
  return {
    sun: [1080, 120, 46],
    body: hills(450) + ground(540, C.green) + skyline('my', 200, 540, 1.0, '#C5D0C0') +
      chip(470, 463, 1.1) + factory(620, 540, 0.8) +
      bars(900, 540, 200, [0.9, 0.1], [C.navy, C.gold], 260),
  };
};
