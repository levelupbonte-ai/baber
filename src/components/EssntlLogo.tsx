interface EssntlLogoProps {
  compact?: boolean;
}

export function EssntlLogo({ compact = false }: EssntlLogoProps) {
  return (
    <span
      className={`essntl-logo-backdrop inline-flex flex-col items-center justify-center select-none ${
        compact ? 'px-5 py-1.5' : 'px-8 py-2.5'
      }`}
    >
      <span
        className={`font-wordmark font-bold uppercase text-white essntl-wordmark-glow leading-[0.86] tracking-[0.04em] ${
          compact ? 'text-[34px] sm:text-[38px]' : 'text-[40px] sm:text-[48px]'
        }`}
      >
        ESSNTL
      </span>
      <span
        className={`font-heading font-normal uppercase text-white/85 leading-none mt-1.5 ${
          compact
            ? 'text-[9px] tracking-[0.42em] pl-[0.42em]'
            : 'text-[10px] sm:text-[11px] tracking-[0.44em] pl-[0.44em]'
        }`}
      >
        BARBERS
      </span>
    </span>
  );
}
