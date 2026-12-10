module.exports = (L, a) => {
  const {C, floor, blocks, gavel, flag, coins} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(540) +
      blocks(430, 540, [[0, 90, 300, '#9FB0C8'], [100, 90, 230, '#A9BBD0'], [200, 90, 175, '#B5C3D6'], [300, 90, 125, '#C1CDDC'], [400, 90, 70, '#CDD7E3']], C.gray) +
      gavel(250, 426, 0.8) + flag('ph', 1000, 330, 1, 210) + coins(1110, 540, 4, 0.9),
  };
};
