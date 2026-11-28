module.exports = (L, a) => {
  const {C, clouds, hills, ground, sea, factory, parcel, barrier, warn, flag} = L;
  return {
    sun: [1040, 130, 56],
    body: clouds([[700, 150, 1], [380, 200, 0.8]]) + hills(440) + ground(440, C.green) +
      sea(500, [[620, 540, 90], [800, 580, 100], [980, 550, 80]]) +
      factory(110, 440, 1.3, C.gold) + parcel(350, 440, 0.9, C.gold) + parcel(400, 440, 0.8, C.gold) + parcel(375, 400, 0.8, C.gold) +
      barrier(500, 392, 190) + warn(830, 440, 1.2) +
      flag('th', 1060, 270, 0.9, 170),
  };
};
