import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Info, X } from 'lucide-react';
import { Container } from '../components/Container';
import {
  EDITORIAL_EASE,
  RevealBlock,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { SectionHeading } from '../components/SectionHeading';
import { galleryItems } from '../data/clinicContent';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + galleryItems.length) % galleryItems.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % galleryItems.length));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrevious();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrevious]);

  const activeItem = activeIndex !== null ? galleryItems[activeIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-t border-[#1A3429]/10 bg-[#FDFCFA] py-16 sm:py-24"
    >
      <Container>
        <RevealBlock>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              titleId="gallery-heading"
              eyebrow="Dental Gallery"
              title="Inside the Ivory Dental Studio aesthetic."
              description="Explore the architectural tone, sunlit suites, and tranquil finishes designed to make every visit feel grounded and reassuring."
            />

            <div className="inline-flex items-center gap-2 self-start rounded-sm border border-[#C5AE87]/60 bg-[#F2EDE3] px-3.5 py-2 text-xs text-[#4C5650] md:self-auto">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#1A3429]" aria-hidden="true" />
              <span>Illustrative demonstration imagery — not actual clinic patients</span>
            </div>
          </div>
        </RevealBlock>

        <StaggerContainer
          staggerDelay={0.08}
          className="mt-12 grid gap-6 lg:grid-cols-12"
        >
          {galleryItems.map((item, index) => {
            const isFeatured = index === 0;

            return (
              <StaggerItem
                key={item.id}
                className={isFeatured ? 'lg:col-span-7' : 'lg:col-span-5'}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#1A3429]/12 bg-[#FAF8F4] transition-all duration-300 hover:border-[#C5AE87] md:hover:shadow-[0_18px_38px_-20px_rgba(26,52,41,0.2)]">
                  <button
                    type="button"
                    onClick={(event) => {
                      triggerRef.current = event.currentTarget;
                      setActiveIndex(index);
                    }}
                    aria-label={`Open lightbox view for ${item.title}`}
                    className="relative block w-full overflow-hidden bg-[#E7ECE7] text-left focus-visible:outline-offset-0"
                  >
                    <div
                      className={`w-full overflow-hidden ${
                        isFeatured ? 'aspect-[16/10]' : 'aspect-[16/10] lg:aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        width={1200}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-cover ${
                          index === 2 ? 'object-top' : 'object-center'
                        } transition-transform duration-700 ease-out md:group-hover:scale-105`}
                      />
                    </div>

                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-sm bg-[#1A3429]/88 px-3 py-1.5 text-[11px] font-medium tracking-wide text-[#FAF8F4] backdrop-blur-xs transition-colors group-hover:bg-[#1A3429]">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Detail</span>
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6C8070]">
                        {item.category}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl font-medium text-[#1A3429]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4C5650]">{item.caption}</p>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>

      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} — Gallery preview`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#12261E]/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-sm border border-[#C5AE87]/40 bg-[#FAF8F4] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#1A3429]/10 px-5 py-3.5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6C8070]">
                  {activeItem.category} · {activeIndex + 1} / {galleryItems.length}
                </p>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close gallery lightbox"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#1A3429]/15 text-[#1A3429] transition-colors hover:bg-[#F2EDE3]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative bg-[#1B221E]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="flex max-h-[65vh] w-full items-center justify-center overflow-hidden"
                  >
                    <img
                      src={activeItem.image}
                      alt={activeItem.alt}
                      className="max-h-[65vh] w-full object-contain"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous gallery image"
                  className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF8F4]/90 text-[#1A3429] shadow-md transition-colors hover:bg-[#FAF8F4]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next gallery image"
                  className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF8F4]/90 text-[#1A3429] shadow-md transition-colors hover:bg-[#FAF8F4]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[#1A3429]">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#4C5650]">{activeItem.caption}</p>
                </div>
                <p className="shrink-0 text-[11px] font-medium uppercase tracking-[0.14em] text-[#6C8070]">
                  Illustrative Demo Concept
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
