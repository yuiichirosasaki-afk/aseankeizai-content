module.exports = (L, a) => {
  const {C, hills, ground, person, signal, coins, flag, clouds, g} = L;
  const stage = g(250, 470, 1.0, `<rect x="-170" y="-170" width="340" height="170" fill="${C.deep}"/><rect x="-170" y="-170" width="340" height="12" fill="${C.red}"/><path d="M-130 -150 L-90 -60 L-50 -150 Z M-20 -150 L20 -60 L60 -150 Z M90 -150 L130 -60 L170 -150 Z" fill="${C.gold}" opacity="0.85"/>`);
  return {
    sun: [1040, 120, 44],
    top: '#E9EEF5', bot: '#F3E9D8',
    body: hills(470) + ground(470, C.green) + clouds([[700, 160, 1]]) +
      stage + signal(250, 200, 36, C.gold) +
      person(560, 560, 0.9, C.navy) + person(630, 565, 0.9, C.red) + person(700, 560, 0.85, C.teal) + person(770, 565, 0.9, C.gold, C.red) +
      coins(900, 570, 7, 1.1) +
      flag('th', 1040, 280, 0.8, 237.5),
  };
};
