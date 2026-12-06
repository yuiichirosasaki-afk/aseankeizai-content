module.exports = (L, a) => {
  const {C, skyline, floor, phone, coins, tag, arrow, bars, flag, person} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('th', 1000, 530, 0.9, '#D6C9B0') + floor(530) +
      phone(200, 340, 1.15, `<rect x="-42" y="-84" width="84" height="50" rx="8" fill="${C.blue}"/><circle cx="24" cy="-48" r="8" fill="${C.gold}"/><rect x="-42" y="-20" width="84" height="22" rx="5" fill="#E1E8F0"/><rect x="-42" y="10" width="84" height="22" rx="5" fill="#E1E8F0"/><rect x="-42" y="70" width="84" height="16" rx="8" fill="${C.navy}"/>`) +
      coins(420, 530, 4, 0.9) + person(520, 530, 1, C.navy) +
      bars(620, 530, 220, [0.4, 0.55, 0.9], [C.navy, C.navy, C.gold], 280) +
      tag(920, 300, 0.8, -8) + arrow(1080, 280, 0.7, 'up', '#3E9C6A'),
  };
};
