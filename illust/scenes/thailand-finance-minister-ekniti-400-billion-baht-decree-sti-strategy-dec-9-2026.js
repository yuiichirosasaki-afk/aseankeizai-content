module.exports = (L, a) => {
  const {C, floor, skyline, bars, solar, pylon, flag, coins} = L;
  return {
    sun: [1060, 130, 50],
    body: floor(530) + skyline('th', 210, 530, 1.0, '#CBD5E1') +
      bars(450, 530, 200, [0.4, 0.62, 0.9], [C.blue, C.blue, C.teal], 200) +
      solar(720, 520, 170) + pylon(960, 530, 0.9) + coins(1090, 530, 3, 0.8),
  };
};
