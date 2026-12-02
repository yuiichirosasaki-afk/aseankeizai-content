module.exports = (L, a) => ({
  sun: [1090, 130, 48],
  body: L.skyline('vn', 1010, 540, 1, '#CBD5E1') + L.floor(540) +
    L.phone(250, 340, 1.15, `<rect x="-42" y="-84" width="84" height="50" rx="8" fill="${L.C.blue}"/><rect x="-42" y="-20" width="84" height="22" rx="5" fill="#E1E8F0"/><rect x="-42" y="10" width="84" height="22" rx="5" fill="#E1E8F0"/>`) +
    L.parcel(480, 540, 1) + L.parcel(560, 540, 0.8) +
    L.route([[420, 400], [520, 300], [640, 400]], L.C.navy, true) +
    L.coins(700, 540, 5, 0.9) +
    L.doc(840, 520, 0.8, -6, 5) + L.stamp(860, 450, 0.8) +
    L.flag('vn', 740, 250, 0.9, false),
});
