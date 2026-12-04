import { ArrowRight, Instagram, MessageCircle, PhoneCall } from 'lucide-react';
import { ASEM_PROFILE } from '../data/catalog';
import type { SiteCopy } from '../data/i18n';
import type { Language } from '../types';

interface HeroSectionProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  copy: SiteCopy['hero'];
  statsStrip: SiteCopy['statsStrip'];
  onBrowseCatalog: () => void;
  onOpenCabinet: () => void;
}

export function HeroSection({
  lang,
  onChangeLang,
  copy,
  statsStrip,
  onBrowseCatalog,
  onOpenCabinet,
}: HeroSectionProps) {
  const whatsappGreeting =
    lang === 'kk'
      ? 'Сәлеметсіз бе, Асем! SAAD өнімдері мен серіктестік туралы білгім келеді.'
      : 'Здравствуйте, Асем! Хочу узнать подробнее о продукции и партнёрстве в компании SAAD.';
  const whatsappUrl = `https://wa.me/${ASEM_PROFILE.whatsappNumber}?text=${encodeURIComponent(
    whatsappGreeting
  )}`;

  return (
    <section id="hero" className="pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-[#2E4747]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Language selector bar cleanly below the top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#2E4747]/10">
          <p className="text-xs sm:text-sm font-medium text-[#2E4747]/75 tracking-wide">
            {copy.kicker}
          </p>
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center p-1 rounded-lg bg-[#EFF2EF] border border-[#2E4747]/10 shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLang('kk')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'kk'
                  ? 'bg-[#1E3232] text-white'
                  : 'text-[#2E4747]/75 hover:text-[#1E3232]'
              }`}
            >
              ҚАЗ
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ru')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'ru'
                  ? 'bg-[#1E3232] text-white'
                  : 'text-[#2E4747]/75 hover:text-[#1E3232]'
              }`}
            >
              РУС
            </button>
          </div>
        </div>

        {/* 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <p className="text-base sm:text-lg font-medium text-[#0F6B4C]">
                {copy.subgreeting}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#182424] text-balance max-w-2xl">
                {copy.greeting}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#2E4747]/85 max-w-[62ch]">
                {copy.brandIntro}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onBrowseCatalog}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#0F6B4C] text-white text-sm font-semibold hover:bg-[#0B533B] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  <span>{copy.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenCabinet}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#2E4747]/20 bg-white text-[#1E3232] text-sm font-semibold hover:bg-[#EFF2EF] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  <span>{copy.secondaryCta}</span>
                </button>
              </div>

              {/* Direct Interactive Contact Buttons for Asem */}
              <div className="pt-5 border-t border-[#2E4747]/10 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F6B4C]/10 border border-[#0F6B4C]/25 text-xs sm:text-sm font-semibold text-[#0F6B4C] hover:bg-[#0F6B4C] hover:text-white transition-colors whitespace-nowrap shrink-0 min-h-[40px] tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.whatsappBtn} · {ASEM_PROFILE.whatsappDisplay}</span>
                </a>
                <a
                  href={`tel:${ASEM_PROFILE.callNumber}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#2E4747]/20 text-xs sm:text-sm font-semibold text-[#1E3232] hover:border-[#0F6B4C] hover:text-[#0F6B4C] transition-colors whitespace-nowrap shrink-0 min-h-[40px] tabular-nums"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.callBtn} · {ASEM_PROFILE.callDisplay}</span>
                </a>
                <a
                  href={ASEM_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={copy.instagramBtn}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#2E4747]/20 text-xs sm:text-sm font-semibold text-[#1E3232] hover:border-[#0F6B4C] hover:text-[#0F6B4C] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>@{ASEM_PROFILE.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Asem's Personal Portrait + Official SAAD Emblem */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] sm:min-h-[440px] rounded-2xl overflow-hidden bg-[#1E3232] border border-[#2E4747]/15">
              <img
                src={ASEM_PROFILE.portrait}
                alt={copy.partnerLabel}
                referrerPolicy="no-referrer"
                className="w-full h-full lg:h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#132222]/90 via-[#132222]/25 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
                <div className="text-white space-y-1">
                  <p className="font-display text-2xl font-semibold tracking-tight leading-tight">
                    {copy.partnerLabel}
                  </p>
                  <p className="text-xs sm:text-sm text-white/85 font-medium">
                    {copy.partnerRole}
                  </p>
                </div>
                <img
                  src={ASEM_PROFILE.logo}
                  alt="SAAD Official Logo"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-full object-cover border-2 border-white/80 shrink-0 shadow-md"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI / Trust Strip */}
        <div className="mt-10 pt-8 border-t border-[#2E4747]/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {statsStrip.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs text-[#2E4747]/65 font-medium">{item.label}</p>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3232] tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
