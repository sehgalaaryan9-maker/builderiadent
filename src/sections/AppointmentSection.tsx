import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { Container } from '../components/Container';
import { RevealBlock } from '../components/MotionPrimitives';
import { SectionHeading } from '../components/SectionHeading';
import {
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppUrl,
  clinicConfig,
  isFormspreeConfigured,
  isWhatsAppConfigured,
} from '../config/clinic';
import { dentalServices, WHATSAPP_DEFAULT_ENQUIRY } from '../data/clinicContent';
import { getTodayIsoDate, useAppointmentForm } from '../hooks/useAppointmentForm';

interface AppointmentSectionProps {
  selectedService: string;
}

const serviceOptions = [
  ...dentalServices.map((service) => service.name),
  'General Consultation',
];

export function AppointmentSection({ selectedService }: AppointmentSectionProps) {
  const { values, errors, status, updateField, handleSubmit, resetForm } =
    useAppointmentForm(selectedService);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [minDate, setMinDate] = useState<string | undefined>(undefined);
  const [whatsappNoticeOpen, setWhatsappNoticeOpen] = useState(false);

  useEffect(() => {
    setMinDate(getTodayIsoDate());
  }, []);

  const formspreeReady = isFormspreeConfigured();
  const whatsappReady = isWhatsAppConfigured();
  const directWhatsAppHref = buildWhatsAppUrl(WHATSAPP_DEFAULT_ENQUIRY);
  const directTelHref = buildTelHref();
  const directMailHref = buildMailtoHref(`Appointment Enquiry — ${clinicConfig.brandName}`);

  const handleCopySummary = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <section
      id="appointment"
      aria-labelledby="appointment-heading"
      className="bg-[#F2EDE3]/65 py-16 sm:py-24"
    >
      <Container>
        <RevealBlock>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              titleId="appointment-heading"
              eyebrow="Appointment Enquiry"
              title="Begin with a calm conversation."
              description="Share your preferred treatment and contact details below. Enquiries are routed directly through our configured studio contact channel."
            />

            <div className="mt-8 space-y-4 border-t border-[#1A3429]/12 pt-8">
              {directWhatsAppHref ? (
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-sm border border-[#1A3429]/15 bg-[#FDFCFA] px-5 py-4 text-sm font-medium text-[#1A3429] transition-colors hover:border-[#1A3429]"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 text-[#206B47]" aria-hidden="true" />
                    <span>WhatsApp Us</span>
                  </span>
                  <span className="text-xs uppercase tracking-[0.14em] text-[#6C8070]">Direct</span>
                </a>
              ) : (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setWhatsappNoticeOpen((prev) => !prev)}
                    aria-expanded={whatsappNoticeOpen}
                    className="flex w-full items-center justify-between rounded-sm border border-[#1A3429]/15 bg-[#FDFCFA] px-5 py-4 text-left text-sm font-medium text-[#1A3429] transition-colors hover:border-[#1A3429]"
                  >
                    <span className="flex items-center gap-3">
                      <MessageCircle className="h-4 w-4 text-[#206B47]" aria-hidden="true" />
                      <span>WhatsApp Us</span>
                    </span>
                    <span className="text-xs uppercase tracking-[0.14em] text-[#6C8070]">
                      Enquiry
                    </span>
                  </button>
                  {whatsappNoticeOpen && (
                    <p
                      role="status"
                      className="rounded-sm border border-[#C5AE87]/70 bg-[#FDFCFA] p-3.5 text-xs leading-relaxed text-[#4C5650]"
                    >
                      Direct WhatsApp messaging activates once a clinic WhatsApp number is
                      configured in the clinic settings. You can validate and prepare your enquiry
                      using the form right here.
                    </p>
                  )}
                </div>
              )}

              {directTelHref && (
                <a
                  href={directTelHref}
                  className="flex items-center justify-between rounded-sm border border-[#1A3429]/15 bg-[#FDFCFA] px-5 py-4 text-sm font-medium text-[#1A3429] transition-colors hover:border-[#1A3429]"
                >
                  <span className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#6C8070]" aria-hidden="true" />
                    <span>{clinicConfig.phoneNumber}</span>
                  </span>
                  <span className="text-xs uppercase tracking-[0.14em] text-[#6C8070]">Call</span>
                </a>
              )}

              {directMailHref && (
                <a
                  href={directMailHref}
                  className="flex items-center justify-between rounded-sm border border-[#1A3429]/15 bg-[#FDFCFA] px-5 py-4 text-sm font-medium text-[#1A3429] transition-colors hover:border-[#1A3429]"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#6C8070]" aria-hidden="true" />
                    <span>{clinicConfig.email}</span>
                  </span>
                  <span className="text-xs uppercase tracking-[0.14em] text-[#6C8070]">Email</span>
                </a>
              )}

              {!formspreeReady && !whatsappReady && !directTelHref && !directMailHref && (
                <div className="space-y-3 pt-1 text-sm leading-relaxed text-[#4C5650]">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A3429]">
                    What to Include
                  </p>
                  <p>
                    Select your preferred dental service, share a convenient contact number, and
                    optionally note a preferred date or comfort preference.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#1A3429]/12 bg-[#FDFCFA] p-6 sm:p-10">
              <form
                action={formspreeReady ? clinicConfig.formspreeEndpoint : '#appointment'}
                method="POST"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="appointment-fullName"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#1A3429]"
                    >
                      Full Name <span className="text-[#9E3B33]">*</span>
                    </label>
                    <input
                      id="appointment-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                      placeholder="Your full name"
                      className="mt-2 block w-full rounded-sm border border-[#1A3429]/20 bg-[#FAF8F4] px-4 py-3 text-sm text-[#1B221E] placeholder:text-[#6C8070]/70 focus:border-[#1A3429] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p id="error-fullName" role="alert" className="mt-1.5 text-xs text-[#9E3B33]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="appointment-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#1A3429]"
                    >
                      Phone Number <span className="text-[#9E3B33]">*</span>
                    </label>
                    <input
                      id="appointment-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      placeholder="e.g. +44 7700 900123"
                      className="mt-2 block w-full rounded-sm border border-[#1A3429]/20 bg-[#FAF8F4] px-4 py-3 text-sm text-[#1B221E] placeholder:text-[#6C8070]/70 focus:border-[#1A3429] focus:outline-none"
                    />
                    {errors.phone && (
                      <p id="error-phone" role="alert" className="mt-1.5 text-xs text-[#9E3B33]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="appointment-email"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#1A3429]"
                    >
                      Email Address <span className="font-normal text-[#6C8070]">(Optional)</span>
                    </label>
                    <input
                      id="appointment-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="you@example.com"
                      className="mt-2 block w-full rounded-sm border border-[#1A3429]/20 bg-[#FAF8F4] px-4 py-3 text-sm text-[#1B221E] placeholder:text-[#6C8070]/70 focus:border-[#1A3429] focus:outline-none"
                    />
                    {errors.email && (
                      <p id="error-email" role="alert" className="mt-1.5 text-xs text-[#9E3B33]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="appointment-preferredDate"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#1A3429]"
                    >
                      Preferred Date <span className="font-normal text-[#6C8070]">(Optional)</span>
                    </label>
                    <input
                      id="appointment-preferredDate"
                      name="preferredDate"
                      type="date"
                      min={minDate}
                      value={values.preferredDate}
                      onChange={(e) => updateField('preferredDate', e.target.value)}
                      aria-invalid={Boolean(errors.preferredDate)}
                      aria-describedby={errors.preferredDate ? 'error-preferredDate' : undefined}
                      className="mt-2 block w-full rounded-sm border border-[#1A3429]/20 bg-[#FAF8F4] px-4 py-3 text-sm text-[#1B221E] focus:border-[#1A3429] focus:outline-none"
                    />
                    {errors.preferredDate && (
                      <p
                        id="error-preferredDate"
                        role="alert"
                        className="mt-1.5 text-xs text-[#9E3B33]"
                      >
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="appointment-preferredService"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#1A3429]"
                  >
                    Preferred Service <span className="text-[#9E3B33]">*</span>
                  </label>
                  <select
                    id="appointment-preferredService"
                    name="preferredService"
                    required
                    value={values.preferredService}
                    onChange={(e) => updateField('preferredService', e.target.value)}
                    aria-invalid={Boolean(errors.preferredService)}
                    aria-describedby={errors.preferredService ? 'error-preferredService' : undefined}
                    className="mt-2 block w-full rounded-sm border border-[#1A3429]/20 bg-[#FAF8F4] px-4 py-3 text-sm text-[#1B221E] focus:border-[#1A3429] focus:outline-none"
                  >
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.preferredService && (
                    <p
                      id="error-preferredService"
                      role="alert"
                      className="mt-1.5 text-xs text-[#9E3B33]"
                    >
                      {errors.preferredService}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="appointment-message"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#1A3429]"
                  >
                    Additional Message{' '}
                    <span className="font-normal text-[#6C8070]">(Optional)</span>
                  </label>
                  <textarea
                    id="appointment-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Share any questions, comfort preferences, or scheduling notes..."
                    className="mt-2 block w-full rounded-sm border border-[#1A3429]/20 bg-[#FAF8F4] px-4 py-3 text-sm text-[#1B221E] placeholder:text-[#6C8070]/70 focus:border-[#1A3429] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status.type === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#1A3429] px-7 py-3.5 text-sm font-medium tracking-wide text-[#FAF8F4] transition-colors hover:bg-[#12261E] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {status.type === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Submitting Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {formspreeReady
                            ? 'Send Appointment Enquiry'
                            : whatsappReady
                              ? 'Continue via WhatsApp'
                              : 'Prepare Appointment Enquiry'}
                        </span>
                      </>
                    )}
                  </button>

                  <p className="text-xs text-[#6C8070]">
                    Fields marked with <span className="text-[#9E3B33]">*</span> are required.
                  </p>
                </div>
              </form>

              {status.type === 'success-formspree' && (
                <div
                  role="status"
                  className="mt-6 rounded-sm border border-[#1E4D38]/30 bg-[#E7ECE7]/70 p-5 text-sm text-[#1B221E]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4D38]"
                      aria-hidden="true"
                    />
                    <div className="space-y-3">
                      <div>
                        <p className="font-medium text-[#1A3429]">
                          Your appointment enquiry has been submitted.
                        </p>
                        <p className="mt-1 text-xs text-[#4C5650]">
                          Thank you for reaching out to {clinicConfig.brandName}. We will review your
                          preferred details and respond via your provided contact information.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {status.whatsappFollowUpUrl && (
                          <a
                            href={status.whatsappFollowUpUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-sm border border-[#1A3429] px-3.5 py-2 text-xs font-medium text-[#1A3429] hover:bg-[#1A3429] hover:text-[#FAF8F4]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Also Send on WhatsApp</span>
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={resetForm}
                          className="text-xs font-medium text-[#1A3429] underline underline-offset-4 hover:text-[#6C8070]"
                        >
                          Submit another enquiry
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {status.type === 'handoff-whatsapp' && (
                <div
                  role="status"
                  className="mt-6 rounded-sm border border-[#1E4D38]/30 bg-[#E7ECE7]/70 p-5 text-sm text-[#1B221E]"
                >
                  <div className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4D38]"
                      aria-hidden="true"
                    />
                    <div className="space-y-3">
                      <div>
                        <p className="font-medium text-[#1A3429]">
                          WhatsApp enquiry handoff prepared.
                        </p>
                        <p className="mt-1 text-xs text-[#4C5650]">
                          Please send the prefilled message in the WhatsApp window that opened. If
                          your browser blocked the pop-up, use the direct link below.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={status.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-sm bg-[#1A3429] px-4 py-2 text-xs font-medium text-[#FAF8F4] hover:bg-[#12261E]"
                        >
                          <span>Open WhatsApp Enquiry</span>
                        </a>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="text-xs font-medium text-[#1A3429] underline underline-offset-4 hover:text-[#6C8070]"
                        >
                          Clear form
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {status.type === 'unconfigured' && (
                <div
                  role="status"
                  className="mt-6 rounded-sm border border-[#C5AE87] bg-[#F2EDE3] p-5 text-sm text-[#1B221E]"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1A3429]"
                      aria-hidden="true"
                    />
                    <div className="w-full space-y-3">
                      <div>
                        <p className="font-medium text-[#1A3429]">
                          Enquiry validated — live contact destination not yet configured
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#4C5650]">
                          This enquiry was <strong>not transmitted</strong> because neither{' '}
                          <code className="rounded bg-[#FAF8F4] px-1 py-0.5">
                            VITE_FORMSPREE_ENDPOINT
                          </code>{' '}
                          nor{' '}
                          <code className="rounded bg-[#FAF8F4] px-1 py-0.5">
                            VITE_WHATSAPP_NUMBER
                          </code>{' '}
                          is set in{' '}
                          <code className="rounded bg-[#FAF8F4] px-1 py-0.5">
                            src/config/clinic.ts
                          </code>
                          . You can copy your formatted enquiry below:
                        </p>
                      </div>

                      <pre className="whitespace-pre-wrap rounded-sm border border-[#1A3429]/15 bg-[#FAF8F4] p-3 font-sans text-xs leading-relaxed text-[#1B221E]">
                        {status.summary}
                      </pre>

                      <div className="flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => void handleCopySummary(status.summary)}
                          className="inline-flex items-center gap-1.5 rounded-sm bg-[#1A3429] px-3.5 py-2 text-xs font-medium text-[#FAF8F4] hover:bg-[#12261E]"
                        >
                          {copiedSummary ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copied Summary</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy Enquiry Details</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="mt-6 rounded-sm border border-[#9E3B33]/35 bg-[#FDF4F3] p-5 text-sm text-[#1B221E]"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#9E3B33]"
                      aria-hidden="true"
                    />
                    <div className="space-y-2">
                      <p className="font-medium text-[#9E3B33]">Unable to deliver enquiry</p>
                      <p className="text-xs leading-relaxed text-[#4C5650]">{status.message}</p>
                      {status.whatsappFallbackUrl && (
                        <a
                          href={status.whatsappFallbackUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-sm bg-[#1A3429] px-3.5 py-2 text-xs font-medium text-[#FAF8F4] hover:bg-[#12261E]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Send via WhatsApp Instead</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          </div>
        </RevealBlock>
      </Container>
    </section>
  );
}
