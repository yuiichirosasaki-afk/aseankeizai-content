module.exports = (L, a) => {
  const {C, skyline, floor, phone, safe, stamp, doc, person, barrier} = L;
  return {
    sun: [1100, 120, 44],
    body: skyline('my', 1010, 530, 1.05, '#C5D0C0') + floor(530) +
      phone(300, 350, 1.2, `<rect x="-36" y="-70" width="72" height="46" rx="6" fill="${C.blue}"/><circle cx="-18" cy="-52" r="9" fill="#FFFFFF"/><rect x="0" y="-60" width="28" height="6" rx="3" fill="#FFFFFF" opacity="0.85"/><rect x="0" y="-46" width="22" height="6" rx="3" fill="#FFFFFF" opacity="0.6"/><path d="M-22 10 L-8 24 L22 -6" fill="none" stroke="${C.teal}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`) +
      safe(560, 530, 1) + doc(700, 510, 0.9, -6, 5) + stamp(720, 450, 0.9) + person(120, 530, 1, C.navy),
  };
};
