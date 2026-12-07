module.exports = (L, a) => {
  const {C, sea, palm, plane, clouds, flag} = L;
  return {
    sun: [1060, 130, 56],
    body: clouds([[300, 180, 1], [780, 130, 0.8]]) + sea(420, [[300, 500, 60], [620, 560, 90], [900, 520, 70], [160, 590, 60]]) +
      plane(560, 300, 1.7) + palm(940, 470, 1.3) + palm(1020, 480, 1.0) + flag('vn', 120, 330, 0.9, 170),
  };
};
