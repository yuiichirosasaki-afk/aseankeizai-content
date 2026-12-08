module.exports = (L, a) => ({
  sun: [1060, 130, 55],
  top: '#F7F1E6', bot: '#EBDCC2',
  body: L.hills(400) + L.sea(400, [[120,450,90],[360,490,110],[700,455,80],[900,500,100]]) +
    L.cship(300, 430, 1.1, 1) + L.crane(640, 400, 1.2, L.C.navy) + L.parcel(760, 400, 0.8) + L.parcel(830, 404, 0.7, '#D8B27C') +
    L.bars(900, 400, 220, [0.4, 0.55, 0.7], [L.C.teal, L.C.teal, L.C.gold], 170) +
    L.arrow(1090, 250, 0.8, 'up', L.C.red) + L.flag('vn', 520, 200, 1, 150)
});
