module.exports = (L, a) => {
  const {C, floor, skyline, person, doc, gavel, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('id', 1040, 540, 1.0, '#CBD5E1') + floor(540) +
      person(120, 540, 1, C.navy) + person(190, 540, 1, C.red) + person(260, 540, 1, C.navy) +
      doc(430, 510, 1, -5, 6, [1]) + gavel(620, 398, 1) + flag('id', 790, 350, 1, 190),
  };
};
