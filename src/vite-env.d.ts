/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WHATSAPP_NUMBER?: string;
  readonly VITE_CLINIC_PHONE?: string;
  readonly VITE_CLINIC_EMAIL?: string;
  readonly VITE_CLINIC_ADDRESS?: string;
  readonly VITE_CLINIC_HOURS?: string;
  readonly VITE_FORMSPREE_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
