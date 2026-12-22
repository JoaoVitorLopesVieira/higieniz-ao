import { ExternalLink } from 'lucide-react';
import { BRAND, IMAGES } from '../data/siteData';
import { InstagramIcon } from './InstagramIcon';
import { SafeImage } from './SafeImage';

export function InstagramSection() {
  return (
    <section
      id="instagram"
      data-reveal
      className="reveal-section section-space bg-[#f4f7fb] border-y border-[#0c2340]/8"
    >
      <div className="site-container">
        <div className="panel-3d rounded-3xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Copy & CTA */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#1660b2] mb-2">
              Redes sociais
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-bold tracking-tight text-[#0c2340] leading-[1.15] [text-wrap:balance]">
              Acompanhe a {BRAND.name}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#2c4660] max-w-xl">
              Veja nossos conteúdos, acompanhe nosso trabalho e descubra como manter seus estofados sempre bem cuidados.
            </p>

            <div className="mt-6 flex items-center gap-3 text-sm sm:text-base text-[#0c2340]">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white flex items-center justify-center shadow-[0_10px_20px_-8px_rgba(221,42,123,0.45)] shrink-0">
                <InstagramIcon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="font-display font-bold leading-tight truncate">
                  {BRAND.instagramHandle}
                </p>
                <p className="text-xs text-[#526a80]">
                  Perfil oficial no Instagram
                </p>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-navy min-h-[52px] inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base font-semibold text-white rounded-full text-center sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0c2340]"
              >
                <InstagramIcon className="w-5 h-5 shrink-0" />
                <span>Seguir no Instagram</span>
                <ExternalLink className="w-4 h-4 shrink-0 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Honest 3D Profile Visual Preview (No fabricated posts or metrics) */}
          <div className="lg:col-span-6">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir perfil ${BRAND.instagramHandle} no Instagram`}
              className="block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1660b2] rounded-2xl"
            >
              <div className="grid grid-cols-2 gap-3 sm:gap-4 pb-3 sm:pb-4">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden media-depth bg-white border border-[#0c2340]/8">
                  <SafeImage
                    src={IMAGES.sofa}
                    alt="Conteúdo ilustrativo de higienização de sofá"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="w-full h-full object-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-[1.03]"
                  />
                </div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden media-depth bg-white border border-[#0c2340]/8 translate-y-2.5 sm:translate-y-4">
                  <SafeImage
                    src={IMAGES.mattress}
                    alt="Conteúdo ilustrativo de higienização de colchão"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="w-full h-full object-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-[1.03]"
                  />
                </div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden media-depth bg-white border border-[#0c2340]/8">
                  <SafeImage
                    src={IMAGES.rug}
                    alt="Conteúdo ilustrativo de higienização de tapete"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="w-full h-full object-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-[1.03]"
                  />
                </div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden media-depth bg-white border border-[#0c2340]/8 translate-y-2.5 sm:translate-y-4">
                  <SafeImage
                    src={IMAGES.car}
                    alt="Conteúdo ilustrativo de higienização automotiva"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="w-full h-full object-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-[1.03]"
                  />
                </div>
              </div>
              <p className="mt-5 text-xs text-center text-[#526a80]">
                Imagens ilustrativas. Acesse {BRAND.instagramHandle} para acompanhar as publicações reais da empresa.
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
