import { HOW_IT_WORKS_STEPS, buildWhatsAppUrl } from '../data/siteData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      data-reveal
      className="reveal-section section-space bg-white border-b border-[#0c2340]/8"
    >
      <div className="site-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1660b2] mb-2">
              Simples e transparente
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-bold tracking-tight text-[#0c2340] leading-[1.15] [text-wrap:balance]">
              Como funciona nosso serviço?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#526a80]">
              Um processo direto em quatro etapas para você agendar com facilidade e tranquilidade em Arinos – MG.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d-whatsapp min-h-[48px] inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white rounded-full text-center sm:whitespace-nowrap self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1e884d]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Começar pelo WhatsApp</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <article
              key={step.number}
              className="card-3d rounded-2xl p-6 sm:p-7 flex flex-col gap-4 sm:gap-5 relative"
            >
              <div className="flex items-center justify-between">
                <span className="emblem-3d w-12 h-12 rounded-2xl font-display text-lg font-bold text-white flex items-center justify-center tabular-nums">
                  {step.number}
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#0c2340]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#2c4660]">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
