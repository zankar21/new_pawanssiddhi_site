"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  Factory,
  Cog,
  Cpu,
  Wrench,
  GaugeCircle,
  ShieldAlert,
} from "lucide-react";

/* ── Data with icons (client side) ── */
type Product = {
  name: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  image?: string; // optional future image for right panel
};

const products: Product[] = [
  {
    name: "Boiler & Power Plant Equipment",
    description:
      "High-performance tubes, ESPs, BFPs, fans, and energy-efficient spares for thermal plants.",
    icon: Factory,
  },
  {
    name: "Cement Plant Solutions",
    description:
      "Kiln drives, filtration systems, and monitoring devices for cement sector innovation.",
    icon: Cog,
  },
  {
    name: "Process Sensors & IoT Devices",
    description:
      "Smart field sensors, transmitters, PLC hardware, and remote monitoring for factories.",
    icon: Cpu,
  },
  {
    name: "Industrial Pumps & Valves",
    description:
      "Durable pumps, valves, and critical flow control components for harsh environments.",
    icon: Wrench,
  },
  {
    name: "Electrical Panels & Automation",
    description:
      "Custom PLC, MCC, PCC panels; VFDs and control systems for process optimization.",
    icon: GaugeCircle,
  },
  {
    name: "Safety & Environment Systems",
    description:
      "Gas detectors, industrial alarms, fire panels, and emission-control devices.",
    icon: ShieldAlert,
  },
];

/* ── Motion ── */
const rowVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", duration: 0.6, bounce: 0.3 } as const,
  },
};

function DotsBand() {
  return (
    <div className="relative overflow-hidden bg-white">
      <div className="bg-dots mask-fade">
        <div className="mx-auto max-w-7xl px-4 py-8" />
      </div>
    </div>
  );
}

function ProductRow({
  name,
  description,
  icon: Icon,
  image,
  index,
}: Product & { index: number }) {
  const flip = index % 2 === 1;

  return (
    <motion.article
      variants={rowVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="rounded-3xl overflow-hidden bg-white shadow-sm"
    >
      <div
        className={[
          "grid items-stretch gap-0 md:grid-cols-2",
          flip ? "md:[&>div:first-child]:order-2" : "",
        ].join(" ")}
      >
        {/* TEXT PANEL */}
        <div className="bg-[#0C1B32] text-white p-8 sm:p-10 flex flex-col justify-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="inline-grid h-9 w-9 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15 text-lg">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold">
              {name}
            </h2>
          </div>
          <p className="text-white/90 leading-relaxed text-base sm:text-lg">
            {description}
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-2xl bg-white text-[#0C1B32] font-semibold px-5 py-3 shadow-sm hover:shadow-md transition"
              aria-label={`Enquire about ${name}`}
            >
              Enquire Now
            </Link>
          </div>
        </div>

        {/* VISUAL PANEL */}
        <div className="relative min-h-[260px] md:min-h-[420px] overflow-hidden">
          {image ? (
            <>
              <img
                src={image}
                alt={name}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0C1B32]/60 via-[#0C1B32]/20 to-transparent" />
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-transparent" />
          )}
          <div className="absolute inset-0 bg-grid opacity-50" aria-hidden />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="rounded-3xl bg-white/80 backdrop-blur px-8 py-8 ring-1 ring-slate-200 shadow-sm">
              <Icon className="h-24 w-24 md:h-32 md:w-32 text-primary" strokeWidth={1.75} />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProductsBody() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {products.map((p, i) => (
        <div key={p.name} className="mb-12">
          <ProductRow {...p} index={i} />
          <DotsBand />
          <div className="flex items-center justify-center pb-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white shadow-inner font-semibold">
                {String(i + 1).padStart(2, "0")}
              </span>
              {i + 1 < products.length ? "Next category" : "End of list"}
            </span>
          </div>
        </div>
      ))}

      <div className="mt-2 mb-16 text-center">
        <Link
          href="/contact"
          className="bg-accent hover:bg-primary text-white font-semibold px-8 py-3 rounded-full text-lg shadow transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          Request Full Catalogue
        </Link>
      </div>
    </section>
  );
}
