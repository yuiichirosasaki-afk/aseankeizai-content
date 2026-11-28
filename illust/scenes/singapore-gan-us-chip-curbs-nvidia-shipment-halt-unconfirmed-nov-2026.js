module.exports = (L, a) => {
  const {C, clouds, skyline, ground, chip, rack, barrier, parcel, magnifier, person, flag} = L;
  return {
    sun: [1060, 130, 56],
    body: clouds([[650, 150, 1], [360, 210, 0.7]]) + skyline('sg', 860, 430, 1.1, '#C5D0C0') + ground(430, C.teal) +
      rack(150, 480, 1.3) + rack(260, 480, 1.3) + parcel(400, 480, 0.9, C.gold) + parcel(450, 480, 0.9, C.gold) +
      barrier(520, 380, 150) + chip(800, 480, 1.0) + magnifier(990, 500, 0.9) +
      person(80, 560, 1.0, C.navy) + flag('sg', 1080, 250, 0.9, 170),
  };
};
