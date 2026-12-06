import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Calendar, Check, Clock, ExternalLink, MapPin, X } from 'lucide-react';
import {
  AVAILABLE_TIME_SLOTS,
  BARBER_SERVICES,
  SHOP_INFO,
  type Barber,
} from '../data/barbers';
import {
  getNextSevenDates,
  validateBookingForm,
  type BookingRecord,
} from '../utils/bookingLogic';

interface BookingModalProps {
  barber: Barber | null;
  onClose: () => void;
  onBookingConfirmed: (record: BookingRecord) => void;
  onViewAppointments: () => void;
}

export function BookingModal({
  barber,
  onClose,
  onBookingConfirmed,
  onViewAppointments,
}: BookingModalProps) {
  const dates = useMemo(() => getNextSevenDates(), []);
  const [serviceId, setServiceId] = useState(BARBER_SERVICES[0].id);
  const [date, setDate] = useState(dates[0]?.iso ?? '');
  const [timeSlot, setTimeSlot] = useState(AVAILABLE_TIME_SLOTS[2]);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedRecord, setConfirmedRecord] = useState<BookingRecord | null>(
    null,
  );

  useEffect(() => {
    if (!barber) return;
    setServiceId(BARBER_SERVICES[0].id);
    setDate(dates[0]?.iso ?? '');
    setTimeSlot(AVAILABLE_TIME_SLOTS[2]);
    setClientName('');
    setClientEmail('');
    setClientPhone('');
    setNotes('');
    setErrors({});
    setConfirmedRecord(null);
  }, [barber?.id, dates]);

  useEffect(() => {
    if (!barber) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [barber, onClose]);

  if (!barber) return null;

  const selectedService =
    BARBER_SERVICES.find((s) => s.id === serviceId) ?? BARBER_SERVICES[0];

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateBookingForm({
      barberId: barber.id,
      serviceId,
      date,
      timeSlot,
      clientName,
      clientEmail,
      clientPhone,
      notes,
    });

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const newRecord: BookingRecord = {
      id: `ESS-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      barberId: barber.id,
      barberLabel: barber.displayLabel,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      price: selectedService.price,
      date,
      timeSlot,
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim(),
      clientPhone: clientPhone.trim(),
      notes: notes.trim() || undefined,
      createdAt: new Date().toISOString(),
      status: 'Confirmed',
    };

    setErrors({});
    setConfirmedRecord(newRecord);
    onBookingConfirmed(newRecord);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[640px] max-h-[90vh] overflow-y-auto bg-black border border-white/15 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 sm:px-8 py-6 border-b border-white/10">
          <div>
            <p className="text-[11px] tracking-[0.14em] text-white/50 uppercase">
              ESSNTL Barbers · {barber.platform} Booking
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 font-heading text-[22px] sm:text-[26px] font-normal tracking-[0.04em] text-white"
            >
              {barber.displayLabel}
            </h2>
            <p className="mt-1.5 text-[13.5px] text-white/65">
              {barber.specialty}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-white/50">
              <span>{barber.availability}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                5969 El Cajon Blvd, San Diego
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 -mt-1 text-white/70 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {confirmedRecord ? (
          <div className="px-6 sm:px-8 py-8 space-y-6">
            <div className="border border-white/15 bg-neutral-950 p-6">
              <div className="flex items-center gap-3 text-white">
                <span className="w-8 h-8 bg-white text-black inline-flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4" strokeWidth={2} />
                </span>
                <div>
                  <h3 className="font-heading text-[18px] tracking-[0.04em]">
                    Appointment Confirmed
                  </h3>
                  <p className="text-[12.5px] text-white/60 tabular-nums">
                    Reference {confirmedRecord.id}
                  </p>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px] border-t border-white/10 pt-5">
                <div>
                  <dt className="text-white/50 text-[12px]">Barber</dt>
                  <dd className="text-white mt-0.5">{confirmedRecord.barberLabel}</dd>
                </div>
                <div>
                  <dt className="text-white/50 text-[12px]">Service</dt>
                  <dd className="text-white mt-0.5 tabular-nums">
                    {confirmedRecord.serviceName} (${confirmedRecord.price})
                  </dd>
                </div>
                <div>
                  <dt className="text-white/50 text-[12px]">Date & Time</dt>
                  <dd className="text-white mt-0.5 tabular-nums">
                    {confirmedRecord.date} at {confirmedRecord.timeSlot}
                  </dd>
                </div>
                <div>
                  <dt className="text-white/50 text-[12px]">Client</dt>
                  <dd className="text-white mt-0.5">
                    {confirmedRecord.clientName}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewAppointments();
                }}
                className="bg-white text-black px-6 py-3 text-[13.5px] tracking-[0.08em] uppercase hover:bg-white/90 transition-colors cursor-pointer whitespace-nowrap"
              >
                View My Appointments
              </button>
              <button
                type="button"
                onClick={onClose}
                className="border border-white/25 text-white px-6 py-3 text-[13.5px] tracking-[0.08em] uppercase hover:border-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="px-6 sm:px-8 py-6 space-y-6">
            {/* Step 1: Service */}
            <fieldset className="space-y-3">
              <legend className="text-[12px] tracking-[0.1em] uppercase text-white/60">
                1. Select Service
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {BARBER_SERVICES.map((service) => {
                  const selected = service.id === serviceId;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setServiceId(service.id)}
                      className={`p-3.5 text-left border transition-colors cursor-pointer ${
                        selected
                          ? 'border-white bg-white/[0.08]'
                          : 'border-white/15 hover:border-white/40 bg-black'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[14px] font-medium text-white">
                          {service.name}
                        </span>
                        <span className="text-[13.5px] text-white tabular-nums shrink-0">
                          ${service.price}
                        </span>
                      </div>
                      <p className="mt-1 text-[12px] text-white/55 tabular-nums">
                        {service.durationMinutes} min · {service.description}
                      </p>
                    </button>
                  );
                })}
              </div>
              {errors.serviceId && (
                <p className="text-[12.5px] text-red-400">{errors.serviceId}</p>
              )}
            </fieldset>

            {/* Step 2: Date */}
            <fieldset className="space-y-3">
              <legend className="flex items-center gap-1.5 text-[12px] tracking-[0.1em] uppercase text-white/60">
                <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                2. Select Date
              </legend>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {dates.map((item) => {
                  const selected = item.iso === date;
                  return (
                    <button
                      key={item.iso}
                      type="button"
                      onClick={() => setDate(item.iso)}
                      className={`py-2.5 px-2 text-center border transition-colors cursor-pointer ${
                        selected
                          ? 'border-white bg-white text-black'
                          : 'border-white/15 text-white/80 hover:border-white/45'
                      }`}
                    >
                      <span className="block text-[11px] uppercase tracking-[0.06em] opacity-75">
                        {item.weekday}
                      </span>
                      <span className="block text-[12.5px] font-medium mt-0.5 tabular-nums">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              {errors.date && (
                <p className="text-[12.5px] text-red-400">{errors.date}</p>
              )}
            </fieldset>

            {/* Step 3: Time Slot */}
            <fieldset className="space-y-3">
              <legend className="flex items-center gap-1.5 text-[12px] tracking-[0.1em] uppercase text-white/60">
                <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                3. Select Time
              </legend>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {AVAILABLE_TIME_SLOTS.map((slot) => {
                  const selected = slot === timeSlot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`py-2.5 px-3 text-[13px] border transition-colors cursor-pointer tabular-nums whitespace-nowrap ${
                        selected
                          ? 'border-white bg-white text-black font-medium'
                          : 'border-white/15 text-white/80 hover:border-white/45'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
              {errors.timeSlot && (
                <p className="text-[12.5px] text-red-400">{errors.timeSlot}</p>
              )}
            </fieldset>

            {/* Step 4: Client Details */}
            <fieldset className="space-y-3">
              <legend className="text-[12px] tracking-[0.1em] uppercase text-white/60">
                4. Your Information
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-name"
                    className="block text-[12px] text-white/65 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Jordan Alvarez"
                    className="w-full h-11 bg-black border border-white/25 focus:border-white px-3.5 text-[14px] text-white placeholder:text-white/35"
                  />
                  {errors.clientName && (
                    <p className="mt-1 text-[12px] text-red-400">
                      {errors.clientName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-[12px] text-white/65 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 bg-black border border-white/25 focus:border-white px-3.5 text-[14px] text-white placeholder:text-white/35"
                  />
                  {errors.clientEmail && (
                    <p className="mt-1 text-[12px] text-red-400">
                      {errors.clientEmail}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-[12px] text-white/65 mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="(619) 555-0148"
                    className="w-full h-11 bg-black border border-white/25 focus:border-white px-3.5 text-[14px] text-white placeholder:text-white/35"
                  />
                  {errors.clientPhone && (
                    <p className="mt-1 text-[12px] text-red-400">
                      {errors.clientPhone}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-notes"
                    className="block text-[12px] text-white/65 mb-1.5"
                  >
                    Cut Notes (Optional)
                  </label>
                  <input
                    id="booking-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Mid skin fade, keep length on top"
                    className="w-full h-11 bg-black border border-white/25 focus:border-white px-3.5 text-[14px] text-white placeholder:text-white/35"
                  />
                </div>
              </div>
            </fieldset>

            {/* Footer Actions */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-[13px] text-white/70 tabular-nums">
                <span className="text-white font-medium">
                  ${selectedService.price}
                </span>{' '}
                · Pay in shop at {SHOP_INFO.brand}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={barber.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/25 px-4 py-3 text-[12.5px] tracking-[0.06em] text-white/80 hover:text-white hover:border-white transition-colors whitespace-nowrap"
                >
                  Open {barber.platform}
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
                <button
                  type="submit"
                  className="bg-white text-black px-6 py-3 text-[13px] font-medium tracking-[0.08em] uppercase hover:bg-white/90 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Confirm Appointment
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
