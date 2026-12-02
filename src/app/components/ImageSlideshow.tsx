import { useEffect, useState } from "react";

const galleryImages = Object.entries(import.meta.glob("../../assets/bilder/slide/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: "?url",
})) as Array<[string, string]>;

const INITIAL_VISIBLE_IMAGES = 5;

export function ImageSlideshow() {
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const [showAllImages, setShowAllImages] = useState(false);
  const images = galleryImages.map(([path, src]) => ({ path, src })).sort((a, b) => a.path.localeCompare(b.path));
  const visibleImages = showAllImages ? images : images.slice(0, INITIAL_VISIBLE_IMAGES);

  useEffect(() => {
    if (activeImage === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImage(null);
      if (event.key === "ArrowRight") setActiveImage((current) => current === null ? null : (current + 1) % images.length);
      if (event.key === "ArrowLeft") setActiveImage((current) => current === null ? null : (current - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeImage, images.length]);

  return (
    <section id="galerie" className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d91e50]">Gemeinsame Erinnerungen</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-[#082e45] sm:text-6xl">So sieht Teamgeist aus.</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#68777d]">Echte Momente von Tower & Friends. Alle Bilder stammen aus unserem eigenen Teamarchiv.</p>
        </div>

        <div className="relative">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {visibleImages.map((image) => {
              const index = images.findIndex((entry) => entry.path === image.path);
              return (
                <button key={image.path} type="button" onClick={() => setActiveImage(index)} className="group mb-4 block w-full break-inside-avoid overflow-hidden bg-[#eef0ed] text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-[#d91e50]" aria-label={`Teamfoto ${index + 1} vergrößern`}>
                  <img src={image.src} alt={`Tower & Friends – Teamfoto ${index + 1}`} loading="lazy" decoding="async" className="h-auto w-full transition duration-500 group-hover:scale-[1.025]" />
                  <span className="sr-only">Bild vergrößern</span>
                </button>
              );
            })}
          </div>

          {!showAllImages && images.length > INITIAL_VISIBLE_IMAGES && (
            <div className="absolute inset-x-0 bottom-0 flex h-48 items-end justify-center bg-gradient-to-t from-white via-white/95 to-transparent pb-2">
              <button
                type="button"
                onClick={() => setShowAllImages(true)}
                aria-expanded={false}
                className="border border-[#082e45] bg-white px-7 py-3 text-sm font-bold text-[#082e45] transition hover:bg-[#082e45] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d91e50]"
              >
                Alle {images.length} Bilder ansehen
              </button>
            </div>
          )}
        </div>

        {showAllImages && images.length > INITIAL_VISIBLE_IMAGES && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllImages(false)}
              aria-expanded={true}
              className="border border-[#082e45] px-7 py-3 text-sm font-bold text-[#082e45] transition hover:bg-[#082e45] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d91e50]"
            >
              Galerie einklappen
            </button>
          </div>
        )}
      </div>

      {activeImage !== null && images[activeImage] && (
        <div role="dialog" aria-modal="true" aria-label="Fotoansicht" className="fixed inset-0 z-50 flex items-center justify-center bg-[#031725]/95 p-4" onClick={() => setActiveImage(null)}>
          <button type="button" aria-label="Schließen" onClick={() => setActiveImage(null)} className="absolute right-5 top-5 z-10 rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white hover:bg-white/15">Schließen ×</button>
          <button type="button" aria-label="Vorheriges Bild" onClick={(event) => { event.stopPropagation(); setActiveImage((activeImage - 1 + images.length) % images.length); }} className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/15 px-4 py-3 text-2xl text-white hover:bg-white/30">‹</button>
          <img src={images[activeImage].src} alt={`Tower & Friends – Teamfoto ${activeImage + 1}`} className="max-h-[88vh] max-w-[86vw] object-contain" onClick={(event) => event.stopPropagation()} />
          <button type="button" aria-label="Nächstes Bild" onClick={(event) => { event.stopPropagation(); setActiveImage((activeImage + 1) % images.length); }} className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/15 px-4 py-3 text-2xl text-white hover:bg-white/30">›</button>
          <p className="absolute bottom-4 text-sm text-white/75">{activeImage + 1} / {images.length} · Mit den Pfeiltasten navigieren</p>
        </div>
      )}
    </section>
  );
}
