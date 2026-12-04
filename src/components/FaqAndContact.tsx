import { useState } from 'react';
import type { FormEvent } from 'react';
import { Check, Instagram, MessageCircle, Minus, PhoneCall, Plus } from 'lucide-react';
import { ASEM_PROFILE, KAZAKHSTAN_CITIES } from '../data/catalog';
import type { SiteCopy } from '../data/i18n';
import type { Language } from '../types';

interface FaqAndContactProps {
  lang: Language;
  faqCopy: SiteCopy['faqSection'];
  contactCopy: SiteCopy['contactSection'];
}

export function FaqAndContact({ lang, faqCopy, contactCopy }: FaqAndContactProps) {
  const [openId, setOpenId] = useState<string | null>(faqCopy.items[0]?.id ?? null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(KAZAKHSTAN_CITIES[0]);
  const [interest, setInterest] = useState<'client' | 'partner'>('partner');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const whatsappGreeting =
    lang === 'kk'
      ? 'Сәлеметсіз бе, Асем! SAAD командасына қосылып, өнімдер жайлы толық ақпарат алғым келеді.'
      : 'Здравствуйте, Асем! Хочу узнать подробнее о бизнесе SAAD и присоединиться к вашей команде.';
  const whatsappUrl = `https://wa.me/${ASEM_PROFILE.whatsappNumber}?text=${encodeURIComponent(
    whatsappGreeting
  )}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/partner-leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, city, interest }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Failed to submit');
      } else {
        setSubmitted(true);
        setName('');
        setPhone('');
      }
    } catch {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Interactive + / - FAQ Section */}
      <section id="faq" className="py-16 sm:py-20 border-b border-[#2E4747]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2.5 pb-10 border-b border-[#2E4747]/10">
            <p className="text-xs font-semibold tracking-wide text-[#0F6B4C]">{faqCopy.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#182424] text-balance">
              {faqCopy.title}
            </h2>
            <p className="text-sm sm:text-base text-[#2E4747]/80">{faqCopy.subtitle}</p>
          </div>

          <div className="divide-y divide-[#2E4747]/12 border-b border-[#2E4747]/12">
            {faqCopy.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full flex items-center justify-between gap-6 text-left py-1 cursor-pointer group"
                  >
                    <span className="text-base sm:text-lg font-semibold text-[#182424] group-hover:text-[#0F6B4C] transition-colors">
                      {item.question}
                    </span>
                    <span className="w-9 h-9 rounded-lg border border-[#2E4747]/15 bg-white flex items-center justify-center text-[#1E3232] group-hover:border-[#0F6B4C] group-hover:text-[#0F6B4C] transition-colors shrink-0">
                      {isOpen ? (
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-4 pr-8 space-y-3 text-sm sm:text-base text-[#2E4747]/85 leading-relaxed">
                      <p>{item.answerLead}</p>
                      <ul className="space-y-2 pt-1">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 text-[#0F6B4C] mt-1 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Direct Contact & Join Team Section */}
      <section id="contact" className="py-16 sm:py-20 bg-white border-b border-[#2E4747]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Direct deep links to WhatsApp, Phone Call, Instagram */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wide text-[#0F6B4C]">
                  {contactCopy.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#182424] text-balance">
                  {contactCopy.title}
                </h2>
                <p className="text-sm sm:text-base text-[#2E4747]/80 leading-relaxed">
                  {contactCopy.subtitle}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 p-5 rounded-xl bg-[#0F6B4C] text-white hover:bg-[#0B533B] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <MessageCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-base font-semibold">{contactCopy.whatsappTitle}</p>
                      <p className="text-xs sm:text-sm text-white/85 tabular-nums">
                        {contactCopy.whatsappSub}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold whitespace-nowrap shrink-0">
                    WhatsApp →
                  </span>
                </a>

                <a
                  href={`tel:${ASEM_PROFILE.callNumber}`}
                  className="flex items-center justify-between gap-4 p-5 rounded-xl bg-[#F8F9F7] border border-[#2E4747]/15 text-[#182424] hover:border-[#0F6B4C]/40 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <PhoneCall className="w-6 h-6 text-[#0F6B4C] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-base font-semibold">{contactCopy.callTitle}</p>
                      <p className="text-xs sm:text-sm text-[#2E4747]/75 tabular-nums">
                        {contactCopy.callSub}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-[#0F6B4C] whitespace-nowrap shrink-0">
                    {ASEM_PROFILE.callDisplay}
                  </span>
                </a>

                <a
                  href={ASEM_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 p-5 rounded-xl bg-[#F8F9F7] border border-[#2E4747]/15 text-[#182424] hover:border-[#0F6B4C]/40 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <Instagram className="w-6 h-6 text-[#0F6B4C] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-base font-semibold">{contactCopy.instagramTitle}</p>
                      <p className="text-xs sm:text-sm text-[#2E4747]/75">
                        {contactCopy.instagramSub}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-[#0F6B4C] whitespace-nowrap shrink-0">
                    @{ASEM_PROFILE.instagramHandle} →
                  </span>
                </a>
              </div>
            </div>

            {/* Right: Partner / Consultation Request Form */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#F8F9F7] border border-[#2E4747]/12">
              <div className="space-y-1.5 pb-6 border-b border-[#2E4747]/10">
                <h3 className="font-display text-2xl font-semibold text-[#182424]">
                  {contactCopy.formTitle}
                </h3>
                <p className="text-sm text-[#2E4747]/75">{contactCopy.formSubtitle}</p>
              </div>

              {submitted ? (
                <div className="pt-6 space-y-4">
                  <div className="p-4 rounded-xl bg-[#0F6B4C]/10 border border-[#0F6B4C]/25 text-sm text-[#182424]">
                    {contactCopy.successMsg}
                  </div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-lg bg-[#0F6B4C] text-white text-sm font-semibold hover:bg-[#0B533B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{contactCopy.whatsappTitle}</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="pt-6 space-y-4">
                  {errorMsg && (
                    <p className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                      {errorMsg}
                    </p>
                  )}

                  <div className="space-y-1.5">
                    <label htmlFor="lead-name" className="block text-xs font-semibold text-[#2E4747]">
                      {contactCopy.nameLabel}
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#2E4747]/20 text-sm text-[#182424] focus:outline-none focus:border-[#0F6B4C]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="lead-phone"
                        className="block text-xs font-semibold text-[#2E4747]"
                      >
                        {contactCopy.phoneLabel}
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        required
                        placeholder="+7 701 000 00 00"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#2E4747]/20 text-sm text-[#182424] focus:outline-none focus:border-[#0F6B4C]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="lead-city"
                        className="block text-xs font-semibold text-[#2E4747]"
                      >
                        {contactCopy.cityLabel}
                      </label>
                      <select
                        id="lead-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#2E4747]/20 text-sm text-[#182424] focus:outline-none focus:border-[#0F6B4C]"
                      >
                        {KAZAKHSTAN_CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-[#2E4747]">
                      {contactCopy.interestLabel}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setInterest('client')}
                        className={`px-3.5 py-2.5 rounded-lg border text-xs font-medium text-left transition-colors cursor-pointer ${
                          interest === 'client'
                            ? 'bg-[#1E3232] text-white border-[#1E3232]'
                            : 'bg-white text-[#2E4747] border-[#2E4747]/20 hover:border-[#0F6B4C]'
                        }`}
                      >
                        {contactCopy.interestClient}
                      </button>
                      <button
                        type="button"
                        onClick={() => setInterest('partner')}
                        className={`px-3.5 py-2.5 rounded-lg border text-xs font-medium text-left transition-colors cursor-pointer ${
                          interest === 'partner'
                            ? 'bg-[#1E3232] text-white border-[#1E3232]'
                            : 'bg-white text-[#2E4747] border-[#2E4747]/20 hover:border-[#0F6B4C]'
                        }`}
                      >
                        {contactCopy.interestPartner}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full px-5 py-3.5 rounded-lg bg-[#0F6B4C] text-white text-sm font-semibold hover:bg-[#0B533B] disabled:opacity-60 transition-colors cursor-pointer min-h-[44px]"
                  >
                    {submitting ? contactCopy.submittingBtn : contactCopy.submitBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
