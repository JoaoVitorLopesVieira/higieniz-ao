import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BEFORE_AFTER_ITEMS, buildWhatsAppUrl } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function BeforeAfterSection() {
  const [activeId, setActiveId] = useState(BEFORE_AFTER_ITEMS[0].id);
  const [sliderPosition, setSliderPosition] = useState(50);

  const activeItem =
    BEFORE_AFTER_ITEMS.find((item) => item.id === activeId) ??
    BEFORE_AFTER_ITEMS[0];

  const handleSelectItem = (id: string) => {
    setActiveId(id);
    setSliderPosition(50);
  };

  return (
    <section
      id="antes-depois"
      data-reveal
      className="reveal-section section-space ambient-grid bg-white border-b border-[#0c2340]/8"
    >
      <div className="site-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1660b2] mb-2">
              Comparação visual
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-bold tracking-tight text-[#0c2340] leading-[1.15] [text-wrap:balance]">
              Antes e depois: veja a transformação
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#526a80]">
              Arraste a barra central para comparar o mesmo estofado antes e depois de uma higienização profunda.
            </p>
          </div>

          {/* Interactive Selector Tabs — responsive wrap for small phones */}
          <div
            role="tablist"
            aria-label="Selecionar tipo de estofado para comparar"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#f4f7fb] border border-[#0c2340]/10 rounded-2xl sm:rounded-full self-start w-full sm:w-auto shadow-[inset_0_1px_2px_rgba(12,35,64,0.06)]"
          >
            {BEFORE_AFTER_ITEMS.map((item) => {
              const isActive = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectItem(item.id)}
                  className={`min-h-[40px] flex-1 sm:flex-none px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-xl sm:rounded-full transition-all text-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1660b2] ${
                    isActive
                      ? 'btn-3d-navy text-white'
                      : 'text-[#2c4660] hover:text-[#0c2340] hover:bg-white/80'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3D Comparison Stage */}
        <div className="panel-3d rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 p-3 sm:p-6 bg-[#edf3f9]">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-2xl overflow-hidden media-depth select-none bg-[#0c2340]">
              {/* AFTER Layer (full base) */}
              <SafeImage
                src={activeItem.afterImage}
                alt={activeItem.afterAlt}
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
              />

              {/* BEFORE Layer (clipped by slider position) */}
              <div
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <SafeImage
                  src={activeItem.beforeImage}
                  alt={activeItem.beforeAlt}
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Subtle Labels */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 px-2.5 sm:px-3 py-1 rounded-md bg-[#08182b]/82 backdrop-blur-sm text-[11px] sm:text-xs font-semibold text-white tracking-wide"
              >
                Antes
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 px-2.5 sm:px-3 py-1 rounded-md bg-[#1a7b44]/90 backdrop-blur-sm text-[11px] sm:text-xs font-semibold text-white tracking-wide"
              >
                Depois
              </span>

              {/* Vertical Divider Line + Touch-Friendly Handle */}
              <div
                aria-hidden="true"
                style={{ left: `${sliderPosition}%` }}
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(7,21,38,0.65)]"
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#0c2340] shadow-[0_6px_18px_rgba(7,21,38,0.4)] border border-[#0c2340]/12 flex items-center justify-center">
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>

              {/* Accessible Range Control covering full image (pan-y preserves vertical scroll on mobile) */}
              <input
                type="range"
                min={5}
                max={95}
                value={sliderPosition}
                onChange={(event) => setSliderPosition(Number(event.target.value))}
                aria-label={`Comparar antes e depois: ${activeItem.title}`}
                style={{ touchAction: 'pan-y' }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10 m-0"
              />
            </div>

            <p className="mt-3 text-[11px] sm:text-xs text-[#526a80] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
              <span>Demonstração visual ilustrativa para exemplificar o cuidado da higienização.</span>
              <span className="tabular-nums font-medium text-[#2c4660] shrink-0">
                {sliderPosition}% antes / {100 - sliderPosition}% depois
              </span>
            </p>
          </div>

          {/* Side Details & Conversion CTA */}
          <div className="lg:col-span-4 p-6 sm:p-9 flex flex-col justify-between gap-6 sm:gap-8 bg-white">
            <div>
              <p className="text-xs font-medium text-[#1660b2] mb-2">
                {activeItem.label} <span aria-hidden="true">·</span> Demonstração ilustrativa
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0c2340]">
                {activeItem.title}
              </h3>
              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#2c4660]">
                {activeItem.description}
              </p>
              <p className="mt-4 sm:mt-5 text-sm font-medium text-[#0c2340]">
                Seu sofá está precisando de uma renovação? Não espere a sujeira se acumular ainda mais.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={buildWhatsAppUrl(activeItem.whatsappContext)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-whatsapp min-h-[50px] w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white rounded-full text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1e884d]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Solicitar orçamento</span>
              </a>
              <p className="text-center text-xs text-[#526a80]">
                Atendimento direto pelo WhatsApp em Arinos – MG.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
