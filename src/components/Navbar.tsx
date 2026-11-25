import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#050505]/95 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-[#050505]/80 backdrop-blur-sm border-b border-white/[0.05]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-8">
        {/* Brand Zone */}
        <a
          href="#inicio"
          onClick={handleNavClick}
          className="group flex flex-col justify-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AE600] rounded-sm"
          aria-label="FERCMKT — Marketing & Content Strategist, ir al inicio"
        >
          <span className="text-2xl sm:text-[26px] font-black tracking-tight leading-none text-[#9AE600] group-hover:brightness-110 transition">
            {SITE_CONFIG.brand.name}
          </span>
          <span className="text-[9px] font-semibold tracking-[0.24em] text-zinc-400 uppercase mt-1 whitespace-nowrap">
            {SITE_CONFIG.brand.shortDescriptor}
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {SITE_CONFIG.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300 hover:text-[#9AE600] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AE600] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Primary Action (Desktop) & Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={SITE_CONFIG.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#9AE600] text-black font-bold text-xs uppercase tracking-wider hover:bg-[#acef1d] transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-zinc-900/80 text-white hover:border-[#9AE600]/60 hover:text-[#9AE600] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AE600]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-menu"
          aria-label="Menú móvil"
          className="md:hidden border-b border-white/10 bg-[#08090A] px-5 pt-3 pb-6"
        >
          <ul className="flex flex-col space-y-1">
            {SITE_CONFIG.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleNavClick}
                  className="flex items-center justify-between py-3 px-3 rounded-xl text-sm font-semibold uppercase tracking-[0.14em] text-zinc-200 hover:bg-white/[0.04] hover:text-[#9AE600] transition-colors"
                >
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 pt-4 border-t border-white/10">
            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#9AE600] text-black font-extrabold text-xs uppercase tracking-wider hover:bg-[#acef1d] transition-colors"
            >
              <span>Hablemos de tu proyecto</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
