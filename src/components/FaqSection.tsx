import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, buildWhatsAppUrl } from '../data/siteData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      data-reveal
      className="reveal-section section-space bg-[#f4f7fb] border-t border-[#0c2340]/8"
    >
      <div className="site-container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="text-sm font-medium text-[#1660b2] mb-2">
              Perguntas frequentes
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-bold tracking-tight text-[#0c2340] leading-[1.15] [text-wrap:balance]">
              Tire suas dúvidas antes de agendar
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#526a80]">
              Informações diretas sobre como funciona o atendimento e o orçamento pelo WhatsApp.
            </p>
          </div>

          <div className="panel-3d rounded-3xl divide-y divide-[#0c2340]/10 overflow-hidden bg-white">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    className="w-full min-h-[56px] px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between gap-4 text-left hover:bg-[#f4f7fb]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1660b2]"
                  >
                    <span className="font-display text-[15px] sm:text-lg font-semibold text-[#0c2340] leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#1660b2] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`${item.id}-panel`}
                      className="px-5 sm:px-8 pb-5 sm:pb-6 text-sm sm:text-base leading-relaxed text-[#2c4660]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-sm text-[#526a80]">
            Ficou com alguma outra dúvida?{' '}
            <a
              href={buildWhatsAppUrl('Tenho uma dúvida sobre os serviços.')}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1660b2] hover:text-[#0c2340] underline underline-offset-4 transition-colors"
            >
              Pergunte diretamente pelo WhatsApp
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
