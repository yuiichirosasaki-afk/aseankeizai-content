module.exports = (L, a) => {
  const {C, g, floor, solar, charger, person, palm, sprout, flag, car, clouds} = L;
  const mall = g(0, 0, 1,
    '<rect x="260" y="250" width="620" height="270" fill="#EFE7D6"/><rect x="260" y="250" width="620" height="270" fill="none" stroke="#1F3A68" stroke-width="5"/>' +
    '<path d="M300 250 C300 170 400 140 570 140 C740 140 840 170 840 250 Z" fill="#CFE3E8" stroke="#1F3A68" stroke-width="5"/>' +
    '<rect x="300" y="300" width="540" height="150" fill="#9CC3CB" opacity="0.55"/>' +
    '<rect x="270" y="470" width="600" height="50" fill="#1F3A68"/>' +
    '<rect x="520" y="440" width="100" height="80" fill="#F7F4EE" stroke="#1F3A68" stroke-width="4"/>' +
    '<g fill="#3F8F5A"><circle cx="400" cy="215" r="22"/><circle cx="450" cy="200" r="26"/><circle cx="510" cy="205" r="22"/><circle cx="660" cy="205" r="24"/><circle cx="720" cy="212" r="22"/></g>');
  return {
    sun: [1090, 120, 48],
    body: clouds([[900, 120, 1]]) + floor(520) + mall +
      solar(330, 140, 150) + solar(720, 140, 120) +
      palm(190, 520, 1) + charger(930, 520, 0.9) + car(1010, 535, 0.6, C.teal, true) +
      person(430, 540, 1, C.navy) + person(660, 545, 1, C.red) + person(560, 548, 0.9, C.gold) +
      flag('ph', 90, 330, 0.8, 190),
  };
};
