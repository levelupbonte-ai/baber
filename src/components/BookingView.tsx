import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { ArrowLeft, Calendar, Check, Clock, ExternalLink, MapPin } from 'lucide-react';
import {
  AVAILABLE_TIME_SLOTS,
  BARBER_SERVICES,
  INSTAGRAM_SHOWCASE,
  SHOP_INFO,
  type Barber,
} from '../data/barbers';
import {
  getNextSevenDates,
  validateBookingForm,
  type BookingRecord,
} from '../utils/bookingLogic';

interface BookingViewProps {
  barber: Barber;
  defaultServiceId?: string | null;
  onBack: () => void;
  onBookingConfirmed: (record: BookingRecord) => void;
  onViewAppointments: () => void;
}

export function BookingView({
  barber,
  defaultServiceId,
  onBack,
  onBookingConfirmed,
  onViewAppointments,
}: BookingViewProps) {
  const dates = useMemo(() => getNextSevenDates(), []);
  const [serviceId, setServiceId] = useState(
    defaultServiceId ?? BARBER_SERVICES[0].id,
  );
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
    setServiceId(defaultServiceId ?? BARBER_SERVICES[0].id);
    setDate(dates[0]?.iso ?? '');
    setTimeSlot(AVAILABLE_TIME_SLOTS[2]);
    setClientName('');
    setClientEmail('');
    setClientPhone('');
    setNotes('');
    setErrors({});
    setConfirmedRecord(null);
  }, [barber.id, defaultServiceId, dates]);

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="mx-auto max-w-[1140px] px-5 sm:px-10 py-12 sm:py-16">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-[12px] tracking-[0.1em] uppercase text-white/60 hover:text-white transition-colors cursor-pointer mb-8"
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
        Back to Barbers
      </button>

      {/* Full-Page Header */}
      <div className="border-b border-white/15 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-[11px] tracking-[0.14em] text-white/50 uppercase">
            ESSNTL Barbers · {barber.platform} Booking
          </p>
          <h1 className="mt-2 font-heading text-[32px] sm:text-[42px] font-normal tracking-[0.04em] text-white">
            {barber.displayLabel}
          </h1>
          <p className="mt-2 text-[14.5px] text-white/70">{barber.specialty}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] text-white/55">
          <span>{barber.availability}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
            5969 El Cajon Blvd, San Diego
          </span>
        </div>
      </div>

      {confirmedRecord ? (
        <div className="max-w-[680px] border border-white/15 bg-neutral-950 p-8 sm:p-10 space-y-8">
          <div className="flex items-center gap-4 text-white">
            <span className="w-10 h-10 bg-white text-black inline-flex items-center justify-center shrink-0">
              <Check className="w-5 h-5" strokeWidth={2} />
            </span>
            <div>
              <h2 className="font-heading text-[24px] tracking-[0.04em]">
                Appointment Confirmed
              </h2>
              <p className="text-[13px] text-white/60 tabular-nums">
                Reference {confirmedRecord.id}
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[14px] border-t border-white/10 pt-6">
            <div>
              <dt className="text-white/50 text-[12px] uppercase tracking-[0.08em]">
                Barber
              </dt>
              <dd className="text-white mt-1">{confirmedRecord.barberLabel}</dd>
            </div>
            <div>
              <dt className="text-white/50 text-[12px] uppercase tracking-[0.08em]">
                Service
              </dt>
              <dd className="text-white mt-1 tabular-nums">
                {confirmedRecord.serviceName} (${confirmedRecord.price})
              </dd>
            </div>
            <div>
              <dt className="text-white/50 text-[12px] uppercase tracking-[0.08em]">
                Date &amp; Time
              </dt>
              <dd className="text-white mt-1 tabular-nums">
                {confirmedRecord.date} at {confirmedRecord.timeSlot}
              </dd>
            </div>
            <div>
              <dt className="text-white/50 text-[12px] uppercase tracking-[0.08em]">
                Client
              </dt>
              <dd className="text-white mt-1">{confirmedRecord.clientName}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onViewAppointments}
              className="bg-white text-black px-7 py-3.5 text-[13px] tracking-[0.08em] uppercase hover:bg-white/90 transition-colors cursor-pointer whitespace-nowrap"
            >
              View My Appointments
            </button>
            <button
              type="button"
              onClick={onBack}
              className="border border-white/25 text-white px-7 py-3.5 text-[13px] tracking-[0.08em] uppercase hover:border-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Back to Home
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left Form Steps */}
          <div className="lg:col-span-8 space-y-8">
            <fieldset className="space-y-3">
              <legend className="text-[12px] tracking-[0.1em] uppercase text-white/60">
                1. Select Service
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BARBER_SERVICES.map((service) => {
                  const selected = service.id === serviceId;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setServiceId(service.id)}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        selected
                          ? 'border-white bg-white/[0.08]'
                          : 'border-white/15 hover:border-white/40 bg-black'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[14.5px] font-medium text-white">
                          {service.name}
                        </span>
                        <span className="text-[14px] text-white tabular-nums shrink-0">
                          ${service.price}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[12.5px] text-white/55 tabular-nums leading-relaxed">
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
                      className={`py-3 px-2 text-center border transition-colors cursor-pointer ${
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

            <fieldset className="space-y-3">
              <legend className="flex items-center gap-1.5 text-[12px] tracking-[0.1em] uppercase text-white/60">
                <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                3. Select Time
              </legend>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {AVAILABLE_TIME_SLOTS.map((slot) => {
                  const selected = slot === timeSlot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`py-3 px-3 text-[13px] border transition-colors cursor-pointer tabular-nums whitespace-nowrap ${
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

            <fieldset className="space-y-3">
              <legend className="text-[12px] tracking-[0.1em] uppercase text-white/60">
                4. Your Information
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    placeholder="e.g. Natural mid taper, keep length on top"
                    className="w-full h-11 bg-black border border-white/25 focus:border-white px-3.5 text-[14px] text-white placeholder:text-white/35"
                  />
                </div>
              </div>
            </fieldset>
          </div>

          {/* Right Summary Sidebar */}
          <aside className="lg:col-span-4 border border-white/15 bg-neutral-950 p-6 sm:p-7 space-y-6">
            <div>
              <p className="text-[11px] tracking-[0.14em] uppercase text-white/50">
                Booking Summary
              </p>
              <h2 className="mt-2 font-heading text-[20px] text-white">
                {selectedService.name}
              </h2>
            </div>

            <dl className="space-y-3 text-[13.5px] border-y border-white/10 py-5">
              <div className="flex justify-between gap-4">
                <dt className="text-white/55">Barber</dt>
                <dd className="text-white text-right">{barber.name}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-white/55">Date</dt>
                <dd className="text-white tabular-nums text-right">{date}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-white/55">Time</dt>
                <dd className="text-white tabular-nums text-right">{timeSlot}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-white/55">Duration</dt>
                <dd className="text-white tabular-nums text-right">
                  {selectedService.durationMinutes} min
                </dd>
              </div>
              <div className="flex justify-between gap-4 pt-2 border-t border-white/10">
                <dt className="text-white/75 font-medium">Total</dt>
                <dd className="text-white font-medium tabular-nums">
                  ${selectedService.price}.00
                </dd>
              </div>
            </dl>

            <div className="space-y-3">
              <button
                type="submit"
                className="w-full bg-white text-black py-3.5 px-6 text-[13px] font-medium tracking-[0.08em] uppercase hover:bg-white/90 transition-colors cursor-pointer"
              >
                Confirm Appointment
              </button>

              <a
                href={barber.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 border border-white/25 py-3 px-4 text-[12.5px] tracking-[0.06em] text-white/80 hover:text-white hover:border-white transition-colors"
              >
                Open {barber.platform}
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
            </div>

            <p className="text-[12px] text-white/45 text-center">
              Pay in shop at {SHOP_INFO.brand} · 5969 El Cajon Blvd
            </p>
          </aside>
        </form>
      )}

      {/* Barber's Featured Instagram Work (when available) */}
      {(() => {
        const barberPosts = INSTAGRAM_SHOWCASE.filter(
          (item) => item.barberId === barber.id,
        );
        if (barberPosts.length === 0) return null;
        return (
          <div className="mt-16 pt-12 border-t border-white/10">
            <p className="text-[11px] tracking-[0.14em] uppercase text-white/50">
              Recent Work · {barber.handle}
            </p>
            <h2 className="mt-2 font-heading text-[24px] font-normal tracking-[0.04em] text-white mb-6">
              Cuts by {barber.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {barberPosts.map((post) => (
                <div
                  key={post.id}
                  className="border border-white/15 bg-white h-[560px] overflow-hidden"
                >
                  <iframe
                    src={post.embedUrl}
                    title={`${barber.name} (${barber.handle}) Instagram ${post.type}`}
                    loading="lazy"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              ))}
            </div>
          </div>
        );
      })()}
    </section>
  );
}
