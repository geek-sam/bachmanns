import { motion, useReducedMotion } from "framer-motion";

interface CTAProps {
  backgroundImage?: string;
  reservationHref?: string;
}

export default function CTA({
  backgroundImage = "/images/cta-cafe.png",
  reservationHref = "#contact",
}: CTAProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="reservation"
      className="relative isolate flex min-h-[65svh] w-full items-center justify-center overflow-hidden bg-[var(--color-black)] text-[var(--color-text-light)] md:min-h-[75svh]"
    >
      {/* BACKGROUND IMAGE */}
      <motion.div
        initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 1.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 -z-20"
      >
        <img
          src={backgroundImage}
          alt="Freshly baked pastries at House of Brew"
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* DARK OVERLAY */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: shouldReduceMotion ? 0 : 1.2,
        }}
        className="absolute inset-0 -z-10 bg-[var(--image-overlay-dark)]"
      />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto flex w-full max-w-[var(--container-width)] flex-col items-center px-[var(--container-padding)] py-24 text-center">
        {/* EYEBROW */}
        <motion.span
          initial={
            shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
          }}
          className="mb-5 font-[var(--font-body)] text-[var(--text-xs)] uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-light)]"
        >
          Save your seat
        </motion.span>

        {/* HEADLINE */}
        {/* <div className="overflow-hidden">
          <motion.h2
            initial={
              shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: "100%" }
            }
            whileInView={{ opacity: 1, y: "0%" }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-[var(--font-display)] text-[clamp(3rem,8vw,8rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--color-text-light)]"
          >
            Your Table Is Waiting.
          </motion.h2>
        </div> */}

        <h2 className="mt-2 font-display text-[clamp(2.25rem,9vw,2.75rem)] uppercase leading-[0.95] tracking-tight md:text-[clamp(2rem,3vw,4rem)]">
          Your table is waiting
        </h2>
        <p className="mt-4 mb-5 max-w-xs text-xs leading-relaxed text-ink/60 md:max-w-[26vw] md:min-w-[15rem] md:text-[clamp(13px,0.7vw,16px)]">
          Make your next coffee, brunch, or lunch break at Bachmann's.
        </p>

        {/* RESERVATION BUTTON */}
        <motion.a
          initial={
            shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.8,
            delay: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          href={reservationHref}
          className="group mt-8 inline-flex items-stretch border border-[var(--color-text-light)] text-[var(--color-text-light)] transition-colors duration-300 hover:bg-[var(--color-text-light)] hover:text-[var(--color-primary)]"
        >
          <span className="flex items-center px-5 py-3 font-[var(--font-display)] text-xs font-bold uppercase tracking-wide">
            Reserve Your Table
          </span>

          <span className="flex w-11 items-center justify-center border-l border-current text-lg transition-colors duration-300">
            ↗
          </span>
        </motion.a>
      </div>
    </section>
  );
}
