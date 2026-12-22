import { useEffect } from 'react';
import { DIFFERENTIALS, buildWhatsAppUrl } from './data/siteData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ExperienceSection } from './components/ExperienceSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { WhyCleanSection } from './components/WhyCleanSection';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { GallerySection } from './components/GallerySection';
import { InstagramSection } from './components/InstagramSection';
import { QuoteSection } from './components/QuoteSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { WhatsAppIcon } from './components/WhatsAppIcon';

export default function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]')
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-hidden');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
    );

    sections.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.94) {
        el.classList.add('reveal-hidden');
      }
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-white text-[#0c2340]">
      {/* Accessible Skip Link for Keyboard & Screen Reader Users */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#0c2340] focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Pular para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal" className="flex-1">
        {/* Banner Principal */}
        <Hero />

        {/* Autoridade e Mais de 6 Anos de Experiência */}
        <ExperienceSection />

        {/* Antes e Depois: Veja a Transformação */}
        <BeforeAfterSection />

        {/* Por Que Higienizar Seus Estofados? */}
        <WhyCleanSection />

        {/* Serviços */}
        <ServicesSection />

        {/* Como Funciona Nosso Serviço? */}
        <HowItWorksSection />

        {/* Galeria de Fotografias */}
        <GallerySection />

        {/* Por Que Escolher a YANNIS HIGIENIZAÇÃO? */}
        <section
          id="diferenciais"
          data-reveal
          className="reveal-section section-space ambient-navy text-white"
        >
          <div className="site-container">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#8cc0f5] mb-2">
                  Nossos diferenciais
                </p>
                <h2 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-bold tracking-tight text-white leading-[1.15] [text-wrap:balance]">
                  Por que escolher a YANNIS HIGIENIZAÇÃO?
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#cfe0f5] max-w-md">
                Mais de 6 anos de experiência com foco em cuidado, atenção aos detalhes e facilidade no atendimento em Arinos – MG.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {DIFFERENTIALS.slice(0, 6).map((item) => (
                <article
                  key={item.index}
                  className="card-3d-dark rounded-2xl p-6 sm:p-7"
                >
                  <p className="font-display text-sm font-semibold text-[#8cc0f5] tabular-nums mb-3">
                    {item.index}.
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#d6e2f0]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            {/* 7th Differential + Direct WhatsApp Conversion Strip */}
            {DIFFERENTIALS[6] && (
              <div className="mt-5 sm:mt-6 card-3d-dark rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="font-display text-sm font-semibold text-[#8cc0f5] tabular-nums mb-2">
                    {DIFFERENTIALS[6].index}.
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {DIFFERENTIALS[6].title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#d6e2f0]">
                    {DIFFERENTIALS[6].description}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-whatsapp min-h-[52px] inline-flex items-center justify-center gap-2.5 w-full lg:w-auto px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold text-white rounded-full text-center leading-tight sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08182b] focus-visible:ring-[#249c59]"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Solicitar orçamento pelo WhatsApp</span>
                </a>
              </div>
            )}
          </div>
        </section>

        {/* Instagram */}
        <InstagramSection />

        {/* Chamada para Solicitar Orçamento */}
        <QuoteSection />

        {/* Perguntas Frequentes */}
        <FaqSection />
      </main>

      {/* Rodapé Completo */}
      <Footer />

      {/* Botão Flutuante de WhatsApp */}
      <FloatingWhatsApp />
    </div>
  );
}
