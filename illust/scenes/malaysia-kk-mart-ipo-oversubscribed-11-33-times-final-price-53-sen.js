module.exports = (L, a) => {
  const {C, skyline, floor, shop, bell, coins, bars, person, flag} = L;
  return {
    body: skyline('my', 1040, 530, 0.9, '#C5D0C0') + floor(530) +
      shop(110, 530, 1.2, C.blue) + shop(330, 530, 1.2, C.teal) +
      bell(640, 340, 0.95) + coins(640, 530, 4, 0.9) +
      bars(760, 530, 200, [0.4, 0.75, 1.0], [C.navy, C.navy, C.gold], 260) +
      person(1130, 530, 0.9, C.navy),
  };
};
