import {
  FileSearch,
  Shield,
  Sparkles,
} from "lucide-react";

const FEATURES = [
  {
    icon: FileSearch,
    title: "PII Removal",
    description:
      "Automated scrubbing of Names, DOBs, Student IDs, and Addresses so you can share documents with confidence.",
  },
  {
    icon: Shield,
    title: "Security",
    description:
      "Local Processing—no data stored on servers—and a Zero-Retention policy. Your documents never leave your control.",
  },
  {
    icon: Sparkles,
    title: "AI Integration",
    description:
      "Enables a safe workflow for summarizing FIEs and IEPs with AI. Redact first, then use Claude or ChatGPT without exposing PII.",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-gray-50/50 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid sm:grid-cols-3 gap-10 sm:gap-8">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="text-center sm:text-left space-y-4 p-6 rounded-2xl bg-white border border-gray-100 shadow-sm"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-tli-green/10 text-tli-green">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-tli-green">{title}</h3>
              <p className="text-gray-600 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
