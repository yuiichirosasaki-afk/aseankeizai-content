module.exports = (L, a) => {
  const {C, sea, ground, palm, plane, person, shop, coins, flag, house, clouds} = L;
  return {
    sun: [1060, 130, 54],
    body: clouds([[700, 130, 1], [900, 200, 0.8]]) + sea(380, [[200, 450, 80], [560, 470, 90], [900, 440, 70]]) +
      ground(470, '#E6D3A6') + palm(120, 470, 1.2) + palm(1100, 475, 1.0) +
      shop(420, 470, 1.2, C.red) + house(620, 470, 1.0, true) +
      person(280, 520, 1.1, C.navy) + person(740, 525, 1.1, C.teal, C.gold) +
      plane(820, 230, 1.0) + coins(520, 560, 2, 0.9) + flag('th', 960, 300, 0.9, 170),
  };
};
