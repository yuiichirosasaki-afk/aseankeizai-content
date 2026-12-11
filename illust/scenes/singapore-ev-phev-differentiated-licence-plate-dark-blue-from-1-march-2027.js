module.exports = (L, a) => {
  const {C, g, floor, skyline, car, charger, flag} = L;
  const plate = g(0, 0, 1,
    `<rect x="730" y="440" width="12" height="90" fill="${C.navy}"/><rect x="818" y="440" width="12" height="90" fill="${C.navy}"/>` +
    `<rect x="700" y="370" width="160" height="80" rx="10" fill="#1F3A8A" stroke="#FFFFFF" stroke-width="4"/>` +
    [0,1,2,3].map(i => `<rect x="${722 + i * 34}" y="392" width="22" height="36" rx="4" fill="#FFFFFF"/>`).join(''));
  return {
    sun: [1100, 120, 40],
    body: skyline('sg', 1060, 530, 0.75, '#CBD5E1') + floor(530) +
      flag('sg', 60, 250, 0.9, 311) +
      car(330, 530, 1.2, C.blue, true) + charger(560, 530, 0.9) + plate,
  };
};
