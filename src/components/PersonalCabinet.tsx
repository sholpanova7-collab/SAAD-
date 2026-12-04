import { useState } from 'react';
import type { FormEvent } from 'react';
import { Award, Check, Copy, LogOut, MessageCircle, Package, Users } from 'lucide-react';
import { ASEM_PROFILE, KAZAKHSTAN_CITIES, LOYALTY_TIERS } from '../data/catalog';
import type { SiteCopy } from '../data/i18n';
import type { Language, LoyaltyTransaction, OrderRecord, UserProfile } from '../types';

interface PersonalCabinetProps {
  lang: Language;
  copy: SiteCopy['cabinet'];
  user: UserProfile | null;
  orders: OrderRecord[];
  transactions: LoyaltyTransaction[];
  onAuthSuccess: (payload: {
    token: string;
    user: UserProfile;
    orders: OrderRecord[];
    loyaltyTransactions: LoyaltyTransaction[];
  }) => void;
  onProfileUpdate: (payload: {
    user: UserProfile;
    orders?: OrderRecord[];
    loyaltyTransactions?: LoyaltyTransaction[];
  }) => void;
  onLogout: () => void;
  authToken: string | null;
}

export function PersonalCabinet({
  lang,
  copy,
  user,
  orders,
  transactions,
  onAuthSuccess,
  onProfileUpdate,
  onLogout,
  authToken,
}: PersonalCabinetProps) {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [identifier, setIdentifier] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState(KAZAKHSTAN_CITIES[0]);
  const [referredBy, setReferredBy] = useState('SAAD-ASEM');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'orders' | 'history' | 'partner'>('orders');
  const [copied, setCopied] = useState(false);
  const [upgrading, setUpgrading] = useState(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Login failed');
      } else {
        onAuthSuccess(data);
        setPassword('');
      }
    } catch {
      setAuthError('Network error');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, password, city, referredBy }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Registration failed');
      } else {
        onAuthSuccess(data);
        setPassword('');
      }
    } catch {
      setAuthError('Network error');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePartnerUpgrade = async () => {
    if (!authToken) return;
    setUpgrading(true);
    try {
      const res = await fetch('/api/me/partner-upgrade', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
      });
      const data = await res.json();
      if (res.ok && data.user) {
        onProfileUpdate(data);
      }
    } finally {
      setUpgrading(false);
    }
  };

  const currentTierIdx = user ? LOYALTY_TIERS.findIndex((t) => t.id === user.tier) : 0;
  const currentTier = LOYALTY_TIERS[Math.max(0, currentTierIdx)];
  const nextTier = LOYALTY_TIERS[currentTierIdx + 1] ?? null;

  const progressPct = (() => {
    if (!user || !nextTier) return 100;
    const base = currentTier.minSpentKzt;
    const span = Math.max(1, nextTier.minSpentKzt - base);
    return Math.min(100, Math.max(4, Math.round(((user.totalSpentKzt - base) / span) * 100)));
  })();

  const remainingForNext =
    user && nextTier ? Math.max(0, nextTier.minSpentKzt - user.totalSpentKzt) : 0;

  return (
    <section id="cabinet" className="py-16 sm:py-20 bg-[#F8F9F7] border-b border-[#2E4747]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#2E4747]/10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0F6B4C]">
              SAAD Club · Асем
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#182424] text-balance">
              {copy.title}
            </h2>
            <p className="text-sm sm:text-base text-[#2E4747]/80">{copy.subtitle}</p>
          </div>

          {user && (
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#2E4747]/20 bg-white text-xs sm:text-sm font-medium text-[#1E3232] hover:bg-[#EFF2EF] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>{copy.logoutBtn}</span>
            </button>
          )}
        </div>

        {!user ? (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Auth Card */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-white border border-[#2E4747]/12">
              <div
                role="tablist"
                className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EFF2EF] border border-[#2E4747]/10 mb-6"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMode === 'register'}
                  onClick={() => {
                    setAuthMode('register');
                    setAuthError(null);
                  }}
                  className={`py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    authMode === 'register'
                      ? 'bg-[#1E3232] text-white'
                      : 'text-[#2E4747]/80 hover:text-[#182424]'
                  }`}
                >
                  {copy.registerTab}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMode === 'login'}
                  onClick={() => {
                    setAuthMode('login');
                    setAuthError(null);
                  }}
                  className={`py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    authMode === 'login'
                      ? 'bg-[#1E3232] text-white'
                      : 'text-[#2E4747]/80 hover:text-[#182424]'
                  }`}
                >
                  {copy.loginTab}
                </button>
              </div>

              {authError && (
                <p className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                  {authError}
                </p>
              )}

              {authMode === 'register' ? (
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="reg-name" className="block text-xs font-semibold text-[#2E4747]">
                        {copy.nameLabel}
                      </label>
                      <input
                        id="reg-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9F7] border border-[#2E4747]/20 text-sm focus:outline-none focus:border-[#0F6B4C]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="reg-phone" className="block text-xs font-semibold text-[#2E4747]">
                        {copy.phoneLabel}
                      </label>
                      <input
                        id="reg-phone"
                        type="tel"
                        required
                        placeholder="+7 701 000 00 00"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9F7] border border-[#2E4747]/20 text-sm focus:outline-none focus:border-[#0F6B4C]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="reg-email" className="block text-xs font-semibold text-[#2E4747]">
                        {copy.emailLabel}
                      </label>
                      <input
                        id="reg-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9F7] border border-[#2E4747]/20 text-sm focus:outline-none focus:border-[#0F6B4C]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="reg-city" className="block text-xs font-semibold text-[#2E4747]">
                        {copy.cityLabel}
                      </label>
                      <select
                        id="reg-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9F7] border border-[#2E4747]/20 text-sm focus:outline-none focus:border-[#0F6B4C]"
                      >
                        {KAZAKHSTAN_CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="reg-pass" className="block text-xs font-semibold text-[#2E4747]">
                        {copy.passwordLabel}
                      </label>
                      <input
                        id="reg-pass"
                        type="password"
                        required
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9F7] border border-[#2E4747]/20 text-sm focus:outline-none focus:border-[#0F6B4C]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="reg-ref" className="block text-xs font-semibold text-[#2E4747]">
                        {copy.referralLabel}
                      </label>
                      <input
                        id="reg-ref"
                        type="text"
                        placeholder={copy.referralPlaceholder}
                        value={referredBy}
                        onChange={(e) => setReferredBy(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9F7] border border-[#2E4747]/20 text-sm font-mono focus:outline-none focus:border-[#0F6B4C]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-3.5 px-5 rounded-lg bg-[#0F6B4C] text-white text-sm font-semibold hover:bg-[#0B533B] disabled:opacity-60 transition-colors cursor-pointer min-h-[44px]"
                  >
                    {copy.registerBtn}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="login-id" className="block text-xs font-semibold text-[#2E4747]">
                      {copy.emailLabel} / {copy.phoneLabel}
                    </label>
                    <input
                      id="login-id"
                      type="text"
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9F7] border border-[#2E4747]/20 text-sm focus:outline-none focus:border-[#0F6B4C]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="login-pass" className="block text-xs font-semibold text-[#2E4747]">
                      {copy.passwordLabel}
                    </label>
                    <input
                      id="login-pass"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9F7] border border-[#2E4747]/20 text-sm focus:outline-none focus:border-[#0F6B4C]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-3.5 px-5 rounded-lg bg-[#1E3232] text-white text-sm font-semibold hover:bg-[#0F6B4C] disabled:opacity-60 transition-colors cursor-pointer min-h-[44px]"
                  >
                    {copy.loginBtn}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Loyalty Preview Card */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#1E3232] text-white space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#C59B38]">SAAD Loyalty Card</p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold">
                    +500 ₸ {lang === 'kk' ? 'тіркелу сыйлығы' : 'бонус при старте'}
                  </h3>
                </div>
                <img
                  src={ASEM_PROFILE.logo}
                  alt="SAAD"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-white/25 shrink-0"
                />
              </div>

              <div className="divide-y divide-white/10 border-t border-white/10">
                {copy.partnerBenefits.map((benefit) => (
                  <div key={benefit} className="py-3.5 flex items-start gap-3 text-sm text-white/85">
                    <Check className="w-4 h-4 text-[#C59B38] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Signed-in Personal Cabinet Dashboard */
          <div className="mt-10 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Digital Loyalty Membership Card */}
              <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#1E3232] text-white flex flex-col justify-between gap-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#C59B38]">
                      {user.role === 'partner'
                        ? copy.partnerActiveBadge
                        : lang === 'kk'
                          ? currentTier.nameKk
                          : currentTier.nameRu}
                    </p>
                    <h3 className="font-display text-3xl font-semibold">{user.name}</h3>
                    <p className="text-xs text-white/70 tabular-nums">
                      {user.phone} · {user.city}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-white/65">{copy.pointsBalance}</p>
                    <p className="font-display text-4xl font-semibold text-[#C59B38] tabular-nums">
                      {user.loyaltyPoints.toLocaleString('ru-RU')} ₸
                    </p>
                  </div>
                </div>

                {/* KPI row inside loyalty card */}
                <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/15">
                  <div>
                    <p className="text-xs text-white/65">{copy.currentTier}</p>
                    <p className="text-sm sm:text-base font-semibold mt-0.5">
                      {lang === 'kk' ? currentTier.nameKk : currentTier.nameRu}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-white/65">{copy.cashbackRate}</p>
                    <p className="text-sm sm:text-base font-semibold font-mono text-[#C59B38] mt-0.5 tabular-nums">
                      {Math.round(currentTier.cashbackRate * 100)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-white/65">{copy.totalSpent}</p>
                    <p className="text-sm sm:text-base font-semibold mt-0.5 tabular-nums">
                      {user.totalSpentKzt.toLocaleString('ru-RU')} ₸
                    </p>
                  </div>
                </div>

                {/* Progress Bar to Next Loyalty Tier */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-4 text-xs">
                    <span className="text-white/75">
                      {nextTier
                        ? `${copy.nextTierProgress} (${lang === 'kk' ? nextTier.nameKk : nextTier.nameRu})`
                        : copy.maxTierReached}
                    </span>
                    {nextTier && (
                      <span className="font-mono text-[#C59B38] tabular-nums">
                        {remainingForNext.toLocaleString('ru-RU')} ₸
                      </span>
                    )}
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-[#C59B38] rounded-full transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Referral Code & Partner Card */}
              <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white border border-[#2E4747]/12 flex flex-col justify-between gap-6">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#0F6B4C]">{copy.referralCardTitle}</p>
                  <p className="text-sm text-[#2E4747]/80 leading-relaxed">
                    {copy.referralCardDesc}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#F8F9F7] border border-[#2E4747]/15">
                  <span className="font-mono text-lg font-semibold text-[#182424] tracking-wide">
                    {user.referralCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(user.referralCode)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#1E3232] text-white text-xs font-medium hover:bg-[#0F6B4C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copy.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copy.copyCode}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-4 border-t border-[#2E4747]/10 flex items-center justify-between gap-4">
                  <p className="text-xs text-[#2E4747]/75">
                    {lang === 'kk'
                      ? 'Асеммен тікелей байланыс:'
                      : 'Прямая связь с наставником Асем:'}
                  </p>
                  <a
                    href={`https://wa.me/${ASEM_PROFILE.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6B4C] hover:underline whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Cabinet Sub-Tabs: Orders, Loyalty History, Partner Upgrade */}
            <div className="bg-white rounded-2xl border border-[#2E4747]/12 overflow-hidden">
              <div
                role="tablist"
                className="flex flex-wrap items-center gap-2 p-4 border-b border-[#2E4747]/10 bg-[#F8F9F7]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'orders'}
                  onClick={() => setActiveTab('orders')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'orders'
                      ? 'bg-[#1E3232] text-white'
                      : 'text-[#2E4747]/80 hover:bg-white'
                  }`}
                >
                  <Package className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.ordersTab} ({orders.length})</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'history'}
                  onClick={() => setActiveTab('history')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'history'
                      ? 'bg-[#1E3232] text-white'
                      : 'text-[#2E4747]/80 hover:bg-white'
                  }`}
                >
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.historyTab} ({transactions.length})</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'partner'}
                  onClick={() => setActiveTab('partner')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'partner'
                      ? 'bg-[#1E3232] text-white'
                      : 'text-[#2E4747]/80 hover:bg-white'
                  }`}
                >
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.partnerTab}</span>
                </button>
              </div>

              <div className="p-6">
                {activeTab === 'orders' && (
                  orders.length === 0 ? (
                    <p className="text-sm text-[#2E4747]/70 py-6 text-center">{copy.noOrders}</p>
                  ) : (
                    <div className="divide-y divide-[#2E4747]/10">
                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-xs text-[#2E4747]/65 font-mono">
                              <span className="font-semibold text-[#182424]">{order.id}</span>
                              <span aria-hidden="true">·</span>
                              <span>{new Date(order.createdAt).toLocaleDateString('ru-RU')}</span>
                              <span aria-hidden="true">·</span>
                              <span>{order.city}</span>
                            </div>
                            <p className="text-sm font-medium text-[#182424]">
                              {order.items
                                .map((it) => `${lang === 'kk' ? it.nameKk : it.nameRu} ×${it.quantity}`)
                                .join(', ')}
                            </p>
                          </div>
                          <div className="sm:text-right shrink-0 space-y-0.5">
                            <p className="text-base font-semibold text-[#182424] tabular-nums">
                              {order.totalKzt.toLocaleString('ru-RU')} ₸
                            </p>
                            {order.pointsEarned > 0 && (
                              <p className="text-xs font-medium text-[#0F6B4C] tabular-nums">
                                +{order.pointsEarned.toLocaleString('ru-RU')} ₸ бонус
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )
                )}

                {activeTab === 'history' && (
                  transactions.length === 0 ? (
                    <p className="text-sm text-[#2E4747]/70 py-6 text-center">{copy.noHistory}</p>
                  ) : (
                    <div className="divide-y divide-[#2E4747]/10">
                      {transactions.map((tx) => (
                        <div
                          key={tx.id}
                          className="py-3.5 flex items-center justify-between gap-4"
                        >
                          <div className="space-y-0.5">
                            <p className="text-sm font-medium text-[#182424]">
                              {lang === 'kk' ? tx.descriptionKk : tx.descriptionRu}
                            </p>
                            <p className="text-xs text-[#2E4747]/60 tabular-nums">
                              {new Date(tx.createdAt).toLocaleString('ru-RU')}
                            </p>
                          </div>
                          <span
                            className={`font-mono text-sm font-semibold tabular-nums shrink-0 ${
                              tx.points >= 0 ? 'text-[#0F6B4C]' : 'text-[#2E4747]'
                            }`}
                          >
                            {tx.points >= 0 ? `+${tx.points}` : tx.points} ₸
                          </span>
                        </div>
                      ))}
                    </div>
                  )
                )}

                {activeTab === 'partner' && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h4 className="font-display text-2xl font-semibold text-[#182424]">
                        {user.role === 'partner' ? copy.partnerActiveBadge : copy.partnerUpgradeTitle}
                      </h4>
                      <p className="text-sm text-[#2E4747]/80 max-w-2xl leading-relaxed">
                        {copy.partnerUpgradeDesc}
                      </p>
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {copy.partnerBenefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F8F9F7] border border-[#2E4747]/10 text-sm text-[#182424]"
                        >
                          <Check className="w-4 h-4 text-[#0F6B4C] mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    {user.role !== 'partner' ? (
                      <button
                        type="button"
                        onClick={handlePartnerUpgrade}
                        disabled={upgrading}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0F6B4C] text-white text-sm font-semibold hover:bg-[#0B533B] disabled:opacity-60 transition-colors cursor-pointer min-h-[44px]"
                      >
                        <span>{copy.partnerUpgradeBtn} (+300 ₸)</span>
                      </button>
                    ) : (
                      <a
                        href={`https://wa.me/${ASEM_PROFILE.whatsappNumber}?text=${encodeURIComponent(
                          lang === 'kk'
                            ? `Сәлеметсіз бе, Асем! Мен SAAD серіктесімін (${user.name}, промокод: ${user.referralCode}). Команда чатына қосылғым келеді.`
                            : `Здравствуйте, Асем! Я партнёр SAAD (${user.name}, код: ${user.referralCode}). Хочу подключиться к рабочим чатам команды.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0F6B4C] text-white text-sm font-semibold hover:bg-[#0B533B] transition-colors min-h-[44px]"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {lang === 'kk'
                            ? 'Асемнің жұмыс чатына қосылу'
                            : 'Подключиться к чату команды Асем'}
                        </span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
