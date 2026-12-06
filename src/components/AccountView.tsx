import { useState, type FormEvent } from 'react';
import { Calendar, LogOut } from 'lucide-react';
import {
  validateLoginForm,
  type BookingRecord,
} from '../utils/bookingLogic';
import type { AppView } from './Header';

interface AccountViewProps {
  userEmail: string | null;
  appointments: BookingRecord[];
  onLogin: (email: string) => void;
  onLogout: () => void;
  onCancelAppointment: (id: string) => void;
  onNavigate: (view: AppView) => void;
}

export function AccountView({
  userEmail,
  appointments,
  onLogin,
  onLogout,
  onCancelAppointment,
  onNavigate,
}: AccountViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateLoginForm(email, password);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    onLogin(email.trim());
    setEmail('');
    setPassword('');
  };

  return (
    <section className="mx-auto max-w-[960px] px-6 sm:px-10 py-16 sm:py-24">
      {!userEmail ? (
        <div className="mx-auto max-w-[440px]">
          <h1 className="font-heading text-[34px] sm:text-[40px] font-normal tracking-[0.03em] text-white text-center">
            Login
          </h1>
          <p className="mt-2.5 text-center text-[14px] text-white/60">
            Sign in to manage your ESSNTL Barbers appointments and studio orders.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-5">
            <div>
              <label
                htmlFor="account-email"
                className="block text-[12.5px] text-white/65 mb-2"
              >
                Email
              </label>
              <input
                id="account-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-12 bg-black border border-white/30 focus:border-white px-4 text-[15px] text-white placeholder:text-white/35"
              />
              {errors.email && (
                <p className="mt-1.5 text-[12.5px] text-red-400">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="account-password"
                className="block text-[12.5px] text-white/65 mb-2"
              >
                Password
              </label>
              <input
                id="account-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full h-12 bg-black border border-white/30 focus:border-white px-4 text-[15px] text-white placeholder:text-white/35"
              />
              {errors.password && (
                <p className="mt-1.5 text-[12.5px] text-red-400">
                  {errors.password}
                </p>
              )}
            </div>

            <div className="pt-3 text-center">
              <button
                type="submit"
                className="w-full sm:w-auto min-w-[180px] bg-white text-black py-3.5 px-8 text-[14.5px] tracking-[0.08em] hover:bg-white/90 transition-colors cursor-pointer"
              >
                Sign in
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 mb-10">
          <div>
            <h1 className="font-heading text-[32px] sm:text-[38px] font-normal tracking-[0.03em] text-white">
              Account
            </h1>
            <p className="mt-1 text-[14px] text-white/65">{userEmail}</p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 text-[13px] tracking-[0.06em] text-white/80 hover:border-white hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.5} />
            Log out
          </button>
        </div>
      )}

      {/* Appointments List (always accessible below login or inside account) */}
      <div className="mt-14 border-t border-white/10 pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
          <h2 className="font-heading text-[22px] font-normal tracking-[0.04em] text-white">
            Your Appointments
          </h2>
          <span className="text-[13px] text-white/55 tabular-nums">
            {appointments.length}{' '}
            {appointments.length === 1 ? 'booking' : 'bookings'}
          </span>
        </div>

        {appointments.length === 0 ? (
          <div className="border border-white/10 p-8 text-center">
            <Calendar
              className="w-6 h-6 text-white/45 mx-auto mb-3"
              strokeWidth={1.5}
            />
            <p className="text-[15px] text-white/80">
              No appointments booked yet.
            </p>
            <p className="mt-1 text-[13.5px] text-white/55">
              Select any of our 13 barbers from the top navigation to reserve a chair.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="mt-6 bg-white text-black px-7 py-3 text-[13.5px] tracking-[0.08em] hover:bg-white/90 transition-colors cursor-pointer"
            >
              Browse Barbers
            </button>
          </div>
        ) : (
          <ul className="space-y-4 list-none m-0 p-0">
            {appointments.map((booking) => (
              <li
                key={booking.id}
                className="border border-white/15 bg-neutral-950 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-white/55 tabular-nums">
                    <span>Ref {booking.id}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        booking.status === 'Confirmed'
                          ? 'text-white'
                          : 'text-white/45 line-through'
                      }
                    >
                      {booking.status}
                    </span>
                  </div>
                  <h3 className="text-[16px] text-white font-normal tracking-[0.03em]">
                    {booking.barberLabel} — {booking.serviceName}
                  </h3>
                  <p className="text-[13.5px] text-white/65 tabular-nums">
                    {booking.date} at {booking.timeSlot} · ${booking.price} ·{' '}
                    {booking.clientName}
                  </p>
                </div>

                {booking.status === 'Confirmed' && (
                  <button
                    type="button"
                    onClick={() => onCancelAppointment(booking.id)}
                    className="self-start sm:self-center border border-white/25 px-4 py-2 text-[12.5px] tracking-[0.06em] text-white/75 hover:border-white hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Cancel booking
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
