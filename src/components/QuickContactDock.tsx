import { Instagram, MessageCircle, PhoneCall } from 'lucide-react';
import { ASEM_PROFILE } from '../data/catalog';
import type { Language } from '../types';

interface QuickContactDockProps {
  lang: Language;
}

export function QuickContactDock({ lang }: QuickContactDockProps) {
  const whatsappText =
    lang === 'kk'
      ? 'Сәлеметсіз бе, Асем! SAAD өнімдері мен серіктестік туралы білгім келеді.'
      : 'Здравствуйте, Асем! Хочу узнать подробнее о продукции и партнёрстве в компании SAAD.';

  const whatsappUrl = `https://wa.me/${ASEM_PROFILE.whatsappNumber}?text=${encodeURIComponent(
    whatsappText
  )}`;

  const labels = {
    whatsapp: lang === 'kk' ? 'WhatsApp: +7 701 141 30 04' : 'WhatsApp: +7 701 141 30 04',
    call: lang === 'kk' ? 'Қоңырау: +7 701 141 40 04' : 'Позвонить: +7 701 141 40 04',
    instagram: `Instagram: @${ASEM_PROFILE.instagramHandle}`,
  };

  return (
    <div
      aria-label={lang === 'kk' ? 'Жылдам байланыс' : 'Мгновенная связь'}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex flex-col items-end gap-2.5"
    >
      <a
        href={ASEM_PROFILE.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={labels.instagram}
        title={labels.instagram}
        className="group inline-flex items-center gap-2.5 h-11 px-3 rounded-xl bg-white text-[#182424] border border-[#2E4747]/20 shadow-lg hover:border-[#0F6B4C] hover:text-[#0F6B4C] transition-all cursor-pointer"
      >
        <span className="hidden lg:inline text-xs font-semibold whitespace-nowrap">
          @{ASEM_PROFILE.instagramHandle}
        </span>
        <Instagram className="w-5 h-5 shrink-0" aria-hidden="true" />
      </a>

      <a
        href={`tel:${ASEM_PROFILE.callNumber}`}
        aria-label={labels.call}
        title={labels.call}
        className="group inline-flex items-center gap-2.5 h-11 px-3 rounded-xl bg-[#1E3232] text-white shadow-lg hover:bg-[#2E4747] transition-all cursor-pointer"
      >
        <span className="hidden lg:inline text-xs font-semibold whitespace-nowrap tabular-nums">
          {ASEM_PROFILE.callDisplay}
        </span>
        <PhoneCall className="w-5 h-5 shrink-0" aria-hidden="true" />
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={labels.whatsapp}
        title={labels.whatsapp}
        className="group inline-flex items-center gap-2.5 h-11 px-3 rounded-xl bg-[#0F6B4C] text-white shadow-lg hover:bg-[#0B533B] transition-all cursor-pointer"
      >
        <span className="hidden lg:inline text-xs font-semibold whitespace-nowrap tabular-nums">
          WhatsApp
        </span>
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
}
