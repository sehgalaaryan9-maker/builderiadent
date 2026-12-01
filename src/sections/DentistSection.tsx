import { Info } from 'lucide-react';
import dentistDemoImage from '../assets/dentist-demo.jpg';
import { Container } from '../components/Container';
import { ImageRevealMask, RevealBlock } from '../components/MotionPrimitives';
import { SectionHeading } from '../components/SectionHeading';
import { demoDentistProfile } from '../data/clinicContent';

export function DentistSection() {
  return (
    <section
      id="clinician"
      aria-labelledby="dentist-heading"
      className="border-b border-[#1A3429]/10 bg-[#FAF8F4] py-16 sm:py-24"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <ImageRevealMask>
              <div className="group border border-[#C5AE87]/45 bg-[#F2EDE3] p-2 sm:p-3">
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#E7ECE7]">
                  <img
                    src={dentistDemoImage}
                    alt="Fictional demonstration clinician portrait for Ivory Dental Studio wearing deep forest green clinical attire against a warm ivory wall"
                    width={900}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out md:group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </ImageRevealMask>
          </div>

          <RevealBlock delay={0.08} className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-sm border border-[#C5AE87]/60 bg-[#F2EDE3] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1A3429]">
              <Info className="h-3.5 w-3.5 text-[#6C8070]" aria-hidden="true" />
              <span>{demoDentistProfile.badge}</span>
            </div>

            <div className="mt-5">
              <SectionHeading
                titleId="dentist-heading"
                eyebrow="Clinical Leadership Concept"
                title={demoDentistProfile.name}
              />
              <p className="mt-2 text-sm font-medium tracking-wide text-[#6C8070]">
                {demoDentistProfile.role}
              </p>
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#4C5650]">
              {demoDentistProfile.summary}
            </p>

            <ul className="mt-6 space-y-3 border-t border-[#1A3429]/10 pt-6">
              {demoDentistProfile.approachPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-[#1B221E]">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5AE87]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div
              role="note"
              className="mt-7 rounded-sm border border-[#1A3429]/15 bg-[#FDFCFA] p-4 text-xs leading-relaxed text-[#4C5650]"
            >
              {demoDentistProfile.disclaimer}
            </div>
          </RevealBlock>
        </div>
      </Container>
    </section>
  );
}
