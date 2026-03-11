import { Check } from "lucide-react";

const INCLUDED = [
  "Unlimited Redactions",
  "All Document Types (FIE, IEP, ARD)",
  "Priority Support",
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-white py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden ring-1 ring-gray-200/50">
            <div className="px-8 pt-8 pb-6 border-b border-gray-100">
              <h3 className="text-xl font-semibold text-tli-green">
                Professional Specialist
              </h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-tli-green">$9.99</span>
                <span className="text-gray-500">/month</span>
              </div>
            </div>
            <ul className="px-8 py-6 space-y-3">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-700">
                  <Check className="h-5 w-5 text-tli-gold shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
