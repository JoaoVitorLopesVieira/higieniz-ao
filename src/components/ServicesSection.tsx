import { Check } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ServicesSection() {
  const [featuredService, ...otherServices] = SERVICES;

  return (
    <section
      id="servicos"
      data-reveal
      className="reveal-section section-space ambient-grid bg-white border-b border-[#0c2340]/8"
    >
      <div className="site-container">
        <div className="max-w-2xl mb-10 sm:mb-14">
          <p className="text-sm font-medium text-[#1660b2] mb-2">
            Nossos serviços
          </p>
          <h2 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-bold tracking-tight text-[#0c2340] leading-[1.15] [text-wrap:balance]">
            Higienização completa para estofados, tapetes e veículos
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#526a80]">
            Atendemos peças residenciais, comerciais e automotivas com atenção ao tipo de tecido e foco em devolver a sensação de limpeza ao seu ambiente.
          </p>
        </div>

        {/* Featured Primary Service 3D Split Card */}
        <article className="card-3d rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch mb-6 sm:mb-8">
          <div className="lg:col-span-7 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#e9f0f7]">
            <SafeImage
              src={featuredService.image}
              alt={featuredService.imageAlt}
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="w-full h-full object-cover object-center transition-transform duration-500 [@media(hover:hover)]:hover:scale-[1.03]"
            />
          </div>

          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-7 sm:gap-8">
            <div>
              <p className="text-xs font-medium text-[#526a80] tabular-nums mb-2.5 sm:mb-3">
                {featuredService.index}. {featuredService.category}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0c2340]">
                {featuredService.title}
              </h3>
              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#2c4660]">
                {featuredService.summary}
              </p>

              <ul className="mt-5 sm:mt-6 space-y-2.5">
                {featuredService.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm text-[#2c4660]"
                  >
                    <Check
                      className="w-4 h-4 text-[#1660b2] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <a
                href={buildWhatsAppUrl(featuredService.whatsappContext)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-whatsapp min-h-[50px] inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-white rounded-full text-center sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1e884d]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Solicitar orçamento</span>
              </a>
            </div>
          </div>
        </article>

        {/* Remaining Services 3D Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
          {otherServices.map((service) => (
            <article
              key={service.id}
              className="card-3d rounded-3xl overflow-hidden flex flex-col group"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#e9f0f7]">
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="w-full h-full object-cover object-center transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-medium text-[#526a80] tabular-nums mb-2">
                    {service.index}. {service.category}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0c2340]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#2c4660]">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm text-[#2c4660]"
                      >
                        <Check
                          className="w-4 h-4 text-[#1660b2] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <a
                    href={buildWhatsAppUrl(service.whatsappContext)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-3d-whatsapp min-h-[48px] inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white rounded-full text-center sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1e884d]"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Solicitar orçamento</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
