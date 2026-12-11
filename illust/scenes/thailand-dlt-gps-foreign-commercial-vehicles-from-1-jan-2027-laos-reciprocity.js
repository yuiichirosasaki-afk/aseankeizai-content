module.exports = (L, a) => {
  const {C, g, floor, barrier, signal, tower, flag} = L;
  const truck = g(190, 530, 1.2,
    `<rect x="-120" y="-110" width="180" height="90" fill="${C.teal}"/><rect x="-120" y="-110" width="180" height="10" fill="${C.navy}"/>` +
    `<path d="M60 -80 L100 -80 L122 -50 L122 -20 L60 -20 Z" fill="${C.red}"/><path d="M68 -72 L96 -72 L112 -50 L68 -50 Z" fill="#CFE0EE"/>` +
    [-86,-40,86].map(x => `<circle cx="${x}" cy="-14" r="14" fill="#2A2F36"/><circle cx="${x}" cy="-14" r="5" fill="#C9D1DC"/>`).join(''));
  return {
    sun: [1090, 120, 40],
    body: floor(530) + truck +
      signal(250, 250, 50, C.teal) +
      flag('th', 520, 300, 0.9, 255) + barrier(620, 426, 180) + flag('la', 850, 300, 0.9, 255) +
      tower(1060, 530, 0.8),
  };
};
