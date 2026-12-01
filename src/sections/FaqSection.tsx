import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import { Container } from '../components/Container';
import { EDITORIAL_EASE, RevealBlock } from '../components/MotionPrimitives';
import { SectionHeading } from '../components/SectionHeading';
import { faqItems } from '../data/clinicContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#1A3429]/10 bg-[#FAF8F4] py-16 sm:py-24"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <RevealBlock>
              <SectionHeading
                titleId="faq-heading"
                eyebrow="Frequently Asked Questions"
                title="Clear answers before your visit."
                description="Everything you need to know about scheduling, first consultations, and exploring care at Ivory Dental Studio."
              />

              <div className="mt-8">
                <a
                  href="#appointment"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-[#1A3429] underline decoration-[#C5AE87] decoration-2 underline-offset-8 transition-colors hover:text-[#6C8070]"
                >
                  <span>Still have a question? Send an enquiry</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </RevealBlock>
          </div>

          <div className="lg:col-span-7">
            <RevealBlock delay={0.08}>
              <div className="divide-y divide-[#1A3429]/12 border-y border-[#1A3429]/12">
                {faqItems.map((item) => {
                  const isOpen = openId === item.id;
                  const panelId = `faq-panel-${item.id}`;
                  const buttonId = `faq-button-${item.id}`;

                  return (
                    <div key={item.id} className="py-1">
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#1A3429]"
                        >
                          <span className="font-serif text-xl font-medium text-[#1A3429] sm:text-2xl">
                            {item.question}
                          </span>
                          <motion.span
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#1A3429]/15 text-[#1A3429]"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          </motion.span>
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={
                              shouldReduceMotion
                                ? { opacity: 1 }
                                : { opacity: 0, height: 0 }
                            }
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={
                              shouldReduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, height: 0 }
                            }
                            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pb-6 pr-8 text-sm leading-relaxed text-[#4C5650] sm:text-base">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </RevealBlock>
          </div>
        </div>
      </Container>
    </section>
  );
}
