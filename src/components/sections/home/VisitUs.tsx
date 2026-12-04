interface VisitUsProps {
  leftImage?: string;
  centerImage?: string;
  rightImage?: string;
  mapHref?: string;
}

export default function VisitUs({
  leftImage = "/images/visit-left.jpg",
  centerImage = "/images/visit-center.jpg",
  rightImage = "/images/visit-right.jpg",
  mapHref = "https://www.google.com/maps/search/?api=1&query=18+Corner+Lane+Old+Town+New+York+NY+10001",
}: VisitUsProps) {
  return (
    <section
      id="contact"
      className="w-full bg-[var(--color-background)] py-[var(--section-spacing)]"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-[var(--container-padding)]">
        {/* SECTION HEADING */}
        <div className="mb-10 text-center md:mb-12">
          <h2 className="font-[var(--font-display)] text-[clamp(2.2rem,4vw,4rem)] font-extrabold uppercase leading-[0.9] tracking-[var(--tracking-tight)] text-[var(--color-text-primary)]">
            Come By for a Coffee
            <br />
            Stay for a While
          </h2>
        </div>

        {/* EDITORIAL COLLAGE */}
        <div className="grid grid-cols-1 gap-[var(--grid-gap)] md:grid-cols-12 md:gap-[var(--grid-gap-lg)]">
          {/* LEFT LARGE IMAGE */}
          <div className="overflow-hidden md:col-span-3 md:row-span-2">
            <img
              src={leftImage}
              alt="Coffee and freshly baked pastries at House of Brew"
              loading="lazy"
              className="h-full min-h-[280px] w-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] hover:scale-105 md:min-h-0"
            />
          </div>

          {/* CENTER TOP IMAGE */}
          <div className="overflow-hidden md:col-span-6">
            <img
              src={centerImage}
              alt="Warm and inviting House of Brew interior"
              loading="lazy"
              className="aspect-[16/7] w-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] hover:scale-105"
            />
          </div>

          {/* RIGHT TOP INFORMATION */}
          <div className="flex min-h-[180px] flex-col justify-center border-y border-[var(--color-primary)] px-5 py-6 md:col-span-3 md:min-h-0 md:px-6">
            <span className="mb-5 font-[var(--font-body)] text-[var(--text-xs)] uppercase tracking-[var(--tracking-wide)] text-[var(--color-primary)]">
              Find Your Way Here
            </span>

            <div className="mb-5">
              <h3 className="mb-2 font-[var(--font-display)] text-lg font-bold uppercase text-[var(--color-primary)]">
                Visit Us
              </h3>

              <p className="font-[var(--font-body)] text-xs leading-relaxed text-[var(--color-text-secondary)]">
                18 Corner Lane Old Town
                <br />
                District New York, NY 10001
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-[var(--font-display)] text-lg font-bold uppercase text-[var(--color-primary)]">
                Opening Hours
              </h3>

              <p className="font-[var(--font-body)] text-xs leading-relaxed text-[var(--color-text-secondary)]">
                MON–FRI · 7:30 AM – 9:00 PM
                <br />
                SAT–SUN · 8:30 AM – 8:00 PM
              </p>
            </div>
          </div>

          {/* CENTER BOTTOM LOCATION CARD */}
          <div className="relative flex min-h-[230px] flex-col justify-between overflow-hidden bg-[var(--color-primary)] p-6 text-[var(--color-text-light)] md:col-span-6 md:min-h-0 md:p-8">
            {/* DECORATIVE MAP */}
            <svg
              viewBox="0 0 500 230"
              preserveAspectRatio="xMidYMid slice"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
              fill="none"
              aria-hidden="true"
            >
              <g stroke="var(--color-text-light)" strokeWidth="1.5">
                <path d="M-30 40 L150 100 L240 30 L530 110" />
                <path d="M-20 130 L120 70 L260 180 L520 90" />
                <path d="M80 -20 L150 250" />
                <path d="M200 -20 L270 250" />
                <path d="M330 -20 L380 250" />
                <path d="M450 -20 L400 250" />
                <path d="M-20 190 L520 20" />
                <path d="M-20 70 L520 220" />
                <path d="M30 0 L490 230" />
                <path d="M470 0 L0 230" />
              </g>

              <circle
                cx="260"
                cy="112"
                r="10"
                stroke="var(--color-text-light)"
                strokeWidth="2"
              />
              <circle cx="260" cy="112" r="3" fill="var(--color-text-light)" />
            </svg>

            <div className="relative z-10">
              <span className="font-[var(--font-body)] text-[var(--text-xs)] uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-light)]">
                Your Neighborhood Cafe
              </span>

              <h3 className="mt-3 max-w-[350px] font-[var(--font-display)] text-3xl font-bold uppercase leading-[0.95] md:text-4xl">
                Your Favorite
                <br />
                Corner Awaits.
              </h3>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-[var(--font-display)] text-lg font-bold uppercase">
                  House of Brew
                </p>
                <p className="mt-1 font-[var(--font-body)] text-xs opacity-80">
                  18 Corner Lane Old Town
                </p>
              </div>

              <a
                href={mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center border border-[var(--color-text-light)] text-[var(--color-text-light)] transition-colors hover:bg-[var(--color-text-light)] hover:text-[var(--color-primary)]"
              >
                <span className="px-4 py-3 font-[var(--font-display)] text-xs font-bold uppercase">
                  Get Directions
                </span>
                <span className="flex h-full items-center justify-center border-l border-current px-4 text-lg">
                  ↗
                </span>
              </a>
            </div>
          </div>

          {/* RIGHT BOTTOM IMAGE */}
          <div className="overflow-hidden md:col-span-3">
            <img
              src={rightImage}
              alt="House of Brew cafe seating and atmosphere"
              loading="lazy"
              className="h-full min-h-[230px] w-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] hover:scale-105 md:min-h-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
