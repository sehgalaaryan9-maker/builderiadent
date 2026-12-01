import { useCallback, useEffect, useRef, useState } from 'react';
import {
  buildWhatsAppUrl,
  clinicConfig,
  isFormspreeConfigured,
  isWhatsAppConfigured,
  sanitizePhoneDigits,
} from '../config/clinic';

export interface AppointmentFormValues {
  fullName: string;
  phone: string;
  email: string;
  preferredService: string;
  preferredDate: string;
  message: string;
}

export type AppointmentFormErrors = Partial<Record<keyof AppointmentFormValues, string>>;

export type SubmissionStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | {
      type: 'success-formspree';
      summary: string;
      whatsappFollowUpUrl: string | null;
    }
  | {
      type: 'handoff-whatsapp';
      whatsappUrl: string;
      summary: string;
    }
  | {
      type: 'unconfigured';
      summary: string;
    }
  | {
      type: 'error';
      message: string;
      whatsappFallbackUrl: string | null;
    };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatEnquirySummary(values: AppointmentFormValues): string {
  const lines = [
    `Appointment Enquiry — ${clinicConfig.brandName}`,
    `Name: ${values.fullName.trim()}`,
    `Phone: ${values.phone.trim()}`,
    values.email.trim() ? `Email: ${values.email.trim()}` : null,
    `Preferred Service: ${values.preferredService}`,
    values.preferredDate ? `Preferred Date: ${values.preferredDate}` : null,
    values.message.trim() ? `Message: ${values.message.trim()}` : null,
  ].filter(Boolean);

  return lines.join('\n');
}

export function validateAppointmentForm(
  values: AppointmentFormValues
): AppointmentFormErrors {
  const errors: AppointmentFormErrors = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Please enter at least 2 characters for your name.';
  }

  const trimmedPhone = values.phone.trim();
  const phoneDigits = sanitizePhoneDigits(trimmedPhone);
  if (!trimmedPhone) {
    errors.phone = 'Please enter a phone number so our team can reach you.';
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }

  const trimmedEmail = values.email.trim();
  if (trimmedEmail && !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  if (!values.preferredService.trim()) {
    errors.preferredService = 'Please select a preferred service.';
  }

  if (values.preferredDate) {
    const today = getTodayIsoDate();
    if (values.preferredDate < today) {
      errors.preferredDate = 'Please select today or a future date.';
    }
  }

  return errors;
}

export function useAppointmentForm(selectedServiceFromOutside: string) {
  const [values, setValues] = useState<AppointmentFormValues>({
    fullName: '',
    phone: '',
    email: '',
    preferredService: selectedServiceFromOutside || 'Preventive Dentistry',
    preferredDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<AppointmentFormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>({ type: 'idle' });
  const isSubmittingRef = useRef(false);
  const lastSubmittedSignatureRef = useRef<string | null>(null);

  useEffect(() => {
    if (selectedServiceFromOutside) {
      setValues((prev) => ({
        ...prev,
        preferredService: selectedServiceFromOutside,
      }));
      setErrors((prev) => {
        if (!prev.preferredService) return prev;
        const next = { ...prev };
        delete next.preferredService;
        return next;
      });
    }
  }, [selectedServiceFromOutside]);

  const updateField = useCallback(
    <K extends keyof AppointmentFormValues>(field: K, value: AppointmentFormValues[K]) => {
      setValues((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
      if (status.type === 'error' || status.type === 'unconfigured') {
        setStatus({ type: 'idle' });
      }
    },
    [status.type]
  );

  const resetForm = useCallback(() => {
    setValues((prev) => ({
      fullName: '',
      phone: '',
      email: '',
      preferredService: prev.preferredService || 'Preventive Dentistry',
      preferredDate: '',
      message: '',
    }));
    setErrors({});
    setStatus({ type: 'idle' });
    lastSubmittedSignatureRef.current = null;
  }, []);

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      // Prevent concurrent duplicate submissions
      if (isSubmittingRef.current) {
        return;
      }

      const validationErrors = validateAppointmentForm(values);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        const firstInvalidField = Object.keys(validationErrors)[0];
        const el = document.getElementById(`appointment-${firstInvalidField}`);
        el?.focus();
        return;
      }

      const summary = formatEnquirySummary(values);
      const signature = JSON.stringify({
        fullName: values.fullName.trim(),
        phone: sanitizePhoneDigits(values.phone),
        email: values.email.trim().toLowerCase(),
        preferredService: values.preferredService,
        preferredDate: values.preferredDate,
        message: values.message.trim(),
      });

      if (
        lastSubmittedSignatureRef.current === signature &&
        (status.type === 'success-formspree' || status.type === 'handoff-whatsapp')
      ) {
        return;
      }

      const whatsappUrl = buildWhatsAppUrl(summary);

      // Primary configured path 1: Formspree endpoint
      if (isFormspreeConfigured()) {
        isSubmittingRef.current = true;
        setStatus({ type: 'submitting' });

        try {
          const response = await fetch(clinicConfig.formspreeEndpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              name: values.fullName.trim(),
              phone: values.phone.trim(),
              email: values.email.trim() || undefined,
              preferredService: values.preferredService,
              preferredDate: values.preferredDate || undefined,
              message: values.message.trim() || undefined,
              _subject: `New Appointment Enquiry — ${values.preferredService}`,
            }),
          });

          if (!response.ok) {
            throw new Error(`Submission returned status ${response.status}`);
          }

          lastSubmittedSignatureRef.current = signature;
          setStatus({
            type: 'success-formspree',
            summary,
            whatsappFollowUpUrl: whatsappUrl,
          });
        } catch {
          setStatus({
            type: 'error',
            message:
              'We could not deliver your enquiry through the form endpoint right now. Please verify the connection or reach us directly via WhatsApp.',
            whatsappFallbackUrl: whatsappUrl,
          });
        } finally {
          isSubmittingRef.current = false;
        }
        return;
      }

      // Primary configured path 2: WhatsApp handoff when Formspree is not set
      if (isWhatsAppConfigured() && whatsappUrl) {
        lastSubmittedSignatureRef.current = signature;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        setStatus({
          type: 'handoff-whatsapp',
          whatsappUrl,
          summary,
        });
        return;
      }

      // Honest fallback when neither endpoint nor WhatsApp number is configured yet
      setStatus({
        type: 'unconfigured',
        summary,
      });
    },
    [status.type, values]
  );

  return {
    values,
    errors,
    status,
    updateField,
    handleSubmit,
    resetForm,
  };
}
