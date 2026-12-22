import { ArrowDown } from 'lucide-react';
import { BRAND, IMAGES, buildWhatsAppUrl } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Hero() {
  return (
    <section id="inicio" className="relative w-full">
      {/* Main Hero Banner — adaptive across 320px phones, landscape, tablets, desktop & 4K */}
      <div className="relative w-full min-h-[480px] sm:min-h-[560px] lg:min-h-[640px] 2xl:min-h-[720px] flex items-center overflow-hidden bg-[#0c2340]">
        <SafeImage
          src={IMAGES.hero}
          alt="Sala iluminada com sofá bege higienizado pela YANNIS HIGIENIZAÇÃO"
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Measured Contrast Scrim for WCAG AA Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#071526]/82 via-[#0c2340]/76 to-[#071526]/86 lg:bg-gradient-to-r lg:from-[#071526]/92 lg:via-[#0c2340]/74 lg:to-[#0c2340]/20"
        />

        <div className="relative z-10 site-container py-14 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#cfe0f5] mb-3.5 sm:mb-4">
              {BRAND.experience} <span aria-hidden="true">·</span> {BRAND.location}
            </p>

            <h1 className="font-display text-[clamp(1.85rem,4.6vw,3.85rem)] font-bold leading-[1.09] tracking-tight text-white [text-wrap:balance]">
              Devolva o cuidado e a limpeza que seu ambiente merece.
            </h1>

            <p className="mt-5 sm:mt-6 text-[clamp(0.95rem,1.3vw,1.125rem)] leading-relaxed text-[#e6effa] max-w-xl">
              Higienização profissional de sofás, colchões, poltronas, cadeiras, tapetes e bancos automotivos com dedicação e atendimento direto em {BRAND.locationShort}.
            </p>

            <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-whatsapp min-h-[52px] inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold text-white rounded-full text-center leading-tight sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c2340] focus-visible:ring-[#249c59]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Solicitar orçamento pelo WhatsApp</span>
              </a>

              <a
                href="#antes-depois"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/12 hover:bg-white/20 border border-white/30 backdrop-blur-sm rounded-full transition-colors text-center sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Ver antes e depois</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Clean 4-Column Service Highlights Strip */}
      <div className="bg-white border-b border-[#0c2340]/8">
        <div className="site-container py-7 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
            <div>
              <p className="font-display text-base font-bold text-[#0c2340]">
                {BRAND.experience}
              </p>
              <p className="mt-1 text-sm text-[#526a80]">
                Cuidado e atenção aos detalhes em cada atendimento.
              </p>
            </div>
            <div>
              <p className="font-display text-base font-bold text-[#0c2340]">
                Atendimento em {BRAND.locationShort}
              </p>
              <p className="mt-1 text-sm text-[#526a80]">
                Vamos até sua residência ou empresa no horário combinado.
              </p>
            </div>
            <div>
              <p className="font-display text-base font-bold text-[#0c2340]">
                Residencial, comercial e automotivo
              </p>
              <p className="mt-1 text-sm text-[#526a80]">
                Sofás, colchões, poltronas, cadeiras, tapetes e bancos.
              </p>
            </div>
            <div>
              <p className="font-display text-base font-bold text-[#0c2340]">
                WhatsApp direto
              </p>
              <p className="mt-1 text-sm text-[#526a80] tabular-nums">
                Solicite seu orçamento pelo {BRAND.phoneDisplay}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
