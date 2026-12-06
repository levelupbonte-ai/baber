import { useState } from 'react';
import { Check, Minus, Plus, Trash2 } from 'lucide-react';
import { calculateCartTotals, type CartItem } from '../utils/bookingLogic';
import type { AppView } from './Header';

interface CartViewProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onNavigate: (view: AppView) => void;
}

export function CartView({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigate,
}: CartViewProps) {
  const [checkedOutOrderId, setCheckedOutOrderId] = useState<string | null>(null);
  const { subtotal, formattedSubtotal } = calculateCartTotals(items);

  if (checkedOutOrderId) {
    return (
      <section className="mx-auto max-w-[780px] px-6 py-24 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-white text-black mb-6">
          <Check className="w-6 h-6" strokeWidth={2} />
        </div>
        <h1 className="font-heading text-[32px] sm:text-[38px] font-normal tracking-[0.04em] text-white">
          Order Confirmed
        </h1>
        <p className="mt-3 text-[15px] text-white/70 tabular-nums">
          Order #{checkedOutOrderId} is ready for pickup at 5969 El Cajon Blvd, San Diego, CA 92115.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => {
              setCheckedOutOrderId(null);
              onNavigate('home');
            }}
            className="bg-white text-black px-8 py-3.5 text-[14px] tracking-[0.08em] hover:bg-white/90 transition-colors cursor-pointer"
          >
            Back to ESSNTL BARBERS
          </button>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-[780px] px-6 py-24 sm:py-32 text-center">
        <h1 className="font-heading text-[32px] sm:text-[40px] font-normal tracking-[0.03em] text-white">
          Your cart is empty
        </h1>

        <div className="mt-7">
          <button
            type="button"
            onClick={() => onNavigate('collection')}
            className="inline-flex items-center justify-center bg-white text-black px-8 py-3.5 text-[15px] tracking-[0.06em] hover:bg-white/90 transition-colors cursor-pointer"
          >
            Continue shopping
          </button>
        </div>

        <div className="mt-14">
          <h2 className="font-heading text-[22px] font-normal tracking-[0.03em] text-white">
            Have an account?
          </h2>
          <p className="mt-2.5 text-[15px] text-white/75">
            <button
              type="button"
              onClick={() => onNavigate('account')}
              className="text-white underline underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer"
            >
              Log in
            </button>{' '}
            to check out faster.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1140px] px-6 sm:px-10 py-14 sm:py-20">
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-6">
        <h1 className="font-heading text-[32px] sm:text-[38px] font-normal tracking-[0.03em] text-white">
          Your cart
        </h1>
        <button
          type="button"
          onClick={() => onNavigate('collection')}
          className="text-[14px] text-white/75 underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
        >
          Continue shopping
        </button>
      </div>

      <div className="divide-y divide-white/10">
        {items.map((item) => (
          <div
            key={item.id}
            className="py-6 grid grid-cols-1 sm:grid-cols-[96px_1fr_auto_auto] items-center gap-5"
          >
            <div className="w-24 h-24 bg-neutral-950 overflow-hidden border border-white/10">
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h2 className="text-[16px] text-white font-normal">
                {item.title}
              </h2>
              <p className="mt-1 text-[13px] text-white/55">{item.subtitle}</p>
              <p className="mt-1 text-[14px] text-white/75 tabular-nums">
                ${item.price.toFixed(2)}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-white/25">
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, -1)}
                  aria-label={`Decrease quantity for ${item.title}`}
                  className="w-10 h-10 inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-[14px] text-white tabular-nums">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, 1)}
                  aria-label={`Increase quantity for ${item.title}`}
                  className="w-10 h-10 inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onRemoveItem(item.id)}
                aria-label={`Remove ${item.title}`}
                className="w-10 h-10 inline-flex items-center justify-center text-white/55 hover:text-white transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="text-right text-[15px] text-white tabular-nums sm:min-w-[96px]">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t border-white/10 pt-8 flex flex-col items-end gap-4">
        <div className="flex items-baseline gap-6">
          <span className="text-[14px] tracking-[0.06em] uppercase text-white/65">
            Estimated total
          </span>
          <span className="text-[20px] text-white font-normal tabular-nums">
            {formattedSubtotal}
          </span>
        </div>
        <p className="text-[12.5px] text-white/50">
          Taxes and in-shop pickup calculated at checkout.
        </p>
        <button
          type="button"
          onClick={() => {
            if (subtotal <= 0) return;
            const orderRef = `ESS-${Math.floor(10000 + Math.random() * 90000)}`;
            onClearCart();
            setCheckedOutOrderId(orderRef);
          }}
          className="w-full sm:w-[320px] bg-white text-black py-3.5 px-8 text-[14.5px] tracking-[0.08em] hover:bg-white/90 transition-colors cursor-pointer"
        >
          Check out
        </button>
      </div>
    </section>
  );
}
