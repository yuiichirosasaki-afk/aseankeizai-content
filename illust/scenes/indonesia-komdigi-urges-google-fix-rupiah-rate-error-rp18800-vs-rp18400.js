module.exports = (L, a) => {
  const {C, floor, skyline, bank, phone, warn, magnifier, note, coins, flag, signal} = L;
  return {
    body: skyline('id', 960, 530, 1.0, '#CBD5E1') + floor(530) +
      bank(230, 545, 1.2) +
      phone(560, 390, 1.1, signal(0,0,30,C.red)) +
      warn(800, 520, 1.1) + magnifier(900, 430, 0.9) +
      note(480, 520, 0.7, -10, C.gold) + coins(675, 520, 3, 0.7) +
      flag('id', 1090, 360, 0.9, 175),
  };
};
