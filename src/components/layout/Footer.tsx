interface FooterProps {
  address?: string;
  email?: string;
}

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer({
  address = "3rd Floor, Indiqube Icon, near Marathahalli Junction, Doddanekundi, Bengaluru, Karnataka 560037", //update a banglore location
  email = "hello@bachmanns.com",
}: FooterProps) {
  return (
    <footer
      id="footer"
      className="relative w-full overflow-hidden bg-[var(--color-primary-dark)] text-[var(--color-text-light)]"
    >
      {/* TOP NAVIGATION */}
      <div className="mx-auto max-w-[var(--container-width)] px-[var(--container-padding)]">
        <div className="flex flex-col gap-6 border-b border-[var(--color-text-light)]/25 py-7 md:flex-row md:items-center md:justify-between">
          {/* BRAND */}
          <a
            href="#home"
            className="font-[var(--font-display)] text-sm font-extrabold uppercase tracking-wide"
          >
            BACHMANNS
          </a>

          {/* NAVIGATION */}
          <nav className="flex flex-wrap gap-x-6 gap-y-3 font-[var(--font-display)] text-xs font-semibold uppercase tracking-wide">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-opacity duration-300 hover:opacity-60"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* SOCIAL LINKS */}
          <div className="flex gap-5 font-[var(--font-display)] text-xs font-semibold uppercase tracking-wide">
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-60"
            >
              Instagram ↗
            </a>

            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-60"
            >
              Facebook ↗
            </a>
          </div>
        </div>
      </div>

      {/* OVERSIZED BRAND MARQUEE */}
      <div className="footer-marquee relative flex w-full overflow-hidden py-8 md:py-12">
        <div className="footer-marquee-track flex w-max shrink-0 items-center">
          {/* FIRST SET */}
          <div className="flex shrink-0 items-center">
            <span className="footer-marquee-text whitespace-nowrap font-[var(--font-display)] text-[clamp(6rem,19vw,19rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.055em]">
              BACHMANNS
            </span>
            <span className="footer-marquee-text mx-8 whitespace-nowrap font-[var(--font-display)] text-[clamp(6rem,19vw,19rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.055em]">
              BACHMANNS
            </span>
          </div>

          {/* SECOND SET */}
          <div aria-hidden="true" className="flex shrink-0 items-center">
            <span className="footer-marquee-text whitespace-nowrap font-[var(--font-display)] text-[clamp(6rem,19vw,19rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.055em]">
              BACHMANNS
            </span>
            <span className="footer-marquee-text mx-8 whitespace-nowrap font-[var(--font-display)] text-[clamp(6rem,19vw,19rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.055em]">
              BACHMANNS
            </span>
          </div>
        </div>
      </div>

      {/* BOTTOM INFORMATION */}
      <div className="mx-auto max-w-[var(--container-width)] px-[var(--container-padding)]">
        <div className="grid grid-cols-2 gap-8 border-t border-[var(--color-text-light)]/25 py-8 md:grid-cols-4 md:gap-6">
          {/* LOCATION */}
          <div>
            <span className="mb-3 block font-[var(--font-display)] text-[10px] font-bold uppercase tracking-wide opacity-60">
              Find Us
            </span>

            <p className="max-w-[200px] font-[var(--font-body)] text-xs leading-relaxed">
              {address}
            </p>
          </div>

          {/* OPENING HOURS */}
          <div>
            <span className="mb-3 block font-[var(--font-display)] text-[10px] font-bold uppercase tracking-wide opacity-60">
              Opening Hours
            </span>

            <p className="font-[var(--font-body)] text-xs leading-relaxed">
              MON–FRI
              <br />
              7:30 AM – 9:00 PM
              <br />
              <br />
              SAT–SUN
              <br />
              8:30 AM – 8:00 PM
            </p>
          </div>

          {/* CONTACT */}
          <div>
            <span className="mb-3 block font-[var(--font-display)] text-[10px] font-bold uppercase tracking-wide opacity-60">
              Get In Touch
            </span>

            <a
              href={`mailto:${email}`}
              className="break-all font-[var(--font-body)] text-xs transition-opacity hover:opacity-60"
            >
              {email}
            </a>
          </div>

          {/* BACK TO TOP */}
          <div className="flex flex-col items-start md:items-end">
            <span className="mb-3 block font-[var(--font-display)] text-[10px] font-bold uppercase tracking-wide opacity-60">
              Back to the top
            </span>

            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-11 w-11 items-center justify-center border border-[var(--color-text-light)] text-xl transition-all duration-300 hover:bg-[var(--color-text-light)] hover:text-[var(--color-primary-dark)]"
            >
              ↑
            </a>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="flex flex-col justify-between gap-3 border-t border-[var(--color-text-light)]/25 py-5 font-[var(--font-display)] text-[10px] uppercase tracking-wide opacity-70 sm:flex-row">
          <p>© {new Date().getFullYear()} Bachmanns. All Rights Reserved.</p>

          <p>Made for Good Food & Brighter Days.</p>

          <a href="#home" className="hover:opacity-60">
            Privacy & Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
