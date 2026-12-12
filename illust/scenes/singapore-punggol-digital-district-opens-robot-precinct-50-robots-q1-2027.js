module.exports = (L, a) => {
  const {C, g, hills, ground, blocks, tower, flag, person, clouds} = L;
  const robot = (x, y, s, col) => g(x, y, s,
    `<rect x="-26" y="-34" width="16" height="34" fill="${C.navy}"/><rect x="10" y="-34" width="16" height="34" fill="${C.navy}"/>` +
    `<rect x="-34" y="-92" width="68" height="60" rx="8" fill="${col}"/><rect x="-46" y="-86" width="12" height="40" rx="5" fill="${C.navy}"/><rect x="34" y="-86" width="12" height="40" rx="5" fill="${C.navy}"/>` +
    `<rect x="-24" y="-134" width="48" height="38" rx="8" fill="#DCE6F0" stroke="${C.navy}" stroke-width="4"/><circle cx="-9" cy="-115" r="6" fill="${C.navy}"/><circle cx="9" cy="-115" r="6" fill="${C.navy}"/>` +
    `<path d="M0 -134 V-156" stroke="${C.navy}" stroke-width="4"/><circle cx="0" cy="-160" r="6" fill="${C.red}"/>`);
  return {
    sun: [1040, 120, 48],
    body: clouds([[700, 150, 1]]) + hills(470) + ground(470) +
      blocks(540, 470, [[0, 80, 170], [90, 100, 250], [200, 80, 140]], C.gray) +
      person(130, 470, 1.1, C.blue, C.gold) +
      robot(250, 470, 1.0, C.gold) + robot(380, 470, 1.0, C.teal) +
      tower(900, 470, 1.0) +
      flag('sg', 1060, 350, 0.8, 150),
  };
};
