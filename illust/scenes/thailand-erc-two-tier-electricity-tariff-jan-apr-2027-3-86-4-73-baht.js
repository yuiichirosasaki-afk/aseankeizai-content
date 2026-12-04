module.exports = (L, a) => {
  const {C, hills, ground, skyline, pylon, wire, bulb, factory, house, bolt} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(470) + ground(470) + skyline('th', 100, 470, 0.9, '#C5CDDB') + pylon(420, 500, 1.2) + pylon(700, 500, 1.2) +
      wire([420, 330], [700, 330], 26) + house(260, 520, 1.0, true) + factory(900, 480, 1.0) + bulb(560, 220, 1.0),
  };
};
