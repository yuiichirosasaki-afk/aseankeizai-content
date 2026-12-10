module.exports = (L, a) => {
  const {C, skyline, blocks, crane, coins, flag, ground} = L;
  return {
    sun: [1090, 130, 44],
    body: ground(530, '#C9B68A') + skyline('th', 200, 530, 0.95, '#D6C9B0') +
      blocks(430, 530, [[0, 70, 300], [80, 60, 390], [150, 80, 240]], '#A3ADC4') +
      crane(735, 530, 1.2) + coins(870, 530, 5, 1) + flag('th', 1000, 330, 0.9, 222),
  };
};
