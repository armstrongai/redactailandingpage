import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBadges } from "@/components/TrustBadges";
import { TrustBar } from "@/components/TrustBar";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { Features } from "@/components/Features";
import { Pricing } from "@/components/Pricing";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <Hero />
      <TrustBadges />
      <TrustBar />
      <section className="bg-white py-16 sm:py-20" aria-label="See how Redact AI works">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-tli-green text-center mb-10">
            Watch PII disappear in seconds — so your documents are AI-ready before you ever leave your desk.
          </h2>
          <BeforeAfterSlider />
        </div>
      </section>
      <Features />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
