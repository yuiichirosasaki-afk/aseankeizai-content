module.exports = (L, a) => {
  const {C, hills, ground, factory, parcel, person, flag, palm, coins} = L;
  return {
    sun: [1090, 120, 50],
    body: hills(470) + ground(470) + factory(300, 480, 1.4) + parcel(560, 530, 1.0, C.gold) + parcel(640, 530, 1.0, C.red) +
      person(720, 535, 1, C.navy) + person(790, 537, 1, '#5B6B85') + person(860, 535, 1, C.teal) + person(930, 537, 1, C.navy) +
      palm(1090, 480, 1) + flag('ph', 640, 200, 0.8, 150) + coins(520, 560, 4, 0.8),
  };
};
