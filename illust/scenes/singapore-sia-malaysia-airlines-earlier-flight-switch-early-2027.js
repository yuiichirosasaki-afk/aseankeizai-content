module.exports = (L, a) => {
  const {C, ground, skyline, plane, clouds, flag, arrow} = L;
  return {
    sun: [1090, 120, 44],
    body: clouds([[260, 170, 1], [820, 130, 0.8]]) + ground(540) +
      skyline('sg', 220, 540, 0.95, '#CBD5E1') + skyline('my', 980, 540, 0.9, '#C5D0C0') +
      plane(520, 270, 1.5) + arrow(470, 420, 0.5, 'left', C.red) + arrow(730, 420, 0.5, 'right', C.navy) +
      flag('sg', 130, 360, 0.9, 170) + flag('my', 1080, 360, 0.9, 170),
  };
};
