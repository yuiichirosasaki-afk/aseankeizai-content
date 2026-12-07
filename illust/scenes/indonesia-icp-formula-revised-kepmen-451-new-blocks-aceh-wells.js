module.exports = (L, a) => {
  const {C, sea, ground, flng, doc, stamp, pump, flag, cship, thermo} = L;
  return {
    sun: [1080, 130, 46],
    body: sea(400, [[120, 450, 70], [340, 480, 60], [600, 470, 80]]) + flng(250, 400, 1.2) + cship(760, 410, 0.7, -1) +
      ground(500) + doc(420, 570, 1.0, -6, 6, [1, 3]) + stamp(540, 530, 1.0) + pump(680, 565, 1.0) +
      flag('id', 1080, 330, 0.9, 160),
  };
};
