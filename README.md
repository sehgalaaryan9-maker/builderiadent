# Ivory Dental Studio — BUILDAREIA

A production-ready dental clinic website for the fictional demonstration brand **Ivory Dental Studio**, designed and developed by **BUILDAREIA**.

> **Portfolio Disclaimer:** Ivory Dental Studio and the clinician profile shown on the site are fictional demonstration concepts created for portfolio showcase purposes. No real medical credentials, clinic registrations, patient metrics, or fabricated contact details are presented as real-world facts.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (`prefers-reduced-motion` aware motion system)
- **Lucide React** icons

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/                 # Locally bundled editorial photography
│   ├── components/             # Layout, MotionPrimitives, & ScrollControls (WhatsApp, Mobile Bar, Back-to-Top)
│   ├── config/
│   │   └── clinic.ts           # Centralised contact & form endpoint config
│   ├── data/
│   │   └── clinicContent.ts    # Structured clinic copy, services, gallery, FAQ, & demo profile
│   ├── hooks/
│   │   └── useAppointmentForm.ts
│   ├── sections/               # Navbar, Hero, TrustIntro, Services, About, WhyChooseUs, Gallery, Dentist, Experience, FAQ, Form, Footer
│   ├── styles/
│   │   └── index.css           # Tailwind theme tokens & accessibility rules
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Optional — configure contact details by copying `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Type-check and create a production build:
   ```bash
   npm run typecheck
   npm run build
   ```

## Contact & Enquiry Configuration

All contact channels and form destinations are managed in one place via `src/config/clinic.ts`, which reads Vite `VITE_*` environment variables:

| Variable | Purpose | Example |
| --- | --- | --- |
| `VITE_WHATSAPP_NUMBER` | International WhatsApp digits (no `+` or spaces) | `447700900123` |
| `VITE_FORMSPREE_ENDPOINT` | Formspree form action URL for direct submissions | `https://formspree.io/f/xxxxxxxx` |
| `VITE_CLINIC_PHONE` | Public phone number (`tel:` CTA rendered only when set) | `+44 20 7946 0000` |
| `VITE_CLINIC_EMAIL` | Public email address (`mailto:` CTA rendered only when set) | `care@example.com` |
| `VITE_CLINIC_ADDRESS` | Clinic street address (rendered only when supplied) | `124 Example Street, Suite 4` |
| `VITE_CLINIC_HOURS` | Opening hours (rendered only when supplied) | `Mon - Fri: 9:00 AM - 6:00 PM` |

### How Enquiry Submission Works

1. **Formspree Configured:** Submits a `POST` request to `VITE_FORMSPREE_ENDPOINT`, prevents duplicate submissions, and displays verified delivery feedback (plus an optional WhatsApp follow-up link if `VITE_WHATSAPP_NUMBER` is also set).
2. **WhatsApp Configured (No Formspree):** Validates inputs and opens `https://wa.me/<digits>?text=...` with a prefilled structured appointment enquiry.
3. **Unconfigured Demo State:** Validates inputs and displays a clear configuration notice alongside a copyable formatted enquiry summary—never falsely claiming delivery.

## Uploading to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Ivory Dental Studio by BUILDAREIA"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploying to Vercel

1. Push the repository to GitHub (see above).
2. Log in to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import your GitHub repository. Vercel automatically detects **Vite** (`npm run build` / output directory `dist`).
4. Under **Environment Variables**, add `VITE_WHATSAPP_NUMBER`, `VITE_FORMSPREE_ENDPOINT`, and any optional contact variables (`VITE_CLINIC_PHONE`, `VITE_CLINIC_EMAIL`, `VITE_CLINIC_ADDRESS`, `VITE_CLINIC_HOURS`).
5. Click **Deploy**. After updating environment variables in the future, trigger a redeploy in Vercel so Vite bundles the new public values.
