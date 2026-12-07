module.exports = (L, a) => {
  const {C, floor, bank, magnifier, safe, coins, doc, barrier, phone, warn, flag, person} = L;
  return {
    sun: [1100, 120, 40],
    body: floor(540) + bank(270, 540, 1.3) + doc(560, 440, 1, -6, 5, [1, 3]) + magnifier(620, 330, 1) +
      phone(730, 430, 0.9, '') + warn(860, 540, 0.8) +
      safe(980, 540, 1.0) + coins(980, 410, 3, 0.9) + flag('id', 1105, 330, 0.8, 150) + person(430, 545, 0.9, C.navy),
  };
};
