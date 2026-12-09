module.exports = (L, a) => {
  const {C, g, hills, ground, skyline, rack, pylon, wire, flag, coins, palm} = L;
  const tank = g(600, 520, 1, `<rect x="-44" y="-120" width="88" height="120" rx="8" fill="#9FB9D6" stroke="${C.navy}" stroke-width="4"/><path d="M-44 -90 H44 M-44 -55 H44" stroke="${C.navy}" stroke-width="3"/><path d="M0 -150 C-16 -128 -14 -112 0 -108 C14 -112 16 -128 0 -150 Z" fill="${C.blue}"/>`);
  return {
    sun: [1090, 120, 44],
    body: hills(520) + ground(520) + skyline('my', 920, 520, 0.95, '#CBD5E1') +
      rack(120, 520, 1.0) + rack(230, 520, 1.0) + rack(340, 520, 1.0) + tank +
      pylon(470, 520, 0.8) + coins(760, 530, 4, 0.9) + flag('my', 1090, 350, 0.8, 190),
  };
};
