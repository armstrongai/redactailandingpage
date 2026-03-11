import { ShieldCheck } from "lucide-react";

const DISTRICTS = ["New Caney ISD", "Brooksmith ISD", "Splendora ISD"];

export function TrustBar() {
  return (
    <section className="bg-gray-50/80 border-y border-gray-100">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-8">
        <p className="text-center text-sm font-medium text-gray-500 uppercase tracking-wider mb-6">
          Trusted by Educators at
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 sm:gap-x-14">
          {DISTRICTS.map((name) => (
            <span
              key={name}
              className="inline-flex items-center gap-2 text-tli-green font-semibold text-lg"
            >
              <ShieldCheck className="h-5 w-5 text-tli-gold shrink-0" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
