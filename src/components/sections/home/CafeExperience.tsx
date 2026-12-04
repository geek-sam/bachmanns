interface CafeExperienceProps {
  images?: [string, string, string, string, string];
}

const experienceImages = [
  {
    src: "/images/about-1.png",
    alt: "Barista preparing coffee",
    position: "left-[2.5%] top-[52svh]",
    width: "w-[31%] max-w-[430px]",
    ratio: "aspect-[3/2]",
    rotate: "-rotate-2",
  },
  {
    src: "/images/about-2.png",
    alt: "Freshly prepared cafe dishes",
    position: "right-[2.5%] top-[83svh]",
    width: "w-[36%] max-w-[490px]",
    ratio: "aspect-[2/1]",
    rotate: "rotate-1",
  },
  {
    src: "/images/about-3.png",
    alt: "Cafe table and warm surroundings",
    position: "left-[2.5%] top-[114svh]",
    width: "w-[38%] max-w-[520px]",
    ratio: "aspect-[2/1]",
    rotate: "-rotate-1",
  },
  {
    src: "/images/about-4.png",
    alt: "Warm cafe interior",
    position: "right-[2.5%] top-[145svh]",
    width: "w-[27%] max-w-[370px]",
    ratio: "aspect-[4/3]",
    rotate: "rotate-2",
  },
  {
    src: "/images/menu-5.png",
    alt: "Coffee being served",
    position: "left-[2.5%] top-[176svh]",
    width: "w-[32%] max-w-[430px]",
    ratio: "aspect-[3/2]",
    rotate: "-rotate-2",
  },
];

export default function CafeExperience({ images }: CafeExperienceProps) {
  const finalImages = images
    ? experienceImages.map((item, index) => ({
        ...item,
        src: images[index],
      }))
    : experienceImages;

  return (
    <section
      id="experience"
      className="relative isolate h-[260svh] w-full bg-[var(--color-background)]"
    >
      {/* STICKY CENTER HEADING */}
      <div className="sticky top-[40svh] z-[10] flex flex-col h-[50svh] w-full items-center px-[var(--container-padding)]">
        <span className="mb-3 font-body text-base font-medium tracking-wide text-brew text-primary">
          Inside the Bachmanns
        </span>
        <h2 className="max-w-[750px] text-center font-semibold font-display text-[clamp(2.25rem,9vw,2.75rem)] uppercase leading-[0.95] tracking-tight md:text-[clamp(2rem,3vw,4rem)]">
          The Kind of Place You
          <br />
          Stay a Little Longer
        </h2>
      </div>

      {/* SCROLLING IMAGE LAYER */}
      <div className="pointer-events-none absolute inset-0 z-[20]">
        {finalImages.map((image, index) => (
          <div
            key={index}
            className={`absolute ${image.position} ${image.width}`}
          >
            <div className={`overflow-hidden ${image.ratio} ${image.rotate}`}>
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover rounded-xl"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
