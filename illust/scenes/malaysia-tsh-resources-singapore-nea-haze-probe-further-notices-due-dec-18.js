module.exports = (L, a) => {
  const {C, hills, ground, palm, doc, magnifier, skyline, flag, clouds} = L;
  return {
    sun: [1090, 130, 46],
    top: '#EFE9DD', bot: '#E2D6C1',
    body: hills(470) + ground(470) + clouds([[640, 150, 1], [860, 110, 0.7]]) +
      palm(100, 500, 1.2) + palm(250, 505, 1.1) +
      flag('my', 400, 290, 0.8, 225) +
      doc(580, 540, 1.1, -4, 6, [2]) + magnifier(740, 525, 0.9) +
      skyline('sg', 1020, 470, 0.8, '#C5CDDB'),
  };
};
