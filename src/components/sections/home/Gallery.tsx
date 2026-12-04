interface GalleryImage {
  src: string;
  alt: string;
  width: string;
  height: string;
}

interface GalleryProps {
  images?: GalleryImage[];
}

const defaultImages: GalleryImage[] = [
  {
    src: "/images/about-1.png",
    alt: "Coffee and pastries at the cafe",
    width: "w-[190px] md:w-[230px]",
    height: "h-[145px] md:h-[175px]",
  },
  {
    src: "/images/about-2.png",
    alt: "House of Brew cafe exterior",
    width: "w-[200px] md:w-[245px]",
    height: "h-[190px] md:h-[235px]",
  },
  {
    src: "/images/about-3.png",
    alt: "Cafe dining and seating area",
    width: "w-[175px] md:w-[210px]",
    height: "h-[225px] md:h-[270px]",
  },
  {
    src: "/images/about-4.png",
    alt: "Freshly prepared coffee",
    width: "w-[195px] md:w-[240px]",
    height: "h-[165px] md:h-[195px]",
  },
  {
    src: "/images/menu-5.png",
    alt: "Cafe pastry and coffee",
    width: "w-[185px] md:w-[220px]",
    height: "h-[205px] md:h-[245px]",
  },
  {
    src: "/images/menu-6.png",
    alt: "Warm cafe interior",
    width: "w-[190px] md:w-[230px]",
    height: "h-[155px] md:h-[185px]",
  },
  {
    src: "/images/menu-1.png",
    alt: "Cafe food and drinks",
    width: "w-[190px] md:w-[235px]",
    height: "h-[215px] md:h-[255px]",
  },
  {
    src: "/images/menu-2.png",
    alt: "Coffee being prepared",
    width: "w-[180px] md:w-[215px]",
    height: "h-[175px] md:h-[210px]",
  },
];

export default function Gallery({ images = defaultImages }: GalleryProps) {
  return (
    <section
      id="gallery"
      aria-label="House of Brew gallery"
      className="w-full overflow-hidden bg-[var(--color-background)] py-[var(--space-16)] md:py-[var(--space-24)]"
    >
      <div className="gallery-marquee group relative w-full">
        {/* MARQUEE TRACK */}
        <div className="gallery-track flex w-max items-end gap-[var(--grid-gap)] md:gap-[var(--grid-gap-lg)]">
          {/* ORIGINAL IMAGE SET */}
          <div className="flex shrink-0 items-end gap-[var(--grid-gap)] md:gap-[var(--grid-gap-lg)]">
            {images.map((image, index) => (
              <div
                key={`original-${index}`}
                className={`gallery-item shrink-0 overflow-hidden ${image.width} ${image.height}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full rounded-xl object-cover transition-transform duration-700 ease-[var(--ease-editorial)] hover:scale-105"
                />
              </div>
            ))}
          </div>

          {/* DUPLICATE SET FOR SEAMLESS LOOP */}
          <div
            aria-hidden="true"
            className="flex shrink-0 items-end gap-[var(--grid-gap)] md:gap-[var(--grid-gap-lg)]"
          >
            {images.map((image, index) => (
              <div
                key={`duplicate-${index}`}
                className={`gallery-item shrink-0 overflow-hidden ${image.width} ${image.height}`}
              >
                <img
                  src={image.src}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full rounded-xl object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
