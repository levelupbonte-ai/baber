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
