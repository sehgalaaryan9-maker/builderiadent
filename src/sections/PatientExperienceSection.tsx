import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroStudioImage from '../assets/hero-studio.jpg';
import { Container } from '../components/Container';
import { RevealBlock, useHydrated } from '../components/MotionPrimitives';

export function PatientExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const hydrated = useHydrated();
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);

  const scrollToSection = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="relative isolate overflow-hidden bg-[#12261E] py-20 text-[#FAF8F4] sm:py-28 lg:py-32"
    >
      <motion.div
        aria-hidden="true"
        style={hydrated && !shouldReduceMotion ? { scale: imageScale } : undefined}
        className="absolute inset-0 -z-10"
      >
        <img
          src={heroStudioImage}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#12261E]/95 via-[#12261E]/80 to-[#12261E]/75" />
      </motion.div>

      <Container>
        <RevealBlock>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[1px] w-7 bg-[#C5AE87]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5AE87]">
                The Patient Experience
              </p>
            </div>

            <h2
              id="experience-heading"
              className="mt-4 font-serif text-3xl font-medium leading-[1.12] text-[#FAF8F4] sm:text-5xl"
            >
              Thoughtfully paced visits where your comfort sets the standard.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#E7ECE7]/90 sm:text-lg">
              From quiet arrival spaces and soft natural light to structured, pressure-free
              treatment conversations, every visit is designed to feel composed, respectful, and
              clear.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#appointment"
                onClick={(e) => scrollToSection(e, 'appointment')}
                className="group inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#C5AE87] px-7 py-4 text-sm font-semibold tracking-wide text-[#12261E] transition-colors hover:bg-[#DFCFAF]"
              >
                <span>Book an Appointment</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="inline-flex items-center justify-center rounded-sm border border-[#FAF8F4]/35 px-7 py-4 text-sm font-semibold tracking-wide text-[#FAF8F4] transition-colors hover:border-[#C5AE87] hover:text-[#C5AE87]"
              >
                Contact Our Clinic
              </a>
            </div>
          </div>
        </RevealBlock>
      </Container>
    </section>
  );
}
