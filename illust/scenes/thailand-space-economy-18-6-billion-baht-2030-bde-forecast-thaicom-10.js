module.exports = (L, a) => {
  const {C, g, skyline, ground, tower, signal, bars, flag, clouds} = L;
  const sat = g(0, 0, 1, `<g transform="translate(700 190) rotate(-18)"><rect x="-26" y="-18" width="52" height="36" rx="5" fill="${C.navy}"/><rect x="-110" y="-12" width="76" height="24" fill="#5B7BB5"/><rect x="34" y="-12" width="76" height="24" fill="#5B7BB5"/><circle cx="0" cy="30" r="9" fill="${C.gold}"/></g>`);
  return {
    top: '#E8EDF6', bot: '#F7F1E6',
    sun: [1090, 130, 40],
    body: clouds([[300, 150, 1], [900, 260, 0.8]]) + sat + signal(700, 230, 60, C.gold) +
      skyline('th', 200, 470, 1.0, '#CBD5E1') + ground(470) + tower(520, 530, 1.1) +
      bars(640, 540, 260, [0.3, 0.55, 0.8, 0.95], [C.navy, C.navy, C.gold, C.red], 240) + flag('th', 1090, 330, 0.9, 160),
  };
};
