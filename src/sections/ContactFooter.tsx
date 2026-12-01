import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Container } from '../components/Container';
import {
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppUrl,
  clinicConfig,
  hasAnyContactChannel,
} from '../config/clinic';
import { navItems, WHATSAPP_DEFAULT_ENQUIRY } from '../data/clinicContent';

export function ContactFooter() {
  const [whatsappNoticeOpen, setWhatsappNoticeOpen] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_DEFAULT_ENQUIRY);
  const telHref = buildTelHref();
  const mailtoHref = buildMailtoHref(`Enquiry — ${clinicConfig.brandName}`);
  const anyContactSupplied = hasAnyContactChannel();
  const currentYear = new Date().getUTCFullYear();

  return (
    <footer id="contact" className="bg-[#12261E] text-[#FAF8F4]">
      <Container>
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="font-serif text-2xl font-medium tracking-tight text-[#FAF8F4] sm:text-3xl">
              {clinicConfig.brandName}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#E7ECE7]/80">
              A calm, patient-centred dental clinic concept focused on thoughtful care, clear
              communication, and an unhurried clinical environment.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#appointment"
                className="group inline-flex items-center gap-2 rounded-sm bg-[#C5AE87] px-5 py-3 text-xs font-semibold tracking-wide text-[#12261E] transition-colors hover:bg-[#DFCFAF]"
              >
                <span>Book an Appointment</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#C5AE87]/65 px-5 py-3 text-xs font-semibold tracking-wide text-[#FAF8F4] transition-colors hover:border-[#C5AE87] hover:bg-[#1A3429]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C5AE87]" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setWhatsappNoticeOpen((prev) => !prev)}
                  aria-expanded={whatsappNoticeOpen}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#C5AE87]/65 px-5 py-3 text-xs font-semibold tracking-wide text-[#FAF8F4] transition-colors hover:border-[#C5AE87] hover:bg-[#1A3429]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C5AE87]" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </button>
              )}

              {telHref && (
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#FAF8F4]/25 px-5 py-3 text-xs font-semibold tracking-wide text-[#FAF8F4] transition-colors hover:border-[#C5AE87] hover:text-[#C5AE87]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Clinic</span>
                </a>
              )}
            </div>

            {whatsappNoticeOpen && !whatsappUrl && (
              <p
                role="status"
                className="mt-4 max-w-md rounded-sm border border-[#C5AE87]/45 bg-[#1A3429] p-3 text-xs leading-relaxed text-[#E7ECE7]/90"
              >
                WhatsApp chat activates once a verified clinic WhatsApp number is configured.
                Please use the{' '}
                <a href="#appointment" className="underline underline-offset-4 text-[#C5AE87]">
                  appointment enquiry form
                </a>{' '}
                above in the meantime.
              </p>
            )}
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#C5AE87]">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-[#E7ECE7]/85 transition-colors hover:text-[#FAF8F4]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#appointment"
                  className="text-sm text-[#E7ECE7]/85 transition-colors hover:text-[#FAF8F4]"
                >
                  Book an Appointment
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#C5AE87]">
              Clinic Contact
            </h2>

            {anyContactSupplied ? (
              <ul className="mt-5 space-y-3.5 text-sm text-[#E7ECE7]/85">
                {telHref && (
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C5AE87]" aria-hidden="true" />
                    <a href={telHref} className="hover:text-[#FAF8F4]">
                      {clinicConfig.phoneNumber}
                    </a>
                  </li>
                )}

                {mailtoHref && (
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C5AE87]" aria-hidden="true" />
                    <a href={mailtoHref} className="hover:text-[#FAF8F4]">
                      {clinicConfig.email}
                    </a>
                  </li>
                )}

                {clinicConfig.address && (
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5AE87]" aria-hidden="true" />
                    <span>{clinicConfig.address}</span>
                  </li>
                )}

                {clinicConfig.openingHours && (
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C5AE87]" aria-hidden="true" />
                    <span>{clinicConfig.openingHours}</span>
                  </li>
                )}
              </ul>
            ) : (
              <div className="mt-5 text-xs leading-relaxed text-[#E7ECE7]/75">
                Ivory Dental Studio is a fictional portfolio demonstration brand by{' '}
                {clinicConfig.studioCredit}. Public phone, email, address, and opening hours are
                displayed automatically once configured.
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#FAF8F4]/12 py-6 text-xs text-[#E7ECE7]/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {clinicConfig.brandName}. Fictional portfolio demonstration brand.
          </p>
          <p>
            Crafted by{' '}
            <span className="font-medium tracking-wider text-[#C5AE87]">
              {clinicConfig.studioCredit}
            </span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
