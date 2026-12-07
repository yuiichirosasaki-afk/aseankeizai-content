module.exports = (L, a) => ({
  sun: [1070, 130, 56],
  body: L.skyline('th', 230, 470, 0.9, '#D6C9B0') + L.ground(470, '#C9B68A') + L.ground(560, '#B9A47A') +
    L.sprout(500, 560, 1.6) + L.sprout(660, 560, 1.2) + L.sprout(820, 560, 1.4) +
    L.coins(960, 560, 5, 1) + L.arrow(1100, 400, 0.8, 'up', L.C.red),
});
