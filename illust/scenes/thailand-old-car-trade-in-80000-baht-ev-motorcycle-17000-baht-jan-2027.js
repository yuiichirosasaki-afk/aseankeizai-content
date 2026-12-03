module.exports = (L, a) => {
  const {C, ground, hills, car, charger, arrow, coins, flag, skyline} = L;
  return {
    sun: [1080, 130, 46],
    body: hills(470) + ground(500) + skyline('th', 980, 500, 1.0, '#CBD5E1') +
      car(270, 500, 1.5, C.gray) + arrow(520, 400, 1.1, 'right', C.gold) +
      car(760, 500, 1.5, C.teal, true) + charger(900, 500, 1.0) + coins(430, 500, 4, 0.9) +
      flag('th', 1100, 330, 0.9, 170),
  };
};
