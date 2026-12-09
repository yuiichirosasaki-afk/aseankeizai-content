module.exports = (L, a) => {
  const {C, hills, ground, skyline, flag, track, train, parcel, arrow} = L;
  return {
    sun: [1080, 140, 54],
    body: hills(450) + ground(450, C.green) +
      skyline('my', 230, 450, 0.9) + skyline('th', 950, 450, 1.0) +
      flag('my', 470, 290, 0.9, (450 - 290) / 0.9) + flag('th', 590, 290, 0.9, (450 - 290) / 0.9) +
      arrow(720, 190, 0.7, 'up', '#3E9C6A') +
      track(540) + train(400, 540, 0.8, 4) +
      parcel(1050, 518, 0.8) + parcel(1130, 518, 0.8),
  };
};
