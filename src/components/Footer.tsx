import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#040404] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-10 border-b border-white/[0.06]">
          {/* Brand & Descriptor */}
          <div className="flex flex-col max-w-sm">
            <a
              href="#inicio"
              className="inline-flex items-baseline gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AE600] rounded-sm"
            >
              <span className="text-2xl font-black tracking-tight text-[#9AE600]">
                {SITE_CONFIG.brand.name}
              </span>
              <span className="text-xs font-medium text-zinc-400">
                Marketing &amp; Content Strategist
              </span>
            </a>
            <p className="mt-2 text-xs text-zinc-500">
              Estrategia de contenido, gestión de redes sociales, publicidad digital y producción audiovisual.
            </p>
          </div>

          {/* Section Navigation Links */}
          <nav
            aria-label="Enlaces del pie de página"
            className="flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            {SITE_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400 hover:text-[#9AE600] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social Links (Instagram & TikTok only) */}
          <div className="flex items-center gap-6 shrink-0">
            {SITE_CONFIG.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} de ${SITE_CONFIG.brand.name} (abre en una pestaña nueva)`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-300 hover:text-[#9AE600] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AE600] rounded-sm"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {currentYear} {SITE_CONFIG.brand.name} — Marketing &amp; Content Strategist. Todos los derechos reservados.
          </p>
          <a
            href={SITE_CONFIG.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-[#9AE600] transition-colors font-medium"
          >
            Contacto directo por WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
};
