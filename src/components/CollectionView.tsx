import { useState } from 'react';
import { SHOP_PRODUCTS, type ShopProduct } from '../data/barbers';
import {
  filterAndSortProducts,
  type ProductSortOption,
} from '../utils/bookingLogic';

interface CollectionViewProps {
  onAddToCart: (product: ShopProduct) => void;
  onOpenCart: () => void;
}

const CATEGORIES: Array<'All' | ShopProduct['category']> = [
  'All',
  'Gift Cards',
  'Grooming',
  'Apparel',
];

export function CollectionView({
  onAddToCart,
  onOpenCart,
}: CollectionViewProps) {
  const [category, setCategory] = useState<'All' | ShopProduct['category']>('All');
  const [sortBy, setSortBy] = useState<ProductSortOption>('featured');
  const [lastAddedId, setLastAddedId] = useState<string | null>(null);

  const visibleProducts = filterAndSortProducts(SHOP_PRODUCTS, category, sortBy);

  const handleAdd = (product: ShopProduct) => {
    onAddToCart(product);
    setLastAddedId(product.id);
  };

  return (
    <section className="mx-auto max-w-[1200px] px-6 sm:px-10 py-14 sm:py-20">
      <div className="mb-10">
        <h1 className="font-heading text-[34px] sm:text-[40px] font-normal tracking-[0.03em] text-white">
          Products
        </h1>
        <p className="mt-2 text-[14.5px] text-white/60">
          ESSNTL Barbers studio gift cards, grooming clay, and heavyweight shop apparel.
        </p>
      </div>

      {/* Filter & Sort Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y border-white/10 py-4 mb-10">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter products by category">
          {CATEGORIES.map((item) => {
            const active = item === category;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`px-3.5 py-2 text-[13px] tracking-[0.04em] transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-white text-black font-medium'
                    : 'text-white/70 hover:text-white border border-white/15'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 text-[13px] text-white/70">
          <div className="flex items-center gap-2">
            <label htmlFor="collection-sort" className="whitespace-nowrap">
              Sort by:
            </label>
            <select
              id="collection-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as ProductSortOption)}
              className="bg-black border border-white/25 px-3 py-2 text-[13px] text-white cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
              <option value="title-asc">Alphabetically, A-Z</option>
            </select>
          </div>
          <span className="tabular-nums text-white/55 whitespace-nowrap">
            {visibleProducts.length}{' '}
            {visibleProducts.length === 1 ? 'product' : 'products'}
          </span>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {visibleProducts.map((product) => {
          const justAdded = lastAddedId === product.id;
          return (
            <article
              key={product.id}
              className="flex flex-col border border-white/10 bg-black"
            >
              <div className="aspect-square w-full bg-neutral-950 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-[12px] text-white/50 tracking-[0.04em]">
                    {product.category}
                  </p>
                  <h2 className="mt-1.5 font-heading text-[18px] font-normal text-white leading-snug">
                    {product.title}
                  </h2>
                  <p className="mt-2 text-[13.5px] text-white/60 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="text-[16px] text-white tabular-nums">
                    ${product.price.toFixed(2)} USD
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className="flex-1 bg-white text-black py-3 px-4 text-[13.5px] tracking-[0.06em] hover:bg-white/90 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {justAdded ? 'Added to cart' : 'Add to cart'}
                    </button>
                    {justAdded && (
                      <button
                        type="button"
                        onClick={onOpenCart}
                        className="border border-white/30 text-white py-3 px-4 text-[13px] tracking-[0.05em] hover:border-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        View cart
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
