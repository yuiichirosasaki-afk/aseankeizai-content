module.exports = (L, a) => {
  const {C, floor, bank, coins, doc, stamp, sprout, flag, route} = L;
  return {
    sun: [1090, 120, 44],
    body: floor(540) + bank(210, 540, 1.3) + coins(480, 540, 6, 1) +
      route([[560, 440], [680, 340], [800, 440]], C.teal, true) +
      doc(900, 540, 0.9, -4, 5, [1]) + stamp(990, 540, 0.8) + flag('ph', 1090, 330, 0.8, 262),
  };
};
