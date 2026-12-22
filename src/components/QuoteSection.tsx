import { useState } from 'react';
import { Phone, MapPin } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/siteData';
import { WhatsAppIcon } from './WhatsAppIcon';
import { InstagramIcon } from './InstagramIcon';

const SERVICE_OPTIONS = [
  'Sofá',
  'Colchão',
  'Poltronas ou cadeiras',
  'Tapete ou carpete',
  'Bancos automotivos',
  'Mais de um item',
] as const;

const PERIOD_OPTIONS = ['Manhã', 'Tarde', 'A combinar'] as const;

export function QuoteSection() {
  const [selectedService, setSelectedService] = useState<string>(SERVICE_OPTIONS[0]);
  const [neighborhood, setNeighborhood] = useState('');
  const [period, setPeriod] = useState<string>('A combinar');
  const [notes, setNotes] = useState('');

  const buildCustomMessage = () => {
    const parts: string[] = [`Serviço: ${selectedService}.`];
    if (neighborhood.trim()) {
      parts.push(`Bairro: ${neighborhood.trim()}.`);
    }
    if (period !== 'A combinar') {
      parts.push(`Melhor período: ${period}.`);
    }
    if (notes.trim()) {
      parts.push(`Detalhes: ${notes.trim()}.`);
    }
    return buildWhatsAppUrl(parts.join(' '));
  };

  return (
    <section
      id="orcamento"
      data-reveal
      className="reveal-section section-space ambient-grid bg-white"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Direct Call to Action */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#1660b2] mb-2">
              Solicite seu orçamento
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-bold tracking-tight text-[#0c2340] leading-[1.15] [text-wrap:balance]">
              Solicite agora seu orçamento sem compromisso
            </h2>
            <p className="mt-4 sm:mt-5 text-sm sm:text-base leading-relaxed text-[#2c4660] max-w-xl">
              Não espere a sujeira se acumular ainda mais. Fale com a <strong>{BRAND.name}</strong> pelo WhatsApp ou monte sua mensagem ao lado para receber um atendimento ágil e personalizado em {BRAND.locationShort}.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5 sm:gap-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-whatsapp min-h-[52px] inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold text-white rounded-full text-center sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1e884d]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Chamar no WhatsApp agora</span>
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0c2340] bg-[#f4f7fb] hover:bg-[#e9f0f7] border border-[#0c2340]/12 rounded-full transition-colors text-center sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1660b2]"
              >
                <InstagramIcon className="w-4 h-4 shrink-0" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>

            <div className="mt-9 sm:mt-10 pt-7 sm:pt-8 border-t border-[#0c2340]/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Phone
                  className="w-5 h-5 text-[#1660b2] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#526a80]">
                    WhatsApp
                  </p>
                  <a
                    href={BRAND.phoneHref}
                    className="mt-0.5 block font-display text-lg font-bold text-[#0c2340] hover:text-[#1660b2] transition-colors tabular-nums"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-[#1660b2] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#526a80]">
                    Localização
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-[#0c2340]">
                    {BRAND.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D WhatsApp Quote Builder (16px inputs prevent iOS zoom!) */}
          <div className="lg:col-span-6">
            <div className="panel-3d rounded-3xl p-5 sm:p-9 space-y-5">
              <div>
                <h3 className="font-display text-xl font-bold text-[#0c2340]">
                  Monte seu pedido em segundos
                </h3>
                <p className="mt-1 text-sm text-[#526a80]">
                  Ao clicar no botão abaixo, sua mensagem já abre preenchida no WhatsApp da empresa.
                </p>
              </div>

              <div>
                <label
                  htmlFor="quote-service"
                  className="block text-sm font-medium text-[#0c2340] mb-1.5"
                >
                  O que você deseja higienizar?
                </label>
                <select
                  id="quote-service"
                  value={selectedService}
                  onChange={(event) => setSelectedService(event.target.value)}
                  className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-[#0c2340]/15 text-base sm:text-sm text-[#0c2340] shadow-[inset_0_1px_2px_rgba(12,35,64,0.04)] focus:outline-none focus:ring-2 focus:ring-[#1660b2]"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="quote-neighborhood"
                    className="block text-sm font-medium text-[#0c2340] mb-1.5"
                  >
                    Seu bairro (opcional)
                  </label>
                  <input
                    id="quote-neighborhood"
                    type="text"
                    autoComplete="address-level3"
                    value={neighborhood}
                    onChange={(event) => setNeighborhood(event.target.value)}
                    placeholder="Ex.: Centro"
                    className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-[#0c2340]/15 text-base sm:text-sm text-[#0c2340] placeholder:text-[#7c93a8] shadow-[inset_0_1px_2px_rgba(12,35,64,0.04)] focus:outline-none focus:ring-2 focus:ring-[#1660b2]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-period"
                    className="block text-sm font-medium text-[#0c2340] mb-1.5"
                  >
                    Melhor período
                  </label>
                  <select
                    id="quote-period"
                    value={period}
                    onChange={(event) => setPeriod(event.target.value)}
                    className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-[#0c2340]/15 text-base sm:text-sm text-[#0c2340] shadow-[inset_0_1px_2px_rgba(12,35,64,0.04)] focus:outline-none focus:ring-2 focus:ring-[#1660b2]"
                  >
                    {PERIOD_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="block text-sm font-medium text-[#0c2340] mb-1.5"
                >
                  Observações (opcional)
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Ex.: Sofá retrátil de 3 lugares ou colchão de casal"
                  className="w-full p-3.5 rounded-xl bg-white border border-[#0c2340]/15 text-base sm:text-sm text-[#0c2340] placeholder:text-[#7c93a8] shadow-[inset_0_1px_2px_rgba(12,35,64,0.04)] resize-none focus:outline-none focus:ring-2 focus:ring-[#1660b2]"
                />
              </div>

              <a
                href={buildCustomMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-whatsapp min-h-[52px] w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 text-sm sm:text-base font-semibold text-white rounded-full text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1e884d]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Enviar orçamento pelo WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
