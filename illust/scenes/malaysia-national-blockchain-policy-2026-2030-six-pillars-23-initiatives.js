module.exports = (L, a) => {
  const {C, hills, ground, skyline, flag, rack, parcel, clouds, g} = L;
  const blk = (x, c) => `<rect x="${x}" y="0" width="70" height="50" rx="8" fill="${c}"/><rect x="${x+14}" y="14" width="42" height="22" rx="4" fill="#FFFFFF" opacity="0.85"/>`;
  const link = (x) => `<rect x="${x}" y="19" width="26" height="12" rx="6" fill="none" stroke="${C.gold}" stroke-width="5"/>`;
  const chain = g(580, 520, 1, blk(0, C.navy) + link(62) + blk(88, C.teal) + link(150) + blk(176, C.navy) + link(238) + blk(264, C.red));
  return {
    sun: [1090, 120, 44],
    body: hills(470, '#B8C6D3') + ground(470, C.green) + clouds([[300, 170, 1]]) +
      skyline('my', 930, 470, 1.0) +
      flag('my', 1090, 270, 0.7, 285) +
      rack(150, 570, 1.3) + parcel(380, 570, 1.2, C.gold) + parcel(470, 570, 1.0, C.blue) +
      chain,
  };
};
