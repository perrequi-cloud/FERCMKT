import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export const Faq: React.FC = () => {
  const { faqSection, contact } = SITE_CONFIG;
  // Default first question open for immediate readability, rest collapsible
  const [openId, setOpenId] = useState<string | null>(faqSection.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] bg-[#050505]"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9AE600] mb-3.5">
            {faqSection.kicker}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-white leading-[1.12] text-balance">
            {faqSection.title}
          </h2>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqSection.items.map((item, index) => {
            const isOpen = openId === item.id;

            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[#0B0C0E] border border-white/[0.08] hover:border-white/15 transition-colors overflow-hidden"
              >
                <button
                  type="button"
                  id={`faq-btn-${item.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AE600]"
                >
                  <span className="flex items-center gap-3.5">
                    <span className="text-xs font-extrabold text-[#9AE600] tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="text-base sm:text-lg font-bold text-white tracking-tight">
                      {item.question}
                    </span>
                  </span>

                  <ChevronDown
                    className={`w-5 h-5 text-zinc-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#9AE600]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${item.id}`}
                    className="px-5 pb-6 sm:px-6 sm:pb-7 pt-1 text-sm sm:text-[15px] text-zinc-300 leading-relaxed border-t border-white/[0.04]"
                  >
                    <p className="pl-7">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Friendly CTA link below FAQ */}
        <div className="mt-10 text-center">
          <p className="text-xs sm:text-sm text-zinc-400">
            ¿Tienes otra consulta sobre los servicios o modalidades de trabajo?{' '}
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[#9AE600] hover:underline ml-1"
            >
              <span>Escríbeme por WhatsApp</span>
              <MessageCircle className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};
