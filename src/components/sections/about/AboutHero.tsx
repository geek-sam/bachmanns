import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { useRef } from "react";

interface AboutHeroProps {
  videoSrc?: string;
  poster?: string;
}

export default function AboutHero({
  videoSrc = "/about-hero.mp4",
  poster = "/images/about/about-poster.jpg",
}: AboutHeroProps) {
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

  // Container expansion
  const width = useTransform(progress, [0, 0.4, 1], ["45vw", "65vw", "100vw"]);

  const height = useTransform(
    progress,
    [0, 0.4, 1],
    ["43vh", "65vh", "100svh"],
  );

  // Container movement
  const top = useTransform(progress, [0, 0.4, 1], ["75%", "54%", "50%"]);

  // Slight zoom for a cinematic effect
  const scale = useTransform(progress, [0, 0.5, 1], [1, 1.05, 1.12]);

  if (reduceMotion) {
    return (
      <section className="relative min-h-screen overflow-hidden bg-[var(--color-background)]">
        <video
          src={videoSrc}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          className="h-full min-h-screen w-full object-cover"
        />
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative h-[400vh] w-full bg-[var(--color-background)]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[var(--color-background)]">
        {/* DECORATIVE ILLUSTRATIONS */}
        <div className="absolute left-[2.5%] top-[12%] z-10 text-[var(--color-primary)]">
          <img src="/images/about-doodle-1.png" className="h-60" alt="" />
        </div>

        <div className="absolute right-[4%] top-[39%] z-10 text-[var(--color-primary)]">
          <img src="/images/about-doodle-2.png" className="h-56" alt="" />
        </div>

        {/* HEADING */}
        <motion.div
          className="absolute top-[24vh] z-10 w-full px-4 text-center"
          style={{
            opacity: useTransform(progress, [0, 0.25, 0.45], [1, 1, 0]),
          }}
        >
          <h1 className="font-display text-[clamp(3.5rem,7vw,6rem)] font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[var(--color-primary)]">
            A Place With Its Own
            <br />
            Little Story
          </h1>
        </motion.div>

        {/* VIDEO CONTAINER */}
        <motion.div
          style={{
            width,
            height,
            top,
            scale: 1,
          }}
          className="absolute left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-[var(--color-black)]"
        >
          <motion.video
            src={videoSrc}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            style={{ scale }}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
