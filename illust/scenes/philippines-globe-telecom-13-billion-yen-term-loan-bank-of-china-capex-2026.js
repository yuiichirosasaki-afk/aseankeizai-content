module.exports = (L, a) => {
  const {C, floor, tower, signal, bank, coins, phone} = L;
  return {
    sun: [1090, 120, 40],
    body: floor(540) + tower(220, 540, 1.3) + signal(220, 200, 40, C.red) +
      phone(470, 340, 1.0, `<rect x="-42" y="-84" width="84" height="50" rx="8" fill="${C.blue}"/><circle cx="0" cy="-58" r="10" fill="${C.gold}"/>` + [0,1,2].map(i=>`<rect x="-42" y="${-20+i*30}" width="84" height="22" rx="5" fill="#E1E8F0"/>`).join('')) +
      bank(800, 540, 0.95) + coins(1050, 540, 4, 0.9),
  };
};
