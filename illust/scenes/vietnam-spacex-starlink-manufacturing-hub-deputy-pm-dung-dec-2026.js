module.exports = (L, a) => {
  const {C, ground, hills, clouds, factory, tower, signal, flag, person, parcel, house} = L;
  return {
    sun: [900, 130, 50],
    body: hills(420) + ground(480) + factory(120, 480, 1.2) + parcel(330, 480, 0.8, C.gold) + parcel(390, 480, 0.8, C.teal) +
      house(560, 480, 0.9, true) + tower(760, 480, 1.1) + signal(760, 250, 40, C.red) + signal(760, 250, 75, C.blue) +
      person(900, 480, 1, C.navy) + person(960, 480, 1, C.red) + flag('vn', 1040, 170, 0.9, 175),
  };
};
