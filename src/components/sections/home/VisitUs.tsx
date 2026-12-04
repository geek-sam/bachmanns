interface VisitUsProps {
  leftImage?: string;
  centerImage?: string;
  rightImage?: string;
  mapHref?: string;
}

export default function VisitUs({
  leftImage = "/images/about-2.png",
  centerImage = "/images/visit-center.png",
  rightImage = "/images/visit-right.png",
  mapHref = "https://www.google.com/maps/search/?api=1&query=18+Corner+Lane+Old+Town+New+York+NY+10001",
}: VisitUsProps) {
  return (
    <section
      id="contact"
      className="w-full overflow-hidden bg-[var(--color-background)] px-[var(--container-padding)] py-[var(--space-16)] md:py-[var(--space-20)]"
    >
      <div className="mx-auto w-full max-w-[1800px]">
        {/* SECTION HEADING */}
        <header className="mb-10 text-center md:mb-12">
          <span className="mb-3 block font-body text-[var(--text-xs)] font-medium tracking-[var(--tracking-wide)] text-[var(--color-primary)]">
            Come Visit Us
          </span>

          <h2 className="font-display text-[clamp(2.25rem,9vw,2.75rem)] font-semibold uppercase leading-[0.95] tracking-tight md:text-[clamp(2rem,3vw,4rem)]">
            Come By for a Coffee.
            <br />
            Stay for a While.
          </h2>
        </header>

        {/* ASYMMETRIC IMAGE GRID */}
        <div className="grid grid-cols-1 gap-[var(--grid-gap)] md:grid-cols-12 md:grid-rows-[clamp(190px,14vw,256px)_clamp(190px,14vw,256px)] md:gap-[var(--grid-gap)] lg:gap-[var(--grid-gap-lg)]">
          {/* LEFT IMAGE — SPANS TWO ROWS */}
          <div className="group relative overflow-hidden md:col-span-3 md:row-span-2">
            <img
              src={leftImage}
              alt="Coffee and freshly baked croissant at House of Brew"
              loading="lazy"
              className="h-full min-h-[380px] w-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-105 md:min-h-0"
            />
          </div>

          {/* CENTER TOP IMAGE */}
          <div className="group relative overflow-hidden md:col-span-6">
            <img
              src={centerImage}
              alt="House of Brew coffee counter and cafe interior"
              loading="lazy"
              className="h-full min-h-[210px] w-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-105 md:min-h-0"
            />
          </div>

          {/* OPENING HOURS */}
          <div className="relative flex min-h-[210px] flex-col justify-between overflow-hidden border border-[var(--color-primary)] p-5 md:col-span-3 md:min-h-0 md:p-5 lg:p-6">
            <div className="relative z-10">
              <span className="mb-5 block font-[var(--font-body)] text-[var(--text-xs)] font-medium tracking-[var(--tracking-wide)] text-[var(--color-primary)]">
                Opening Hours
              </span>

              <div className="space-y-6 font-[var(--font-display)] text-sm font-bold uppercase leading-tight text-[var(--color-primary)] md:text-base">
                <div>
                  <p>MON–FRI</p>
                  <p>7:30 AM – 9:00 PM</p>
                </div>

                <div>
                  <p>SAT–SUN</p>
                  <p>8:30 AM – 8:00 PM</p>
                </div>
              </div>
            </div>

            {/* DECORATIVE COFFEE ILLUSTRATION */}
            <svg
              viewBox="0 0 190 115"
              fill="none"
              className="absolute bottom-2 right-2 w-[38%] max-w-[155px] text-[var(--color-primary)]"
              aria-hidden="true"
            >
              <g
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* CUP */}
                <path d="M87 53 C88 76 97 85 119 85 C141 85 150 76 151 53 Z" />
                <path d="M151 59 C175 48 182 76 154 76" />
                <path d="M81 88 C102 97 139 98 160 88" />
                <path d="M95 52 C108 45 134 45 147 52" />

                {/* COFFEE */}
                <path d="M103 56 C115 50 131 50 141 56" />

                {/* STEAM */}
                <path d="M119 39 C106 30 133 25 120 14" />
                <path d="M137 38 C150 28 129 23 140 10" />
                <path d="M108 34 C98 28 110 20 107 15" />

                {/* CROISSANT */}
                <path d="M9 79 C16 59 33 51 49 56 C59 43 77 49 81 63 C94 66 94 81 82 89 C64 101 25 101 9 79 Z" />
                <path d="M24 77 C30 65 38 59 49 56" />
                <path d="M39 87 C45 73 54 62 65 58" />
                <path d="M56 92 C62 80 71 70 82 67" />
                <path d="M14 72 C26 78 34 87 39 94" />

                {/* SMALL DECORATIVE MARKS */}
                <path d="M166 17 L174 9" />
                <path d="M176 31 L186 27" />
                <path d="M166 43 L173 40" />
              </g>
            </svg>
          </div>

          {/* LOCATION CARD */}
          <div className="relative flex min-h-[230px] flex-col justify-between overflow-hidden bg-[var(--color-primary)] p-5 text-[var(--color-text-light)] md:col-span-6 md:min-h-0 md:p-5 lg:p-6">
            {/* MAP ILLUSTRATION */}
            <svg
              viewBox="0 0 600 260"
              preserveAspectRatio="xMidYMid slice"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
              fill="none"
              aria-hidden="true"
            >
              <g
                stroke="var(--color-background)"
                strokeWidth="2"
                opacity="0.65"
              >
                <path d="M400 -40 L440 80 L420 150 L470 300" />
                <path d="M440 -30 L480 75 L460 155 L510 290" />
                <path d="M480 -30 L520 70 L500 160 L550 290" />
                <path d="M520 -30 L560 70 L540 155 L590 280" />

                <path d="M370 20 L600 -35" />
                <path d="M380 75 L610 20" />
                <path d="M405 130 L620 75" />
                <path d="M420 185 L620 130" />
                <path d="M440 235 L620 180" />

                <path d="M400 -20 C430 55 410 110 435 160 C455 205 435 240 410 290" />
                <path d="M350 0 L395 130 L370 265" />
              </g>

              {/* ROAD HIGHLIGHT */}
              <path
                d="M390 -20 C420 60 405 115 425 165 C442 210 425 240 400 280"
                stroke="var(--color-background)"
                strokeWidth="5"
                opacity="0.55"
              />

              {/* MAP PIN */}
              <path
                d="M493 125 C493 111 504 101 518 101 C532 101 543 111 543 125 C543 145 518 169 518 169 C518 169 493 145 493 125Z"
                fill="var(--color-background)"
              />
              <circle cx="518" cy="125" r="7" fill="var(--color-primary)" />

              {/* SMALL MAP TREES */}
              <g stroke="var(--color-background)" strokeWidth="2" opacity="0.7">
                <path d="M568 54 L568 73 M560 62 L568 54 L576 62" />
                <path d="M575 205 L575 224 M567 213 L575 205 L583 213" />
              </g>
            </svg>

            {/* LOCATION TEXT */}
            <div className="relative z-10">
              <span className="mb-4 block font-[var(--font-body)] text-[var(--text-xs)] font-medium tracking-[var(--tracking-wide)]">
                Find Us Here
              </span>

              <p className="font-[var(--font-display)] text-sm font-bold leading-tight md:text-base">
                18 Corner Lane Old Town
                <br />
                District New York, NY 10001
              </p>
            </div>

            {/* DIRECTIONS BUTTON */}
            <div className="relative z-10">
              <a
                href={mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-stretch border border-[var(--color-text-light)] text-[var(--color-text-light)] transition-colors duration-300 hover:bg-[var(--color-background)] hover:text-[var(--color-primary)]"
              >
                <span className="flex items-center px-3 py-2 font-[var(--font-display)] text-xs font-bold uppercase">
                  Get a Directions
                </span>

                <span className="flex w-10 items-center justify-center border-l border-current text-lg">
                  ↗
                </span>
              </a>
            </div>
          </div>

          {/* RIGHT BOTTOM IMAGE */}
          <div className="group relative overflow-hidden md:col-span-3">
            <img
              src={rightImage}
              alt="Warm seating area at House of Brew"
              loading="lazy"
              className="h-full min-h-[210px] w-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-105 md:min-h-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
