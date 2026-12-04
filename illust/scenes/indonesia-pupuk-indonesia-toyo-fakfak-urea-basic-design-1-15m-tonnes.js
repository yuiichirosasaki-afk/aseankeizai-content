module.exports = (L, a) => {
  const {C, hills, ground, sea, factory, sprout, cship, doc, palm, flag} = L;
  return {
    sun: [1090, 120, 50],
    body: hills(430) + sea(430, [[760, 520, 60], [940, 580, 80], [1080, 520, 60]]) + ground(430) +
      factory(300, 450, 1.5) + factory(520, 450, 1.0) + sprout(760, 450, 1.2) + cship(940, 500, 0.8, 1) +
      doc(180, 540, 1.0, -5, 6) + palm(70, 450, 1) + flag('id', 620, 200, 0.8, 150),
  };
};
