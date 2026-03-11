# Redact AI Landing Page

A modern, high-converting landing page for Redact AI — FERPA-compliant document redaction for educators.

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS**
- **Lucide React** (icons)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Customization

- **Primary color (TLI Blue):** `#003366` — defined in `tailwind.config.ts` and used via `text-tli-blue`, `bg-tli-blue`, etc.
- **CTA / checkout:** Update the primary button `href` in `components/CTA.tsx` to your payment or signup URL.
- **Footer email:** Change the mailto in `components/Footer.tsx` and the secondary link in `components/CTA.tsx` if your contact email differs.
