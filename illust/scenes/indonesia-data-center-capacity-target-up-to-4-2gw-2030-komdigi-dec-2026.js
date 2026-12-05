module.exports = (L, a) => {
  const {C, ground, skyline, rack, tower, signal, flag, bars} = L;
  return {
    sun: [1090, 130, 44],
    body: ground(530) + skyline('id', 880, 530, 1.0, '#CBD5E1') + rack(150, 540, 1.2) + rack(260, 540, 1.2) +
      tower(430, 540, 1.2) + signal(430, 300, 40, C.gold) + bars(560, 530, 180, [0.3, 0.5, 0.7, 1], [C.gray, C.gray, C.gray, C.red], 200) +
      flag('id', 1090, 360, 0.9, 170),
  };
};
