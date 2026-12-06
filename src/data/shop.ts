import colorFade from '../assets/photos/color-fade.webp';
import crew from '../assets/photos/crew.webp';
import shopReal from '../assets/photos/shop-real.webp';
import shelf from '../assets/photos/shelf.webp';
import stations from '../assets/photos/stations.webp';

export interface Barber {
  name: string;
  /** Instagram handle, without the @. */
  handle: string;
  bookingUrl: string;
  platform: 'Booksy' | 'Square';
  /* Filled in once the shop sends each barber's details. Left empty, the page hides them. */
  photo?: string;
  bio?: string;
  specialties?: string[];
  /** e.g. "Tuesday – Saturday" */
  days?: string;
  languages?: string[];
  /** e.g. "8 years" */
  experience?: string;
}

/** The address of a barber's page: /barbers/<slug>. */
export function barberSlug(b: Barber) {
  return b.handle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function barberPath(b: Barber) {
  return `/barbers/${barberSlug(b)}`;
}

/** Opening hours, by day of the week (0 = Sunday), in 24h "HH:MM". */
export const HOURS: Record<number, [string, string]> = {
  0: ['10:00', '18:00'],
  1: ['10:00', '18:00'],
  2: ['10:00', '21:00'],
  3: ['10:00', '21:00'],
  4: ['10:00', '21:00'],
  5: ['10:00', '21:00'],
  6: ['10:00', '21:00']
};

export const SHOP = {
  name: 'ESSNTL BARBERS',
  street: '5969 El Cajon Blvd',
  city: 'San Diego, CA 92115',
  phone: '(619) 539-7569',
  phoneHref: 'tel:+16195397569',
  instagram: 'essntlbarbers',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=ESSNTL+BARBERS+5969+El+Cajon+Blvd+San+Diego+CA+92115',
  timeZone: 'America/Los_Angeles',
  hoursText: [
    { days: 'Tuesday – Saturday', time: '10 AM – 9 PM' },
    { days: 'Sunday & Monday', time: '10 AM – 6 PM' }
  ],
  /** shopReal, crew and colorFade are real photos from the shop; stations and shelf are renders. */
  photos: { stations, shelf, shopReal, crew, colorFade }
} as const;

export const BARBERS: Barber[] = [
  { name: 'Alex', handle: 'suave2krispy', platform: 'Booksy', bookingUrl: 'https://booksy.com/en-us/1400528_suave2krispy_barber-shop_134656_san-diego' },
  { name: 'Alan', handle: 'yk__blendzz', platform: 'Booksy', bookingUrl: 'https://booksy.com/en-us/632410_dan-essntl-barbers_barber-shop_134656_san-diego' },
  { name: 'Karlos', handle: 'karlosfades', platform: 'Booksy', bookingUrl: 'https://booksy.com/en-us/1293478_karlosfades_barber-shop_134656_san-diego' },
  { name: 'Zain', handle: 'zisco.blendz', platform: 'Booksy', bookingUrl: 'https://booksy.com/en-us/1748251_zisco-blendz_barber-shop_134656_san-diego' },
  { name: 'Nito', handle: 'nitothebarberr', platform: 'Booksy', bookingUrl: 'https://booksy.com/en-us/1315672_nitothebarber_barber-shop_134656_san-diego' },
  { name: 'Diego', handle: 'skulptedd', platform: 'Booksy', bookingUrl: 'https://booksy.com/en-us/instant-experiences/widget/1265436?instant_experiences_enabled=true' },
  { name: 'AP', handle: 'ap.thebarber', platform: 'Booksy', bookingUrl: 'https://booksy.com/en-us/823525_ap-essntl-barbers_barber-shop_134656_san-diego' },
  { name: 'Brook', handle: 'brookthebarber', platform: 'Square', bookingUrl: 'https://brookthebarber2.square.site/' },
  { name: 'Rich', handle: 'richh.blendz', platform: 'Booksy', bookingUrl: 'https://booksy.com/en-us/1315522_richh-blendz_barber-shop_134656_san-diego' },
  { name: 'Adrian', handle: 'kydrian2klean', platform: 'Booksy', bookingUrl: 'https://booksy.com/en-us/1246321_kydrian2klean_barber-shop_134656_san-diego' },
  { name: 'Ace', handle: 'thebarberace', platform: 'Booksy', bookingUrl: 'https://booksy.com/en-us/instant-experiences/widget/632403?instant_experiences_enabled=true' },
  { name: 'Vic', handle: 'fadedwithvic', platform: 'Booksy', bookingUrl: 'https://booksy.com/en-us/1256435_vic-essntl-barbers_barber-shop_134656_san-diego' },
  { name: 'Alex', handle: 'alexandergrand', platform: 'Booksy', bookingUrl: 'https://booksy.com/en-us/632412_alex-essntl-barbers_barber-shop_134656_san-diego' }
];

/** "Open now · closes 9 PM" style status, in the shop's own time zone. */
export function shopStatus(now = new Date()): { open: boolean; label: string } {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: SHOP.timeZone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value])
  );
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
  const minutes = Number(parts.hour) * 60 + Number(parts.minute);
  const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const fmt = (t: string) => {
    const h = Number(t.slice(0, 2));
    return `${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`;
  };
  const [open, close] = HOURS[day];
  if (minutes >= toMin(open) && minutes < toMin(close)) {
    return { open: true, label: `Open now · closes ${fmt(close)}` };
  }
  if (minutes < toMin(open)) return { open: false, label: `Closed · opens ${fmt(open)} today` };
  const next = HOURS[(day + 1) % 7][0];
  return { open: false, label: `Closed · opens ${fmt(next)} tomorrow` };
}

export interface Cut {
  title: string;
  category: string;
  technique: string;
  video: string;
  poster: string;
}

/** Cuts filmed at the shop (from its Instagram). */
export const CUTS: Cut[] = [
  {
    title: 'Natural Mid Taper',
    category: 'Mid taper',
    technique: 'Curl-friendly shear blending · seamless mid taper · razor edge work',
    video: '/videos/natural-mid-taper.mp4',
    poster: '/videos/natural-mid-taper.jpg'
  },
  {
    title: 'Textured Burst Mullet',
    category: 'Burst & mullet',
    technique: 'Scissor-layered texture · clean temple taper · straight-razor lineup',
    video: '/videos/textured-burst-mullet.mp4',
    poster: '/videos/textured-burst-mullet.jpg'
  },
  {
    title: 'All-Natural Drop Taper',
    category: 'No pintura',
    technique: 'No enhancements · textured fringe crop · precision razor hairline',
    video: '/videos/all-natural-drop-taper.mp4',
    poster: '/videos/all-natural-drop-taper.jpg'
  },
  {
    title: 'Organic Textured Crop',
    category: 'Low taper',
    technique: 'Natural texture on top · low taper · clean edge-up',
    video: '/videos/organic-textured-crop.mp4',
    poster: '/videos/organic-textured-crop.jpg'
  },
  {
    title: 'Textured Back Taper',
    category: 'Taper & texture',
    technique: 'Messy top · tapered neckline · shaped from the back',
    video: '/videos/textured-back-taper.mp4',
    poster: '/videos/textured-back-taper.jpg'
  },
  {
    title: 'Curly Top Taper',
    category: 'Curls',
    technique: 'Full curls on top · low taper · defined line',
    video: '/videos/curly-top-taper.mp4',
    poster: '/videos/curly-top-taper.jpg'
  }
];
