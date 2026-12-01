import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroStudioImage from '../assets/hero-studio.jpg';
import { Container } from '../components/Container';
import {
  ImageRevealMask,
  StaggerContainer,
  StaggerItem,
  useHydrated,
} from '../components/MotionPrimitives';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const hydrated = useHydrated();
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  const scrollToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    focusFieldId?: string
  ) => {
    event.preventDefault();
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (focusFieldId) {
        window.setTimeout(() => {
          document.getElementById(focusFieldId)?.focus({ preventScroll: true });
        }, 450);
      }
    }
  };

  return (
    <section ref={heroRef} id="home" className="relative overflow-hidden py-12 sm:py-16 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 hidden h-72 w-72 rounded-full border border-[#C5AE87]/25 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 bottom-10 hidden h-48 w-48 rounded-full border border-[#6C8070]/15 lg:block"
      />

      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <StaggerContainer immediate staggerDelay={0.07} className="lg:col-span-6">
            <StaggerItem>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[1px] w-7 bg-[#C5AE87]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6C8070]">
                  Calm, Personalised Dentistry
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.06] text-[#1A3429] sm:text-5xl lg:text-[3.65rem]">
                A Healthier Smile. A More Confident You.
              </h1>
            </StaggerItem>

            <StaggerItem>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4C5650] sm:text-lg">
                Thoughtful preventive, restorative, and aesthetic dental care tailored around your
                comfort, clear communication, and long-term oral wellbeing in an unhurried clinical
                setting.
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#appointment"
                  onClick={(e) => scrollToSection(e, 'appointment', 'appointment-fullName')}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#1A3429] px-7 py-4 text-sm font-semibold tracking-wide text-[#FAF8F4] transition-all duration-300 hover:bg-[#12261E] hover:shadow-[0_14px_30px_-14px_rgba(26,52,41,0.45)]"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#services"
                  onClick={(e) => scrollToSection(e, 'services')}
                  className="group inline-flex items-center justify-center gap-2 rounded-sm border border-[#1A3429]/25 bg-transparent px-7 py-4 text-sm font-semibold tracking-wide text-[#1A3429] transition-colors hover:border-[#1A3429] hover:bg-[#F2EDE3]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#6C8070] transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#1A3429]/12 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A3429]">
                    Patient-First Tempo
                  </p>
                  <p className="mt-1 text-sm text-[#4C5650]">
                    Dedicated consultation time with unhurried, plain-language explanations.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A3429]">
                    Tailored Care Plans
                  </p>
                  <p className="mt-1 text-sm text-[#4C5650]">
                    Individualised recommendations shaped around your clinical needs and comfort.
                  </p>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>

          <div className="lg:col-span-6">
            <motion.div
              style={hydrated && !shouldReduceMotion ? { y: parallaxY } : undefined}
              className="relative"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2.5 -top-2.5 hidden h-12 w-12 border-r border-t border-[#C5AE87] sm:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -left-2.5 hidden h-12 w-12 border-b border-l border-[#C5AE87] sm:block"
              />

              <ImageRevealMask immediate delay={0.1}>
                <div className="group relative border border-[#C5AE87]/45 bg-[#F2EDE3] p-2 sm:p-3">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#E7ECE7]">
                    <img
                      src={heroStudioImage}
                      alt="Sunlit interior of Ivory Dental Studio featuring warm ivory plaster walls, a honed stone reception counter, forest green seating, and a glass-walled dental suite"
                      width={1408}
                      height={768}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out md:group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </ImageRevealMask>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs tracking-wide text-[#6C8070]">
                <span>Architectural calm · Illustrative studio concept</span>
                <span className="font-serif italic text-[#1A3429]">Ivory Dental Studio</span>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
