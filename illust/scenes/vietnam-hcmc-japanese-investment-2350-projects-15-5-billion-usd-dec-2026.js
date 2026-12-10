module.exports = (L, a) => {
  const { C, g, hills, ground, skyline, flag, chip, brain, coins, turbine } = L;
  const jp = g(738, 300, 1, `<path d="M-2 200 L-2 -4" stroke="#55606B" stroke-width="4"/><rect width="66" height="44" fill="#FFFFFF" stroke="#C9D1DC" stroke-width="2"/><circle cx="33" cy="22" r="12" fill="${C.red}"/>`);
  return {
    sun: [1060, 140, 56],
    body: hills(500) + ground(500, C.green) +
      turbine(92, 500, 0.5) +
      skyline('vn', 372, 500, 1.0, '#A9BBA9') +
      flag('vn', 650, 300, 1, 200) + jp +
      chip(872, 448, 0.6) + brain(1022, 466, 0.6) + coins(1140, 500, 4, 0.7),
  };
};
