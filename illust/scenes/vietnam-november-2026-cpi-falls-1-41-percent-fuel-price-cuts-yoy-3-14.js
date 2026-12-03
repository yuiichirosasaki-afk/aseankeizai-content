module.exports = (L, a) => {
  const {C, ground, thermo, arrow, pump, shop, flag, skyline} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('vn', 980, 520, 1.1, '#CBD5E1') + ground(520) +
      shop(190, 530, 1.2, C.navy) + pump(400, 530, 1.2) + thermo(620, 530, 1.2, 0.3) +
      arrow(780, 440, 1.1, 'down', C.teal) + flag('vn', 1110, 340, 0.9, 170),
  };
};
