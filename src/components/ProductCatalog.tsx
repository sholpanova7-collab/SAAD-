import { useState } from 'react';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { SAAD_PRODUCTS } from '../data/catalog';
import type { SiteCopy } from '../data/i18n';
import type { CartItem, Language, ProductCategory } from '../types';

interface ProductCatalogProps {
  lang: Language;
  copy: SiteCopy['catalogSection'];
  cart: CartItem[];
  cashbackRate: number;
  onAddToCart: (productId: string) => void;
  onUpdateQty: (productId: string, delta: number) => void;
}

type FilterKey = 'all' | ProductCategory;

export function ProductCatalog({
  lang,
  copy,
  cart,
  cashbackRate,
  onAddToCart,
  onUpdateQty,
}: ProductCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filterKeys: { key: FilterKey; label: string }[] = [
    { key: 'all', label: copy.filters.all },
    { key: 'skincare', label: copy.filters.skincare },
    { key: 'hair', label: copy.filters.hair },
    { key: 'health', label: copy.filters.health },
    { key: 'tea', label: copy.filters.tea },
    { key: 'home', label: copy.filters.home },
    { key: 'aime', label: copy.filters.aime },
  ];

  const filteredProducts =
    activeFilter === 'all'
      ? SAAD_PRODUCTS
      : SAAD_PRODUCTS.filter((p) => p.category === activeFilter);

  const getCartQty = (productId: string) =>
    cart.find((item) => item.productId === productId)?.quantity ?? 0;

  return (
    <section id="catalog" className="py-16 sm:py-20 border-b border-[#2E4747]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2E4747]/10">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0F6B4C]">{copy.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#182424] text-balance">
              {copy.title}
            </h2>
            <p className="text-sm sm:text-base text-[#2E4747]/80">{copy.subtitle}</p>
          </div>

          {/* Interactive category filter segmented bar */}
          <div
            role="tablist"
            aria-label={copy.title}
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFF2EF] rounded-xl border border-[#2E4747]/10"
          >
            {filterKeys.map((tab) => {
              const active = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1E3232] text-white'
                      : 'text-[#2E4747]/80 hover:text-[#182424] hover:bg-white/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Product Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product) => {
            const qty = getCartQty(product.id);
            const bonusPoints = Math.round(product.priceKzt * cashbackRate);
            const isExpanded = expandedId === product.id;

            return (
              <article
                key={product.id}
                className="group flex flex-col bg-white rounded-2xl border border-[#2E4747]/10 overflow-hidden hover:border-[#0F6B4C]/40 transition-all duration-200"
              >
                <div className="relative aspect-[4/3] bg-[#EFF2EF] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-[#2E4747]/65 font-medium">
                      <span>{product.categoryLabel[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.volume[lang]}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-[#182424] leading-snug">
                      {product.name[lang]}
                    </h3>

                    <p className="text-sm text-[#2E4747]/80 leading-relaxed">
                      {product.description[lang]}
                    </p>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : product.id)}
                        className="text-xs font-medium text-[#0F6B4C] hover:underline cursor-pointer"
                      >
                        {copy.detailsBtn} {isExpanded ? '−' : '+'}
                      </button>
                      {isExpanded && (
                        <ul className="mt-2 space-y-1 text-xs text-[#2E4747]/85 border-t border-[#2E4747]/10 pt-2">
                          {product.highlights[lang].map((point) => (
                            <li key={point} className="flex items-center gap-2">
                              <span className="text-[#0F6B4C]" aria-hidden="true">•</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#2E4747]/10 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold text-[#182424] tabular-nums">
                        {product.priceKzt.toLocaleString('ru-RU')} ₸
                      </p>
                      <p className="text-xs text-[#0F6B4C] font-medium tabular-nums">
                        {copy.bonusEarnPrefix} +{bonusPoints.toLocaleString('ru-RU')} {copy.bonusUnit}
                      </p>
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAddToCart(product.id)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E3232] text-white text-xs sm:text-sm font-medium hover:bg-[#0F6B4C] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                      >
                        <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{copy.addToCart}</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-1 rounded-lg border border-[#0F6B4C]/30 bg-[#EFF2EF] p-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white text-[#1E3232] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-sm font-semibold text-[#1E3232] tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white text-[#1E3232] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
