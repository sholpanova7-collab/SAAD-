import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Check, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { ASEM_PROFILE, KAZAKHSTAN_CITIES, SAAD_PRODUCTS } from '../data/catalog';
import type { SiteCopy } from '../data/i18n';
import type { CartItem, Language, LoyaltyTransaction, OrderRecord, UserProfile } from '../types';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  copy: SiteCopy['cartDrawer'];
  cart: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onClearCart: () => void;
  user: UserProfile | null;
  authToken: string | null;
  cashbackRate: number;
  onOrderCompleted: (payload: {
    order: OrderRecord;
    user: UserProfile | null;
    orders: OrderRecord[];
    loyaltyTransactions: LoyaltyTransaction[];
  }) => void;
  onGoToCabinet: () => void;
}

export function CartDrawer({
  open,
  onClose,
  lang,
  copy,
  cart,
  onUpdateQty,
  onClearCart,
  user,
  authToken,
  cashbackRate,
  onOrderCompleted,
  onGoToCabinet,
}: CartDrawerProps) {
  const [useLoyalty, setUseLoyalty] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(KAZAKHSTAN_CITIES[0]);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'kaspi' | 'card' | 'cod'>('kaspi');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (user) {
      if (!customerName) setCustomerName(user.name);
      if (!phone) setPhone(user.phone);
      if (user.city) setCity(user.city);
    }
  }, [user, customerName, phone]);

  if (!open) return null;

  const detailedItems = cart
    .map((item) => {
      const product = SAAD_PRODUCTS.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = detailedItems.reduce(
    (sum, entry) => sum + entry.product.priceKzt * entry.quantity,
    0
  );
  const maxRedeemable = user ? Math.min(user.loyaltyPoints, Math.floor(subtotal * 0.3)) : 0;
  const pointsToRedeem = useLoyalty ? maxRedeemable : 0;
  const total = Math.max(0, subtotal - pointsToRedeem);
  const estimatedCashback = user ? Math.round(total * cashbackRate) : 0;

  const handleCheckout = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
      }
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          items: cart,
          customerName,
          phone,
          city,
          address,
          paymentMethod,
          pointsToRedeem,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not place order');
      } else {
        setConfirmedOrder(data.order);
        onOrderCompleted(data);
        onClearCart();
        setUseLoyalty(false);
      }
    } catch {
      setErrorMsg('Network error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    setErrorMsg(null);
    onClose();
  };

  const buildOrderWhatsappUrl = (order: OrderRecord) => {
    const lines = order.items.map(
      (i) => `• ${lang === 'kk' ? i.nameKk : i.nameRu} ×${i.quantity} (${i.priceKzt.toLocaleString('ru-RU')} ₸)`
    );
    const text =
      lang === 'kk'
        ? `Сәлеметсіз бе, Асем! Жаңа тапсырыс ${order.id}:\n${lines.join('\n')}\nЖеткізу: ${order.city}, ${order.address}\nСомасы: ${order.totalKzt.toLocaleString('ru-RU')} ₸`
        : `Здравствуйте, Асем! Новый заказ ${order.id}:\n${lines.join('\n')}\nДоставка: ${order.city}, ${order.address}\nИтого: ${order.totalKzt.toLocaleString('ru-RU')} ₸`;
    return `https://wa.me/${ASEM_PROFILE.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#132222]/55 backdrop-blur-xs"
        onClick={handleClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={copy.title}
        className="relative z-10 w-full max-w-lg bg-[#F8F9F7] h-full flex flex-col border-l border-[#2E4747]/15 shadow-2xl"
      >
        <div className="px-6 py-5 bg-white border-b border-[#2E4747]/10 flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-[#182424]">{copy.title}</h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart"
            className="w-10 h-10 rounded-lg border border-[#2E4747]/15 flex items-center justify-center text-[#1E3232] hover:bg-[#EFF2EF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmedOrder ? (
            <div className="p-6 rounded-2xl bg-white border border-[#0F6B4C]/25 space-y-5">
              <div className="w-11 h-11 rounded-full bg-[#0F6B4C]/12 flex items-center justify-center text-[#0F6B4C]">
                <Check className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <p className="font-mono text-xs font-semibold text-[#0F6B4C]">
                  {confirmedOrder.id}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#182424]">
                  {copy.orderSuccessTitle}
                </h3>
                <p className="text-sm text-[#2E4747]/80">{copy.orderSuccessSub}</p>
              </div>

              <div className="pt-4 border-t border-[#2E4747]/10 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#2E4747]/75">{copy.total}:</span>
                  <span className="font-semibold text-[#182424] tabular-nums">
                    {confirmedOrder.totalKzt.toLocaleString('ru-RU')} ₸
                  </span>
                </div>
                {confirmedOrder.pointsEarned > 0 && (
                  <div className="flex justify-between text-[#0F6B4C]">
                    <span>{copy.pointsToEarn}:</span>
                    <span className="font-semibold tabular-nums">
                      +{confirmedOrder.pointsEarned.toLocaleString('ru-RU')} ₸
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-2.5 pt-2">
                <a
                  href={buildOrderWhatsappUrl(confirmedOrder)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-lg bg-[#0F6B4C] text-white text-sm font-semibold hover:bg-[#0B533B] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.sendToWhatsapp}</span>
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full px-5 py-3 rounded-lg border border-[#2E4747]/20 bg-white text-sm font-medium text-[#1E3232] hover:bg-[#EFF2EF] transition-colors cursor-pointer"
                >
                  {copy.continueShopping}
                </button>
              </div>
            </div>
          ) : detailedItems.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[#182424]">
                {copy.emptyTitle}
              </h3>
              <p className="text-sm text-[#2E4747]/75 max-w-xs mx-auto">{copy.emptySubtitle}</p>
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-3 rounded-lg bg-[#1E3232] text-white text-sm font-semibold hover:bg-[#0F6B4C] transition-colors cursor-pointer"
              >
                {copy.browseBtn}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Items */}
              <div className="bg-white rounded-xl border border-[#2E4747]/12 divide-y divide-[#2E4747]/10">
                {detailedItems.map(({ product, quantity }) => (
                  <div key={product.id} className="p-4 flex items-center gap-4">
                    <img
                      src={product.image}
                      alt={product.name[lang]}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-lg object-cover bg-[#EFF2EF] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#182424] truncate">
                        {product.name[lang]}
                      </p>
                      <p className="text-xs text-[#2E4747]/70 tabular-nums mt-0.5">
                        {product.priceKzt.toLocaleString('ru-RU')} ₸
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        aria-label="Remove one"
                        className="w-8 h-8 rounded-md border border-[#2E4747]/15 flex items-center justify-center hover:bg-[#EFF2EF] cursor-pointer"
                      >
                        {quantity === 1 ? (
                          <Trash2 className="w-3.5 h-3.5 text-[#2E4747]" />
                        ) : (
                          <Minus className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <span className="w-6 text-center text-sm font-semibold tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        aria-label="Add one"
                        className="w-8 h-8 rounded-md border border-[#2E4747]/15 flex items-center justify-center hover:bg-[#EFF2EF] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Loyalty Redemption Box */}
              {user ? (
                <div className="p-4 rounded-xl bg-white border border-[#2E4747]/12 space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#182424]">
                        {copy.useLoyaltyLabel}
                      </p>
                      <p className="text-xs text-[#2E4747]/70 tabular-nums">
                        {copy.availablePoints}: {user.loyaltyPoints.toLocaleString('ru-RU')} ₸ ·{' '}
                        {copy.maxRedeemNote}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={useLoyalty}
                      disabled={maxRedeemable <= 0}
                      onChange={(e) => setUseLoyalty(e.target.checked)}
                      aria-label={copy.useLoyaltyLabel}
                      className="w-5 h-5 accent-[#0F6B4C] cursor-pointer"
                    />
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-[#EFF2EF] border border-[#2E4747]/12 flex items-center justify-between gap-3">
                  <p className="text-xs text-[#2E4747]/85">{copy.guestNote}</p>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      onGoToCabinet();
                    }}
                    className="text-xs font-semibold text-[#0F6B4C] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    +500 ₸ →
                  </button>
                </div>
              )}

              {/* Totals Summary */}
              <div className="p-4 rounded-xl bg-white border border-[#2E4747]/12 space-y-2 text-sm">
                <div className="flex justify-between text-[#2E4747]/80">
                  <span>{copy.subtotal}</span>
                  <span className="tabular-nums">{subtotal.toLocaleString('ru-RU')} ₸</span>
                </div>
                {pointsToRedeem > 0 && (
                  <div className="flex justify-between text-[#0F6B4C]">
                    <span>{copy.discount}</span>
                    <span className="tabular-nums">
                      -{pointsToRedeem.toLocaleString('ru-RU')} ₸
                    </span>
                  </div>
                )}
                <div className="pt-2 border-t border-[#2E4747]/10 flex justify-between font-semibold text-base text-[#182424]">
                  <span>{copy.total}</span>
                  <span className="tabular-nums">{total.toLocaleString('ru-RU')} ₸</span>
                </div>
                {user && (
                  <div className="flex justify-between text-xs text-[#0F6B4C]">
                    <span>{copy.pointsToEarn}</span>
                    <span className="font-semibold tabular-nums">
                      +{estimatedCashback.toLocaleString('ru-RU')} ₸
                    </span>
                  </div>
                )}
              </div>

              {/* Delivery Form */}
              <form onSubmit={handleCheckout} className="space-y-4">
                <h3 className="text-sm font-semibold text-[#182424]">{copy.checkoutTitle}</h3>

                {errorMsg && (
                  <p className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                    {errorMsg}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="chk-name" className="block text-xs font-medium text-[#2E4747]">
                      {copy.nameLabel}
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#2E4747]/20 text-sm focus:outline-none focus:border-[#0F6B4C]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="chk-phone" className="block text-xs font-medium text-[#2E4747]">
                      {copy.phoneLabel}
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#2E4747]/20 text-sm focus:outline-none focus:border-[#0F6B4C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="chk-city" className="block text-xs font-medium text-[#2E4747]">
                      {copy.cityLabel}
                    </label>
                    <select
                      id="chk-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#2E4747]/20 text-sm focus:outline-none focus:border-[#0F6B4C]"
                    >
                      {KAZAKHSTAN_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="chk-payment"
                      className="block text-xs font-medium text-[#2E4747]"
                    >
                      {copy.paymentLabel}
                    </label>
                    <select
                      id="chk-payment"
                      value={paymentMethod}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value as 'kaspi' | 'card' | 'cod')
                      }
                      className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#2E4747]/20 text-sm focus:outline-none focus:border-[#0F6B4C]"
                    >
                      <option value="kaspi">{copy.paymentKaspi}</option>
                      <option value="card">{copy.paymentCard}</option>
                      <option value="cod">{copy.paymentCod}</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="chk-address" className="block text-xs font-medium text-[#2E4747]">
                    {copy.addressLabel}
                  </label>
                  <input
                    id="chk-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#2E4747]/20 text-sm focus:outline-none focus:border-[#0F6B4C]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-5 rounded-lg bg-[#0F6B4C] text-white text-sm font-semibold hover:bg-[#0B533B] disabled:opacity-60 transition-colors cursor-pointer min-h-[44px]"
                >
                  {copy.placeOrderBtn} · {total.toLocaleString('ru-RU')} ₸
                </button>
              </form>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
