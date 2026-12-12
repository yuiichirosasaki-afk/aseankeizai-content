module.exports = (L, a) => {
  const {C, sea, ground, crane, cship, turbine, parcel, flag, clouds} = L;
  return {
    sun: [800, 110, 40],
    top: '#E9EEF5', bot: '#F3E9D8',
    body: clouds([[560, 170, 1]]) + sea(330, [[420, 380, 70], [650, 440, 90], [900, 390, 60], [520, 470, 70]]) +
      turbine(1090, 345, 0.9) + cship(700, 400, 1.3, 1) +
      ground(500, C.lgray) +
      crane(260, 500, 1.2, C.red) + parcel(430, 570, 1.0, C.gold) + parcel(500, 575, 0.9, C.teal) +
      flag('ph', 110, 330, 0.8, 212.5),
  };
};
