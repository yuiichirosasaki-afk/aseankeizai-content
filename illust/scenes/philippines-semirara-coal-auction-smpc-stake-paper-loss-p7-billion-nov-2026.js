module.exports = (L, a) => {
  const {C, g, hills, ground, gasPlant, candles, arrow, gavel, coins, flag, doc} = L;
  const pit = g(0, 0, 1,
    '<ellipse cx="250" cy="520" rx="200" ry="40" fill="#8A6B4E"/><ellipse cx="250" cy="526" rx="150" ry="29" fill="#5E4632"/><ellipse cx="250" cy="532" rx="100" ry="19" fill="#2E2A27"/><ellipse cx="250" cy="536" rx="56" ry="10" fill="#1B1917"/>');
  return {
    sun: [1090, 130, 50],
    body: hills(430) + ground(430, '#B9AD93') + pit +
      gasPlant(560, 500, 1.1) +
      candles(760, 190, 300, 230, [[0.9, 0.82], [0.82, 0.7], [0.72, 0.6], [0.6, 0.48], [0.5, 0.36], [0.38, 0.22], [0.26, 0.12]]) +
      arrow(690, 330, 0.8, 'down', C.red) +
      coins(880, 560, 3, 0.8) + gavel(1010, 450, 0.6) + flag('ph', 1110, 240, 0.7, 150),
  };
};
