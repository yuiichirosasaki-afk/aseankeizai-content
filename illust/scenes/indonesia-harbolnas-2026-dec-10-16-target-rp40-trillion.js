module.exports = (L, a) => {
  const {C, hills, ground, shop, stall, parcel, phone, person, bars, tag, flag, clouds, route} = L;
  return {
    sun: [1080, 130, 52],
    body: hills(420) + ground(420, C.green) + clouds([[620, 140, 1], [880, 200, 0.8]]) +
      shop(150, 440, 1.2, C.red) + stall(340, 440, 1, C.gold) +
      person(450, 440, 1, C.navy) + person(500, 440, 0.9, C.teal) +
      phone(640, 440, 1.1, '') +
      parcel(760, 440, 0.8, C.gold) + parcel(830, 440, 0.7, C.red) + parcel(795, 400, 0.6, C.teal) +
      tag(960, 300, 1, -10) +
      flag('id', 1080, 420, 0.7, 150),
  };
};
