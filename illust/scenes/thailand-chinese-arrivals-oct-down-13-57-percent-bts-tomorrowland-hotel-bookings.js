module.exports = (L, a) => {
  const {C, ground, skyline, person, palm, house, flag, bars, clouds} = L;
  return {
    sun: [1090, 130, 44],
    body: clouds([[600, 150, 1]]) + ground(530) + skyline('th', 900, 530, 1.1, '#CBD5E1') +
      palm(150, 540, 1.2) + person(280, 545, 1, C.red) + person(350, 545, 1, C.navy) + person(420, 545, 0.9, C.gold) +
      house(560, 540, 1, true) + flag('th', 1090, 360, 0.9, 170),
  };
};
