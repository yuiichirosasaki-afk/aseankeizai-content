module.exports = (L, a) => ({
  sun: [1070, 120, 50],
  top: '#F7F1E6', bot: '#EBDCC2',
  body: L.hills(470) + L.ground(470) + L.clouds([[220,200,1],[860,230,1.2]]) +
    L.plane(330, 250, 1.1) + L.plane(560, 330, 1.1) +
    L.merge([380, 300], [470, 380], [760, 360], L.C.navy) + L.plane(780, 250, 1.4) +
    L.bank(1020, 470, 0.9) + L.flag('id', 160, 300, 1, 170) + L.person(260, 470, 1, L.C.navy, '#FFFFFF')
});
