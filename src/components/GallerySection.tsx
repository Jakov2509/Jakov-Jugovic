import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  Maximize2,
  Minimize2,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  GALLERY_PHOTOS,
  SLEME_IMAGES,
  VIDEO_TOURS,
  type GalleryCategory,
  type GalleryPhoto,
} from '../data/villaData';
import { VillaImage } from './VillaImage';

type CategoryFilter = 'sve' | GalleryCategory;

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'sve', label: 'Sve fotografije' },
  { id: 'unutrasnjost', label: 'Unutrašnjost' },
  { id: 'terasa', label: 'Terasa i kupka' },
  { id: 'okolis', label: 'Okoliš' },
];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('sve');
  const [lightboxPhotos, setLightboxPhotos] = useState<GalleryPhoto[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);

  const filteredPhotos =
    selectedCategory === 'sve'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);

  const getCategoryCount = (cat: CategoryFilter) => {
    if (cat === 'sve') return GALLERY_PHOTOS.length;
    return GALLERY_PHOTOS.filter((p) => p.category === cat).length;
  };

  const openLightbox = (photos: GalleryPhoto[], index: number) => {
    setLightboxPhotos(photos);
    setActiveIndex(index);
    setIsZoomed(false);
  };

  const openFirstInFullscreen = () => {
    const photos = filteredPhotos.length > 0 ? filteredPhotos : GALLERY_PHOTOS;
    setLightboxPhotos(photos);
    setActiveIndex(0);
    setIsZoomed(false);
    requestAnimationFrame(() => {
      const node = lightboxRef.current;
      if (node && node.requestFullscreen && !document.fullscreenElement) {
        node.requestFullscreen().catch(() => {
          // Graceful fallback: edge-to-edge fixed viewport modal remains open
        });
      }
    });
  };

  const closeLightbox = async () => {
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // ignore
      }
    }
    setActiveIndex(null);
    setIsZoomed(false);
    setIsFullscreen(false);
  };

  const toggleFullscreen = async () => {
    const node = lightboxRef.current;
    if (!node) return;
    try {
      if (!document.fullscreenElement) {
        if (node.requestFullscreen) {
          await node.requestFullscreen();
        }
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    if (activeIndex === null || lightboxPhotos.length === 0) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        setIsZoomed(false);
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % lightboxPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setIsZoomed(false);
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + lightboxPhotos.length) % lightboxPhotos.length
        );
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, lightboxPhotos.length]);

  const activePhoto =
    activeIndex !== null && lightboxPhotos[activeIndex]
      ? lightboxPhotos[activeIndex]
      : null;

  return (
    <section id="galerija" className="py-16 sm:py-24 border-t border-[#E4E2DC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header + Category Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E4E2DC]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#545852]">Fotografije i video kuće</p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#181A18] tracking-tight [text-wrap:balance]">
              Galerija kuće, okućnice i drvene kupke
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Kategorije galerije"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE8E1] rounded-lg"
            >
              {CATEGORY_TABS.map((tab) => {
                const isActive = selectedCategory === tab.id;
                const count = getCategoryCount(tab.id);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2C4434] ${
                      isActive
                        ? 'bg-white text-[#181A18] shadow-xs'
                        : 'text-[#545852] hover:text-[#181A18]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="ml-1.5 text-xs text-[#737770] tabular-nums">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={openFirstInFullscreen}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#181A18] bg-white border border-[#D8D5CD] hover:border-[#2C4434] hover:text-[#2C4434] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2C4434]"
            >
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
              <span>Preko cijelog ekrana</span>
            </button>
          </div>
        </div>

        {/* Compact Uniform Grid for All Room & Property Photos */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {filteredPhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => openLightbox(filteredPhotos, index)}
              className="group relative overflow-hidden rounded-xl bg-[#ECEAE4] text-left aspect-[4/3] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C4434]"
            >
              <VillaImage
                src={photo.image}
                alt={photo.alt}
                title={photo.title}
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] text-white/85 truncate">
                    {photo.zone}
                  </div>
                  <div className="mt-0.5 text-xs sm:text-sm font-medium text-white line-clamp-2 leading-snug">
                    {photo.title}
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur-xs text-white flex items-center justify-center shrink-0 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                >
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Video obilazak kuće */}
        <div className="mt-14 pt-12 border-t border-[#E4E2DC]">
          {VIDEO_TOURS.map((video) => {
            const isPlaying = activeVideoId === video.id;
            return (
              <div
                key={video.id}
                className="bg-white border border-[#E4E2DC] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-7 aspect-video bg-[#181A18] relative">
                  {isPlaying ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveVideoId(video.id)}
                      className="w-full h-full relative group cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                      aria-label={`Pokreni video: ${video.title}`}
                    >
                      <VillaImage
                        src={SLEME_IMAGES.heroHouse}
                        alt={video.title}
                        title={video.title}
                        className="w-full h-full object-cover opacity-85 group-hover:opacity-75 transition-opacity"
                      />
                      <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center gap-3 text-white p-4">
                        <span className="w-14 h-14 rounded-full bg-[#2C4434] group-hover:bg-[#213428] transition-colors flex items-center justify-center shadow-lg">
                          <Play className="w-6 h-6 ml-0.5" aria-hidden="true" />
                        </span>
                        <span className="text-sm font-medium">Pokreni video</span>
                      </div>
                    </button>
                  )}
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-sm font-medium text-[#545852]">Video obilazak</p>
                    <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-[#181A18]">
                      {video.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-[#545852]">
                      {video.subtitle}
                    </p>
                  </div>

                  <div>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#181A18] border border-[#D8D5CD] hover:border-[#2C4434] hover:text-[#2C4434] rounded-lg transition-colors"
                    >
                      <span>Otvori na YouTubeu</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Advanced Fullscreen Lightbox Viewer */}
      {activePhoto && activeIndex !== null && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Pregled fotografije: ${activePhoto.title}`}
          className="fixed inset-0 z-50 bg-[#0F110F] text-white flex flex-col justify-between p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-sm text-white/85 min-w-0">
              <span className="tabular-nums font-medium shrink-0">
                {activeIndex + 1} / {lightboxPhotos.length}
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="truncate">{activePhoto.categoryLabel}</span>
              <span aria-hidden="true" className="hidden sm:inline text-white/40">
                ·
              </span>
              <span className="hidden sm:inline truncate text-white/65">
                {activePhoto.zone}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsZoomed((z) => !z)}
                aria-label={isZoomed ? 'Smanji prikaz' : 'Uvećaj fotografiju'}
                className="inline-flex items-center gap-2 px-3 py-2.5 min-h-[44px] rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-medium text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
              >
                {isZoomed ? (
                  <>
                    <ZoomOut className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Uklopi</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Uvećaj</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={
                  isFullscreen
                    ? 'Izađi iz prikaza preko cijelog ekrana'
                    : 'Prikaži preko cijelog ekrana'
                }
                className="inline-flex items-center gap-2 px-3 py-2.5 min-h-[44px] rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-medium text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Izađi</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Cijeli ekran</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Zatvori galeriju"
                className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="flex-1 min-h-0 max-w-7xl w-full mx-auto my-3 sm:my-4 flex items-center gap-2 sm:gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setIsZoomed(false);
                setActiveIndex(
                  (activeIndex - 1 + lightboxPhotos.length) %
                    lightboxPhotos.length
                );
              }}
              aria-label="Prethodna fotografija"
              className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex-1 h-full flex items-center justify-center overflow-auto rounded-lg">
              <VillaImage
                src={activePhoto.image}
                alt={activePhoto.alt}
                title={activePhoto.title}
                className={`rounded-lg transition-transform duration-200 ${
                  isZoomed
                    ? 'max-w-none w-[135%] sm:w-[125%] h-auto cursor-zoom-out'
                    : 'max-h-full max-w-full object-contain cursor-zoom-in'
                }`}
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setIsZoomed(false);
                setActiveIndex((activeIndex + 1) % lightboxPhotos.length);
              }}
              aria-label="Sljedeća fotografija"
              className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div
            className="max-w-5xl w-full mx-auto space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <div className="font-editorial text-xl sm:text-2xl font-medium text-white">
                {activePhoto.title}
              </div>
              <p className="mt-0.5 text-xs sm:text-sm text-white/75 max-w-2xl mx-auto">
                {activePhoto.caption}
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 overflow-x-auto py-1">
              {lightboxPhotos.map((thumb, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => {
                      setIsZoomed(false);
                      setActiveIndex(idx);
                    }}
                    aria-label={`Prikaži fotografiju ${thumb.title}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`relative w-14 h-10 sm:w-16 sm:h-12 rounded-md overflow-hidden shrink-0 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                      isCurrent
                        ? 'ring-2 ring-white opacity-100'
                        : 'opacity-45 hover:opacity-80'
                    }`}
                  >
                    <VillaImage
                      src={thumb.image}
                      alt={thumb.alt}
                      title={thumb.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
