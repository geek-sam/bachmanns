import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  MotionValue,
} from "framer-motion";
import { useRef } from "react";

const brewSteps = [
  {
    number: "01",
    title: "Made with Love",
    description:
      "Every cup and every bite is crafted with care, using ingredients chosen for their quality and flavour.",
    image: "/images/brew-01.png",
  },
  {
    number: "02",
    title: "Fresh Every Day",
    description:
      "Every dish and drink is prepared with fresh ingredients and thoughtful care, bringing out the best in every flavour.",
    image: "/images/brew-02.png",
  },
  {
    number: "03",
    title: "Served with Heart",
    description:
      "We welcome every guest with warmth and friendly service, creating a relaxed place to enjoy good food and feel at home.",
    image: "/images/brew-03.png",
  },
];

function BrewCard({
  step,
  top,
  left,
}: {
  step: (typeof brewSteps)[number];
  top: MotionValue<string>;
  left: string;
}) {
  return (
    <motion.article
      style={{ top, left }}
      className="absolute z-20 w-[30vw] rounded-md max-w-[480px] bg-[var(--color-primary)] p-[clamp(8px,0.8vw,14px)] text-[var(--color-text-light)]"
    >
      <div className="aspect-[16/9] overflow-hidden">
        <img
          src={step.image}
          alt={step.title}
          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
        />
      </div>

      <div className="mt-3">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-display text-sm font-bold uppercase md:text-base">
            {step.title}
          </h3>
          <span className=" text-base font-bold">{step.number}</span>
        </div>

        <p className="font-body text-sm leading-relaxed md:text-md">
          {step.description}
        </p>
      </div>
    </motion.article>
  );
}

export default function BrewProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 24,
    mass: 0.5,
  });

  // CARD 01: Enters and becomes sticky first.
  const cardOneTop = useTransform(
    progress,
    [0, 0.18, 0.76, 1],
    ["110vh", "36vh", "36vh", "12vh"],
  );

  // CARD 02: Joins the first card.
  const cardTwoTop = useTransform(
    progress,
    [0, 0.28, 0.48, 0.76, 1],
    ["110vh", "110vh", "36vh", "36vh", "12vh"],
  );

  // CARD 03: Joins last.
  const cardThreeTop = useTransform(
    progress,
    [0, 0.48, 0.68, 0.76, 1],
    ["110vh", "110vh", "36vh", "36vh", "12vh"],
  );

  const headingOpacity = useTransform(
    progress,
    [0, 0.72, 0.88, 1],
    [1, 1, 0.4, 0],
  );

  // Reduced-motion alternative.
  if (reduceMotion) {
    return (
      <section className="bg-[var(--color-background)] px-[var(--container-padding)] py-[var(--section-spacing)]">
        <h2 className="mb-12 text-center font-[var(--font-display)] text-4xl font-extrabold uppercase text-[var(--color-text-primary)]">
          Made with Care,
          <br />
          Served with Love.
        </h2>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {brewSteps.map((step) => (
            <article
              key={step.number}
              className="bg-[var(--color-primary)] p-3 text-[var(--color-text-light)]"
            >
              <img
                src={step.image}
                alt={step.title}
                className="aspect-[16/9] w-full object-cover"
              />
              <h3 className="mt-3 font-[var(--font-display)] font-bold">
                {step.title}
              </h3>
              <p className="mt-2 text-xs">{step.description}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative h-[450vh] w-full bg-[var(--color-background)]"
    >
      {/* STICKY ANIMATION VIEWPORT */}
      <div className="sticky top-20 hidden h-[100svh] w-full overflow-hidden md:block">
        {/* STICKY HEADING */}
        <motion.div
          style={{ opacity: headingOpacity }}
          className="absolute left-0 top-[7%] z-10 w-full px-5 text-center"
        >
          <span className="mb-3 block font-body text-md font-semibold  tracking-[var(--tracking-wide)] text-[var(--color-primary)]">
            The Way We Brew
          </span>

          <h2 className="font-display text-[clamp(2.5rem,4.5vw,4.5rem)] font-extrabold uppercase leading-[0.88] tracking-[var(--tracking-tight)] text-[var(--color-text-primary)]">
            Made with Care,
            <br />
            Served with Love.
          </h2>
        </motion.div>

        {/* SEQUENTIALLY STICKING CARDS */}
        <BrewCard step={brewSteps[0]} top={cardOneTop} left="2%" />

        <BrewCard step={brewSteps[1]} top={cardTwoTop} left="35%" />

        <BrewCard step={brewSteps[2]} top={cardThreeTop} left="68%" />
      </div>

      {/* MOBILE LAYOUT */}
      <div className="flex flex-col gap-12 px-[var(--container-padding)] py-20 md:hidden">
        <div className="text-center">
          <span className="mb-3 block font-font-body text-md tracking-[var(--tracking-wide)] text-[var(--color-primary)]">
            The Way We Brew
          </span>

          <h2 className="font-display text-[clamp(3rem,6vw,6rem)] font-extrabold uppercase leading-[0.88] tracking-[var(--tracking-tight)] text-[var(--color-text-primary)]">
            Made with Care,
            <br />
            Served with Love.
          </h2>
        </div>

        {brewSteps.map((step) => (
          <article
            key={step.number}
            className="bg-[var(--color-primary)] p-3 text-[var(--color-text-light)]"
          >
            <img
              src={step.image}
              alt={step.title}
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />

            <div className="mt-3 flex items-center justify-between">
              <h3 className="font-[var(--font-display)] text-base font-bold uppercase">
                {step.title}
              </h3>
              <span className="font-[var(--font-display)] text-sm font-bold">
                {step.number}
              </span>
            </div>

            <p className="mt-2 font-[var(--font-body)] text-xs leading-relaxed">
              {step.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
