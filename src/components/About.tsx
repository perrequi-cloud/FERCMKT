import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export const About: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const { aboutSection, contact } = SITE_CONFIG;

  return (
    <section
      id="sobre-mi"
      className="py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] bg-[#070809]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Visual Portrait */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#0C0D0F] aspect-[4/4.1]">
              {!imgError ? (
                <img
                  src={aboutSection.image.src}
                  alt={aboutSection.image.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-[center_72%]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center bg-zinc-900">
                  <span className="text-sm font-semibold text-zinc-400">
                    {SITE_CONFIG.brand.name} — Marketing &amp; Content Strategist
                  </span>
                </div>
              )}

              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/90 via-black/40 to-transparent"
              />

              <div className="absolute bottom-0 inset-x-0 p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-white">{SITE_CONFIG.brand.name}</p>
                  <p className="text-xs text-zinc-400">Marketing &amp; Content Strategist</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Positioning Copy & Three Core Ideas */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9AE600] mb-3.5">
              {aboutSection.kicker}
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-white leading-[1.12] text-balance">
              {aboutSection.title}
            </h2>

            <div className="mt-5 space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
              {aboutSection.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* 3 Pillars: ESTRATEGIA · CREATIVIDAD · EJECUCIÓN */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-stretch">
              {aboutSection.pillars.map((pillar, idx) => (
                <div
                  key={pillar.label}
                  className="h-full rounded-2xl bg-[#0D0F12] border border-white/[0.07] px-4 py-3.5 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9AE600]">
                      {pillar.label}
                    </span>
                    <span className="text-[11px] font-semibold text-zinc-600 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-zinc-300 leading-snug">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 pt-5 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <p className="text-xs sm:text-sm text-zinc-300">
                Trabajas directamente conmigo, sin intermediarios.
              </p>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#9AE600] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Conversemos sobre tu marca</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
