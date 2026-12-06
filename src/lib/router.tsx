import { type AnchorHTMLAttributes, type MouseEvent, useSyncExternalStore } from 'react';

/** A tiny client-side router: real URLs (/barbers, /visit…), no page reload. */
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener('popstate', cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('popstate', cb);
  };
}

export function normalizePath(raw: string) {
  let p = raw;
  try {
    p = decodeURIComponent(raw);
  } catch {
    // keep the raw path
  }
  return (p.replace(/\/+$/, '') || '/').toLowerCase();
}

export function usePath() {
  return useSyncExternalStore(subscribe, () => normalizePath(window.location.pathname));
}

export function navigate(to: string) {
  if (normalizePath(to) === normalizePath(window.location.pathname)) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.history.pushState(null, '', to);
  listeners.forEach((l) => l());
}

export function Link({
  to,
  onClick,
  ...props
}: { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  function handle(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  }
  return <a href={to} onClick={handle} {...props} />;
}
