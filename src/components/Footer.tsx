import { MapPin } from 'lucide-react';
import { BRAND, SERVICES, buildWhatsAppUrl } from '../data/siteData';
import { WhatsAppIcon } from './WhatsAppIcon';
import { InstagramIcon } from './InstagramIcon';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#071526] text-[#d6e2f0] pb-[calc(5rem+env(safe-area-inset-bottom,0px))] sm:pb-[calc(4rem+env(safe-area-inset-bottom,0px))]">
      <div className="site-container pt-14 sm:pt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <a
              href="#inicio"
              className="font-display text-xl font-bold tracking-tight text-white"
            >
              {BRAND.name}
            </a>
            <p className="mt-3 text-sm font-medium text-[#8cc0f5]">
              Mais de 6 anos de experiência em higienização.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#b9cde3] max-w-sm">
              Higienização profissional de sofás, colchões, poltronas, cadeiras, tapetes e bancos automotivos em {BRAND.location}.
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d-whatsapp mt-6 min-h-[46px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-full whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071526] focus-visible:ring-[#249c59]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Solicitar orçamento</span>
            </a>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-[#b9cde3]">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors inline-block py-0.5">
                  Início
                </a>
              </li>
              <li>
                <a href="#experiencia" className="hover:text-white transition-colors inline-block py-0.5">
                  Experiência
                </a>
              </li>
              <li>
                <a href="#antes-depois" className="hover:text-white transition-colors inline-block py-0.5">
                  Antes e Depois
                </a>
              </li>
              <li>
                <a href="#por-que-higienizar" className="hover:text-white transition-colors inline-block py-0.5">
                  Por que higienizar
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-white transition-colors inline-block py-0.5">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#como-funciona" className="hover:text-white transition-colors inline-block py-0.5">
                  Como funciona
                </a>
              </li>
              <li>
                <a href="#duvidas" className="hover:text-white transition-colors inline-block py-0.5">
                  Dúvidas
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Serviços
            </h3>
            <ul className="space-y-2.5 text-sm text-[#b9cde3]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#servicos"
                    className="hover:text-white transition-colors inline-block py-0.5"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Contato
            </h3>
            <ul className="space-y-4 text-sm text-[#b9cde3]">
              <li className="flex items-start gap-2.5">
                <WhatsAppIcon className="w-4 h-4 text-[#43b874] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#91acc9]">WhatsApp</p>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-medium hover:text-[#43b874] transition-colors tabular-nums"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <InstagramIcon className="w-4 h-4 text-[#f08bb6] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#91acc9]">Instagram</p>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-medium hover:text-[#f08bb6] transition-colors break-all"
                  >
                    {BRAND.instagramHandle}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#7fb2ea] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs text-[#91acc9]">Localização</p>
                  <p className="text-white font-medium">{BRAND.location}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#91acc9]">
          <p>
            © {currentYear} {BRAND.name}. Todos os direitos reservados.
          </p>
          <p>Mais de 6 anos de experiência em {BRAND.location}.</p>
        </div>
      </div>
    </footer>
  );
}
