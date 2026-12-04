module.exports = (L, a) => {
  const {C, g, hills, ground, skyline, car, crane, flag, blocks} = L;
  const road = `<path d="M-20 590 C300 500 700 520 1220 440 L1220 500 C700 590 300 610 -20 670 Z" fill="#6B7280"/><path d="M-20 625 C300 548 700 560 1220 468" fill="none" stroke="#F7F1E6" stroke-width="4" stroke-dasharray="26 22"/>`;
  return {
    sun: [1080, 130, 52],
    body: hills(440) + ground(440) + skyline('vn', 190, 440, 0.9, '#C5CDDB') + g(0, 0, 1, road) +
      car(380, 560, 0.8, C.navy) + car(620, 540, 0.8, C.gold) + flag('vn', 1060, 250, 0.9, 170),
  };
};
