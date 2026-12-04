import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  MotionValue,
  useReducedMotion,
} from "framer-motion";
import { useRef } from "react";

const story =
  "House of Brew began with a love for coffee and the moments that happen around it. What started as a simple idea grew into a café where carefully brewed coffee, fresh brunch, and a welcoming atmosphere come together. From the first cup of the day to long brunches with friends, we're here to make everyday moments feel a little more special. Come in, find your favorite spot, and stay as long as you like.";

const words = story.split(" ");

function HighlightWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = 0.04 + (index / total) * 0.78;
  const end = Math.min(start + 0.14, 1);

  const opacity = useTransform(progress, [start, end], [0, 1]);

  return (
    <span className="inline-grid whitespace-pre">
      {/* MUTED TEXT */}
      <span className="col-start-1 row-start-1 text-[var(--color-background-dark)]">
        {word}
      </span>

      {/* HIGHLIGHTED TEXT */}
      <motion.span
        style={{ opacity }}
        className="col-start-1 row-start-1 text-[var(--color-primary)]"
      >
        {word}
      </motion.span>
    </span>
  );
}

function CoffeeDoodle() {
  return (
    <svg
      viewBox="0 0 160 115"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-20 w-28 md:h-28 md:w-40"
      aria-hidden="true"
    >
      {/* CUP */}
      <path d="M76 43h48l-6 34H83l-7-34Z" />
      <path d="M123 48h8c18 0 15 26-11 25" />
      <path d="M80 50c10 6 28 6 39 0" />
      <path d="M79 80c17 9 39 9 57 0" />

      {/* COFFEE */}
      <path d="M80 43c9-7 30-9 42-1" />

      {/* STEAM */}
      <path d="M91 33c-10-12 12-16 3-27" />
      <path d="M108 32c-10-12 12-16 3-27" />

      {/* CROISSANT */}
      <path d="M8 83c3-18 19-27 32-19 11-14 31-7 32 11 8 11-2 22-16 23-19 3-39-2-48-15Z" />
      <path d="M17 76c9 4 14 14 17 23m-4-36c8 9 12 22 12 34m8-32c3 9 5 20 3 31" />

      {/* DECORATIVE LINES */}
      <path d="m140 20 7-9m-2 19 10-3m-17-5 1-10" />
    </svg>
  );
}

export default function AboutStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 25,
    mass: 0.5,
  });

  return (
    <section
      ref={sectionRef}
      className="relative h-[150vh] w-full bg-[var(--color-background)]"
    >
      <div className="sticky top-20 flex min-h-[70svh] w-full items-center justify-center overflow-hidden">
        {/* COFFEE ILLUSTRATION */}
        <div className="absolute right-[8%] top-[8%] text-[var(--color-primary)] md:right-[12%] md:top-[2%]">
          <CoffeeDoodle />
        </div>

        {/* STORY TEXT */}
        <div className="mx-auto w-full max-w-[1500px] px-[var(--container-padding)]">
          <p className="text-center font-[var(--font-display)] text-[clamp(1.35rem,2.1vw,2.5rem)] font-bold leading-[1.55] tracking-[-0.015em]">
            {words.map((word, index) => (
              <span key={index}>
                {reduceMotion ? (
                  <span className="text-[var(--color-primary)]">{word}</span>
                ) : (
                  <HighlightWord
                    word={word}
                    index={index}
                    total={words.length}
                    progress={progress}
                  />
                )}{" "}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
