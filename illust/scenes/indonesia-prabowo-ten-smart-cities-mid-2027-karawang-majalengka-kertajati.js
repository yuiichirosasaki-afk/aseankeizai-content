module.exports = (L, a) => {
  const {C, hills, ground, blocks, house, crane, factory, flag, plane} = L;
  return {
    top: '#F7F1E6', bot: '#EBDCC2',
    body: hills(450) + ground(470) +
      plane(760, 170, 1.1) +
      blocks(80, 470, [[0, 60, 120], [75, 50, 170], [140, 70, 100]], C.blue) +
      blocks(340, 470, [[0, 55, 90], [70, 60, 150], [140, 50, 110]], C.teal) +
      factory(570, 470, 1.0, C.gold) + crane(800, 470, 1.0, C.red) +
      house(945, 470, 1.0, true) +
      flag('id', 1090, 300, 0.8, 212),
  };
};
