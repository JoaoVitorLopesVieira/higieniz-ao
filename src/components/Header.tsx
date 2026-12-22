import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/siteData';
import { WhatsAppIcon } from './WhatsAppIcon';
import { InstagramIcon } from './InstagramIcon';

const NAV_LINKS = [
  { href: '#antes-depois', label: 'Antes e Depois' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#por-que-higienizar', label: 'Por que higienizar' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#duvidas', label: 'Dúvidas' },
] as const;

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize, { passive: true });
    if (isMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full pt-[env(safe-area-inset-top,0px)] transition-colors duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#0c2340]/10 shadow-[0_8px_24px_-16px_rgba(12,35,64,0.22)]'
          : 'bg-white border-b border-[#0c2340]/8'
      }`}
    >
      <div className="site-container h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#inicio"
          onClick={() => setIsMenuOpen(false)}
          className="font-display text-[15px] sm:text-lg font-bold tracking-tight text-[#0c2340] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1660b2] rounded-sm"
        >
          {BRAND.name}
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-[#2c4660]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#0c2340] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#1660b2] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1660b2] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d-whatsapp hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-full whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1e884d]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Orçamento</span>
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#0c2340] hover:bg-[#e9f0f7] active:bg-[#dce6f2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1660b2]"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile & Tablet Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        data-open={isMenuOpen}
        aria-hidden={!isMenuOpen}
        className="lg:hidden mobile-drawer bg-white border-t border-[#0c2340]/10 shadow-xl"
      >
        <div className="mobile-drawer-inner">
          <nav
            aria-label="Menu móvel"
            className="site-container py-4 max-h-[calc(100dvh-72px)] overflow-y-auto flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => setIsMenuOpen(false)}
                className="min-h-[48px] flex items-center px-3.5 text-base font-medium text-[#0c2340] hover:bg-[#f4f7fb] active:bg-[#e9f0f7] rounded-xl transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="mt-3 pt-3 border-t border-[#0c2340]/10 flex flex-col gap-2.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => setIsMenuOpen(false)}
                className="btn-3d-whatsapp min-h-[50px] inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-5 text-sm sm:text-base font-semibold text-white rounded-full text-center"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Solicitar orçamento pelo WhatsApp</span>
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => setIsMenuOpen(false)}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 w-full py-3 px-5 text-sm font-semibold text-[#0c2340] bg-[#f4f7fb] hover:bg-[#e9f0f7] rounded-full transition-colors"
              >
                <InstagramIcon className="w-4 h-4 shrink-0" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
