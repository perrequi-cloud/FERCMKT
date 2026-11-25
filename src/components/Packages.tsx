import React from 'react';
import { Check, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppPackageUrl } from '../data/siteConfig';

export const Packages: React.FC = () => {
  const { packagesSection } = SITE_CONFIG;
  const { entryPackage } = packagesSection;
  const entryWaUrl = getWhatsAppPackageUrl(entryPackage.item.whatsappMessage);

  return (
    <section
      id="paquetes"
      className="py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] bg-[#070809] relative"
    >
      {/* Subtle background ambient glow for the packages section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#9AE600]/[0.04] blur-[150px] rounded-full"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9AE600] mb-3.5">
            {packagesSection.kicker}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-white leading-[1.1] text-balance">
            {packagesSection.title}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
            {packagesSection.description}
          </p>
        </div>

        {/* NIVEL 1: 3 Primary Package Cards (START | PRO | PREMIUM) */}
        <div
          data-testid="primary-packages-grid"
          className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-6 xl:gap-7 items-stretch md:max-w-2xl md:mx-auto lg:max-w-none"
        >
          {packagesSection.items.map((pkg) => {
            const waUrl = getWhatsAppPackageUrl(pkg.whatsappMessage);
            const isPopular = Boolean(pkg.isPopular);

            return (
              <article
                key={pkg.id}
                className={`relative rounded-3xl p-7 sm:p-8 lg:p-7 xl:p-9 flex flex-col justify-between transition-all duration-200 ${
                  isPopular
                    ? 'bg-[#0E1013] border-2 border-[#9AE600]/80 shadow-[0_0_50px_-15px_rgba(154,230,0,0.18)] lg:-translate-y-2'
                    : 'bg-[#0B0C0E] border border-white/[0.08] hover:border-white/20'
                }`}
              >
                {/* Popular Tag */}
                {isPopular && (
                  <div className="absolute -top-3.5 right-7">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9AE600] text-black text-[11px] font-extrabold uppercase tracking-wider shadow-md">
                      <Sparkles className="w-3 h-3 fill-current" aria-hidden="true" />
                      <span>Recomendado</span>
                    </span>
                  </div>
                )}

                <div>
                  {/* Package Top Header */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest tabular-nums">
                      Plan {pkg.number}
                    </span>
                    <span className="text-xs font-extrabold tracking-widest text-[#9AE600] uppercase">
                      {pkg.name}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-black text-white tracking-tight">
                    {pkg.name}
                  </h3>

                  {/* Pricing Display */}
                  <div className="mt-4 flex items-baseline gap-1.5 pb-5 border-b border-white/[0.08]">
                    <span className="text-3xl sm:text-4xl lg:text-3xl xl:text-4xl font-black text-white tracking-tight tabular-nums whitespace-nowrap">
                      {pkg.price}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-zinc-400 whitespace-nowrap">
                      {pkg.period}
                    </span>
                  </div>

                  {/* Brief Commercial Description */}
                  <p className="mt-5 text-xs sm:text-sm text-zinc-400 leading-relaxed min-h-[40px]">
                    {pkg.description}
                  </p>

                  {/* Feature Highlights */}
                  <div className="mt-6 pt-5 border-t border-white/[0.06]">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400 mb-3.5">
                      Qué incluye cada mes
                    </p>
                    <ul className="space-y-2.5">
                      {pkg.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-zinc-200 leading-snug"
                        >
                          <span
                            aria-hidden="true"
                            className="w-4 h-4 rounded-full bg-[#9AE600]/15 border border-[#9AE600]/30 flex items-center justify-center shrink-0 mt-0.5 text-[#9AE600]"
                          >
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Package CTA Button */}
                <div className="mt-8 pt-6 border-t border-white/[0.08]">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 ${
                      isPopular
                        ? 'bg-[#9AE600] text-black hover:bg-[#acef1d] shadow-sm focus-visible:ring-white'
                        : 'bg-zinc-900 text-white border border-white/15 hover:border-[#9AE600] hover:text-[#9AE600] hover:bg-zinc-800 focus-visible:ring-[#9AE600]'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                  </a>
                  <p className="mt-2 text-center text-[11px] text-zinc-500">
                    Respuesta directa por WhatsApp
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* NIVEL 2: Entry-Level Alternative Block (IMPULSO) */}
        <div
          data-testid="entry-package-block"
          className="mt-12 sm:mt-14 md:max-w-2xl md:mx-auto lg:max-w-none"
        >
          <div className="mb-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9AE600]">
              {entryPackage.kicker}
            </p>
            <p className="text-xs sm:text-sm text-zinc-400">
              {entryPackage.intro}
            </p>
          </div>

          <article className="rounded-3xl p-6 sm:p-8 bg-[#0B0C0E] border border-white/[0.08] hover:border-white/20 transition-all duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
              {/* Left Summary & CTA */}
              <div className="lg:col-span-4 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">
                      {entryPackage.badgeLabel}
                    </span>
                    <span className="text-xs font-extrabold tracking-widest text-[#9AE600] uppercase">
                      {entryPackage.item.name}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-2xl font-black text-white tracking-tight">
                    {entryPackage.item.name}
                  </h3>

                  <div className="mt-3 flex items-baseline gap-1.5 pb-4 border-b border-white/[0.08]">
                    <span className="text-3xl sm:text-4xl font-black text-white tracking-tight tabular-nums whitespace-nowrap">
                      {entryPackage.item.price}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-zinc-400 whitespace-nowrap">
                      {entryPackage.item.period}
                    </span>
                  </div>

                  <p className="mt-4 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {entryPackage.item.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.08]">
                  <a
                    href={entryWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-extrabold text-xs sm:text-sm uppercase tracking-wider bg-zinc-900 text-white border border-white/15 hover:border-[#9AE600] hover:text-[#9AE600] hover:bg-zinc-800 transition-all duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AE600]"
                  >
                    <span>{entryPackage.item.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                  </a>
                  <p className="mt-2 text-center text-[11px] text-zinc-500">
                    Respuesta directa por WhatsApp
                  </p>
                </div>
              </div>

              {/* Right Compact Deliverables & Exclusions */}
              <div className="lg:col-span-8 lg:border-l lg:border-white/[0.06] lg:pl-8">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400 mb-3.5">
                    Qué incluye cada mes
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {entryPackage.item.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-zinc-200 leading-snug"
                      >
                        <span
                          aria-hidden="true"
                          className="w-4 h-4 rounded-full bg-[#9AE600]/15 border border-[#9AE600]/30 flex items-center justify-center shrink-0 mt-0.5 text-[#9AE600]"
                        >
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {entryPackage.item.excludedFeatures &&
                  entryPackage.item.excludedFeatures.length > 0 && (
                    <div className="mt-5 pt-5 border-t border-white/[0.06]">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500 mb-3">
                        No incluye
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                        {entryPackage.item.excludedFeatures.map((excluded, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] text-zinc-400 leading-snug"
                          >
                            <span
                              aria-hidden="true"
                              className="w-4 h-4 rounded-full bg-white/[0.04] border border-white/[0.1] flex items-center justify-center shrink-0 mt-0.5 text-zinc-500"
                            >
                              <X className="w-2.5 h-2.5 stroke-[2.5]" />
                            </span>
                            <span>{excluded}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            </div>
          </article>
        </div>

        {/* Commercial Clarification & General Conditions */}
        <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#0B0C0E] border border-white/[0.07] md:max-w-2xl md:mx-auto lg:max-w-none">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9AE600] mb-4">
            Condiciones generales
          </p>
          <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            {packagesSection.conditions.map((condition, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#9AE600] shrink-0 mt-2"
                />
                <span>{condition}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 pt-4 border-t border-white/[0.06] text-xs sm:text-sm text-zinc-400 leading-relaxed">
            <span className="font-bold text-zinc-200">Trato directo y propuesta a medida:</span>{' '}
            La contratación se coordina directamente por WhatsApp. Si tu negocio requiere un alcance distinto, podemos evaluar una propuesta personalizada.
          </p>
        </div>
      </div>
    </section>
  );
};
