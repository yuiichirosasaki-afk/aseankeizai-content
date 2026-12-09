module.exports = (L, a) => {
  const {C, floor, phone, parcel, plane, flag, skyline} = L;
  return {
    sun: [1100, 130, 48],
    body: floor(540) + skyline('vn', 1020, 540, 0.8, '#D3DBE5') +
      phone(260, 420, 1, parcel(0, 14, 0.8) + `<circle cx="30" cy="-70" r="9" fill="${C.gold}"/>`) +
      flag('vn', 430, 340, 0.9, (540 - 340) / 0.9) +
      plane(640, 190, 0.9) +
      parcel(600, 518, 0.9) + parcel(690, 518, 0.9) + parcel(780, 518, 0.9, '#D8B27C'),
  };
};
