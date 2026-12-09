module.exports = (L, a) => {
  const {C, ground, hills, skyline, chip, factory, doc, stamp, blocks, flag} = L;
  return {
    sun: [1080, 120, 48],
    body: hills(430) + ground(540, C.green) +
      skyline('my', 1010, 540, 0.9, '#C5D0C0') +
      factory(110, 540, 0.9, '#E9B44C') + factory(300, 540, 0.8, '#E9B44C') +
      doc(540, 512, 0.9, 0, 5) + stamp(675, 510, 0.8) +
      chip(790, 480, 0.7, C.navy),
  };
};
