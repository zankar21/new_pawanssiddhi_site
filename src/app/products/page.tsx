import Link from "next/link";
import type { Metadata } from "next";
import ProductsBody from "./ProductsBody";

/* ── Page SEO ── */
export const metadata: Metadata = {
  title: "Products",
  description:
    "Boiler equipment, cement solutions, sensors & IoT, pumps & valves, electrical panels & automation, and safety systems for industrial plants.",
  alternates: { canonical: "https://pawanssiddhi.in/products" },
  openGraph: {
    url: "https://pawanssiddhi.in/products",
    title: "Products | Pawanssiddhi Supplier Pvt Ltd",
    description:
      "Industrial products: boiler & power plant equipment, cement plant solutions, process sensors & IoT, pumps & valves, electrical panels & automation, and safety & environment systems.",
    type: "website",
  },
};

/* ── Minimal data for JSON-LD (no icons here) ── */
const productsForJson = [
  {
    name: "Boiler & Power Plant Equipment",
    description:
      "High-performance tubes, ESPs, BFPs, fans, and energy-efficient spares for thermal plants.",
  },
  {
    name: "Cement Plant Solutions",
    description:
      "Kiln drives, filtration systems, and monitoring devices for cement sector innovation.",
  },
  {
    name: "Process Sensors & IoT Devices",
    description:
      "Smart field sensors, transmitters, PLC hardware, and remote monitoring for factories.",
  },
  {
    name: "Industrial Pumps & Valves",
    description:
      "Durable pumps, valves, and critical flow control components for harsh environments.",
  },
  {
    name: "Electrical Panels & Automation",
    description:
      "Custom PLC, MCC, PCC panels; VFDs and control systems for process optimization.",
  },
  {
    name: "Safety & Environment Systems",
    description:
      "Gas detectors, industrial alarms, fire panels, and emission-control devices.",
  },
];

/* ── JSON-LD helper ── */
function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Products",
    url: "https://pawanssiddhi.in/products",
    hasPart: {
      "@type": "ItemList",
      itemListElement: productsForJson.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Product",
          name: p.name,
          description: p.description,
          url: "https://pawanssiddhi.in/contact",
        },
      })),
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function ProductsPage() {
  return (
    <>
      <JsonLd />

      {/* Optional hero to match Services */}
      <section className="relative isolate">
        <img
          src="/images/hero/products-hero.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 text-center text-white">
          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold">
            Our Products
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-white/90 text-lg sm:text-xl">
            Globally sourced, India-ready industrial solutions for power,
            cement, and process industries.
          </p>
        </div>
      </section>

      {/* Animated alternating rows (client component) */}
      <ProductsBody />
    </>
  );
}
