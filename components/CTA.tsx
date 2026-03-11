export function CTA() {
  return (
    <section className="bg-gray-50/50 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 text-center space-y-6">
        <a
          href="https://redactai.thelearningindex.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-tli-gold px-8 py-4 text-lg font-semibold text-tli-green-dark shadow-md hover:bg-tli-gold-dark focus:outline-none focus:ring-2 focus:ring-tli-gold focus:ring-offset-2 transition-colors"
        >
          Start Redacting for $9.99
        </a>
        <p className="text-gray-600">
          <a
            href="mailto:contact@thelearningindex.com"
            className="text-tli-green font-medium underline underline-offset-2 hover:text-tli-green-dark"
          >
            Contact for District-Wide Licensing
          </a>
        </p>
      </div>
    </section>
  );
}
