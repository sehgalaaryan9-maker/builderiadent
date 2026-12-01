import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { clinicConfig } from '../config/clinic';
import { navItems } from '../data/clinicContent';
import { Container } from '../components/Container';
import { EDITORIAL_EASE } from '../components/MotionPrimitives';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const sectionElements = navItems
      .map((item) => document.getElementById(item.sectionId))
      .filter(Boolean) as HTMLElement[];

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  const scrollToAppointment = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    closeMenu();
    const target = document.getElementById('appointment');
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#1A3429]/14 bg-[#FAF8F4]/95 shadow-[0_8px_24px_-18px_rgba(26,52,41,0.18)] backdrop-blur-md'
          : 'border-b border-[#1A3429]/8 bg-[#FAF8F4]/90 backdrop-blur-sm'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-[#1A3429] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FAF8F4]"
      >
        Skip to main content
      </a>

      <Container>
        <div
          className={`flex items-center justify-between gap-4 transition-[height] duration-300 ${
            scrolled ? 'h-[4.5rem]' : 'h-20'
          }`}
        >
          <a
            href="#home"
            onClick={closeMenu}
            className="group inline-flex shrink-0 flex-col leading-none focus-visible:rounded-sm"
          >
            <span className="whitespace-nowrap font-serif text-xl font-medium tracking-tight text-[#1A3429] sm:text-2xl">
              {clinicConfig.brandName}
            </span>
            <span className="mt-1 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.22em] text-[#6C8070]">
              {clinicConfig.tagline}
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
            <ul className="flex items-center gap-5 xl:gap-7">
              {navItems.map((item) => {
                const isActive = activeSection === item.sectionId;

                return (
                  <li key={item.href} className="relative py-1">
                    <a
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`group relative inline-block whitespace-nowrap text-sm font-medium transition-colors ${
                        isActive ? 'text-[#1A3429]' : 'text-[#1B221E]/75 hover:text-[#1A3429]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {!isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-1 h-[1.5px] origin-left scale-x-0 bg-[#C5AE87] transition-transform duration-300 ease-out group-hover:scale-x-100"
                        />
                      )}
                    </a>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#1A3429]"
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            <a
              href="#appointment"
              onClick={scrollToAppointment}
              className="group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#1A3429] px-5 py-2.5 text-sm font-medium tracking-wide text-[#FAF8F4] transition-colors hover:bg-[#12261E]"
            >
              <span>Book an Appointment</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </nav>

          <div className="flex items-center gap-3 lg:hidden">
            <a
              href="#appointment"
              onClick={scrollToAppointment}
              className="hidden items-center justify-center rounded-sm bg-[#1A3429] px-4 py-2 text-xs font-medium tracking-wide text-[#FAF8F4] transition-colors hover:bg-[#12261E] sm:inline-flex"
            >
              Book an Appointment
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-sm border border-[#1A3429]/15 text-[#1A3429] transition-colors hover:bg-[#F2EDE3]"
            >
              <motion.span
                animate={
                  mobileMenuOpen
                    ? { rotate: 45, y: 4 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                className="block h-[1.5px] w-5 bg-current"
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.16 }}
                className="block h-[1.5px] w-5 bg-current"
              />
              <motion.span
                animate={
                  mobileMenuOpen
                    ? { rotate: -45, y: -4 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                className="block h-[1.5px] w-5 bg-current"
              />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="overflow-hidden border-t border-[#1A3429]/10 lg:hidden"
            >
              <div className="py-5">
                <ul className="flex flex-col gap-1">
                  {navItems.map((item) => {
                    const isActive = activeSection === item.sectionId;
                    return (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={closeMenu}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex items-center justify-between rounded-sm px-3 py-3 text-base font-medium transition-colors ${
                            isActive
                              ? 'bg-[#F2EDE3] text-[#1A3429]'
                              : 'text-[#1B221E] hover:bg-[#F2EDE3]/70'
                          }`}
                        >
                          <span>{item.label}</span>
                          {isActive && (
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-[#C5AE87]"
                              aria-hidden="true"
                            />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-4 border-t border-[#1A3429]/10 pt-3">
                  <a
                    href="#appointment"
                    onClick={scrollToAppointment}
                    className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#1A3429] px-5 py-3.5 text-sm font-medium tracking-wide text-[#FAF8F4] transition-colors hover:bg-[#12261E]"
                  >
                    <span>Book an Appointment</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
}
