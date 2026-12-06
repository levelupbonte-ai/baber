import { SHOP_INFO } from '../data/barbers';

export function AnnouncementBar() {
  return (
    <div
      role="region"
      aria-label="Announcement"
      className="w-full bg-black border-b border-white/[0.08] px-4 py-2.5 text-center"
    >
      <p className="mx-auto max-w-[1400px] text-[11px] sm:text-[12px] leading-[1.6] tracking-[0.08em] text-white/85 font-normal">
        {SHOP_INFO.announcement}
      </p>
    </div>
  );
}
