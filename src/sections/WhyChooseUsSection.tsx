import { ArrowRight, Check } from 'lucide-react';
import { Container } from '../components/Container';
import { RevealBlock, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { SectionHeading } from '../components/SectionHeading';
import { whyChooseUsItems } from '../data/clinicContent';

export function WhyChooseUsSection() {
  return (
    <section
      id="approach"
      aria-labelledby="why-choose-heading"
      className="bg-[#1A3429] py-16 text-[#FAF8F4] sm:py-24"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <RevealBlock>
              <SectionHeading
                titleId="why-choose-heading"
                eyebrow="Why Choose Us"
                title="Thoughtful care shaped around how patients actually feel."
                description="Every detail of the clinic experience is structured to remove uncertainty—from calm scheduling to clear, unhurried conversations."
                theme="dark"
              />

              <div className="mt-8">
                <a
                  href="#appointment"
                  className="group inline-flex items-center justify-center gap-2 rounded-sm border border-[#C5AE87] bg-[#C5AE87] px-7 py-3.5 text-sm font-medium tracking-wide text-[#12261E] transition-colors hover:bg-[#DFCFAF]"
                >
                  <span>Plan Your Visit</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </RevealBlock>
          </div>

          <div className="lg:col-span-7">
            <StaggerContainer staggerDelay={0.07}>
              <ol className="divide-y divide-[#FAF8F4]/15 border-y border-[#FAF8F4]/15">
                {whyChooseUsItems.map((item) => (
                  <StaggerItem key={item.number}>
                    <li className="py-7 first:pt-2 last:pb-2 sm:py-8">
                      <div className="flex items-start gap-5">
                        <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#C5AE87]/50 text-xs font-semibold text-[#C5AE87]">
                          <Check className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <div className="flex items-baseline gap-3">
                            <span className="font-serif text-sm text-[#C5AE87]">{item.number}</span>
                            <h3 className="font-serif text-2xl font-medium text-[#FAF8F4]">
                              {item.title}
                            </h3>
                          </div>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#E7ECE7]/85 sm:text-base">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </li>
                  </StaggerItem>
                ))}
              </ol>
            </StaggerContainer>
          </div>
        </div>
      </Container>
    </section>
  );
}
