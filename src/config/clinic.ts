/**
 * Central Clinic Configuration — Ivory Dental Studio (Demo Brand by BUILDAREIA)
 *
 * All external contact channels and form endpoints live in this single file.
 * Values are read from Vite environment variables (see `.env.example`) so no
 * fabricated phone numbers, emails, or addresses are hardcoded into components.
 *
 * To configure before deployment:
 * 1. Copy `.env.example` to `.env` (or set Environment Variables in Vercel).
 * 2. Supply your real `VITE_WHATSAPP_NUMBER`, `VITE_FORMSPREE_ENDPOINT`,
 *    and optional phone, email, address, and opening hours.
 */

export interface ClinicConfig {
  readonly brandName: string;
  readonly tagline: string;
  readonly studioCredit: string;
  /** International WhatsApp number without '+' or spaces (e.g. "447700900123") */
  readonly whatsappNumber: string;
  /** Human-readable phone number (e.g. "+44 20 7946 0000") */
  readonly phoneNumber: string;
  /** Public clinic email address */
  readonly email: string;
  /** Street address — only displayed when non-empty */
  readonly address: string;
  /** Opening hours — only displayed when non-empty */
  readonly openingHours: string;
  /** Full Formspree form action URL (e.g. "https://formspree.io/f/xxxxxxxx") */
  readonly formspreeEndpoint: string;
}

const cleanEnv = (value: string | undefined): string => (value ?? '').trim();

export const clinicConfig: ClinicConfig = {
  brandName: 'Ivory Dental Studio',
  tagline: 'Thoughtful Dental Care',
  studioCredit: 'BUILDAREIA',
  whatsappNumber: cleanEnv(import.meta.env.VITE_WHATSAPP_NUMBER),
  phoneNumber: cleanEnv(import.meta.env.VITE_CLINIC_PHONE),
  email: cleanEnv(import.meta.env.VITE_CLINIC_EMAIL),
  address: cleanEnv(import.meta.env.VITE_CLINIC_ADDRESS),
  openingHours: cleanEnv(import.meta.env.VITE_CLINIC_HOURS),
  formspreeEndpoint: cleanEnv(import.meta.env.VITE_FORMSPREE_ENDPOINT),
};

export function sanitizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function buildWhatsAppUrl(prefilledMessage: string): string | null {
  const digits = sanitizePhoneDigits(clinicConfig.whatsappNumber);
  if (digits.length < 7) {
    return null;
  }
  const query = prefilledMessage.trim()
    ? `?text=${encodeURIComponent(prefilledMessage.trim())}`
    : '';
  return `https://wa.me/${digits}${query}`;
}

export function buildTelHref(): string | null {
  const raw = clinicConfig.phoneNumber.trim();
  const digits = sanitizePhoneDigits(raw);
  if (digits.length < 7) {
    return null;
  }
  const hasPlus = raw.startsWith('+');
  return `tel:${hasPlus ? '+' : ''}${digits}`;
}

export function buildMailtoHref(subject?: string, body?: string): string | null {
  const email = clinicConfig.email.trim();
  if (!email || !email.includes('@')) {
    return null;
  }
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${email}${query ? `?${query}` : ''}`;
}

export function isFormspreeConfigured(): boolean {
  const endpoint = clinicConfig.formspreeEndpoint;
  return endpoint.startsWith('https://') && !endpoint.includes('your_form_id');
}

export function isWhatsAppConfigured(): boolean {
  return buildWhatsAppUrl('') !== null;
}

export function hasAnyContactChannel(): boolean {
  return Boolean(
    isWhatsAppConfigured() ||
      buildTelHref() ||
      buildMailtoHref() ||
      clinicConfig.address ||
      clinicConfig.openingHours
  );
}
