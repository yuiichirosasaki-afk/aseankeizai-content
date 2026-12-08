module.exports = (L, a) => {
  const {C, g, ground, bars, arrow, flag, coins, doc, stamp} = L;
  const jack = (x, y, s) => g(x, y, s, `<rect x="-40" y="-10" width="80" height="10" fill="#33415C"/><path d="M-6 -10 L0 -90 L6 -10 Z" fill="#33415C"/><g transform="rotate(-12 0 -90)"><rect x="-70" y="-98" width="130" height="14" rx="6" fill="#C0392B"/><path d="M-70 -98 q-10 6 0 20 l14 0 l0 -20z" fill="#9C2B20"/></g><rect x="-3" y="-88" width="6" height="78" fill="#33415C"/><circle cx="46" cy="-62" r="18" fill="#E0A800"/><path d="M-60 -84 L-60 -10" stroke="#33415C" stroke-width="3"/>`);
  return {
    sun: [1060, 130, 46],
    body: ground(480) + jack(160, 520, 1.4) + jack(400, 530, 1.0) +
      bars(560, 540, 300, [0.9, 0.7, 0.55, 0.49], [C.navy, C.navy, C.gold, C.red], 260) + arrow(900, 330, 1.0, 'down', C.red) +
      doc(950, 560, 0.9, -4, 5, [1, 2]) + stamp(1070, 520, 0.9) + flag('id', 1090, 200, 0.8, 140),
  };
};
