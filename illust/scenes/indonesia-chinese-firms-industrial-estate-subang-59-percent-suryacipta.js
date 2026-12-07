module.exports = (L, a) => ({
  sun: [1060, 130, 54],
  body: L.hills(450, '#A8B9C9') + L.ground(450) +
    L.factory(150, 500, 1.3, '#E8C26A') + L.factory(400, 500, 1.0, '#E8C26A') + L.crane(640, 500, 0.9) +
    L.flag('id', 740, 190, 1, 170) + L.flag('cn', 830, 190, 1, 170) +
    L.pie(1030, 330, 100, 0.59, L.C.red),
});
