import { ArrowRight } from 'lucide-react';
import aboutSuiteImage from '../assets/about-suite.jpg';
import { Container } from '../components/Container';
import { ImageRevealMask, RevealBlock } from '../components/MotionPrimitives';
import { SectionHeading } from '../components/SectionHeading';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[#1A3429]/10 bg-[#FDFCFA] py-16 sm:py-24"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <ImageRevealMask>
              <div className="group border border-[#C5AE87]/45 bg-[#F2EDE3] p-2 sm:p-3">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E7ECE7]">
                  <img
                    src={aboutSuiteImage}
                    alt="Minimalist private dental treatment suite at Ivory Dental Studio with cream ergonomic chair, natural oak and deep forest green cabinetry, and garden daylight"
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out md:group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </ImageRevealMask>
          </div>

          <RevealBlock delay={0.08} className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeading
              titleId="about-heading"
              eyebrow="About the Clinic"
              title="A patient-first studio built around calm and trust."
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#4C5650]">
              <p>
                Ivory Dental Studio was conceived around a straightforward idea: high-standard
                dental care feels very different when the space is quiet, the schedule is
                respectful, and every decision is explained without pressure.
              </p>
              <p>
                From routine preventive maintenance to restorative and cosmetic care, our focus is
                on preserving healthy natural structure, maintaining clear communication, and making
                each visit feel steady and predictable.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#appointment"
                className="group inline-flex items-center justify-center gap-2 rounded-sm bg-[#1A3429] px-7 py-3.5 text-sm font-medium tracking-wide text-[#FAF8F4] transition-colors hover:bg-[#12261E]"
              >
                <span>Book an Appointment</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-sm border border-[#1A3429]/25 px-7 py-3.5 text-sm font-medium tracking-wide text-[#1A3429] transition-colors hover:border-[#1A3429] hover:bg-[#F2EDE3]"
              >
                Contact Our Clinic
              </a>
            </div>
          </RevealBlock>
        </div>
      </Container>
    </section>
  );
}
