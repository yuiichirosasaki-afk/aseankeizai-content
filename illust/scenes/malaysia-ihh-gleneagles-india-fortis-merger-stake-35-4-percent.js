module.exports = (L, a) => {
  const {C, g, floor, skyline, blocks, arrow, bars} = L;
  const indiaFlag = g(900, 330, 1, `<path d="M-2 210 L-2 -4" stroke="#55606B" stroke-width="4"/><rect width="66" height="15" fill="#F29A2E"/><rect y="15" width="66" height="14" fill="#FFFFFF"/><rect y="29" width="66" height="15" fill="#2E8B57"/><rect width="66" height="44" fill="none" stroke="#C9D1DC" stroke-width="1.5"/>`);
  const cross = g(725, 420, 1, `<rect x="-6" y="-22" width="12" height="44" fill="${C.red}"/><rect x="-22" y="-6" width="44" height="12" fill="${C.red}"/>`);
  return {
    sun: [1090, 120, 44],
    body: floor(540) + skyline('my', 200, 540, 0.9, '#C5D0C0') +
      blocks(380, 540, [[0, 70, 110, '#A3ADC4'], [80, 56, 80, '#B9C2CF']]) +
      arrow(575, 470, 0.45, 'right', C.gold) +
      blocks(650, 540, [[0, 90, 190, C.navy], [100, 70, 140, '#5B6B85']]) + cross +
      indiaFlag + bars(1000, 540, 150, [0.31, 0.354, 0.51], ['#B9C2CF', C.navy, C.gold], 300),
  };
};
