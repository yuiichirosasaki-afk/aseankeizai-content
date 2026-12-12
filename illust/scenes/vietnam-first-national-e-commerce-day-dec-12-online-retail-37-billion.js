module.exports = (L, a) => {
  const {C, floor, phone, parcel, car, flag} = L;
  return {
    sun: [1090, 120, 40],
    body: floor(540) +
      phone(220, 340, 1.15, `<rect x="-42" y="-84" width="84" height="60" rx="6" fill="#E1E8F0"/><g fill="none" stroke="${C.navy}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M-30 -2 H-18 L-6 40 H26 L34 10 H-12"/></g><circle cx="-2" cy="52" r="6" fill="${C.navy}"/><circle cx="22" cy="52" r="6" fill="${C.navy}"/><rect x="-42" y="70" width="84" height="16" rx="8" fill="${C.red}"/>`) +
      parcel(480, 540, 1.2) + parcel(570, 540, 0.95) + car(800, 540, 1.1, C.red) + flag('vn', 1070, 360, 0.9, 200),
  };
};
