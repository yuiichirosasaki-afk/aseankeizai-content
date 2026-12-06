module.exports = (L, a) => {
  const {C, skyline, floor, bank, bell, doc, stamp, arrow, pie, flag} = L;
  return {
    body: skyline('id', 170, 530, 0.9, '#CBD5E1') + floor(530) + bank(520, 530, 1.2) +
      bell(780, 330, 0.9) + pie(950, 420, 70, 0.15, C.gold) + doc(1090, 510, 0.8, -4, 5) + stamp(1100, 450, 0.7) +
      arrow(700, 470, 0.6, 'down', C.red),
  };
};
