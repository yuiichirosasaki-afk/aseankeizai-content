module.exports = (L, a) => {
  const {C, hills, ground, plane, crane, barrier, doc, flag, person, clouds} = L;
  return {
    sun: [1060, 130, 46],
    body: hills(450) + clouds([[640, 150, 1], [860, 210, 0.8]]) + ground(500) +
      crane(220, 500, 1.2, C.gold) + plane(620, 300, 1.5) +
      barrier(780, 500, 220) + doc(470, 500, 1, -4, 4, [1]) +
      person(620, 500, 1.1, C.navy) + person(675, 500, 1.1, C.teal) +
      flag('vn', 1040, 330, 0.9, 170),
  };
};
