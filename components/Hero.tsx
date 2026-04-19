"use client";

export function Hero() {
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy + CTAs */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-tli-green tracking-tight leading-[1.1]">
              Your reports shouldn&apos;t be a FERPA liability.
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-xl lg:max-w-none mx-auto lg:mx-0">
              Redact AI strips student names, IDs, and sensitive details from evaluation drafts in seconds — so you can use AI confidently, legally, and without second-guessing every sentence.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <div className="flex flex-col items-center lg:items-start gap-2">
                <a
                  href="https://redactai.thelearningindex.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-tli-gold px-6 py-3.5 text-base font-semibold text-tli-green-dark shadow-md hover:bg-tli-gold-dark focus:outline-none focus:ring-2 focus:ring-tli-gold focus:ring-offset-2 transition-colors"
                >
                  Start 7-Day Free Trial
                </a>
                <p className="text-sm text-gray-500 text-center lg:text-left max-w-xs">
                  Then $9.99/month — cancel anytime. No credit card required to start.
                </p>
              </div>
              <a
                href="mailto:admin@thelearningindex.com"
                className="inline-flex items-center justify-center rounded-lg border-2 border-gray-300 px-6 py-3.5 text-base font-semibold text-tli-green hover:border-tli-green hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-tli-green focus:ring-offset-2 transition-colors"
              >
                Contact for District Licensing
              </a>
            </div>
          </div>

          {/* Right: Hero video in elevated container */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg aspect-video rounded-2xl bg-gray-100 shadow-xl shadow-gray-200/60 ring-1 ring-gray-200/80 overflow-hidden">
              <video
                src="/videos/redact-ai-hero.mp4"
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                aria-label="Redact AI product demo"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
