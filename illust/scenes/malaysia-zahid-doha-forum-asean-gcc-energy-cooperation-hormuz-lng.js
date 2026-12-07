module.exports = (L, a) => {
  const {C, sea, lng, flng, flag, bulb, clouds} = L;
  return {
    sun: [1060, 130, 56],
    body: clouds([[420, 160, 1], [760, 120, 0.8]]) + sea(400, [[880, 470, 60], [1000, 560, 90], [700, 600, 80], [200, 600, 60]]) +
      flng(300, 470, 1.2) + lng(760, 450, 0.8) + bulb(1010, 520, 1.0) + flag('my', 1090, 200, 0.8, 150),
  };
};
