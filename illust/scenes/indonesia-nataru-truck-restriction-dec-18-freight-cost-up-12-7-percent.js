module.exports = (L, a) => {
  const {C, hills, ground, parcel, barrier, car, warn, flag} = L;
  return {
    sun: [1060, 130, 46],
    body: hills(470) + ground(470) + parcel(110, 530, 1.1) + parcel(190, 530, 0.9) +
      barrier(300, 450, 260) + car(700, 530, 1.1, C.navy) + warn(900, 530, 1.0) +
      flag('id', 1050, 320, 1.0, 210),
  };
};
