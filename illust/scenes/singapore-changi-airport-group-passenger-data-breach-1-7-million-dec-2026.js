module.exports = (L, a) => {
  const {C, clouds, hills, ground, plane, skyline, rack, warn, doc, env} = L;
  return {
    sun: [1090, 120, 44],
    body: clouds([[640, 130, 1], [900, 190, 0.8]]) + hills(460) + skyline('sg', 960, 500, 0.85, '#C5D0DC') + ground(500) +
      plane(520, 260, 1.5) + rack(170, 500, 1.1) + rack(270, 500, 1.1) + warn(450, 500, 1.0) + doc(640, 540, 0.9, -4, 4, [1]),
  };
};
