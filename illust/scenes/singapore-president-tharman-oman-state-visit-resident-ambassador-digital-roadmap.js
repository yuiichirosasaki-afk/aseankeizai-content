module.exports = (L, a) => {
  const {C, floor, skyline, sea, flag, doc, stamp, person, cship, signal, route, palm} = L;
  return {
    sun: [1080, 130, 52],
    body: sea(430, [[120, 500, 70], [300, 520, 60], [520, 505, 80]]) +
      cship(300, 440, 0.9, 1) + floor(540) +
      skyline('sg', 930, 540, 1.0, '#CBD5E1') +
      doc(470, 520, 0.95, -6, 5, [1, 3]) + doc(580, 530, 0.85, 7, 5, [0, 2]) + stamp(640, 450, 0.9) +
      person(150, 540, 1, C.navy) + person(220, 540, 1, C.gold) +
      flag('sg', 700, 220, 0.9, 150) +
      route([[240, 380], [420, 250], [640, 330]], C.navy, true) + signal(820, 330, 24, C.gold) + palm(60, 548, 0.9),
  };
};
