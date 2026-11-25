import React from 'react';
import {
  Target,
  CalendarDays,
  ChartNoAxesCombined,
  Video,
  Palette,
  ChartNoAxesColumn,
  LucideIcon,
} from 'lucide-react';
import { ServiceIconName, SITE_CONFIG } from '../data/siteConfig';

const SERVICE_ICON_MAP: Record<ServiceIconName, LucideIcon> = {
  target: Target,
  'calendar-days': CalendarDays,
  'chart-no-axes-combined': ChartNoAxesCombined,
  video: Video,
  palette: Palette,
  'chart-no-axes-column': ChartNoAxesColumn,
};

export const Services: React.FC = () => {
  const { servicesSection } = SITE_CONFIG;

  return (
    <section
      id="servicios"
      className="py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9AE600] mb-3.5">
            {servicesSection.kicker}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-white leading-[1.1] text-balance">
            {servicesSection.title}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
            {servicesSection.subtitle}
          </p>
        </div>

        {/* 6 Complementary Service Cards: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {servicesSection.items.map((service) => {
            const IconComponent = SERVICE_ICON_MAP[service.icon] ?? Target;
            return (
              <article
                key={service.number}
                className="group relative h-full rounded-3xl bg-[#0B0C0E] border border-white/[0.08] hover:border-[#9AE600]/40 p-6 sm:p-7 lg:p-8 transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Top Row: Representative Icon in Dark Lime Container + Service Number */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div
                      aria-hidden="true"
                      className="w-11 h-11 rounded-xl bg-[#9AE600]/10 border border-[#9AE600]/25 flex items-center justify-center text-[#9AE600] group-hover:bg-[#9AE600]/15 transition-colors shrink-0"
                    >
                      <IconComponent className="w-5 h-5 stroke-[2]" />
                    </div>

                    <span className="text-xs font-extrabold text-[#9AE600] tabular-nums tracking-wider">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Unboxed Metadata Line with Horizontal Separator */}
                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-zinc-500 group-hover:text-zinc-300 transition-colors">
                    {service.focusTag}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-xs font-bold text-[#9AE600] opacity-75 group-hover:opacity-100 transition-opacity tabular-nums shrink-0"
                  >
                    /{service.number}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
