import { Award, MapPin, ShieldCheck, Sparkles, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/siteData';
import { WhatsAppIcon } from './WhatsAppIcon';

const AUTHORITY_POINTS = [
  {
    icon: Award,
    label: 'Mais de 6 anos de experiência',
  },
  {
    icon: MapPin,
    label: 'Atendimento em Arinos – MG',
  },
  {
    icon: ShieldCheck,
    label: 'Compromisso com a qualidade',
  },
  {
    icon: Sparkles,
    label: 'Cuidado em cada serviço',
  },
  {
    icon: MessageCircle,
    label: 'Atendimento pelo WhatsApp',
  },
] as const;

export function ExperienceSection() {
  return (
    <section
      id="experiencia"
      data-reveal
      className="reveal-section section-space ambient-navy text-white relative overflow-hidden"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Sculptural 3D Experience Emblem */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="emblem-3d w-full max-w-[360px] rounded-3xl p-7 sm:p-10 text-center lg:text-left relative">
              <div
                aria-hidden="true"
                className="w-12 h-1 rounded-full bg-gradient-to-r from-[#8cc0f5] to-[#2e7dd1] mb-6 mx-auto lg:mx-0"
              />
              <p className="font-display text-[clamp(3.25rem,8vw,4.5rem)] font-bold tracking-tight text-white tabular-nums leading-none">
                +6 anos
              </p>
              <p className="mt-3 font-display text-lg sm:text-xl font-semibold text-[#cfe0f5]">
                no segmento de higienização
              </p>
              <div className="mt-7 pt-6 border-t border-white/15 flex items-center justify-center lg:justify-start gap-2.5 text-sm text-[#dbe9f8]">
                <MapPin className="w-4 h-4 text-[#8cc0f5] shrink-0" aria-hidden="true" />
                <span>{BRAND.location}</span>
              </div>
            </div>
          </div>

          {/* Authority Copy & 5 Highlights */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#8cc0f5] mb-2">
              Experiência e confiança
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-bold tracking-tight text-white leading-[1.15] [text-wrap:balance]">
              Mais de 6 anos transformando e cuidando dos seus estofados.
            </h2>
            <p className="mt-5 text-sm sm:text-base lg:text-lg leading-relaxed text-[#dbe7f4] max-w-2xl">
              A {BRAND.name} atua há mais de 6 anos no segmento, oferecendo serviços de higienização com dedicação, cuidado e atenção aos detalhes. Nosso compromisso é proporcionar ambientes mais limpos, agradáveis e confortáveis, cuidando dos estofados que fazem parte do seu dia a dia.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
              {AUTHORITY_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.label}
                    className="card-3d-dark rounded-xl px-4 py-3.5 flex items-center gap-3"
                  >
                    <Icon
                      className="w-5 h-5 text-[#8cc0f5] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-white">
                      {point.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 sm:mt-9">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-whatsapp min-h-[52px] inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold text-white rounded-full text-center leading-tight sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08182b] focus-visible:ring-[#249c59]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Solicite seu orçamento sem compromisso</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
