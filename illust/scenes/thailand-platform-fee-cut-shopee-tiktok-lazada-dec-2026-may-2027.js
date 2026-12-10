module.exports = (L, a) => {
  const { C, hills, ground, skyline, stall, phone, parcel, tag, arrow } = L;
  const scr = `<rect x="-42" y="-84" width="84" height="40" rx="8" fill="${C.teal}"/>` +
    [0, 1, 2].map(i => `<rect x="-42" y="${-34 + i * 30}" width="84" height="22" rx="5" fill="#E1E8F0"/>`).join('');
  return {
    sun: [1090, 130, 50],
    body: hills(510) + ground(510, '#C9B68A') +
      skyline('th', 222, 510, 1.0, '#A9BBA9') +
      stall(480, 510, 0.9, C.red) +
      phone(700, 390, 1.0, scr) +
      parcel(872, 482, 1.0, '#C9A06B') + parcel(972, 482, 1.0, '#C9A06B') +
      tag(922, 335, 0.7, -8) +
      arrow(1110, 395, 0.6, 'down', C.teal),
  };
};
