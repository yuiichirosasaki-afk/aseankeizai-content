module.exports = (L, a) => {
  const {C, hills, ground, skyline, flag, doc, stamp, route} = L;
  return {
    sun: [1090, 130, 50],
    body: hills(470) + ground(470) + skyline('my', 130, 470, 0.95, '#C5CDDB') + skyline('sg', 640, 470, 0.95, '#C5CDDB') +
      flag('my', 470, 300, 0.9, 170) + flag('sg', 580, 300, 0.9, 170) +
      doc(960, 530, 1.2, -4, 6) + stamp(1040, 480, 0.9),
  };
};
