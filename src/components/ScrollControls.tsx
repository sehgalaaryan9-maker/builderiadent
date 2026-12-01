import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, CalendarCheck, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, isWhatsAppConfigured } from '../config/clinic';
import { WHATSAPP_DEFAULT_ENQUIRY } from '../data/clinicContent';
import { EDITORIAL_EASE, useHydrated } from './MotionPrimitives';

function WhatsAppBrandIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.77 14.07c-.24.68-1.39 1.3-1.94 1.38-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.93-4.3-5.08-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.51.24.59.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export function FloatingWhatsAppButton() {
  const hydrated = useHydrated();
  const [showDevNotice, setShowDevNotice] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_DEFAULT_ENQUIRY);
  const configured = isWhatsAppConfigured();

  if (!hydrated) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 md:flex">
      <AnimatePresence>
        {showDevNotice && !configured && (
          <motion.div
            role="status"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="w-72 rounded-sm border border-[#C5AE87] bg-[#FDFCFA] p-4 text-xs leading-relaxed text-[#1B221E] shadow-lg"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-semibold uppercase tracking-[0.12em] text-[#1A3429]">
                WhatsApp Not Configured
              </p>
              <button
                type="button"
                onClick={() => setShowDevNotice(false)}
                aria-label="Dismiss WhatsApp configuration warning"
                className="rounded-sm p-0.5 text-[#6C8070] hover:text-[#1A3429]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1.5 text-[#4C5650]">
              Set <code className="rounded bg-[#F2EDE3] px-1 py-0.5">VITE_WHATSAPP_NUMBER</code> in{' '}
              <code className="rounded bg-[#F2EDE3] px-1 py-0.5">.env</code> (via{' '}
              <code className="rounded bg-[#F2EDE3] px-1 py-0.5">src/config/clinic.ts</code>) to
              enable direct WhatsApp chat.
            </p>
            <a
              href="#appointment"
              onClick={() => setShowDevNotice(false)}
              className="mt-2.5 inline-block font-medium text-[#1A3429] underline underline-offset-4 hover:text-[#6C8070]"
            >
              Use appointment enquiry form instead
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {configured && whatsappUrl ? (
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: EDITORIAL_EASE }}
          whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.03 }}
          className="group relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#206B47] text-[#FAF8F4] shadow-[0_12px_28px_-8px_rgba(26,52,41,0.45)] ring-1 ring-[#C5AE87]/50 transition-colors hover:bg-[#195739]"
        >
          <WhatsAppBrandIcon className="h-6 w-6" />
          <span
            role="tooltip"
            className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-sm bg-[#1A3429] px-3 py-1.5 text-xs font-medium tracking-wide text-[#FAF8F4] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            Chat with us
          </span>
        </motion.a>
      ) : (
        <motion.button
          type="button"
          onClick={() => setShowDevNotice((prev) => !prev)}
          aria-label="Chat with us (WhatsApp configuration notice)"
          aria-expanded={showDevNotice}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: EDITORIAL_EASE }}
          whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.03 }}
          className="group relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#206B47] text-[#FAF8F4] shadow-[0_12px_28px_-8px_rgba(26,52,41,0.45)] ring-1 ring-[#C5AE87]/60 transition-colors hover:bg-[#195739]"
        >
          <WhatsAppBrandIcon className="h-6 w-6" />
          <span
            role="tooltip"
            className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-sm bg-[#1A3429] px-3 py-1.5 text-xs font-medium tracking-wide text-[#FAF8F4] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            Chat with us
          </span>
        </motion.button>
      )}
    </div>
  );
}

export function BackToTopButton({ mobileBarVisible }: { mobileBarVisible: boolean }) {
  const hydrated = useHydrated();
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!hydrated) {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          className={`fixed right-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C5AE87]/70 bg-[#FAF8F4]/95 text-[#1A3429] shadow-md backdrop-blur-sm transition-colors hover:bg-[#1A3429] hover:text-[#FAF8F4] md:bottom-24 md:right-7 ${
            mobileBarVisible ? 'bottom-24' : 'bottom-6'
          }`}
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function MobileActionBar({ onVisibilityChange }: { onVisibilityChange?: (visible: boolean) => void }) {
  const hydrated = useHydrated();
  const [hiddenNearFormOrFooter, setHiddenNearFormOrFooter] = useState(false);
  const [scrolledPastTop, setScrolledPastTop] = useState(false);
  const [whatsappNoticeOpen, setWhatsappNoticeOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_DEFAULT_ENQUIRY);
  const configured = isWhatsAppConfigured();

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastTop(window.scrollY > 220);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const appointmentEl = document.getElementById('appointment');
    const footerEl = document.getElementById('contact');
    const targets = [appointmentEl, footerEl].filter(Boolean) as Element[];

    if (targets.length === 0) return;

    const visibleMap = new Map<Element, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleMap.set(entry.target, entry.isIntersecting);
        });
        const anyTargetVisible = Array.from(visibleMap.values()).some(Boolean);
        setHiddenNearFormOrFooter(anyTargetVisible);
      },
      { threshold: 0.08 }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const isBarVisible = hydrated && scrolledPastTop && !hiddenNearFormOrFooter;

  useEffect(() => {
    onVisibilityChange?.(isBarVisible);
  }, [isBarVisible, onVisibilityChange]);

  const scrollToAppointment = () => {
    setWhatsappNoticeOpen(false);
    const el = document.getElementById('appointment');
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <AnimatePresence>
      {isBarVisible && (
        <motion.div
          role="region"
          aria-label="Mobile quick actions"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#1A3429]/12 bg-[#FAF8F4]/95 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-10px_28px_-14px_rgba(26,52,41,0.22)] backdrop-blur-md md:hidden"
        >
          <AnimatePresence>
            {whatsappNoticeOpen && !configured && (
              <motion.div
                role="status"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                className="mb-2.5 rounded-sm border border-[#C5AE87] bg-[#FDFCFA] p-3 text-xs leading-relaxed text-[#4C5650]"
              >
                <div className="flex items-start justify-between gap-2">
                  <strong className="font-semibold text-[#1A3429]">
                    WhatsApp number not yet configured
                  </strong>
                  <button
                    type="button"
                    onClick={() => setWhatsappNoticeOpen(false)}
                    aria-label="Close notice"
                    className="text-[#6C8070]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-1">
                  Configure <code className="bg-[#F2EDE3] px-1">VITE_WHATSAPP_NUMBER</code> in{' '}
                  <code className="bg-[#F2EDE3] px-1">src/config/clinic.ts</code>, or use Book
                  Appointment below.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={scrollToAppointment}
              aria-label="Book an Appointment"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#1A3429] px-3 py-3 text-xs font-semibold tracking-wide text-[#FAF8F4] active:bg-[#12261E]"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Book an Appointment</span>
            </button>

            {configured && whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Us"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#206B47] bg-[#206B47] px-3 py-3 text-xs font-semibold tracking-wide text-[#FAF8F4] active:bg-[#195739]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setWhatsappNoticeOpen((prev) => !prev)}
                aria-label="WhatsApp Us"
                aria-expanded={whatsappNoticeOpen}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#1A3429]/25 bg-[#FDFCFA] px-3 py-3 text-xs font-semibold tracking-wide text-[#1A3429] active:bg-[#F2EDE3]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#206B47]" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
