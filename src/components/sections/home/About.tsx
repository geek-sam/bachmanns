import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/**
 * Desktop keyframes per card, aligned with SCROLL_STOPS:
 *   0    -> small, messy pile in the centre
 *   0.25 -> tidy 2x2 grid
 *   0.55 -> grid pulls apart, text starts to appear
 *   0.85 -> cards settle in the corners, text fully visible
 * x / y are offsets from the viewport centre (vw / vh).
 */
const SCROLL_STOPS = [0, 0.25, 0.55, 0.85];

type CardConfig = {
  src: string;
  alt: string;
  x: number[];
  y: number[];
  rotate: number[];
  scale: number[];
  z: number;
};

const CARDS: CardConfig[] = [
  {
    src: "/images/about-1.png",
    alt: "Croissant, latte and a book on a wooden table",
    x: [-0.6, -9.8, -17, -23],
    y: [-1, -21, -29, -40],
    rotate: [-7, -1, -2, -4],
    scale: [0.85, 1, 1, 1],
    z: 1,
  },
  {
    src: "/images/about-2.png",
    alt: "Burgundy wall, bentwood chair and flowers",
    x: [0.6, 9.8, 18, 23],
    y: [-1.5, -21, -29, -40],
    rotate: [5, 1, 2, 4],
    scale: [0.85, 1, 1, 1],
    z: 2,
  },
  {
    src: "/images/about-3.png",
    alt: "Iced drinks and a croissant",
    x: [-0.4, -9.8, -19, -23],
    y: [1, 22, 20, 22],
    rotate: [-3, -0.5, -5, -7],
    scale: [0.85, 1, 1, 1],
    z: 3,
  },
  {
    src: "/images/about-4.png",
    alt: "Sunlit cafe interior with an arched doorway",
    x: [0.5, 9.8, 19, 23],
    y: [1.5, 22, 20, 22],
    rotate: [8, 1, 4, 6],
    scale: [0.85, 1, 1, 1],
    z: 4,
  },
];

const TILTS = [-4, 3, -2, 5];

function AboutText({ className = "" }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 },
    animate: { opacity: 1, y: 0 },
    transition: shouldReduceMotion
      ? { duration: 0 }
      : {
          duration: 0.8,
          delay,
          ease: [0.22, 1, 0.36, 1] as const,
        },
  });

  return (
    <div
      className={`relative flex flex-col z-20 items-center text-center ${className}`}
    >
      <span className="font-body text-[11px] tracking-wide text-brew">
        About us
      </span>
      <h2 className="mt-2 font-display text-[clamp(2.25rem,9vw,2.75rem)] uppercase leading-[0.95] tracking-tight md:text-[clamp(2rem,3vw,4rem)]">
        A little story
        <br />
        behind every cup
      </h2>
      <p className="mt-4 mb-5 max-w-xs text-xs leading-relaxed text-ink/60 md:max-w-[26vw] md:min-w-[15rem] md:text-[clamp(13px,0.7vw,16px)]">
        House of Brew began with a simple love for good coffee. Today, it’s a
        place for fresh brunch, familiar faces, and the little moments that make
        a day better.
      </p>
      <motion.a
        {...reveal(1.25)}
        className="relative overflow-hidden group inline-flex shrink-0 items-stretch border border-[var(--color-text-light)] text-xs font-bold uppercase tracking-wide transition-colors duration-300 hover:text-background"
      >
        <span
          className="flex items-center
          px-5 py-3
          font-body text-md font-bold
          uppercase tracking-normal
          whitespace-nowrap
          transition-colors duration-350
          group-hover:text-text-light
          group-focus-visible:bg-primary-dark"
        >
          Read More
        </span>

        <span className="flex w-11  items-center justify-center border-l border-primary bg-primary text-base text-[var(--color-text-light)] transition-colors group-hover:bg-[var(--color-primary-dark)]">
          <ArrowUpRight className="group-hover:rotate-45 transition" />
        </span>
        <span
          className="
                absolute inset-0 -z-10
          origin-right scale-x-0
          bg-primary
          transition-transform duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          group-hover:scale-x-100
          group-focus-visible:scale-x-100
              "
        />
      </motion.a>
    </div>
  );
}

/** Mobile: text first, photos loop underneath as an infinite marquee. */
function MobileAbout() {
  const reduce = useReducedMotion();
  return (
    <div className="overflow-hidden py-16 md:hidden">
      <AboutText className="px-6" />
      <div className="mt-12">
        <motion.div
          className="flex w-max"
          animate={reduce ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 28, ease: "linear", repeat: Infinity }}
        >
          {[0, 1].map((set) => (
            <ul
              key={set}
              aria-hidden={set === 1}
              className="flex shrink-0 items-center gap-4 pr-4"
            >
              {CARDS.map((card, i) => (
                <li
                  key={card.src}
                  style={{ rotate: `${TILTS[i % TILTS.length]}deg` }}
                  className={i % 2 ? "mt-6" : "-mt-2"}
                >
                  <img
                    src={card.src}
                    alt={set === 0 ? card.alt : ""}
                    draggable={false}
                    className="aspect-[4/5] w-44 select-none object-cover shadow-[0_6px_24px_rgba(60,30,10,0.12)] sm:w-52"
                  />
                </li>
              ))}
            </ul>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function Card({
  card,
  progress,
}: {
  card: CardConfig;
  progress: MotionValue<number>;
}) {
  const x = useTransform(
    progress,
    SCROLL_STOPS,
    card.x.map((v) => `${v}vw`),
  );
  const y = useTransform(
    progress,
    SCROLL_STOPS,
    card.y.map((v) => `${v}vh`),
  );
  const rotate = useTransform(progress, SCROLL_STOPS, card.rotate);
  const scale = useTransform(progress, SCROLL_STOPS, card.scale);

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.img
        src={card.src}
        alt={card.alt}
        draggable={false}
        style={{ x, y, rotate, scale, zIndex: card.z }}
        className="aspect-[4/5] rounded-xl w-[max(19vw,9rem)] select-none object-cover shadow-[0_6px_24px_rgba(60,30,10,0.12)]"
      />
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });

  const textOpacity = useTransform(progress, [0.5, 0.78], [0, 1]);
  const textY = useTransform(progress, [0.5, 0.78], [24, 0]);

  return (
    <section id="about" className="bg-background">
      <MobileAbout />

      {/* Tablet / desktop: scroll-driven animation */}
      <div ref={ref} className="relative hidden h-[350vh] md:block">
        <div className="sticky top-0 h-screen overflow-hidden">
          {CARDS.map((card) => (
            <Card key={card.src} card={card} progress={progress} />
          ))}

          <motion.div
            style={{ opacity: textOpacity, y: textY }}
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6"
          >
            <AboutText />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
