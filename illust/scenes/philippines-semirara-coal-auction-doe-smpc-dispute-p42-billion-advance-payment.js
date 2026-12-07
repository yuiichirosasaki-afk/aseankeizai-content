module.exports = (L, a) => ({
  sun: [1060, 140, 56],
  body: L.hills(430, '#A8B9C9') + L.ground(430, '#C2A77E') +
    `<ellipse cx="230" cy="520" rx="170" ry="34" fill="#D9A86E"/><ellipse cx="230" cy="525" rx="128" ry="25" fill="#C79058"/><ellipse cx="230" cy="529" rx="88" ry="17" fill="#B27944"/><ellipse cx="230" cy="532" rx="50" ry="9" fill="#8F5D33"/>` +
    L.gasPlant(600, 520, 1.1) + L.coins(870, 540, 6, 1) + L.gavel(1040, 470, 0.8) + L.flag('ph', 780, 260, 0.9, false),
});
