module.exports = (L, a) => ({
  sun: [1080, 130, 50],
  body: L.skyline('ph', 1000, 540, 0.9, '#CBD5E1') + L.floor(540) +
    L.shop(250, 540, 1.4, L.C.teal) + L.shop(520, 540, 1.4, L.C.gold) + L.shop(790, 540, 1.4, L.C.red) +
    L.person(150, 548, 1, L.C.navy) + L.person(390, 548, 1, '#5B6B85') + L.person(640, 548, 1, L.C.navy) + L.person(900, 548, 1, '#5B6B85'),
});
