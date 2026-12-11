module.exports = (L, a) => {
  const {C, sea, ground, flng, cship, doc, coins, stamp, clouds} = L;
  return {
    sun: [1080, 130, 46],
    body: clouds([[620, 150, 1], [900, 110, 0.7]]) + sea(360, [[160, 420, 70], [560, 400, 90], [900, 430, 70], [300, 520, 60]]) +
      flng(120, 470, 1.0) + cship(700, 470, 0.7, -1) +
      ground(548) + doc(970, 590, 0.8, -4, 5, [1]) + coins(1100, 592, 5, 0.9) + stamp(840, 580, 0.9),
  };
};
