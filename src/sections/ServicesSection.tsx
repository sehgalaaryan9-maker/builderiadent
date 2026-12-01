import {
  ArrowRight,
  Compass,
  HeartPulse,
  Layers,
  ShieldCheck,
  Smile,
  Sparkles,
} from 'lucide-react';
import { Container } from '../components/Container';
import { RevealBlock, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { SectionHeading } from '../components/SectionHeading';
import { dentalServices, type DentalService } from '../data/clinicContent';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

const serviceIconMap: Record<DentalService['iconName'], typeof Layers> = {
  layers: Layers,
  sparkles: Sparkles,
  compass: Compass,
  heartPulse: HeartPulse,
  shieldCheck: ShieldCheck,
  smile: Smile,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" aria-labelledby="services-heading" className="py-16 sm:py-24">
      <Container>
        <RevealBlock>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              titleId="services-heading"
              eyebrow="Clinical Services"
              title="Care tailored to every stage of oral health."
              description="Each treatment plan begins with a thorough assessment and an open conversation about your options, comfort, and goals."
            />

            <a
              href="#appointment"
              className="group inline-flex shrink-0 items-center gap-2 self-start text-sm font-medium text-[#1A3429] underline decoration-[#C5AE87] decoration-2 underline-offset-8 transition-colors hover:text-[#6C8070] md:self-auto"
            >
              <span>Request a general consultation</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </RevealBlock>

        <StaggerContainer staggerDelay={0.07} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dentalServices.map((service) => {
            const Icon = serviceIconMap[service.iconName];

            return (
              <StaggerItem key={service.id} className="flex">
                <article className="group flex w-full flex-col justify-between overflow-hidden rounded-sm border border-[#1A3429]/12 bg-[#FDFCFA] transition-all duration-300 ease-out hover:border-[#C5AE87] md:hover:-translate-y-1 md:hover:shadow-[0_20px_42px_-22px_rgba(26,52,41,0.22)]">
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#1A3429]/10 bg-[#E7ECE7]">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        width={640}
                        height={360}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-cover ${service.imagePosition} transition-transform duration-500 ease-out md:group-hover:scale-105`}
                      />
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-sm bg-[#FAF8F4]/92 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1A3429] backdrop-blur-xs">
                        {service.number}
                      </span>
                    </div>

                    <div className="p-7 pb-0">
                      <div className="flex items-center justify-between border-b border-[#1A3429]/10 pb-4">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#E7ECE7] text-[#1A3429] transition-colors duration-300 md:group-hover:bg-[#1A3429] md:group-hover:text-[#FAF8F4]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#6C8070]">
                          Studio Care
                        </span>
                      </div>

                      <h3 className="mt-5 font-serif text-2xl font-medium text-[#1A3429]">
                        {service.name}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#4C5650]">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 p-7 pt-0">
                    <div className="border-t border-[#1A3429]/10 pt-5">
                      <p className="text-xs font-medium tracking-wide text-[#6C8070]">
                        {service.focus}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectService(service.name)}
                        className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#1A3429] transition-colors hover:text-[#6C8070]"
                      >
                        <span>Enquire about {service.name}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 md:group-hover:translate-x-1.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
