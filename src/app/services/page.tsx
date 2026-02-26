// src/app/services/page.tsx
"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";

/* ── Types ── */
type Service = {
  title: string;
  description: string; // will be split into bullets (by sentence) for the panel
  image: string;
  color: string; // still used for tiny accent bits if needed
};

/* ── Your 8 services (unchanged) ── */
const services: Service[] = [
  {
    title: "Turnkey Project Execution",
    description:
      "Complete end-to-end project management from planning to commissioning for power and industrial plants.",
    image: "/service-images/turnkey-project-execution.png",
    color: "from-primary to-accent",
  },
  {
    title: "Mechanical Installation",
    description:
      "Expert installation of heavy machinery, turbines, and mechanical systems for optimal performance.",
    image: "/service-images/mechanical-installation.png",
    color: "from-accent to-primary",
  },
  {
    title: "Electrical & Instrumentation",
    description:
      "Comprehensive electrical solutions including control panels, instrumentation, and automation systems.",
    image: "/service-images/electrical-instrumentation.png",
    color: "from-slate to-steel",
  },
  {
    title: "Civil & Structural Work",
    description:
      "Foundation work, structural modifications, and civil construction for industrial facilities.",
    image: "/service-images/civil-structural.png",
    color: "from-steel to-accent",
  },
  {
    title: "Maintenance & Overhaul",
    description:
      "Scheduled maintenance, plant shutdowns, and complete overhaul services to maximize uptime.",
    image: "/service-images/maintenance-overhaul.png",
    color: "from-primary to-steel",
  },
  {
    title: "Welding & Fabrication",
    description:
      "High-quality welding services and custom fabrication for industrial components and structures.",
    image: "/service-images/welding-fabrication.png",
    color: "from-accent to-primary",
  },
  {
    title: "Rotating Equipment Repair",
    description:
      "Specialized repair and maintenance of pumps, compressors, turbines, and other rotating machinery.",
    image: "/service-images/rotating-equipment-repair.png",
    color: "from-slate to-primary",
  },
  {
    title: "Emergency Services",
    description:
      "24/7 emergency response for critical repairs and urgent maintenance requirements.",
    image: "/service-images/emergency-services.png",
    color: "from-primary to-accent",
  },
];

/* ── JSON-LD ── */
function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Services",
    url: "https://pawanssiddhi.in/services",
    hasPart: {
      "@type": "ItemList",
      itemListElement: services.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "Service", name: s.title, description: s.description },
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

/* ── Motion ── */
const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", duration: 0.6, bounce: 0.3 } as const,
  },
};

/* ── Helpers ── */
const sentenceBullets = (text: string) =>
  text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

/* simple dotted band like your design */
function DotsBand() {
  return (
    <div className="relative overflow-hidden bg-white">
      <div className="bg-dots mask-fade">
        <div className="mx-auto max-w-7xl px-4 py-8" />
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <JsonLd />

      {/* Hero to keep consistency */}
      <section className="relative isolate">
        <img
          src="/images/hero/services-hero.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-20 sm:py-28 text-center text-white">
          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold">
            Our Services
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-white/90 text-lg sm:text-xl">
            Comprehensive engineering solutions for power, cement, and
            industrial clients across India.
          </p>
        </div>
      </section>

      {/* Alternating service sections (Ridhiprasaad style) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {services.map((svc, i) => {
          const bullets = sentenceBullets(svc.description);
          const flip = i % 2 === 1;
          return (
            <div key={svc.title} className="mb-12">
              <motion.article
                variants={sectionVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-3xl overflow-hidden bg-white shadow-sm"
              >
                <div
                  className={[
                    "grid items-stretch gap-0",
                    "md:grid-cols-2",
                    flip ? "md:[&>div:first-child]:order-2" : "",
                  ].join(" ")}
                >
                  {/* Text panel (dark) */}
                  <div className="bg-[#0C1B32] text-white p-8 sm:p-10 md:rounded-l-3xl flex flex-col justify-center">
                    <div className="inline-flex items-center gap-3 mb-4">
                      <span className="inline-grid h-9 w-9 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15 text-lg">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-heading font-extrabold">
                        {svc.title}
                      </h2>
                    </div>

                    {bullets.length > 1 ? (
                      <ul className="space-y-3 text-white/90 leading-relaxed">
                        {bullets.map((pt) => (
                          <li key={pt} className="flex gap-3">
                            <span className="mt-[10px] h-2 w-2 rounded-full bg-amber-400 shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-white/90 leading-relaxed">
                        {svc.description}
                      </p>
                    )}

                    <div className="mt-6">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 rounded-2xl bg-white text-[#0C1B32] font-semibold px-5 py-3 shadow-sm hover:shadow-md transition"
                      >
                        Discuss this service
                      </Link>
                    </div>
                  </div>

                  {/* Image panel */}
                  <div className="relative min-h-[260px] md:min-h-[420px] rounded-r-3xl overflow-hidden">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/1200x800/webp?text=Service+Photo";
                      }}
                    />
                  </div>
                </div>
              </motion.article>

              {/* dotted band + small pager chip */}
              <DotsBand />
              <div className="flex items-center justify-center pb-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-white shadow-inner font-semibold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {i + 1 < services.length ? "Next service" : "End of list"}
                </span>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
