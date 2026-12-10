module.exports = (L, a) => {
  const {C, skyline, floor, person, pie, coins} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('id', 270, 530, 1, '#CBD5E1') + floor(530) +
      person(570, 545, 1, C.navy) + person(630, 545, 1, C.blue) + person(690, 545, 1, C.gold) +
      pie(930, 300, 115, 0.166, C.red) + coins(1075, 540, 4, 1),
  };
};
