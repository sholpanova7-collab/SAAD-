import { ASEM_PROFILE } from '../data/catalog';
import type { SiteCopy } from '../data/i18n';

interface FooterProps {
  footerCopy: SiteCopy['footer'];
  navCopy: SiteCopy['nav'];
  onNavigate: (sectionId: string) => void;
}

export function Footer({ footerCopy, navCopy, onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#182424] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={ASEM_PROFILE.logo}
                alt="SAAD"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover border border-white/25"
              />
              <span className="font-display text-2xl font-semibold tracking-tight">SAAD</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed max-w-md">{footerCopy.tagline}</p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold text-white/50 tracking-wide">
              {footerCopy.navTitle}
            </p>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('hero')}
                  className="hover:text-white cursor-pointer"
                >
                  {navCopy.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-white cursor-pointer"
                >
                  {navCopy.catalog}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('advantages')}
                  className="hover:text-white cursor-pointer"
                >
                  {navCopy.advantages}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faq')}
                  className="hover:text-white cursor-pointer"
                >
                  {navCopy.faq}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('cabinet')}
                  className="hover:text-white cursor-pointer"
                >
                  {navCopy.cabinet}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold text-white/50 tracking-wide">
              {footerCopy.contactsTitle}
            </p>
            <ul className="space-y-2 text-sm text-white/80 tabular-nums">
              <li>
                <a
                  href={`https://wa.me/${ASEM_PROFILE.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C59B38] transition-colors"
                >
                  WhatsApp: {ASEM_PROFILE.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${ASEM_PROFILE.callNumber}`}
                  className="hover:text-[#C59B38] transition-colors"
                >
                  Телефон: {ASEM_PROFILE.callDisplay}
                </a>
              </li>
              <li>
                <a
                  href={ASEM_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C59B38] transition-colors"
                >
                  Instagram: @{ASEM_PROFILE.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>{footerCopy.rights}</p>
          <p>Қазақстан · Асем Шолпанова</p>
        </div>
      </div>
    </footer>
  );
}
