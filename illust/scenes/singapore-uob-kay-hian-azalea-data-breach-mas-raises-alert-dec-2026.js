module.exports = (L, a) => {
  const {C, hills, ground, skyline, rack, warn, safe, env, signal} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(470) + ground(470) + skyline('sg', 150, 470, 0.95, '#C5CDDB') +
      rack(560, 470, 1.2) + rack(650, 470, 1.2) + warn(770, 480, 1.1) + safe(940, 520, 1.1) + env(1090, 500, 0.8),
  };
};
