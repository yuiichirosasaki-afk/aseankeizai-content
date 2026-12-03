module.exports = (L, a) => {
  const {C, floor, bank, coins, bars, bell, doc, arrow, flag} = L;
  return {
    top: '#F7F1E6', bot: '#EBDCC2',
    body: floor(480) + bank(250, 480, 1.4) + doc(520, 440, 1.1, -6, 5, [1, 3]) +
      bars(700, 480, 200, [0.45, 0.85], [C.gray, C.gold], 260) +
      arrow(960, 330, 0.9, 'up', C.red) + coins(970, 480, 5, 0.9) + bell(1090, 480, 0.8) +
      flag('id', 1020, 130, 0.8, 130),
  };
};
