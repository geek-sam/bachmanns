import { useEffect, useState } from "react";

interface NavbarProps {
  menuImageLeft?: string;
  menuImageRight?: string;
  reservationHref?: string;
}

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar({
  menuImageLeft = "/images/about-1.png",
  menuImageRight = "/images/about-2.png",
  reservationHref = "/contact",
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isOtherPage = window.location.pathname !== "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      {/* NAVBAR */}
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${
          isMenuOpen
            ? "bg-transparent text-primary"
            : isScrolled || isOtherPage
              ? "bg-background text-primary shadowsoft"
              : "bg-transparent text-[var(--color-text-light)]"
        }`}
      >
        <div className="mx-auto flex h-[72px] w-full items-center justify-between px-[var(--container-padding)]">
          {/* BRAND */}
          <a
            href="/"
            onClick={closeMenu}
            className="relative z-[52] font-brand text-xl font-[500] uppercase tracking-tight"
          >
            Bachmanns
          </a>

          <div className="flex gap-4 ">
            {/* DESKTOP DETAILS */}
            <div className="hidden items-center gap-8 lg:flex">
              <div className="text-right font-body text-sm uppercase leading-tight">
                <p className="pb-1">MON – FRI 9:00 AM – 9:00 PM</p>
                <p>SAT – SUN 8:30 AM – 10:00 PM</p>
              </div>

              <div className="font-body text-sm leading-tight">
                <p className="pb-1">100 Feet Road, Indiranagar,</p>
                <p> Bangalore, Karnataka</p>
              </div>
            </div>

            {/* HAMBURGER */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              className="relative z-[70] flex h-11 w-11 shrink-0 items-center justify-center"
            >
              <span
                className={`absolute h-[2px] w-8 bg-current transition-transform duration-300 ${
                  isMenuOpen ? "rotate-45" : "-translate-y-[5px]"
                }`}
              />

              <span
                className={`absolute h-[2px] w-8 bg-current transition-transform duration-300 ${
                  isMenuOpen ? "-rotate-45" : "translate-y-[5px]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* FULL SCREEN MENU */}
      <div
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-[51] overflow-y-auto bg-background text-primary transition-all duration-500 ${
          isMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <div className="relative flex min-h-[100svh] flex-col px-[var(--container-padding)] pb-7 pt-24 md:pt-20">
          {/* MENU CONTENT */}
          <div className="relative flex flex-1 items-center justify-center">
            {/* LEFT FLOATING IMAGE */}
            <div className="pointer-events-none absolute left-[3%] top-[12%] hidden w-[clamp(150px,15vw,280px)] -rotate-[5deg] md:block">
              <img
                src={menuImageLeft}
                alt="Cafe seating and interior"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>

            {/* NAVIGATION LINKS */}
            <nav className="relative z-10 flex flex-col items-center gap-5 py-10 md:gap-12">
              {navigationLinks.map((link, index) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  style={{
                    transitionDelay: isMenuOpen
                      ? `${index * 80 + 100}ms`
                      : "0ms",
                  }}
                  className={`font-display text-[clamp(3rem,7vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.04em] transition-all duration-500 hover:opacity-60 ${
                    isMenuOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* RIGHT FLOATING IMAGE */}
            <div className="pointer-events-none absolute right-[3%] top-[45%] hidden w-[clamp(130px,11vw,210px)] rotate-[2deg] md:block">
              <img
                src={menuImageRight}
                alt="Cafe interior and dining area"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>

          {/* BOTTOM INFORMATION */}
          <div className="flex flex-col gap-6 font-[var(--font-display)] text-xs uppercase leading-tight sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2">Locations:</p>
              <p>18 Corner Lane Old Town</p>
              <p>District New York, NY 10001</p>
            </div>

            <a
              href={reservationHref}
              onClick={closeMenu}
              className="group mx-auto flex items-center border border-[var(--color-primary)] sm:mx-0"
            >
              <span className="px-4 py-3 font-bold">Reserve Your Table</span>
              <span className="flex h-full items-center justify-center border-l border-[var(--color-primary)] bg-[var(--color-primary)] px-4 py-3 text-[var(--color-text-light)] transition-colors group-hover:bg-[var(--color-primary-dark)]">
                ↗
              </span>
            </a>

            <div className="text-left sm:text-right">
              <p className="mb-2">Open Hours:</p>
              <p>MON–FRI 7:30 AM – 9:00 PM</p>
              <p>SAT–SUN 8:30 AM – 8:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
