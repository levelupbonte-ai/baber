import type { Barber, ShopProduct } from '../data/barbers';

export interface BookingFormInput {
  barberId: string;
  serviceId: string;
  date: string;
  timeSlot: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  notes?: string;
}

export interface BookingRecord extends BookingFormInput {
  id: string;
  barberLabel: string;
  serviceName: string;
  price: number;
  createdAt: string;
  status: 'Confirmed' | 'Cancelled';
}

export interface CartItem {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  quantity: number;
  image: string;
}

export type ProductSortOption = 'featured' | 'price-asc' | 'price-desc' | 'title-asc';

export function searchBarbers(query: string, barbers: Barber[]): Barber[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return barbers;
  }

  return barbers.filter((barber) => {
    const haystack = [
      barber.name,
      barber.handle,
      barber.displayLabel,
      barber.specialty,
      barber.platform,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function validateBookingForm(
  input: BookingFormInput,
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!input.barberId.trim()) {
    errors.barberId = 'Please select a barber.';
  }
  if (!input.serviceId.trim()) {
    errors.serviceId = 'Please select a service.';
  }
  if (!input.date.trim()) {
    errors.date = 'Please select a date.';
  }
  if (!input.timeSlot.trim()) {
    errors.timeSlot = 'Please select a time slot.';
  }
  if (input.clientName.trim().length < 2) {
    errors.clientName = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(input.clientEmail.trim())) {
    errors.clientEmail = 'Please enter a valid email address.';
  }

  const digits = input.clientPhone.replace(/\D/g, '');
  if (digits.length < 10) {
    errors.clientPhone = 'Please enter a 10-digit phone number.';
  }

  return errors;
}

export function validateLoginForm(
  email: string,
  password: string,
): Record<string, string> {
  const errors: Record<string, string> = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (password.trim().length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}

export function calculateCartTotals(items: CartItem[]): {
  itemCount: number;
  subtotal: number;
  formattedSubtotal: string;
} {
  let itemCount = 0;
  let subtotal = 0;

  for (const item of items) {
    const safeQty = Math.max(0, Math.floor(item.quantity));
    itemCount += safeQty;
    subtotal += item.price * safeQty;
  }

  return {
    itemCount,
    subtotal,
    formattedSubtotal: `$${subtotal.toFixed(2)} USD`,
  };
}

export function filterAndSortProducts(
  products: ShopProduct[],
  category: 'All' | ShopProduct['category'],
  sortBy: ProductSortOption,
): ShopProduct[] {
  const filtered =
    category === 'All'
      ? [...products]
      : products.filter((product) => product.category === category);

  switch (sortBy) {
    case 'price-asc':
      return filtered.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return filtered.sort((a, b) => b.price - a.price);
    case 'title-asc':
      return filtered.sort((a, b) => a.title.localeCompare(b.title));
    case 'featured':
    default:
      return filtered;
  }
}

export function getNextSevenDates(baseDate = new Date()): Array<{
  iso: string;
  label: string;
  weekday: string;
}> {
  const result: Array<{ iso: string; label: string; weekday: string }> = [];
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];

  for (let i = 0; i < 7; i += 1) {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    result.push({
      iso: `${yyyy}-${mm}-${dd}`,
      weekday: i === 0 ? 'Today' : weekdays[d.getDay()],
      label: `${months[d.getMonth()]} ${d.getDate()}`,
    });
  }

  return result;
}

export type BarberSpecialtyFilter =
  | 'All'
  | 'Fades'
  | 'Tapers'
  | 'Scissors'
  | 'Beard';

export function filterBarbersBySpecialty(
  barbers: Barber[],
  specialty: BarberSpecialtyFilter,
): Barber[] {
  if (specialty === 'All') {
    return barbers;
  }
  const keywordMap: Record<Exclude<BarberSpecialtyFilter, 'All'>, string[]> = {
    Fades: ['fade'],
    Tapers: ['taper'],
    Scissors: ['scissor', 'shear', 'crop', 'mullet'],
    Beard: ['beard', 'shave', 'razor', 'lineup'],
  };
  const keywords = keywordMap[specialty];
  return barbers.filter((barber) => {
    const text = barber.specialty.toLowerCase();
    return keywords.some((kw) => text.includes(kw));
  });
}

export function getBookedSlotsForBarberDate(
  appointments: BookingRecord[],
  barberId: string,
  date: string,
): string[] {
  return appointments
    .filter(
      (item) =>
        item.status === 'Confirmed' &&
        item.barberId === barberId &&
        item.date === date,
    )
    .map((item) => item.timeSlot);
}

export function getNextAvailableSlot(
  appointments: BookingRecord[],
  barberId: string,
  timeSlots: string[],
  dates = getNextSevenDates(),
): { date: string; weekday: string; timeSlot: string } | null {
  for (const day of dates) {
    const booked = new Set(
      getBookedSlotsForBarberDate(appointments, barberId, day.iso),
    );
    const openSlot = timeSlots.find((slot) => !booked.has(slot));
    if (openSlot) {
      return {
        date: day.iso,
        weekday: day.weekday,
        timeSlot: openSlot,
      };
    }
  }
  return null;
}

export function buildCalendarInviteUrl(
  record: BookingRecord,
  durationMinutes = 45,
): string {
  const [year, month, day] = record.date.split('-').map(Number);
  const match = record.timeSlot.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  let hours = match ? Number(match[1]) : 10;
  const minutes = match ? Number(match[2]) : 0;
  const meridiem = match ? match[3].toUpperCase() : 'AM';
  if (meridiem === 'PM' && hours !== 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;

  const start = new Date(year, month - 1, day, hours, minutes, 0);
  const end = new Date(start.getTime() + durationMinutes * 60_000);

  const fmt = (d: Date) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(
      d.getDate(),
    ).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(
      d.getMinutes(),
    ).padStart(2, '0')}00`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ESSNTL BARBERS//Direct Studio Booking//EN',
    'BEGIN:VEVENT',
    `UID:${record.id}@essntlbarbers.com`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${record.serviceName} with ${record.barberLabel}`,
    'LOCATION:5969 El Cajon Blvd, San Diego, CA 92115',
    `DESCRIPTION:ESSNTL Barbers Direct Reservation (${record.id}) — $${record.price} due in shop.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines)}`;
}

