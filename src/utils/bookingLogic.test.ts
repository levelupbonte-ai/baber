import test from 'node:test';
import assert from 'node:assert/strict';
import { BARBERS, SHOP_PRODUCTS } from '../data/barbers';
import {
  calculateCartTotals,
  filterAndSortProducts,
  getNextSevenDates,
  searchBarbers,
  validateBookingForm,
  validateLoginForm,
} from './bookingLogic';

test('searchBarbers matches by barber name, Instagram handle, and platform', () => {
  assert.equal(searchBarbers('', BARBERS).length, 13);

  const karlosMatches = searchBarbers('karlos', BARBERS);
  assert.equal(karlosMatches.length, 1);
  assert.equal(karlosMatches[0].handle, '@karlosfades');

  const alexMatches = searchBarbers('alex', BARBERS);
  assert.equal(alexMatches.length, 2);

  const squareMatches = searchBarbers('square', BARBERS);
  assert.equal(squareMatches.length, 1);
  assert.equal(squareMatches[0].name, 'BROOK');

  assert.equal(searchBarbers('nonexistent-barber', BARBERS).length, 0);
});

test('validateBookingForm rejects empty required fields and invalid email/phone', () => {
  const emptyErrors = validateBookingForm({
    barberId: '',
    serviceId: '',
    date: '',
    timeSlot: '',
    clientName: 'A',
    clientEmail: 'not-an-email',
    clientPhone: '123',
  });

  assert.ok(emptyErrors.barberId);
  assert.ok(emptyErrors.serviceId);
  assert.ok(emptyErrors.date);
  assert.ok(emptyErrors.timeSlot);
  assert.ok(emptyErrors.clientName);
  assert.ok(emptyErrors.clientEmail);
  assert.ok(emptyErrors.clientPhone);

  const validErrors = validateBookingForm({
    barberId: 'karlos-karlosfades',
    serviceId: 'haircut-beard',
    date: '2026-12-10',
    timeSlot: '2:00 PM',
    clientName: 'Marcus Vance',
    clientEmail: 'marcus@example.com',
    clientPhone: '(619) 555-0192',
  });

  assert.deepEqual(validErrors, {});
});

test('validateLoginForm checks email format and password minimum length', () => {
  const bad = validateLoginForm('invalid', '123');
  assert.ok(bad.email);
  assert.ok(bad.password);

  const good = validateLoginForm('client@essntl.com', 'password123');
  assert.deepEqual(good, {});
});

test('calculateCartTotals sums quantities and formats USD subtotal accurately', () => {
  const empty = calculateCartTotals([]);
  assert.equal(empty.itemCount, 0);
  assert.equal(empty.subtotal, 0);
  assert.equal(empty.formattedSubtotal, '$0.00 USD');

  const populated = calculateCartTotals([
    {
      id: '1',
      title: 'ESSNTL Clay',
      subtitle: 'Grooming',
      price: 26,
      quantity: 2,
      image: '/img.jpg',
    },
    {
      id: '2',
      title: 'Gift Card',
      subtitle: 'Gift Cards',
      price: 50,
      quantity: 1,
      image: '/img2.jpg',
    },
  ]);

  assert.equal(populated.itemCount, 3);
  assert.equal(populated.subtotal, 102);
  assert.equal(populated.formattedSubtotal, '$102.00 USD');
});

test('filterAndSortProducts filters by category and sorts by price ascending/descending', () => {
  const groomingOnly = filterAndSortProducts(SHOP_PRODUCTS, 'Grooming', 'featured');
  assert.equal(groomingOnly.length, 1);
  assert.equal(groomingOnly[0].id, 'essntl-matte-clay');

  const ascending = filterAndSortProducts(SHOP_PRODUCTS, 'All', 'price-asc');
  assert.equal(ascending[0].price <= ascending[ascending.length - 1].price, true);

  const descending = filterAndSortProducts(SHOP_PRODUCTS, 'All', 'price-desc');
  assert.equal(descending[0].price >= descending[descending.length - 1].price, true);
});

test('getNextSevenDates generates 7 sequential dates starting with Today', () => {
  const dates = getNextSevenDates(new Date('2026-12-06T12:00:00Z'));
  assert.equal(dates.length, 7);
  assert.equal(dates[0].weekday, 'Today');
  assert.equal(dates[0].iso, '2026-12-06');
  assert.equal(dates[6].iso, '2026-12-12');
});
