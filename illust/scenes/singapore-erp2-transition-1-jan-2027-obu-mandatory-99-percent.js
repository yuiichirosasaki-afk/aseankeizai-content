module.exports = (L, a) => {
  const {C, floor, skyline, car, phone, bars, flag} = L;
  return {
    sun: [1090, 120, 42],
    body: floor(530) + skyline('sg', 260, 530, 0.9, '#C5D0DC') +
      car(580, 530, 1.0, C.navy) +
      phone(800, 410, 1, `<rect x="-42" y="-84" width="84" height="60" rx="6" fill="#E1E8F0"/><circle cx="0" cy="-54" r="16" fill="${C.teal}"/><rect x="-42" y="70" width="84" height="16" rx="8" fill="${C.navy}"/>`) +
      bars(870, 530, 190, [0.94, 0.97, 0.99], [C.navy, C.navy, C.red], 300) +
      flag('sg', 1090, 330, 0.8, 250),
  };
};
