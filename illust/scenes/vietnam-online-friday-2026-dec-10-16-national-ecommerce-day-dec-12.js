module.exports = (L, a) => {
  const {C, floor, skyline, shop, person, phone, parcel, tag, flag} = L;
  return {
    sun: [1090, 120, 40],
    body: skyline('vn', 1050, 540, 0.75, '#CBD5E1') + floor(540) +
      shop(80, 540, 1.2, C.red) + shop(250, 540, 1.0, C.teal) +
      person(420, 545, 0.9, C.navy) +
      phone(540, 444, 0.8, '') +
      parcel(640, 512, 1.0, '#C9A06B') +
      tag(775, 495, 0.65, -6) +
      flag('vn', 870, 340, 0.7, 285),
  };
};
