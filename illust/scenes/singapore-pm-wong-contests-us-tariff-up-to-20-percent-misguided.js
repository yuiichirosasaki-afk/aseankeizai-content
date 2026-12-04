module.exports = (L, a) => {
  const {C, ground, sea, skyline, cship, crane, parcel, barrier, tag, flag, doc, person} = L;
  return {
    sun: [1080, 130, 48],
    body: sea(440) + ground(500) +
      skyline('sg', 920, 500, 0.85, '#C5D0C0') +
      crane(180, 500, 1.0, C.navy) + parcel(300, 500, 1.0, C.gold) +
      cship(660, 470, 0.8, 1) +
      barrier(430, 500, 150) + tag(505, 300, 1.0, 8) +
      doc(300, 600, 0.7, -4, 4, [1]) +
      flag('us', 60, 150, 0.8, 150) + flag('sg', 1090, 340, 0.8, 150),
  };
};
