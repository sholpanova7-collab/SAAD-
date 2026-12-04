import { ArrowRight } from 'lucide-react';
import { LOYALTY_TIERS } from '../data/catalog';
import type { SiteCopy } from '../data/i18n';
import type { Language } from '../types';

interface AdvantagesAndLoyaltyProps {
  lang: Language;
  advantagesCopy: SiteCopy['advantagesSection'];
  loyaltyCopy: SiteCopy['loyaltyShowcase'];
  onOpenCabinet: () => void;
}

export function AdvantagesAndLoyalty({
  lang,
  advantagesCopy,
  loyaltyCopy,
  onOpenCabinet,
}: AdvantagesAndLoyaltyProps) {
  return (
    <>
      {/* Company Advantages Editorial Grid */}
      <section id="advantages" className="py-16 sm:py-20 bg-white border-b border-[#2E4747]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 pb-10 border-b border-[#2E4747]/10">
            <p className="text-xs font-semibold tracking-wide text-[#0F6B4C]">
              {advantagesCopy.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#182424] text-balance">
              {advantagesCopy.title}
            </h2>
            <p className="text-sm sm:text-base text-[#2E4747]/80">{advantagesCopy.subtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {advantagesCopy.items.map((item) => (
              <div
                key={item.number}
                className="pt-5 border-t border-[#2E4747]/15 space-y-2.5"
              >
                <span className="font-mono text-xs font-semibold text-[#0F6B4C] tabular-nums">
                  {item.number}
                </span>
                <h3 className="text-lg font-semibold text-[#182424]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#2E4747]/80">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark SAAD Teal Loyalty Program Showcase */}
      <section className="py-16 sm:py-20 bg-[#1E3232] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#C59B38]">
                {loyaltyCopy.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-balance">
                {loyaltyCopy.title}
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                {loyaltyCopy.subtitle}
              </p>

              <div className="p-5 rounded-xl bg-white/5 border border-white/15 space-y-1.5">
                <p className="text-sm font-semibold text-[#C59B38]">
                  {loyaltyCopy.welcomeGiftTitle}
                </p>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {loyaltyCopy.welcomeGiftDesc}
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenCabinet}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#0F6B4C] text-white text-sm font-semibold hover:bg-[#14845E] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>{loyaltyCopy.openCabinetCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium text-white/65 tracking-wide">
                {loyaltyCopy.tiersTitle}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {LOYALTY_TIERS.map((tier, idx) => (
                  <div
                    key={tier.id}
                    className="p-5 rounded-xl bg-white/[0.04] border border-white/12 flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <span className="font-mono text-xs text-white/55 tabular-nums">
                          0{idx + 1}
                        </span>
                        <h3 className="text-lg font-semibold text-white">
                          {lang === 'kk' ? tier.nameKk : tier.nameRu}
                        </h3>
                      </div>
                      <span className="font-mono text-xl font-semibold text-[#C59B38] tabular-nums">
                        {Math.round(tier.cashbackRate * 100)}%
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs text-white/75 leading-relaxed">
                        {lang === 'kk' ? tier.perkKk : tier.perkRu}
                      </p>
                      <p className="text-xs font-mono text-white/55 tabular-nums">
                        {tier.minSpentKzt === 0
                          ? lang === 'kk'
                            ? '0 ₸ бастап'
                            : 'От 0 ₸'
                          : `${tier.minSpentKzt.toLocaleString('ru-RU')} ₸+`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
