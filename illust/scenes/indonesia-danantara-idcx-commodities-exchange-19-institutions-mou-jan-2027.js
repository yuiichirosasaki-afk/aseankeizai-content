module.exports = (L, a) => {
  const {C, skyline, floor, bank, bell, coins, doc, stamp, cship, flag} = L;
  return {
    body: skyline('id', 180, 530, 0.9, '#CBD5E1') + floor(530) + bank(520, 530, 1.2) +
      bell(760, 340, 0.9) + doc(900, 500, 0.9, -4, 5) + stamp(950, 440, 0.8) + coins(1090, 530, 4, 0.85),
  };
};
