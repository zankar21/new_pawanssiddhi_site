// src/components/PageHero.tsx
type Action = { label: string; href: string };

export default function PageHero({
  title,
  subtitle,
  image = "/images/hero/industrial.webp", // 21:9 .webp recommended
  actions = [],
  badges = [],
  dense = false,
}: {
  title: string;
  subtitle?: string;
  image?: string;
  actions?: Action[];
  badges?: string[];
  dense?: boolean; // use smaller padding on inner pages if needed
}) {
  return (
    <section className="relative isolate">
      {/* Background image */}
      <img
        src={image}
        alt=""
        className="absolute inset-0 size-full object-cover"
        loading="eager"
      />
      {/* Readability overlay */}
      <div className="absolute inset-0 bg-black/50" />
      {/* Content */}
      <div
        className={`relative mx-auto max-w-7xl px-4 sm:px-6 ${
          dense ? "py-16" : "py-24 sm:py-28"
        } text-white`}
      >
        <h1 className="font-heading text-3xl sm:text-5xl font-extrabold">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-3xl text-white/90 text-lg sm:text-xl">
            {subtitle}
          </p>
        )}

        {badges?.length ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {badges.map((b) => (
              <span
                key={b}
                className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-sm backdrop-blur"
              >
                {b}
              </span>
            ))}
          </div>
        ) : null}

        {actions?.length ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {actions.map((a) => (
              <a
                key={a.href}
                href={a.href}
                className="inline-flex items-center rounded-full bg-white px-5 py-2.5 text-gray-900 font-semibold shadow hover:shadow-md transition"
              >
                {a.label}
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
