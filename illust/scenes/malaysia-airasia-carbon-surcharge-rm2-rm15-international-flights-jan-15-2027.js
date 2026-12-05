module.exports = (L, a) => {
  const {C, ground, skyline, plane, clouds, coins, tag, flag, sprout} = L;
  return {
    sun: [1090, 130, 44],
    body: clouds([[350, 170, 1], [760, 130, 0.8]]) + ground(530) + skyline('my', 860, 530, 1.1, '#CBD5E1') +
      plane(420, 290, 1.6) + coins(220, 540, 4, 1) + tag(340, 460, 1, -8) + sprout(560, 540, 1) + flag('my', 1090, 360, 0.9, 170),
  };
};
