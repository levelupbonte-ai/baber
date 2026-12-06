export interface Barber {
  id: string;
  name: string;
  handle: string;
  displayLabel: string;
  row: 1 | 2;
  bookingUrl: string;
  platform: 'Booksy' | 'Square';
  specialty: string;
  availability: string;
}

export interface BarberService {
  id: string;
  name: string;
  durationMinutes: number;
  price: number;
  description: string;
}

export interface ShopProduct {
  id: string;
  title: string;
  category: 'Grooming' | 'Apparel' | 'Gift Cards';
  price: number;
  inStock: boolean;
  description: string;
  image: string;
}

export const SHOP_INFO = {
  brand: 'ESSNTL BARBERS',
  announcement:
    'SUN & MON 10AM - 6PM / TUE - SAT 10AM - 9PM // WALK-INS ARE ALWAYS WELCOME // 5969 EL CAJON BLVD. SAN DIEGO, CA 92115',
  hours: [
    { days: 'Sun & Mon', time: '10:00 AM - 6:00 PM' },
    { days: 'Tue - Sat', time: '10:00 AM - 9:00 PM' },
  ],
  address: '5969 El Cajon Blvd, San Diego, CA 92115',
  phone: '(619) 539-7569',
  instagramHandle: '@essntlbarbers',
  instagramUrl: 'https://www.instagram.com/essntlbarbers/?hl=en',
  heroHeadline: 'BOOK WITH ONE OF OUR MANY SKILLED BARBERS TODAY',
  heroCta: 'INSTAGRAM',
  images: {
    stations: '/src/assets/images/hero_barber_stations_1796526488636.jpg',
    collector: '/src/assets/images/hero_collector_shelf_1796526492263.jpg',
    lounge: '/src/assets/images/lounge_waiting_area_1796526493802.jpg',
  },
} as const;

export const BARBERS: Barber[] = [
  // Row 1 (7 barbers)
  {
    id: 'alex-suave2krispy',
    name: 'ALEX',
    handle: '@suave2krispy',
    displayLabel: 'ALEX - @suave2krispy',
    row: 1,
    bookingUrl:
      'https://booksy.com/en-us/1400528_suave2krispy_barber-shop_134656_san-diego#ba_s=seo',
    platform: 'Booksy',
    specialty: 'Skin fades, razor lineups & textured crops',
    availability: 'Tue - Sat · 10:00 AM - 8:00 PM',
  },
  {
    id: 'alan-yk-blendzz',
    name: 'ALAN',
    handle: '@yk__blendzz',
    displayLabel: 'ALAN - @yk__blendzz',
    row: 1,
    bookingUrl:
      'https://booksy.com/en-us/632410_dan-essntl-barbers_barber-shop_134656_san-diego#ba_s=sh_1',
    platform: 'Booksy',
    specialty: 'Blurry drop fades, tapers & beard sculpting',
    availability: 'Tue - Sat · 11:00 AM - 9:00 PM',
  },
  {
    id: 'karlos-karlosfades',
    name: 'KARLOS',
    handle: '@karlosfades',
    displayLabel: 'KARLOS - @karlosfades',
    row: 1,
    bookingUrl:
      'https://booksy.com/en-us/1293478_karlosfades_barber-shop_134656_san-diego#ba_s=sh_1',
    platform: 'Booksy',
    specialty: 'Mid & high skin fades, shear work & hot towel shave',
    availability: 'Sun - Thu · 10:00 AM - 6:00 PM',
  },
  {
    id: 'zain-zisco-blendz',
    name: 'ZAIN',
    handle: '@zisco.blendz',
    displayLabel: 'ZAIN - @zisco.blendz',
    row: 1,
    bookingUrl:
      'https://booksy.com/en-us/1748251_zisco-blendz_barber-shop_134656_san-diego#ba_s=sh_1',
    platform: 'Booksy',
    specialty: 'Seamless low tapers, burst fades & crisp lineups',
    availability: 'Wed - Sun · 10:00 AM - 7:00 PM',
  },
  {
    id: 'nito-nitothebarberr',
    name: 'NITO',
    handle: '@nitothebarberr',
    displayLabel: 'NITO - @nitothebarberr',
    row: 1,
    bookingUrl:
      'https://booksy.com/en-us/1315672_nitothebarber_barber-shop_134656_san-diego#ba_s=sh_1',
    platform: 'Booksy',
    specialty: 'Classic tapers, beard blends & razor detailing',
    availability: 'Tue - Sat · 10:00 AM - 8:30 PM',
  },
  {
    id: 'diego-skulptedd',
    name: 'DIEGO',
    handle: '@skulptedd',
    displayLabel: 'DIEGO - @skulptedd',
    row: 1,
    bookingUrl:
      'https://booksy.com/en-us/instant-experiences/widget/1265436?instant_experiences_enabled=true',
    platform: 'Booksy',
    specialty: 'Precision scissor cuts, modern mullets & fades',
    availability: 'Tue - Sat · 11:00 AM - 8:00 PM',
  },
  {
    id: 'ap-thebarber',
    name: 'AP',
    handle: '@ap.thebarber',
    displayLabel: 'AP - @ap.thebarber',
    row: 1,
    bookingUrl:
      'https://booksy.com/en-us/823525_ap-essntl-barbers_barber-shop_134656_san-diego#ba_s=sh_1',
    platform: 'Booksy',
    specialty: 'Full service cuts, beard lineups & enhancements',
    availability: 'Mon - Fri · 10:00 AM - 6:00 PM',
  },

  // Row 2 (6 barbers)
  {
    id: 'brook-brookthebarber',
    name: 'BROOK',
    handle: '@brookthebarber',
    displayLabel: 'BROOK - @brookthebarber',
    row: 2,
    bookingUrl: 'https://brookthebarber2.square.site/',
    platform: 'Square',
    specialty: 'Sharp tapers, scissor layering & clean finishes',
    availability: 'Tue - Sat · 10:00 AM - 7:30 PM',
  },
  {
    id: 'rich-richh-blendz',
    name: 'RICH',
    handle: '@richh.blendz',
    displayLabel: 'RICH - @richh.blendz',
    row: 2,
    bookingUrl:
      'https://booksy.com/en-us/1315522_richh-blendz_barber-shop_134656_san-diego#ba_s=sr_1',
    platform: 'Booksy',
    specialty: 'Zero fades, temple tapers & detailed beard work',
    availability: 'Wed - Sun · 11:00 AM - 8:00 PM',
  },
  {
    id: 'adrian-kydrian2klean',
    name: 'ADRIAN',
    handle: '@kydrian2klean',
    displayLabel: 'ADRIAN - @kydrian2klean',
    row: 2,
    bookingUrl:
      'https://booksy.com/en-us/1246321_kydrian2klean_barber-shop_134656_san-diego#ba_s=sh_1',
    platform: 'Booksy',
    specialty: 'Razor fades, custom designs & eyebrows',
    availability: 'Tue - Sat · 10:00 AM - 9:00 PM',
  },
  {
    id: 'ace-thebarberace',
    name: 'ACE',
    handle: '@thebarberace',
    displayLabel: 'ACE - @thebarberace',
    row: 2,
    bookingUrl:
      'https://booksy.com/en-us/instant-experiences/widget/632403?instant_experiences_enabled=true',
    platform: 'Booksy',
    specialty: 'Executive scissor cuts, tapers & hot towel finish',
    availability: 'Mon - Sat · 10:00 AM - 7:00 PM',
  },
  {
    id: 'vic-fadedwithvic',
    name: 'VIC',
    handle: '@fadedwithvic',
    displayLabel: 'VIC - @fadedwithvic',
    row: 2,
    bookingUrl:
      'https://booksy.com/en-us/1256435_vic-essntl-barbers_barber-shop_134656_san-diego#ba_s=sr_1',
    platform: 'Booksy',
    specialty: 'High-contrast skin fades & beard architecture',
    availability: 'Tue - Sat · 12:00 PM - 9:00 PM',
  },
  {
    id: 'alex-alexandergrand',
    name: 'ALEX',
    handle: '@alexandergrand',
    displayLabel: 'ALEX - @alexandergrand',
    row: 2,
    bookingUrl:
      'https://booksy.com/en-us/632412_alex-essntl-barbers_barber-shop_134656_san-diego#ba_s=sr_1',
    platform: 'Booksy',
    specialty: 'Master fades, precision shear cuts & styling',
    availability: 'Tue - Sat · 10:00 AM - 8:00 PM',
  },
];

export const BARBER_SERVICES: BarberService[] = [
  {
    id: 'essntl-haircut',
    name: 'ESSNTL Haircut',
    durationMinutes: 45,
    price: 50,
    description: 'Precision fade, taper, or scissor cut finished with razor lineup.',
  },
  {
    id: 'haircut-beard',
    name: 'Haircut + Beard Trim',
    durationMinutes: 60,
    price: 65,
    description: 'Full haircut paired with sculpted beard trim, straight-razor detailing, and hot towel.',
  },
  {
    id: 'beard-lineup',
    name: 'Beard Sculpt & Lineup',
    durationMinutes: 30,
    price: 30,
    description: 'Clean razor edge-up, fade blend into beard, and soothing aftershave balm.',
  },
  {
    id: 'full-service',
    name: 'Full ESSNTL Service',
    durationMinutes: 75,
    price: 85,
    description: 'Haircut, beard work, steam hot towel treatment, black mask, and custom styling.',
  },
];

export const AVAILABLE_TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:30 PM',
  '2:00 PM',
  '3:30 PM',
  '5:00 PM',
  '6:30 PM',
  '7:30 PM',
];

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'essntl-gift-card-50',
    title: 'ESSNTL BARBERS Digital Gift Card — $50',
    category: 'Gift Cards',
    price: 50,
    inStock: true,
    description: 'Redeemable toward any haircut or service with all 13 ESSNTL barbers in San Diego.',
    image: SHOP_INFO.images.stations,
  },
  {
    id: 'essntl-matte-clay',
    title: 'ESSNTL Matte Styling Clay',
    category: 'Grooming',
    price: 26,
    inStock: true,
    description: 'Strong pliable hold with a dry, natural matte finish built for textured crops and tapers.',
    image: SHOP_INFO.images.collector,
  },
  {
    id: 'essntl-studio-tee',
    title: 'ESSNTL Heavyweight Studio Tee — Black',
    category: 'Apparel',
    price: 42,
    inStock: true,
    description: '300gsm garment-dyed heavyweight cotton with tonal monochrome ESSNTL chest print.',
    image: SHOP_INFO.images.lounge,
  },
];
