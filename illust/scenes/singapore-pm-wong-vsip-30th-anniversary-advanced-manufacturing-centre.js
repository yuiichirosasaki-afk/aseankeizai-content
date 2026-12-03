module.exports = (L, a) => {
  const {C, hills, ground, factory, blocks, person, flag, sprout, skyline, clouds} = L;
  return {
    sun: [1080, 120, 50],
    body: hills(440) + ground(440, C.green) + clouds([[600, 110, 1]]) +
      skyline('sg', 190, 440, 0.8) + factory(520, 440, 1.2) + factory(720, 440, 1) +
      blocks(870, 440, [[0, 60, 90], [70, 60, 120], [140, 60, 80]]) +
      person(450, 470, 1, C.navy) + person(510, 470, 1, C.red) + sprout(380, 460, 1.1) +
      flag('sg', 130, 180, 0.7, 130) + flag('vn', 1040, 250, 0.7, 130),
  };
};
