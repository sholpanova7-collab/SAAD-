import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { ASEM_PROFILE } from '../data/catalog';
import type { Language } from '../types';
import type { SiteCopy } from '../data/i18n';

interface HeaderProps {
  copy: SiteCopy['nav'];
  lang: Language;
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
}

export function Header({ copy, cartCount, onOpenCart, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: copy.home },
    { id: 'catalog', label: copy.catalog },
    { id: 'advantages', label: copy.advantages },
    { id: 'faq', label: copy.faq },
    { id: 'cabinet', label: copy.cabinet },
  ];

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F9F7]/95 backdrop-blur-md border-b border-[#2E4747]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark only */}
        <button
          type="button"
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F6B4C] rounded-md"
        >
          <img
            src={ASEM_PROFILE.logo}
            alt="SAAD"
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-full object-cover shrink-0 border border-[#2E4747]/15"
          />
          <span className="font-display text-2xl font-semibold tracking-tight text-[#1E3232] whitespace-nowrap shrink-0">
            {copy.brand}
          </span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#2E4747]/80"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="hover:text-[#0F6B4C] transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F6B4C] rounded"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1E3232] text-white text-xs sm:text-sm font-medium hover:bg-[#0F6B4C] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B4C]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.cart}</span>
            <span className="opacity-70" aria-hidden="true">·</span>
            <span>{cartCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#2E4747]/15 text-[#1E3232] hover:bg-[#EFF2EF] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#2E4747]/10 bg-[#F8F9F7] px-4 py-3">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="w-full text-left px-3 py-3 text-sm font-medium text-[#1E3232] hover:bg-[#EFF2EF] rounded-lg transition-colors min-h-[44px]"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
