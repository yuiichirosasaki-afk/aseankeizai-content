module.exports = (L, a) => ({
  sun: [1070, 130, 52],
  body: L.skyline('sg', 640, 470, 0.95, '#CBD5E1') + L.floor(470) +
    L.tower(190, 470, 1.25) + L.coins(330, 470, 4, 0.9) +
    L.route([[400, 330], [600, 170], [800, 300]], L.C.navy, true) +
    L.doc(590, 250, 0.7, -6, 4) + L.stamp(650, 215, 0.7) +
    L.safe(930, 470, 1.25) + L.signal(190, 270, 22, L.C.gold)
});
