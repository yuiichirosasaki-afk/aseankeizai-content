module.exports = (L, a) => {
  const {C, floor, factory, bank, coins, bars, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(540) + factory(100, 540, 1.1, '#E9B44C') + bank(450, 540, 0.9) + coins(650, 540, 5, 1) +
      bars(780, 540, 240, [0.34, 1], ['#8D97A8', C.gold], 230) + flag('id', 1100, 350, 1, 190),
  };
};
