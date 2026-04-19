import { Check } from "lucide-react";

const INCLUDED = [
  "Unlimited Redactions",
  "All Document Types (FIE, IEP, ARD, EVALs)",
  "Priority Support",
  "Full 7-Day Free Trial Included",
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-white py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden ring-1 ring-gray-200/50">
            <div className="px-8 pt-8 pb-6 border-b border-gray-100">
              <p className="text-xs font-semibold uppercase tracking-wider text-tli-gold mb-2">
                Early Adopter Price
              </p>
              <h3 className="text-xl font-semibold text-tli-green">Pro</h3>
              <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-lg text-gray-400 line-through">$14.99/month</span>
                <span className="text-4xl font-bold text-tli-green">$9.99</span>
                <span className="text-gray-500">/month</span>
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Locks in your rate before we raise pricing
              </p>
            </div>
            <ul className="px-8 py-6 space-y-3">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-700">
                  <Check className="h-5 w-5 text-tli-gold shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="px-8 pb-8 space-y-2">
              <a
                href="https://redactai.thelearningindex.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-lg bg-tli-gold px-6 py-3.5 text-base font-semibold text-tli-green-dark shadow-md hover:bg-tli-gold-dark focus:outline-none focus:ring-2 focus:ring-tli-gold focus:ring-offset-2 transition-colors"
              >
                Start 7-Day Free Trial
              </a>
              <p className="text-sm text-gray-500 text-center">No credit card required</p>
            </div>
          </div>
          <p className="mt-8 text-center text-gray-600 text-sm">
            Need campus or district-wide access? Contact us for volume pricing.
          </p>
        </div>
      </div>
    </section>
  );
}
