module.exports = (L, a) => {
  const {C, clouds, hills, ground, plane, person, doc, env, arrow, bars, flag, skyline} = L;
  return {
    sun: [1060, 130, 56],
    body: clouds([[700, 140, 1], [380, 190, 0.8]]) + hills(470) + skyline('my', 1010, 470, 1.0, '#C5D0C0') + ground(470, C.green) +
      plane(600, 260, 1.6) +
      person(130, 570, 1.0, C.navy) + person(200, 570, 1.0, '#5B6B85') + person(270, 570, 1.0, C.navy) +
      env(430, 560, 0.9) + doc(530, 560, 0.8, -6, 4) +
      bars(700, 570, 200, [0.9, 0.7, 0.5], [C.navy, C.blue, C.red], 150) + arrow(960, 520, 0.8, 'down', C.red) + flag('my', 1110, 300, 0.8, 170),
  };
};
