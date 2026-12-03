module.exports = (L, a) => {
  const {C, ground, skyline, doc, stamp, coins, barrier, gavel, flag} = L;
  return {
    sun: [1090, 130, 46],
    body: skyline("th", 980, 500, 1.0, '#C5D0C0') + ground(500) +
      doc(300, 500, 1.3, -4, 5, [2]) + stamp(440, 500, 1.1) +
      coins(600, 500, 6, 1) + barrier(560, 500, 200) + gavel(790, 470, 0.6) +
      flag('th', 1070, 330, 0.9, 130),
  };
};
