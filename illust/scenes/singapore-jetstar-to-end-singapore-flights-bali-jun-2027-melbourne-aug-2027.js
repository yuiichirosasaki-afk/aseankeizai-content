module.exports = (L, a) => {
  const {C, ground, skyline, plane, clouds, barrier, flag, arrow} = L;
  return {
    sun: [1090, 130, 44],
    body: clouds([[300, 170, 1], [700, 120, 0.8]]) + ground(530) + skyline('sg', 820, 530, 1.1, '#CBD5E1') +
      plane(420, 280, 1.6) + barrier(160, 530, 200) + flag('sg', 1090, 360, 0.9, 170),
  };
};
