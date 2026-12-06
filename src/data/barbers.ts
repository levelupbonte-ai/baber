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
  photoUrl?: string;
}

export interface HairstyleReel {
  id: string;
  number: string;
  title: string;
  category: 'Mid Taper' | 'Burst & Mullet' | 'Natural Crop';
  serviceId: string;
  duration: string;
  price: number;
  barberTag: string;
  technique: string;
  summary: string;
  videoUrl: string;
}

export interface CutDiscipline {
  number: string;
  title: string;
  serviceId: string;
  typicalRate: string;
  capabilities: string[];
  description: string;
  videoUrl?: string;
  posterUrl: string;
}

export interface InstagramShowcaseItem {
  id: string;
  barberName: string;
  handle: string;
  barberId?: string;
  type: 'Reel' | 'Post';
  permalink: string;
  embedUrl: string;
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

export const HAIRSTYLE_REELS: HairstyleReel[] = [
  {
    id: 'textured-burst-mullet',
    number: '01',
    title: 'Textured Burst Mullet',
    category: 'Burst & Mullet',
    serviceId: 'essntl-haircut',
    duration: '45 min',
    price: 50,
    barberTag: 'ESSNTL San Diego',
    technique: 'Scissor-layered texture · Clean temple taper · Straight-razor lineup',
    summary:
      'Natural movement preserved through the crown and nape, balanced with a crisp temple taper and sharp C-cup edge-up.',
    videoUrl:
      '/assets/aistudio/savefromins.com____-_-_-__sandiego__barber__explore__haircut__sdsu_0_1080P_7577b8b2.mp4',
  },
  {
    id: 'no-pintura-natural-crop',
    number: '02',
    title: 'All-Natural Drop Taper',
    category: 'Natural Crop',
    serviceId: 'essntl-haircut',
    duration: '45 min',
    price: 50,
    barberTag: 'No Pintura · 100% Natural',
    technique: 'Zero enhancements · Textured fringe crop · Precision razor hairline',
    summary:
      'Built completely without dye or enhancements so the hairline stays crisp after your first wash—clean weight distribution and razor-sharp detail.',
    videoUrl:
      '/assets/aistudio/savefromins.com_No_Pintura___-_-_-___San_Diego_ready___TapN_with_a_all_natural_barber_._Never_have_to_hesitate_or_debate_whether_to_shower_or_not_after_the_cut_for_the_quince_era__because_you_got___enhanced______-_de070fa0.mp4',
  },
  {
    id: 'natural-mid-taper',
    number: '03',
    title: 'Natural Mid Taper',
    category: 'Mid Taper',
    serviceId: 'essntl-haircut',
    duration: '45 min',
    price: 50,
    barberTag: 'ESSNTL Studio Cut',
    technique: 'Curly-wave shear blending · Seamless mid taper · Razor edge work',
    summary:
      'Seamless mid taper tailored for natural curls and waves, keeping volume up top with clean, gradual fade transitions around the ears and neck.',
    videoUrl:
      '/assets/aistudio/savefromins.com_Natural_l_mid_taper_____San_Diego_barber___essntlbarbers____sandiegobarbers__sdsu__midtaper__lifestyle_tattoo_0_1080P_676a779d.mp4',
  },
];

export const CUT_DISCIPLINES: CutDiscipline[] = [
  {
    number: '01',
    title: 'Natural Mid & Low Tapers',
    serviceId: 'essntl-haircut',
    typicalRate: '$50 · 45 MIN',
    capabilities: ['Mid Taper', 'Low Taper', 'Natural Hairline', 'No Pintura'],
    description:
      'Clean, natural transitions around the temples and nape without heavy dye—built to grow out evenly and stay sharp after every shower.',
    videoUrl:
      '/assets/aistudio/savefromins.com_Natural_l_mid_taper_____San_Diego_barber___essntlbarbers____sandiegobarbers__sdsu__midtaper__lifestyle_tattoo_0_1080P_676a779d.mp4',
    posterUrl: SHOP_INFO.images.stations,
  },
  {
    number: '02',
    title: 'Burst Fades & Textured Mullets',
    serviceId: 'essntl-haircut',
    typicalRate: '$50 · 45 MIN',
    capabilities: ['Burst Fade', 'Modern Mullet', 'Shear Texture', 'Razor Edge'],
    description:
      'Custom scissor layering and tight temple graduation tailored to your head shape, curls, or straight texture.',
    videoUrl:
      '/assets/aistudio/savefromins.com____-_-_-__sandiego__barber__explore__haircut__sdsu_0_1080P_7577b8b2.mp4',
    posterUrl: SHOP_INFO.images.collector,
  },
  {
    number: '03',
    title: 'All-Natural Crops & Lineups',
    serviceId: 'essntl-haircut',
    typicalRate: '$50 · 45 MIN',
    capabilities: ['Textured Crop', 'Drop Taper', 'Zero Enhancements', 'Straight Razor'],
    description:
      'Event-ready precision cuts finished purely with clipper gradation and straight-razor detailing—clean under studio lighting and natural daylight.',
    videoUrl:
      '/assets/aistudio/savefromins.com_No_Pintura___-_-_-___San_Diego_ready___TapN_with_a_all_natural_barber_._Never_have_to_hesitate_or_debate_whether_to_shower_or_not_after_the_cut_for_the_quince_era__because_you_got___enhanced______-_de070fa0.mp4',
    posterUrl: SHOP_INFO.images.stations,
  },
  {
    number: '04',
    title: 'Haircut, Beard & Hot Towel',
    serviceId: 'full-service',
    typicalRate: '$65 – $85 · 60–75 MIN',
    capabilities: ['Skin Fade', 'Beard Architecture', 'Steam Hot Towel', 'Razor Finish'],
    description:
      'Complete grooming session combining a tailored fade or scissor cut with sculpted beard blending, steam towel prep, and soothing balm.',
    posterUrl: SHOP_INFO.images.stations,
  },
];

export const INSTAGRAM_SHOWCASE: InstagramShowcaseItem[] = [
  {
    id: 'ig-DRPy7HkErrT',
    barberName: 'JB Espiritu',
    handle: '@joboybarbering',
    type: 'Reel',
    permalink: 'https://www.instagram.com/reel/DRPy7HkErrT/',
    embedUrl: 'https://www.instagram.com/reel/DRPy7HkErrT/embed/',
  },
  {
    id: 'ig-DRBkoSIDmkm',
    barberName: 'Richard',
    handle: '@richh.blendz',
    barberId: 'rich-richh-blendz',
    type: 'Post',
    permalink: 'https://www.instagram.com/p/DRBkoSIDmkm/',
    embedUrl: 'https://www.instagram.com/p/DRBkoSIDmkm/embed/',
  },
  {
    id: 'ig-DRBeLPmET5M',
    barberName: 'Adrian',
    handle: '@kydrian2klean',
    barberId: 'adrian-kydrian2klean',
    type: 'Post',
    permalink: 'https://www.instagram.com/p/DRBeLPmET5M/',
    embedUrl: 'https://www.instagram.com/p/DRBeLPmET5M/embed/',
  },
  {
    id: 'ig-DQYBMFiCRIL',
    barberName: 'Chris Patino',
    handle: '@kingchriscutz',
    type: 'Reel',
    permalink: 'https://www.instagram.com/reel/DQYBMFiCRIL/',
    embedUrl: 'https://www.instagram.com/reel/DQYBMFiCRIL/embed/',
  },
  {
    id: 'ig-DPKt3NjiTH9',
    barberName: 'CeesMoney',
    handle: '@ceeskuttz',
    type: 'Reel',
    permalink: 'https://www.instagram.com/reel/DPKt3NjiTH9/',
    embedUrl: 'https://www.instagram.com/reel/DPKt3NjiTH9/embed/',
  },
  {
    id: 'ig-DOzf0Nbjw2V',
    barberName: 'CeesMoney',
    handle: '@ceeskuttz',
    type: 'Reel',
    permalink: 'https://www.instagram.com/reel/DOzf0Nbjw2V/',
    embedUrl: 'https://www.instagram.com/reel/DOzf0Nbjw2V/embed/',
  },
  {
    id: 'ig-DKLH6SAyTUc',
    barberName: 'Chris Patino',
    handle: '@kingchriscutz',
    type: 'Post',
    permalink: 'https://www.instagram.com/p/DKLH6SAyTUc/',
    embedUrl: 'https://www.instagram.com/p/DKLH6SAyTUc/embed/',
  },
  {
    id: 'ig-DJ5jS8pxBfL',
    barberName: 'CeesMoney',
    handle: '@ceeskuttz',
    type: 'Reel',
    permalink: 'https://www.instagram.com/reel/DJ5jS8pxBfL/',
    embedUrl: 'https://www.instagram.com/reel/DJ5jS8pxBfL/embed/',
  },
  {
    id: 'ig-DJNabr8Sa8y',
    barberName: 'CeesMoney',
    handle: '@ceeskuttz',
    type: 'Reel',
    permalink: 'https://www.instagram.com/reel/DJNabr8Sa8y/',
    embedUrl: 'https://www.instagram.com/reel/DJNabr8Sa8y/embed/',
  },
  {
    id: 'ig-DGqxjPNy4dZ',
    barberName: 'Adrian',
    handle: '@kydrian2klean',
    barberId: 'adrian-kydrian2klean',
    type: 'Post',
    permalink: 'https://www.instagram.com/p/DGqxjPNy4dZ/',
    embedUrl: 'https://www.instagram.com/p/DGqxjPNy4dZ/embed/',
  },
];


