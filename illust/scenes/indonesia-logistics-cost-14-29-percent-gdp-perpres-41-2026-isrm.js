module.exports = (L, a) => {
  const {C, hills, ground, skyline, crane, parcel, doc, stamp, flag, track, train} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(500) + ground(500) + skyline('id', 1010, 500, 0.95, '#CBD5E1') +
      crane(250, 500, 1.3, C.red) + parcel(470, 500, 1.0) + parcel(550, 500, 1.0) + parcel(510, 440, 0.9, '#B98A55') +
      doc(740, 500, 0.8, 3, 5, [1]) + stamp(790, 430, 0.8) + track(560) + train(20, 560, 0.55, 3),
  };
};
