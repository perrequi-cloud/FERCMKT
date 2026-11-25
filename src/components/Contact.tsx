import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export const Contact: React.FC = () => {
  const { contactSection } = SITE_CONFIG;

  return (
    <section id="contacto" className="py-20 sm:py-24 lg:py-32 bg-[#050505]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="relative rounded-[2rem] bg-[#090B08] border border-[#9AE600]/30 px-6 py-14 sm:px-12 sm:py-20 text-center overflow-hidden shadow-[0_0_90px_-25px_rgba(154,230,0,0.14)]">
          {/* Subtle top ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full bg-[#9AE600]/10 blur-[90px]"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9AE600] mb-4">
              {contactSection.kicker}
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1] text-balance">
              {contactSection.title}
            </h2>

            <p className="mt-5 text-sm sm:text-base lg:text-lg text-zinc-300 leading-relaxed max-w-xl mx-auto">
              {contactSection.description}
            </p>

            <div className="mt-9 flex justify-center">
              <a
                href={contactSection.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#9AE600] text-black font-extrabold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#acef1d] transition-all duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{contactSection.buttonLabel}</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
