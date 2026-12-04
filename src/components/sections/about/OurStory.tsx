import { motion, useReducedMotion } from "framer-motion";

const paragraphs = [
  "House of Brew began in 2018 with a simple idea: to create a place where great coffee, fresh food, and good company could come together. What started as a small passion for coffee soon grew into a vision for a welcoming neighbourhood café.",

  "In 2019, that vision became a reality as we opened our doors with a carefully crafted coffee menu, freshly prepared brunch, and a space designed for people to slow down and connect.",

  "Over the years, we've continued to grow, explore new flavours, and welcome familiar faces alongside new ones. Today, House of Brew remains true to the idea it was built on: making everyday moments a little more special, one cup and one visit at a time.",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.15,
    },
  },
};

const textVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function OurStory() {
  const reduceMotion = useReducedMotion();

  //   const reveal = reduceMotion ? { opacity: 1, y: 0 } : undefined;

  return (
    <section
      id="our-story"
      className="w-full overflow-hidden bg-[var(--color-background)] px-[var(--container-padding)] py-[var(--section-spacing)]"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        {/* LEFT CONTENT */}
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          className="flex flex-col"
        >
          {/* SECTION LABEL */}
          <motion.span
            variants={textVariants}
            className="mb-4 font-[var(--font-body)] text-md font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-primary)]"
          >
            Our Story
          </motion.span>

          {/* HEADING */}
          <motion.h2
            variants={textVariants}
            className="mb-10 font-display text-[clamp(3rem,5vw,5.5rem)] font-extrabold uppercase leading-[0.88] tracking-[var(--tracking-tight)] text-text-primary"
          >
            It Started With a Love for Coffee.
          </motion.h2>

          {/* STORY PARAGRAPHS */}
          <div className="flex flex-col gap-6">
            {paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                variants={textVariants}
                className="max-w-[700px] font-[var(--font-body)] text-sm leading-[1.65] text-[var(--color-text-secondary)] md:text-base"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* FOUNDER SIGNATURE */}
          <motion.div
            variants={textVariants}
            className="mt-16 flex flex-col gap-1 lg:mt-auto lg:pt-16"
          >
            <span className="font-[var(--font-display)] text-xl font-bold text-[var(--color-primary)]">
              The Bachmanns Family
            </span>

            <span className="font-[var(--font-body)] text-xs text-[var(--color-primary)]">
              Founder, Bachmanns
            </span>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  clipPath: "inset(0 0 100% 0)",
                }
          }
          animate={{
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
          }}
          transition={{
            duration: reduceMotion ? 0 : 1.3,
            delay: reduceMotion ? 0 : 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative min-h-[420px] rounded-md overflow-hidden lg:min-h-[680px]"
        >
          <motion.img
            src="/images/our-story.png"
            alt="Barista preparing freshly brewed coffee at House of Brew"
            initial={reduceMotion ? false : { scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{
              duration: reduceMotion ? 0 : 1.6,
              delay: reduceMotion ? 0 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
