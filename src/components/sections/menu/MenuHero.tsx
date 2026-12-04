import { motion, useReducedMotion } from "framer-motion";

interface MarqueeItem {
  text: string;
  icon: "coffee" | "croissant" | "heart" | "leaf" | "cake" | "cup";
}

interface MenuHeroProps {
  backgroundImage?: string;
}

const marqueeItems: MarqueeItem[] = [
  { text: "Good Coffee", icon: "coffee" },
  { text: "Slow Mornings", icon: "coffee" },
  { text: "Stay a Little Longer", icon: "croissant" },
  { text: "Good Vibes Only", icon: "heart" },
  { text: "Freshly Brewed", icon: "leaf" },
  { text: "Brighter Days", icon: "cake" },
  { text: "Good Coffee", icon: "cup" },
];

function MarqueeIcon({ type }: { type: MarqueeItem["icon"] }) {
  const paths: Record<MarqueeItem["icon"], string> = {
    coffee:
      "M5 9h12v7a6 6 0 0 1-12 0V9Zm12 2h2a3 3 0 0 1 0 6h-2M8 5c-2-2 2-3 0-5M13 5c-2-2 2-3 0-5",
    croissant:
      "M3 16c1-5 5-9 10-10 4-1 7 2 8 6l-5 5-5 3-8-4Zm4-5 3 5m2-8 3 7m-9-1 5 3",
    heart: "M12 21S3 15 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 7-9 13-9 13Z",
    leaf: "M21 3C9 3 3 9 3 17c0 3 2 4 4 4 8 0 14-6 14-18ZM4 20l12-12",
    cake: "M4 11h16v9H4zM4 15h16M8 11V7m4 4V5m4 6V7M8 7c-2-2 2-2 0-4m4 2c-2-2 2-2 0-4m4 4c-2-2 2-2 0-4",
    cup: "M4 7h14l-1 13H5L4 7Zm14 2h2a3 3 0 0 1 0 6h-3M8 4c-2-2 2-2 0-4m5 4c-2-2 2-2 0-4",
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-8 shrink-0 md:h-10 md:w-10"
      aria-hidden="true"
    >
      <path d={paths[type]} />
    </svg>
  );
}

function MarqueeGroup() {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12">
      {marqueeItems.map((item, index) => (
        <div
          key={`${item.text}-${index}`}
          className="flex shrink-0 items-center gap-4 text-[var(--color-text-light)]"
        >
          <MarqueeIcon type={item.icon} />

          <span className="whitespace-nowrap font-[var(--font-display)] text-sm font-bold uppercase md:text-base">
            {item.text}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function MenuHero({
  backgroundImage = "/images/cafe-hero.webp",
}: MenuHeroProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="menu-home"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[var(--color-black)] text-[var(--color-text-light)] md:min-h-[100svh]"
    >
      {/* BACKGROUND IMAGE */}
      <motion.div
        initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 1.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 -z-20"
      >
        <img
          src={backgroundImage}
          alt="House of Brew cafe interior"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* IMAGE OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-[var(--image-overlay-dark)]" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/20 via-transparent to-black/30" />

      {/* HEADLINE */}
      <div className="relative z-10 mx-auto flex w-full max-w-[var(--container-width)] flex-1 items-start justify-center px-[var(--container-padding)] pt-[clamp(150px,30vh,280px)]">
        <h1 className="flex flex-col items-center text-center font-display text-[clamp(3.5rem,8.5vw,6rem)] font-bold uppercase leading-[0.88] tracking-[-0.035em]">
          <span className="overflow-hidden py-[0.04em]">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block"
            >
              Come Hungry.
            </motion.span>
          </span>

          <span className="overflow-hidden py-[0.04em]">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.9,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block"
            >
              Leave Happy.
            </motion.span>
          </span>
        </h1>
      </div>

      {/* BOTTOM MARQUEE */}
      <div className="menu-marquee absolute bottom-0 left-0 z-20 w-full  overflow-visible bg-primary text-text-light">
        <div className="menu-marquee-track flex w-max items-center">
          <MarqueeGroup />
          <div aria-hidden="true">
            <MarqueeGroup />
          </div>
        </div>
      </div>
    </section>
  );
}
