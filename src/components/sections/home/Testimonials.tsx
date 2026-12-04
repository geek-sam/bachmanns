interface Testimonial {
  quote: string;
  name: string;
  detail?: string;
}

interface TestimonialsProps {
  testimonials?: Testimonial[];
}

const defaultTestimonials: Testimonial[] = [
  {
    quote:
      "The first visit has ruined every other cafe for me. I've tried to go elsewhere and I can't.",
    name: "Rabi T.",
    detail: "A regular guest",
  },
  {
    quote:
      "Beautiful coffee, thoughtful food and an atmosphere that makes you want to stay all afternoon.",
    name: "Adarsh D.",
    detail: "A regular guest",
  },
  {
    quote:
      "Everything feels considered, from the coffee to the interiors. One of my favourite places.",
    name: "Surbhi S.",
    detail: "A regular guest",
  },
  {
    quote:
      "A lovely place to slow down, catch up with friends and enjoy really good coffee.",
    name: "Bhavna S.",
    detail: "A regular guest",
  },
];

function ReviewCard({ review }: { review: Testimonial }) {
  return (
    <article className="flex min-h-[190px] w-[290px] shrink-0 flex-col justify-between border border-[var(--color-border)] p-4 md:min-h-[205px] md:w-[360px] md:p-5">
      {/* STARS */}
      <div
        className="font-[var(--font-body)] text-sm tracking-[0.12em] text-[var(--color-primary)]"
        aria-label="5 out of 5 stars"
      >
        ★★★★★
      </div>

      {/* REVIEW */}
      <p className="my-5 max-w-[310px] font-[var(--font-display)] text-base font-semibold leading-[1.25] text-[var(--color-primary)] md:text-lg">
        {review.quote}
      </p>

      {/* GUEST DETAILS */}
      <div>
        <p className="font-[var(--font-display)] text-xs font-bold uppercase tracking-wide text-[var(--color-primary)]">
          {review.name}
        </p>

        {review.detail && (
          <p className="mt-1 font-[var(--font-body)] text-[10px] uppercase tracking-wide text-[var(--color-text-secondary)]">
            {review.detail}
          </p>
        )}
      </div>
    </article>
  );
}

export default function Testimonials({
  testimonials = defaultTestimonials,
}: TestimonialsProps) {
  return (
    <section
      id="testimonials"
      className="w-full overflow-hidden bg-[var(--color-background)] py-[var(--section-spacing)]"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-[var(--container-padding)]">
        {/* SECTION HEADER */}
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
          <div>
            <span className="mb-2 block font-[var(--font-body)] text-[var(--text-xs)] uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-secondary)]">
              A little love from our community
            </span>

            <h2 className="font-display text-[clamp(2.5rem,4vw,2.75rem)] font-semibold uppercase leading-[0.9] tracking-tight md:text-[clamp(2rem,3vw,4rem)]  text-[var(--color-text-primary)]">
              Words From
              <br />
              Our Guests
            </h2>
          </div>

          <p className="max-w-[300px] font-[var(--font-body)] text-xs leading-relaxed text-[var(--color-text-secondary)] md:text-right md:text-sm">
            Good coffee brings people together. Here's what our guests have to
            say about their time with us.
          </p>
        </div>
      </div>

      {/* FULL-WIDTH TESTIMONIAL MARQUEE */}
      <div className="testimonial-marquee group relative w-full">
        <div className="testimonial-track flex w-max items-stretch">
          {/* FIRST SET */}
          <div className="testimonial-group flex shrink-0 gap-[var(--grid-gap)] pr-[var(--grid-gap)] md:gap-[var(--grid-gap-lg)] md:pr-[var(--grid-gap-lg)]">
            {testimonials.map((review, index) => (
              <ReviewCard key={`review-${index}`} review={review} />
            ))}
          </div>

          {/* DUPLICATED SET */}
          <div
            aria-hidden="true"
            className="testimonial-group flex shrink-0 gap-[var(--grid-gap)] pr-[var(--grid-gap)] md:gap-[var(--grid-gap-lg)] md:pr-[var(--grid-gap-lg)]"
          >
            {testimonials.map((review, index) => (
              <ReviewCard key={`duplicate-${index}`} review={review} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
