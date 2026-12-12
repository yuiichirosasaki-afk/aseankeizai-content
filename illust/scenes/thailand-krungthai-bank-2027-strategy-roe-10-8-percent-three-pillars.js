module.exports = (L, a) => {
  const {C, floor, bank, phone, board, flag} = L;
  return {
    sun: [1090, 120, 40],
    body: floor(540) + bank(260, 540, 1.1) +
      phone(560, 340, 1.1, `<rect x="-42" y="-84" width="84" height="50" rx="8" fill="${C.blue}"/><rect x="-32" y="-70" width="30" height="6" rx="3" fill="#FFFFFF" opacity="0.8"/><circle cx="24" cy="-48" r="8" fill="${C.gold}"/>` + [0,1,2].map(i=>`<rect x="-42" y="${-20+i*30}" width="84" height="22" rx="5" fill="#E1E8F0"/><circle cx="-28" cy="${-9+i*30}" r="7" fill="${[C.teal,C.gold,C.red][i]}"/>`).join('') + `<rect x="-42" y="70" width="84" height="16" rx="8" fill="${C.navy}"/>`) +
      board(700, 150, 300, 210, [0.3, 0.45, 0.6, 0.75, 0.9], '#3E9C6A') + flag('th', 1090, 360, 0.9, 200),
  };
};
