import Image from "next/image";

const REDACT_AI_URL = "https://redactai.thelearningindex.com/";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 flex items-center justify-between h-16 lg:h-18">
        <a
          href={REDACT_AI_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 shrink-0"
          aria-label="Redact AI - go to app"
        >
          <Image
            src="/images/tli-logo.png"
            alt="The Learning Index"
            width={168}
            height={48}
            className="h-12 w-auto object-contain"
            unoptimized
            priority
          />
        </a>
        <nav className="hidden sm:flex items-center gap-8">
          <a
            href="#features"
            className="text-sm font-medium text-gray-600 hover:text-tli-green transition-colors"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-sm font-medium text-gray-600 hover:text-tli-green transition-colors"
          >
            Pricing
          </a>
        </nav>
        <a
          href={REDACT_AI_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-lg bg-tli-gold px-4 py-2.5 text-sm font-semibold text-tli-green-dark shadow-sm hover:bg-tli-gold-dark focus:outline-none focus:ring-2 focus:ring-tli-gold focus:ring-offset-2 transition-colors"
        >
          Start 7-Day Free Trial
        </a>
      </div>
    </header>
  );
}
