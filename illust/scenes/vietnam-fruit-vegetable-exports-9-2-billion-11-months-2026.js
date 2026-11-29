module.exports = (L, a) => ({
  sun: [1040, 150, 56],
  top: '#F7F1E6', bot: '#EBDCC2',
  body: L.hills(400) + L.sea(400, [[120, 430, 90], [330, 455, 110], [620, 440, 100]]) +
    L.cship(760, 400, 1.1, 1) +
    L.ground(500) +
    L.palm(150, 500, 1.2) + L.palm(250, 500, 0.9) + L.sprout(340, 500, 1.2) +
    L.parcel(480, 540, 0.9) + L.parcel(570, 545, 0.8, '#D8B27C') + L.parcel(660, 540, 0.9) +
    L.parcel(615, 490, 0.8) +
    L.flag('vn', 1090, 330, 1, 170),
});
