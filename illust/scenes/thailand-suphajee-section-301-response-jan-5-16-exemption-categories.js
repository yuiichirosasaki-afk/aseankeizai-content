module.exports = (L, a) => {
  const {C, ground, sea, skyline, cship, factory, parcel, barrier, tag, flag, doc, person} = L;
  return {
    sun: [1080, 130, 48],
    body: sea(450) + ground(510) +
      skyline('th', 900, 510, 0.85, '#C5D0C0') +
      factory(110, 510, 1.1, C.gold) + parcel(300, 510, 1.0, C.gold) + parcel(360, 510, 0.9, C.red) +
      cship(680, 480, 0.8, 1) +
      barrier(450, 510, 150) + tag(525, 310, 1.0, -8) +
      doc(1000, 600, 0.6, 5, 4, [1]) +
      flag('us', 60, 150, 0.8, 150) + flag('th', 1090, 340, 0.8, 150),
  };
};
