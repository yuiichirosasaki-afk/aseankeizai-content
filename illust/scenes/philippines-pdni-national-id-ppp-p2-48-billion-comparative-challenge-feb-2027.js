module.exports = (L, a) => {
  const {C, ground, skyline, doc, stamp, person, phone, signal, flag, coins} = L;
  return {
    sun: [1090, 130, 44],
    body: ground(530) + skyline('ph', 880, 530, 1.1, '#CBD5E1') + person(180, 545, 1.1, C.navy) +
      doc(330, 520, 1, -5, 5, [0, 2]) + stamp(440, 540, 1) + phone(570, 520, 0.7, '') + signal(680, 400, 30, C.gold) +
      coins(760, 540, 4, 1) + flag('ph', 1090, 360, 0.9, 170),
  };
};
