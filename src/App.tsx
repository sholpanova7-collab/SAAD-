import { useState } from 'react';
import { AdvantagesAndLoyalty } from './components/AdvantagesAndLoyalty';
import { CartDrawer } from './components/CartDrawer';
import { FaqAndContact } from './components/FaqAndContact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PersonalCabinet } from './components/PersonalCabinet';
import { ProductCatalog } from './components/ProductCatalog';
import { QuickContactDock } from './components/QuickContactDock';
import { LOYALTY_TIERS } from './data/catalog';
import { SITE_COPY } from './data/i18n';
import type { CartItem, Language, LoyaltyTransaction, OrderRecord, UserProfile } from './types';

export default function App() {
  const [lang, setLang] = useState<Language>('kk');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Session token stored strictly in React memory (never persisted in browser storage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [transactions, setTransactions] = useState<LoyaltyTransaction[]>([]);

  const copy = SITE_COPY[lang];
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const activeCashbackRate = (() => {
    if (!user) return 0.05;
    const tier = LOYALTY_TIERS.find((t) => t.id === user.tier);
    return tier ? tier.cashbackRate : 0.05;
  })();

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddToCart = (productId: string) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleAuthSuccess = (payload: {
    token: string;
    user: UserProfile;
    orders: OrderRecord[];
    loyaltyTransactions: LoyaltyTransaction[];
  }) => {
    setAuthToken(payload.token);
    setUser(payload.user);
    setOrders(payload.orders);
    setTransactions(payload.loyaltyTransactions);
  };

  const handleProfileUpdate = (payload: {
    user: UserProfile;
    orders?: OrderRecord[];
    loyaltyTransactions?: LoyaltyTransaction[];
  }) => {
    setUser(payload.user);
    if (payload.orders) setOrders(payload.orders);
    if (payload.loyaltyTransactions) setTransactions(payload.loyaltyTransactions);
  };

  const handleOrderCompleted = (payload: {
    order: OrderRecord;
    user: UserProfile | null;
    orders: OrderRecord[];
    loyaltyTransactions: LoyaltyTransaction[];
  }) => {
    if (payload.user) {
      setUser(payload.user);
      setOrders(payload.orders);
      setTransactions(payload.loyaltyTransactions);
    }
  };

  const handleLogout = () => {
    setAuthToken(null);
    setUser(null);
    setOrders([]);
    setTransactions([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9F7] text-[#182424]">
      <Header
        copy={copy.nav}
        lang={lang}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onNavigate={scrollToSection}
      />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          onChangeLang={setLang}
          copy={copy.hero}
          statsStrip={copy.statsStrip}
          onBrowseCatalog={() => scrollToSection('catalog')}
          onOpenCabinet={() => scrollToSection('cabinet')}
        />

        <ProductCatalog
          lang={lang}
          copy={copy.catalogSection}
          cart={cart}
          cashbackRate={activeCashbackRate}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
        />

        <AdvantagesAndLoyalty
          lang={lang}
          advantagesCopy={copy.advantagesSection}
          loyaltyCopy={copy.loyaltyShowcase}
          onOpenCabinet={() => scrollToSection('cabinet')}
        />

        <PersonalCabinet
          lang={lang}
          copy={copy.cabinet}
          user={user}
          orders={orders}
          transactions={transactions}
          authToken={authToken}
          onAuthSuccess={handleAuthSuccess}
          onProfileUpdate={handleProfileUpdate}
          onLogout={handleLogout}
        />

        <FaqAndContact
          lang={lang}
          faqCopy={copy.faqSection}
          contactCopy={copy.contactSection}
        />
      </main>

      <Footer
        footerCopy={copy.footer}
        navCopy={copy.nav}
        onNavigate={scrollToSection}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        lang={lang}
        copy={copy.cartDrawer}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onClearCart={() => setCart([])}
        user={user}
        authToken={authToken}
        cashbackRate={activeCashbackRate}
        onOrderCompleted={handleOrderCompleted}
        onGoToCabinet={() => scrollToSection('cabinet')}
      />

      <QuickContactDock lang={lang} />
    </div>
  );
}
