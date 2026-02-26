// src/app/page.tsx
import Link from "next/link";
import JsonLd from "@/shared/JsonLd";
import PageHero from "@/components/PageHero";

/* Page SEO (server component) */
export const metadata = {
  title: "Pawanssiddhi Supplier Pvt Ltd | Industrial Engineering & Trading",
  description:
    "Industrial engineering partner for power, thermal and cement plants - reliable sourcing, on-time delivery, and expert support.",
  alternates: { canonical: "https://pawanssiddhi.in/" },
  openGraph: {
    url: "https://pawanssiddhi.in/",
    type: "website",
    title: "Pawanssiddhi Supplier Pvt Ltd | Industrial Engineering & Trading",
    description:
      "Industrial engineering partner for power, thermal and cement plants.",
    siteName: "Pawanssiddhi Supplier Pvt Ltd",
    images: ["/images/hero/home-hero.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pawanssiddhi Supplier Pvt Ltd",
    description:
      "Industrial engineering & trading company serving power, thermal and cement plants.",
    images: ["/images/hero/home-hero.webp"],
  },
} as const;

export default function HomePage() {
  /* Structured Data */
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Pawanssiddhi Supplier Pvt Ltd",
    url: "https://pawanssiddhi.in/",
    logo: "https://pawanssiddhi.in/logo.png",
    description:
      "Industrial engineering & trading company serving power, thermal and cement plants.",
    sameAs: [] as string[],
  };

  const webSiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Pawanssiddhi Supplier Pvt Ltd",
    url: "https://pawanssiddhi.in/",
  };

  return (
    <>
      <JsonLd data={orgJsonLd} />
      <JsonLd data={webSiteJsonLd} />

      {/* Ridhiprasaad-style full-width hero */}
      <PageHero
        title="Engineering Services & Industrial Solutions"
        subtitle="Delivering reliability, innovation, and global partnerships for manufacturing plants."
        image="/images/hero/home-hero.webp"
        badges={["Thermal / Cement / Power"]}
        actions={[
          { label: "Our Services", href: "/services" },
          { label: "Explore Products", href: "/products" },
        ]}
      />

      {/* Below-hero content (kept from your current copy) */}
      <section
        aria-labelledby="home-heading"
        className="w-full px-4 py-12 text-center bg-offwhite"
      >
        <section className="w-full">
          <div className="max-w-3xl mx-auto">
            <h1 id="home-heading" className="sr-only">
              Pawanssiddhi Supplier Pvt Ltd
            </h1>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link
                href="/contact"
                aria-label="Get a quote from Pawanssiddhi Supplier Pvt Ltd"
                className="bg-accent hover:bg-primary hover:text-white transition text-white font-semibold px-8 py-3 rounded-full text-lg shadow-md"
              >
                Get a Quote
              </Link>
              <Link
                href="/services"
                aria-label="View our services"
                className="bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white transition font-semibold px-8 py-3 rounded-full text-lg shadow-md"
              >
                Our Services
              </Link>
            </div>

            <p className="text-slate font-body text-base opacity-80 mb-2">
              Trusted by leading thermal, cement, and power plants.
            </p>
            <p className="text-steel font-heading text-sm">
              Partnering with global vendors - bringing world-class industrial
              products to India.
            </p>
          </div>
        </section>
      </section>
    </>
  );
}
