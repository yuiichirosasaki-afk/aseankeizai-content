module.exports = (L, a) => {
  const {C, skyline, floor, bank, pie, person, magnifier, flag, doc} = L;
  return {
    sun: [1090, 120, 48],
    body: skyline('id', 1030, 540, 1.0, '#CBD5E1') + floor(540) +
      bank(200, 540, 1.3) + doc(430, 540, 1.0, -4, 5, [1, 3]) +
      pie(640, 400, 110, 0.93, C.navy) +
      person(560, 540, 1.0, C.blue) + person(640, 540, 1.0, C.gold) + person(720, 540, 1.0, C.blue) +
      magnifier(840, 470, 1.1) + flag('id', 1130, 380, 0.8, 170),
  };
};
