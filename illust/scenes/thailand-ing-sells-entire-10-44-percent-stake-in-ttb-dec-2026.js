module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, coins, route, bell, pie} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(470) + ground(470) + skyline('th', 130, 470, 0.95, '#C5CDDB') + bank(520, 470, 1.2) +
      coins(760, 540, 5, 1) + route([[620, 330], [760, 250], [900, 330]], C.red, true) + bell(1000, 500, 1.0) +
      pie(1070, 250, 90, 0.9, C.navy),
  };
};
