module.exports = (L, a) => {
  const {C, hills, ground, house, parcel, car, coins, flag, palm} = L;
  return {
    sun: [1060, 130, 48],
    body: hills(450) + ground(540, C.green) + palm(80, 540, 1) +
      house(230, 540, 1.1, true) + parcel(400, 540, 1, C.gold) + parcel(470, 540, 0.8, C.red) +
      car(700, 540, 1.1, C.blue) + coins(900, 540, 5, 1) + flag('my', 1040, 330, 1, 210),
  };
};
