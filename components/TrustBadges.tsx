import { Shield, Scale, GraduationCap } from "lucide-react";

const BADGES = [
  {
    icon: Shield,
    label: "Privacy-first",
  },
  {
    icon: Scale,
    label: "FERPA-aligned",
  },
  {
    icon: GraduationCap,
    label: "Built for special education workflows",
  },
];

export function TrustBadges() {
  return (
    <section className="bg-white border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-8">
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 sm:gap-x-16">
          {BADGES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 text-gray-600"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-tli-green/10 text-tli-green">
                <Icon className="w-5 h-5" strokeWidth={2} />
              </div>
              <span className="text-sm font-medium text-gray-700">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
