import React, { useState } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const { hero } = SITE_CONFIG;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 border-b border-white/[0.06]"
    >
      {/* Subtle cinematic ambient lime glow on the right matching the reference design */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#9AE600]/[0.07] blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Strategic Value Proposition & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.26em] text-[#9AE600] mb-5">
              {hero.kicker}
            </p>

            <h1 className="text-[2.25rem] sm:text-5xl lg:text-[3.65rem] font-extrabold tracking-tight text-white leading-[1.06] text-balance">
              {hero.headlinePrefix}
              <span className="text-[#9AE600]">{hero.headlineHighlight}</span>
              {hero.headlineSuffix}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed max-w-xl">
              {hero.description}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={hero.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#9AE600] text-black font-extrabold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#acef1d] transition-all duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl border border-[#9AE600]/60 bg-transparent text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:border-[#9AE600] hover:bg-[#9AE600]/10 transition-all duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AE600]"
              >
                <span>{hero.secondaryCta.label}</span>
                <ArrowDown className="w-4 h-4 text-[#9AE600]" aria-hidden="true" />
              </a>
            </div>

            {/* Single-Line Strategic Pillars: ESTRATEGIA · CREATIVIDAD · EJECUCIÓN */}
            <div className="mt-10 pt-7 border-t border-white/[0.08] flex flex-wrap items-center gap-x-2.5 sm:gap-x-3.5 gap-y-2 text-[11px] sm:text-[13px] font-extrabold uppercase tracking-[0.15em] sm:tracking-[0.22em] text-[#9AE600]">
              {hero.pillars.map((pillar, index) => (
                <React.Fragment key={pillar}>
                  <span>{pillar}</span>
                  {index < hero.pillars.length - 1 && (
                    <span aria-hidden="true" className="text-[#9AE600]/80">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right Column: Real Photograph of FER */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] rounded-3xl overflow-hidden border border-white/10 bg-[#0C0E0B] shadow-[0_0_70px_-15px_rgba(154,230,0,0.16)] flex flex-col justify-end">
              {!imgError ? (
                <img
                  src={hero.heroImage.src}
                  alt={hero.heroImage.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-950 flex items-center justify-center p-8 text-center">
                  <span className="text-sm font-semibold text-zinc-400">
                    FERCMKT — Marketing &amp; Content Strategist
                  </span>
                </div>
              )}

              {/* Measured bottom contrast scrim for readable overlay text */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
              />

              {/* Bottom caption inside the photo frame: only "Trato directo conmigo" */}
              <div className="relative z-10 p-5 sm:p-6 flex items-center justify-start">
                <span className="text-xs font-bold text-[#9AE600] tracking-wide">
                  {hero.heroImage.badgeText}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
