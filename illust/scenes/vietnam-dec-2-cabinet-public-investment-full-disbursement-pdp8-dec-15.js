module.exports = (L, a) => {
  const {C, floor, skyline, blocks, crane, pylon, wire, bars, coins, person, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(540) +
      skyline('vn', 960, 540, 1.1, '#CBD5E1') +
      blocks(90, 540, [[0, 60, 120], [70, 50, 80], [130, 70, 150]], '#C9D1DC') + crane(330, 540, 0.9, C.navy) +
      pylon(540, 540, 0.9) + pylon(660, 540, 0.9) + wire([540, 260], [660, 260], 20) +
      bars(740, 540, 140, [0.4, 0.55, 0.7, 0.85], [C.gold, C.gold, C.gold, C.red], 200) +
      person(260, 560, 0.95, C.navy) + coins(450, 540, 4, 0.9) +
      flag('vn', 1090, 340, 0.8, 150),
  };
};
