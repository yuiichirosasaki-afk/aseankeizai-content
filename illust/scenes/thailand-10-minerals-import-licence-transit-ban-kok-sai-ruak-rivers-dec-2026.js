module.exports = (L, a) => {
  const {C, hills, ground, parcel, barrier, magnifier, factory, flag} = L;
  return {
    sun: [1090, 130, 46],
    body: hills(470) + ground(470) + parcel(80, 530, 1.1) + parcel(160, 530, 0.85) +
      barrier(280, 450, 240) + flag('th', 600, 320, 1.0, 210) + magnifier(800, 465, 1.1) + factory(930, 530, 0.95, '#E9B44C'),
  };
};
