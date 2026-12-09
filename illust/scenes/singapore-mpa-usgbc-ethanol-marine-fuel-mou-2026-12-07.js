module.exports = (L, a) => {
  const {C, g, sea, ground, skyline, pump, cship, route, clouds} = L;
  return {
    sun: [1060, 130, 54],
    body: clouds([[620, 150, 1], [900, 230, 0.8]]) + sea(440, [[480, 520, 70], [620, 600, 80], [1000, 590, 90], [1100, 520, 60]]) +
      `<rect x="0" y="440" width="430" height="190" fill="#C2A77E"/><rect x="0" y="440" width="430" height="12" fill="#9E8562"/>` +
      skyline('sg', 345, 440, 0.55, '#C5D0DC') + pump(90, 440, 1.2) +
      cship(800, 500, 0.8, 1) +
      route([[215, 330], [430, 110], [620, 430]], C.teal),
  };
};
