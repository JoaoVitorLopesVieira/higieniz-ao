import { Wind, Droplets, Sparkles, Shield, Home } from 'lucide-react';
import { WHY_CLEAN_ITEMS, buildWhatsAppUrl } from '../data/siteData';
import { WhatsAppIcon } from './WhatsAppIcon';

const ICONS = [Wind, Droplets, Sparkles, Shield, Home] as const;

export function WhyCleanSection() {
  return (
    <section
      id="por-que-higienizar"
      data-reveal
      className="reveal-section section-space bg-[#f4f7fb] border-b border-[#0c2340]/8"
    >
      <div className="site-container">
        <div className="max-w-2xl mb-10 sm:mb-14">
          <p className="text-sm font-medium text-[#1660b2] mb-2">
            Valor e cuidado diário
          </p>
          <h2 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-bold tracking-tight text-[#0c2340] leading-[1.15] [text-wrap:balance]">
            Por que higienizar seus estofados?
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#526a80]">
            Cuide do conforto e da limpeza da sua casa. Entenda como a higienização regular faz diferença na aparência e na conservação das peças que você utiliza todos os dias.
          </p>
        </div>

        {/* Asymmetric 3D Bento Grid for the 5 Persuasive Reasons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6">
          {WHY_CLEAN_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const spanClass =
              idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <article
                key={item.id}
                className={`card-3d rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-4 ${spanClass}`}
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#e7f0fa] to-[#d6e5f5] border border-[#1660b2]/15 text-[#1660b2] flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] mb-4 sm:mb-5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#0c2340]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#2c4660]">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Strong Closing Call to Action */}
        <div className="mt-8 sm:mt-10 panel-3d rounded-3xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="font-display text-[clamp(1.35rem,2.4vw,1.9rem)] font-bold tracking-tight text-[#0c2340] leading-snug [text-wrap:balance]">
              Seu sofá faz parte da sua casa. Cuide dele como ele merece!
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#526a80]">
              Dê uma nova atenção aos estofados que você utiliza todos os dias. Solicite seu orçamento sem compromisso.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl('Quero higienizar meu estofado.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d-whatsapp min-h-[52px] inline-flex items-center justify-center gap-2.5 w-full lg:w-auto px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold text-white rounded-full text-center leading-tight sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1e884d]"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>Quero higienizar meu estofado</span>
          </a>
        </div>
      </div>
    </section>
  );
}
