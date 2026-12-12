module.exports = (L, a) => {
  const {C, hills, ground, factory, chip, bars, skyline} = L;
  return {
    sun: [1090, 130, 46],
    body: hills(470) + ground(470) + factory(80, 530, 1.3, '#BFE3C9') + chip(460, 530, 1.0) +
      bars(560, 530, 260, [0.4, 0.55, 0.7, 0.92], [C.navy, C.navy, C.navy, C.red], 300) +
      skyline('my', 1010, 530, 0.9, '#C5D0C0'),
  };
};
