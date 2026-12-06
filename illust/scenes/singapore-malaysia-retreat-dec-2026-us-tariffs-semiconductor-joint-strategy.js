module.exports = (L, a) => {
  const {C, skyline, floor, chip, barrier, magnifier, flag, doc} = L;
  return {
    body: skyline('sg', 1010, 520, 1, '#C5D0DC') + floor(520) +
      chip(430, 290, 1.2) + barrier(250, 440, 340) + magnifier(700, 250, 1.0) +
      flag('sg', 640, 380, 1, 160) + flag('my', 730, 380, 1, 160),
  };
};
