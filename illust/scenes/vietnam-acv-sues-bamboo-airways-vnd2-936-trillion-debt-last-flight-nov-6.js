module.exports = (L, a) => {
  const {C, ground, hills, clouds, skyline, tower, doc, gavel, stamp, coins, plane, barrier, flag} = L;
  // 地面 y=520。管制塔 x=150、書類 x=470、木づち x=720(下端 y=520+~?)、コイン x=900。
  return {
    sun: [1040, 120, 48],
    body: hills(470, '#A8B9C9') + ground(520, '#BFC6D2') + `<rect x="0" y="520" width="1200" height="10" fill="#8D97A8"/>` + clouds([[620, 120, 1], [820, 80, 0.8]]) +
      tower(150, 520, 1.1) +
      barrier(560, 416, 240) +
      plane(930, 220, 0.7) +
      doc(380, 493, 0.9, -6, 5, [1]) + gavel(870, 406, 0.8) + coins(1010, 530, 4, 0.9) +
      flag('vn', 1090, 300, 0.9, (520 - 300) / 0.9),
  };
};
