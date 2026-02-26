// src/app/about/page.tsx
"use client";

import { motion, type Variants, cubicBezier } from "framer-motion";

/* ---------------- Types ---------------- */
type Person = {
  name: string;
  title: string;
  photo?: string;
  description?: string;
};

/* ---------------- JSON-LD helper ---------------- */
function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/* ---------------- Animations ---------------- */
const bounceVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 24 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", bounce: 0.45, duration: 0.6 },
  },
};
const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: cubicBezier(0.42, 0, 1, 1) },
  },
};
const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

/* ---------------- Data ---------------- */
const directors: Person[] = [
  {
    name: "Tapasya Saraf",
    title: "Director",
    photo: "/team/directors/tapasya-saraf.jpg",
    description:
      "Director and equal partner across ventures. Dynamic, ambitious, and target-oriented—shouldering equal responsibility in the company’s growth.",
  },
  {
    name: "Dr. Ashish Varma",
    title: "Director",
    photo: "/team/directors/ashish-varma.jpg",
    description:
      "A doctor by profession with strong business acumen. Brings sharp, immediate decision-making—especially in logical and time-sensitive problem solving.",
  },
];

const teamMembers = [
  {
    name: "Mr. Navalkishor Sharma",
    title: "Senior Project Manager",
    photo: "/team/team/navalkishor-sharma.jpg",
    about:
      "35+ years at CSTPS across key departments. Expert in power-sector project execution and plant maintenance; turns strategy into on-ground results.",
    badgeColor: "bg-violet-600",
  },
  {
    name: "Mr. Dinesh Saraf",
    title: "Business Development Manager",
    photo: "/team/team/dinesh-saraf.jpg",
    about:
      "Ex–Raisoni Group. Shapes growth strategy, builds networks, and communicates vision to align teams, investors, and clients.",
    badgeColor: "bg-amber-500",
  },
  {
    name: "Mr. Sagar Sharma",
    title: "Technical Manager (Mechanical & Civil)",
    photo: "/team/team/sagar-sharma.jpg",
    about:
      "10+ years in plant maintenance; heads M/s Babu Enterprises (₹10 Cr turnover). Strong on AMC execution for MAHAGENCO.",
    badgeColor: "bg-rose-500",
  },
  {
    name: "Mr. Ravi Sharma",
    title: "Technical Manager (Electrical)",
    photo: "/team/team/ravi-sharma.jpg",
    about:
      "Specialist in plant electricals; proprietor of M/s Asmi Engineer. Leads Authorized Service Centre ops for pump brands in Chandrapur.",
    badgeColor: "bg-teal-600",
  },
];

/* ---------------- Director card (alternating left/right with PHOTO) ---------------- */
function DirectorCard({ p, flip = false }: { p: Person; flip?: boolean }) {
  const rowClasses = [
    "flex flex-col md:flex-row items-stretch",
    "min-h-[280px] md:min-h-[420px]",
    flip ? "md:flex-row-reverse" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className="mx-auto w-full rounded-2xl bg-white shadow-sm overflow-hidden">
      <div className={rowClasses}>
        {/* TEXT PANEL */}
        <div className="md:w-1/2 w-full bg-[#0C1B32] text-white p-8 md:p-10 flex flex-col justify-center">
          {p.description && (
            <p className="text-lg md:text-xl font-medium italic leading-relaxed text-slate-100/90">
              “{p.description}”
            </p>
          )}
          <div className="mt-8">
            <h3 className="text-2xl font-bold">{p.name}</h3>
            <p className="text-sm font-semibold text-amber-400/90">{p.title}</p>
          </div>
        </div>

        {/* PHOTO PANEL */}
        <div className="md:w-1/2 w-full relative">
          <img
            src={p.photo || "/images/avatar-placeholder.jpg"}
            alt={p.name}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                "/images/avatar-placeholder.jpg";
            }}
          />
          {/* subtle gradient to help text legibility */}
          <div
            className={[
              "absolute inset-0",
              flip
                ? "bg-gradient-to-l from-black/25 via-black/10 to-transparent"
                : "bg-gradient-to-r from-black/25 via-black/10 to-transparent",
            ].join(" ")}
          />
        </div>
      </div>
    </article>
  );
}

/* ---------------- Core team card ---------------- */
function TeamMemberCard({
  name,
  title,
  photo,
  about,
  index,
  badgeColor,
}: (typeof teamMembers)[number] & { index: number }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="relative">
        <div className="aspect-[16/9] w-full bg-offwhite overflow-hidden">
          <img
            src={photo}
            alt={name}
            className="h-full w-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
        </div>

        {/* Badge */}
        <div
          className={`absolute left-6 -bottom-6 rounded-2xl ${badgeColor} text-white shadow-lg`}
        >
          <div className="flex items-center gap-3 px-4 py-3 text-sm">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15 font-bold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <div className="font-semibold leading-tight">{name}</div>
              <div className="text-[12px] opacity-90 leading-tight">{title}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pt-8 pb-6">
        <h4 className="text-lg font-bold text-slate-900">About Me</h4>
        <p className="mt-2 text-slate-700 leading-relaxed text-sm">{about}</p>
      </div>
    </article>
  );
}

/* ====================== Page ====================== */
export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About PSSPL",
    description:
      "Founded in 2020, Pawanssiddhi Supplier Pvt Ltd delivers specialized power-plant supplies, civil & electrical projects, and maintenance services.",
    url: "https://pawanssiddhi.in/about",
    isPartOf: { "@type": "WebSite", name: "Pawanssiddhi Supplier Pvt Ltd", url: "https://pawanssiddhi.in/" },
    publisher: {
      "@type": "Organization",
      name: "Pawanssiddhi Supplier Pvt Ltd",
      url: "https://pawanssiddhi.in/",
      logo: { "@type": "ImageObject", url: "https://pawanssiddhi.in/logo.png" },
    },
  };

  return (
    <>
      <JsonLd data={aboutJsonLd} />

      {/* ======= HERO ======= */}
      <section className="relative isolate">
        <img src="/images/hero/about-hero.webp" alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-20 sm:py-28 text-white text-center">
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="text-3xl sm:text-5xl font-heading font-extrabold">About PSSPL</motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-4 max-w-3xl mx-auto text-white/90 text-lg sm:text-xl">
            Engineering trust for thermal, cement and power industries—rooted in Chandrapur, serving India.
          </motion.p>
        </div>
      </section>

      {/* ======= INTRO STRIPE + BAND ======= */}
      <div className="band-stripe" />
      <section className="bg-soft bg-grid-dots">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200/70 bg-white/90 backdrop-blur p-6 shadow-sm text-center">
            <p className="text-slate-700">
              Founded in 2020, Pawanssiddhi Supplier Pvt Ltd partners with industry leaders to deliver
              specialized power-plant supplies, civil &amp; electrical projects, and maintenance services.
              Our commitment to <span className="text-accent font-semibold">innovation</span> and{" "}
              <span className="text-accent font-semibold">quality</span> drives success for manufacturing plants.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {["Turnkey execution","E&I","Civil/Structural","Maintenance AMC","Rapid response"].map(x=>(
              <span key={x} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700">
                {x}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ======= MISSION ======= */}
      <section className="relative isolate">
        <img src="/images/hero/mission.png" alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16">
          <motion.div
            variants={bounceVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
            className="card-glass-dark ring-1 ring-white/12 border border-white/10 px-7 sm:px-9 py-9 md:py-11 max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white/90">
              OUR MISSION <span className="inline-block h-1 w-1 rounded-full bg-amber-400" />
            </div>
            <h2 className="mt-4 text-2xl sm:text-3xl font-heading font-extrabold text-white">What we do daily</h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-amber-400" />
            <p className="mt-4 text-white/90 leading-relaxed">
              Deliver reliable engineering services, skilled manpower and quality supplies that reduce unplanned
              downtime, improve efficiency and strengthen lifecycle performance of plant assets.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ======= WHITE SPACE ======= */}
      <section className="bg-white bg-grid-dots">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <div className="mx-auto h-1 w-28 rounded-full bg-amber-400/90" />
        </div>
      </section>

      {/* ======= VISION ======= */}
      <section className="relative isolate">
        <img src="/images/hero/vision.webp" alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16">
          <motion.div
            variants={bounceVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
            className="card-glass-dark ring-1 ring-white/12 border border-white/10 px-7 sm:px-9 py-9 md:py-11 max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white/90">
              OUR VISION <span className="inline-block h-1 w-1 rounded-full bg-amber-400" />
            </div>
            <h2 className="mt-4 text-2xl sm:text-3xl font-heading font-extrabold text-white">Where we’re going</h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-amber-400" />
            <p className="mt-4 text-white/90 leading-relaxed">
              To be a trusted national partner for industrial reliability—known for safe execution, technical integrity
              and measurable performance improvement across India’s core sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ======= DIRECTORS (alternating rows, with photos) ======= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12" aria-labelledby="directors-heading">
        <motion.h2
          id="directors-heading"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-2xl font-heading font-extrabold text-primary text-center mb-10"
        >
          Directors
        </motion.h2>

        <div className="space-y-10">
          {directors.map((p, i) => (
            <motion.div
              key={p.name}
              variants={bounceVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              <DirectorCard p={p} flip={i % 2 === 1} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ======= CORE TEAM ======= */}
      <section className="max-w-6xl mx-auto px-4 pb-16" aria-labelledby="team-heading">
        <motion.h2
          id="team-heading"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-2xl font-heading font-extrabold text-primary text-center mb-8"
        >
          Our Core Team
        </motion.h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {teamMembers.map((m, i) => (
            <motion.div key={m.name} variants={bounceVariants}>
              <TeamMemberCard {...m} index={i} />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  );
}
