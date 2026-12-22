import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import {
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
  buildWhatsAppUrl,
} from '../data/siteData';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

const FILTER_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'estofados', label: 'Sofás e estofados' },
  { id: 'colchoes-tapetes', label: 'Colchões e tapetes' },
  { id: 'automotivo', label: 'Automotivo' },
];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('todos');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems: GalleryItem[] =
    activeFilter === 'todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const handleFilterChange = (category: GalleryCategory) => {
    setActiveFilter(category);
    setSelectedIndex(null);
  };

  const activeItem =
    selectedIndex !== null ? visibleItems[selectedIndex] : null;

  return (
    <section
      id="galeria"
      data-reveal
      className="reveal-section section-space bg-[#f4f7fb] border-y border-[#0c2340]/8"
    >
      <div className="site-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1660b2] mb-2">
              Galeria
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-bold tracking-tight text-[#0c2340] leading-[1.15] [text-wrap:balance]">
              Ambientes renovados com cuidado em cada detalhe
            </h2>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filtrar galeria por categoria"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#0c2340]/10 rounded-2xl sm:rounded-full self-start w-full sm:w-auto shadow-[inset_0_1px_2px_rgba(12,35,64,0.05)]"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`min-h-[40px] flex-1 sm:flex-none px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-xl sm:rounded-full transition-all text-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1660b2] ${
                    isActive
                      ? 'btn-3d-navy text-white'
                      : 'text-[#2c4660] hover:text-[#0c2340] hover:bg-[#f4f7fb]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Depth Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Ampliar fotografia: ${item.title}`}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#e9f0f7] border border-[#0c2340]/10 media-depth text-left transition-transform duration-300 [@media(hover:hover)]:hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1660b2]"
            >
              <SafeImage
                src={item.image}
                alt={item.alt}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="w-full h-full object-cover object-center transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-[1.04]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071526]/86 via-[#071526]/20 to-transparent opacity-92 [@media(hover:hover)]:group-hover:opacity-100 transition-opacity"
              />

              <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/92 text-[#0c2340] shadow-md flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </div>

              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white">
                <p className="text-xs text-[#cfe0f5] mb-1">
                  {item.categoryLabel}
                </p>
                <p className="font-display text-base sm:text-lg font-semibold leading-snug">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal — safe for landscape mobile, notch & tablets */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-[#071526]/92 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 pt-[max(0.75rem,env(safe-area-inset-top,0px))] pb-[max(0.75rem,env(safe-area-inset-bottom,0px))]"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92dvh] overflow-y-auto bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-white/20"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Fechar visualização"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-11 h-11 rounded-full bg-white/95 text-[#0c2340] hover:bg-white shadow-md flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1660b2]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full bg-[#071526]">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.alt}
                sizes="(max-width: 1024px) 100vw, 896px"
                className="w-full h-full object-cover"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Foto anterior"
                    className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/92 hover:bg-white text-[#0c2340] shadow-md flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1660b2]"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Próxima foto"
                    className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/92 hover:bg-white text-[#0c2340] shadow-md flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1660b2]"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#526a80] tabular-nums mb-1">
                  {activeItem.categoryLabel} <span aria-hidden="true">·</span>{' '}
                  {selectedIndex + 1} / {visibleItems.length}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#0c2340]">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#526a80] mt-1">
                  {activeItem.subtitle}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(activeItem.whatsappContext)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-whatsapp min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-full text-center sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1e884d]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Solicitar orçamento</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
