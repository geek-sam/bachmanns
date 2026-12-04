import { useState, type ComponentProps } from "react";

interface ContactProps {
  backgroundImage?: string;
  address?: string;
  phone?: string;
  email?: string;
}

type SubmissionStatus = "idle" | "loading" | "success" | "error";

const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

export default function Contact({
  backgroundImage = "/images/contact-cafe.png",
  address = "18 Corner Lane Old Town, District New York, NY 10001",
  phone = "+1 234 567 890",
  email = "hello@bachmanns.com",
}: ContactProps) {
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [message, setMessage] = useState("");

  const handleSubmit: NonNullable<ComponentProps<"form">["onSubmit"]> = async (
    event,
  ) => {
    event.preventDefault();

    if (!accessKey) {
      setStatus("error");
      setMessage("Form configuration is missing. Please contact us directly.");
      return;
    }

    setStatus("loading");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    formData.append("access_key", accessKey);
    formData.append("subject", "New Table Reservation - House of Brew");
    formData.append("from_name", "House of Brew Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setMessage(
          "Your reservation request has been received. We'll be in touch shortly.",
        );
        form.reset();
      } else {
        throw new Error(result.message || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setMessage(
        "Unable to send your request. Please try again or contact us directly.",
      );
    }
  };

  return (
    <section
      id="contact"
      className="w-full overflow-hidden bg-[var(--color-background)] px-[var(--container-padding)] py-[var(--section-spacing)]"
    >
      <div className="mx-auto max-w-[var(--container-width)]">
        {/* =================================
            SECTION HEADER
        ================================= */}
        <div className="mb-10 grid grid-cols-1 items-end gap-6 md:mb-12 md:grid-cols-[1fr_280px]">
          <h2 className="font-display text-[clamp(3rem,7vw,6rem)] font-extrabold uppercase leading-[0.85] tracking-[var(--tracking-tight)] text-primary">
            A Break
            <br />
            Worth Taking.
          </h2>

          <div className="flex flex-col items-start gap-4 md:items-end md:text-right">
            {/* FOOD ILLUSTRATION */}
            {/* <svg
              viewBox="0 0 130 100"
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-20 w-24"
              aria-hidden="true"
            >
              <path d="M16 57c5-20 23-34 48-35 27-1 43 13 49 35-10 22-34 29-57 25C34 81 19 72 16 57Z" />
              <path d="M27 54c8-15 21-21 39-21 20 0 34 10 40 23" />
              <path d="M32 60c4 10 16 15 27 15m-16-30c-8 4-10 13-7 19" />
              <path d="M55 35c-8-10 0-18 9-14 8-11 22-4 20 7" />
              <path d="M80 40c-4-11 4-17 13-13" />
              <path d="M95 22l5-8m5 14 10-4m-8 13 9 1" />
              <circle cx="49" cy="49" r="3" />
              <circle cx="67" cy="59" r="3" />
              <circle cx="88" cy="53" r="3" />
              <path d="M28 70c16 15 57 21 81 0" />
            </svg> */}
            <img
              src="images/contact-doodle.png"
              className="h-28 w-34 -mr-4    "
              alt=""
            />

            <p className="max-w-[280px] font-body text-md leading-relaxed text-text-primary">
              Planning to stop by? For reservations, general inquiries, or
              anything else, feel free to reach out.
            </p>
          </div>
        </div>

        {/* =================================
            MAIN CONTACT GRID
        ================================= */}
        <div className="grid grid-cols-1 gap-[var(--grid-gap-lg)] lg:grid-cols-12">
          {/* LEFT IMAGE */}
          <div className="group relative min-h-[420px] overflow-hidden lg:col-span-8 lg:min-h-[540px]">
            <img
              src={backgroundImage}
              alt="House of Brew cafe exterior and outdoor seating"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.02]"
            />

            <div className="absolute inset-0 bg-[var(--image-overlay-dark)]" />

            {/* CONTACT DETAILS */}
            <div className="absolute bottom-0 left-0 z-10 p-5 text-[var(--color-text-light)] md:p-8">
              <div className="mb-6">
                <h3 className="mb-2 font-[var(--font-display)] text-lg font-bold">
                  Phone No.
                </h3>

                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="font-[var(--font-body)] text-sm transition-opacity hover:opacity-70"
                >
                  {phone}
                </a>
              </div>

              <div>
                <h3 className="mb-2 font-[var(--font-display)] text-lg font-bold">
                  Contact Us
                </h3>

                <a
                  href={`mailto:${email}`}
                  className="font-[var(--font-body)] text-sm transition-opacity hover:opacity-70"
                >
                  {email}
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT RESERVATION FORM */}
          <div className="contact-form-panel relative flex flex-col bg-[var(--color-primary)] px-5 pb-7 pt-7 text-[var(--color-text-light)] md:px-6 lg:col-span-4">
            <h3 className="mb-7 font-[var(--font-display)] text-2xl font-extrabold uppercase leading-none">
              Let's Save You a Seat.
            </h3>

            <form
              onSubmit={handleSubmit}
              className="flex flex-1 flex-col gap-4"
            >
              {/* HONEYPOT SPAM PROTECTION */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              {/* NAME + EMAIL */}
              <div className="grid grid-cols-2 gap-4">
                <div className="min-w-0">
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-[var(--font-display)] text-xs font-semibold"
                  >
                    Name
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Jane Smith"
                    required
                    autoComplete="name"
                    className="contact-input"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-[var(--font-display)] text-xs font-semibold"
                  >
                    Email
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="jane@example.com"
                    required
                    autoComplete="email"
                    className="contact-input"
                  />
                </div>
              </div>

              {/* NUMBER OF GUESTS */}
              <div>
                <label
                  htmlFor="contact-guests"
                  className="mb-2 block font-[var(--font-display)] text-xs font-semibold"
                >
                  No. of Guests
                </label>

                <select
                  id="contact-guests"
                  name="guests"
                  required
                  defaultValue=""
                  className="contact-input"
                >
                  <option value="" disabled>
                    Select...
                  </option>
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((count) => (
                    <option key={count} value={count}>
                      {count} {count === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                  <option value="10+">10+ Guests</option>
                </select>
              </div>

              {/* DATE + TIME */}
              <div className="grid grid-cols-2 gap-4">
                <div className="min-w-0">
                  <label
                    htmlFor="contact-date"
                    className="mb-2 block font-[var(--font-display)] text-xs font-semibold"
                  >
                    Date
                  </label>

                  <input
                    id="contact-date"
                    name="date"
                    type="date"
                    min={new Date().toLocaleDateString("en-CA")}
                    required
                    className="contact-input"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="contact-time"
                    className="mb-2 block font-[var(--font-display)] text-xs font-semibold"
                  >
                    Time
                  </label>

                  <input
                    id="contact-time"
                    name="time"
                    type="time"
                    required
                    className="contact-input"
                  />
                </div>
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-[var(--font-display)] text-xs font-semibold"
                >
                  Message (Optional)
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  placeholder="Type your message here..."
                  className="contact-input min-h-[76px] resize-y"
                />
              </div>

              {/* SUBMISSION FEEDBACK */}
              {message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`font-[var(--font-body)] text-xs leading-relaxed ${
                    status === "success"
                      ? "text-[var(--color-text-light)]"
                      : "text-[var(--color-background-light)]"
                  }`}
                >
                  {message}
                </p>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary mt-auto inline-flex w-fit items-stretch bg-[var(--color-background)] text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="px-4 py-3 font-[var(--font-display)] text-xs font-bold uppercase">
                  {status === "loading" ? "Sending..." : "Reserve Your Table"}
                </span>

                <span className="flex w-10 items-center justify-center border-l border-[var(--color-primary)]/30 text-lg">
                  {status === "loading" ? "..." : "↗"}
                </span>
              </button>
            </form>
          </div>
        </div>

        {/* =================================
            GOOGLE MAP
        ================================= */}
        <div className="contact-map mt-8 h-[300px] w-full overflow-hidden bg-[var(--color-background-dark)] md:h-[400px] lg:h-[440px]">
          <iframe
            title="Find House of Brew on Google Maps"
            src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
