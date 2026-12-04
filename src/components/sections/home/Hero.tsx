import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface HeroProps {
  backgroundImage?: string;
  reservationHref?: string;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.25,
    },
  },
};

const lineVariants = {
  hidden: {
    y: "110%",
    opacity: 0,
  },
  visible: {
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Hero({
  backgroundImage = "/images/cafe-hero.webp",
  reservationHref = "#contact",
}: HeroProps) {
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
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[var(--color-black)] text-[var(--color-text-light)]"
    >
      {/* BACKGROUND IMAGE */}
      <motion.div
        initial={
          shouldReduceMotion
            ? { scale: 1, opacity: 1 }
            : { scale: 1.08, opacity: 0.7 }
        }
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 1.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 -z-20"
      >
        <img
          src={backgroundImage}
          alt="Warm and inviting House of Brew cafe interior"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* DARK OVERLAY */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 1.2,
          ease: "easeOut",
        }}
        className="absolute inset-0 -z-10 bg-[var(--image-overlay-dark)]"
      />

      {/* SUBTLE GRADIENT FOR TEXT CONTRAST */}
      {/* <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/20 via-transparent to-black/35" /> */}

      {/* MAIN HEADLINE */}
      <div className="relative z-10 mx-auto flex w-full flex-1 items-start justify-center px-[var(--container-padding)] pt-[clamp(150px,30vh,280px)]">
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center font-display text-[clamp(3.5rem,8.5vw,6rem)] font-bold uppercase leading-[0.88] tracking-[-0.035em]"
        >
          <span className="overflow-hidden py-[0.24em]">
            <motion.span variants={lineVariants} className="block">
              Good Food.
            </motion.span>
          </span>

          <span className="overflow-hidden py-[0.04em]">
            <motion.span variants={lineVariants} className="block">
              Brighter Days.
            </motion.span>
          </span>
        </motion.h1>
      </div>

      {/* BOTTOM CONTENT */}
      <div className="relative z-10 mx-auto flex w-full flex-col items-start text-center md:text-start justify-between gap-8 px-[var(--container-padding)] pb-[clamp(32px,5vw,48px)] sm:flex-row sm:items-end">
        {/* DESCRIPTION */}
        <motion.p
          {...reveal(1.05)}
          className="max-w-[320px] font-body text-md font-medium leading-6 text-[var(--color-text-light)] md:text-base"
        >
          Coffee, brunch, and handmade desserts for mornings worth slowing down.
        </motion.p>

        {/* RESERVATION CTA */}
        <motion.a
          {...reveal(1.25)}
          href={reservationHref}
          className="relative overflow-hidden group inline-flex shrink-0 items-stretch border border-[var(--color-text-light)] text-xs font-bold uppercase tracking-wide transition-colors duration-300 hover:text-primary"
        >
          <span
            className="flex items-center
          px-5 py-3
          font-body text-md font-bold
          uppercase tracking-normal
          whitespace-nowrap
          transition-colors duration-350
          group-hover:text-primary
          group-focus-visible:text-primary"
          >
            Reserve Your Table
          </span>

          <span className="flex w-11 items-center justify-center border-l border-border bg-background-light text-lg text-primary transition-colors duration-300  z-10">
            <ArrowUpRight className="group-hover:rotate-45 transition" />
          </span>
          <span
            className="
                absolute inset-0 -z-10
          origin-right scale-x-0
          bg-background-light
          transition-transform duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          group-hover:scale-x-100
          group-focus-visible:scale-x-100
              "
          />
        </motion.a>
      </div>
    </section>
  );
}
