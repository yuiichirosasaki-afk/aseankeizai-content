module.exports = (L, a) => {
  const {C, sea, ground, cship, crane, doc, stamp, gavel, flag, env, parcel} = L;
  return {
    sun: [1060, 130, 46],
    body: sea(380, [[100, 430, 70], [330, 450, 60], [560, 440, 80]]) + cship(300, 390, 1.0, 1) + crane(640, 470, 1.1, C.red) +
      ground(480) + parcel(760, 530, 1.0, C.gold) + parcel(830, 530, 0.9, C.navy) +
      doc(110, 575, 0.9, -5, 5, [1, 3]) + stamp(270, 535, 0.9) + env(400, 540, 0.7) + gavel(580, 505, 0.6) +
      flag('id', 1060, 330, 0.9, 160),
  };
};
