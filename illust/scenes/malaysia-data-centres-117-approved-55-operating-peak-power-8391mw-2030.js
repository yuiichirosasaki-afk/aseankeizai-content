module.exports = (L, a) => {
  const {C, skyline, ground, rack, pylon, wire, bolt, flag, signal} = L;
  return {
    sun: [1080, 120, 44],
    body: skyline('my', 960, 450, 1.0, '#CBD5E1') + ground(450) +
      rack(110, 530, 1.1) + rack(220, 530, 1.1) + rack(330, 530, 1.1) + rack(440, 530, 1.1) +
      pylon(600, 530, 1.1) + pylon(800, 530, 1.1) + wire([600, 330], [800, 330], 30) +
      bolt(700, 250, 1.1, true) + signal(330, 330, 40, C.teal) + flag('my', 1090, 330, 0.9, 160),
  };
};
