import {
  FileSearch,
  Shield,
  Sparkles,
} from "lucide-react";

const FEATURES = [
  {
    icon: FileSearch,
    title: "Instant PII Removal",
    description:
      "Names, DOBs, Student IDs, and addresses are flagged and replaced automatically. What used to take 20 minutes takes seconds.",
  },
  {
    icon: Shield,
    title: "Your Documents Never Leave Your Hands",
    description:
      "Local processing, zero data retention, no server storage. Walk into any district AI policy review with confidence.",
  },
  {
    icon: Sparkles,
    title: "Use Claude and ChatGPT Without the Risk",
    description:
      "Redact first, then hand your clean document to any AI tool. No guessing what's FERPA-safe — it already is.",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-gray-50/50 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-tli-green text-center mb-10">
          Stop working around FERPA. Start working with it.
        </h2>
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
