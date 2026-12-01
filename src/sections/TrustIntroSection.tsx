import { Container } from '../components/Container';
import { RevealBlock, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { trustPillars } from '../data/clinicContent';

export function TrustIntroSection() {
  return (
    <section
      aria-labelledby="trust-intro-heading"
      className="border-y border-[#1A3429]/10 bg-[#F2EDE3]/70 py-14 sm:py-20"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <RevealBlock className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6C8070]">
              Our Approach to Care
            </p>
            <h2
              id="trust-intro-heading"
              className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1A3429] sm:text-4xl"
            >
              Dentistry grounded in patience, clarity, and comfort.
            </h2>
          </RevealBlock>

          <div className="lg:col-span-7">
            <RevealBlock delay={0.08}>
              <p className="text-base leading-relaxed text-[#4C5650] sm:text-[1.0625rem]">
                Visiting the dentist should never feel rushed or unclear. At Ivory Dental Studio,
                we focus on thoughtful listening, gentle clinical technique, and transparent
                treatment conversations so you feel informed and at ease at every step.
              </p>
            </RevealBlock>

            <StaggerContainer
              staggerDelay={0.08}
              className="mt-8 grid gap-6 border-t border-[#1A3429]/12 pt-8 sm:grid-cols-3"
            >
              {trustPillars.map((pillar) => (
                <StaggerItem key={pillar.title}>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#1A3429]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4C5650]">
                      {pillar.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </Container>
    </section>
  );
}
