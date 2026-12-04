import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
}

const menuItems: MenuItem[] = [
  {
    name: "Espresso",
    description: "Rich, bold espresso with a smooth crema.",
    price: "₹49.00",
    image: "/images/menu-1.png",
  },
  {
    name: "Avocado Toast",
    description: "Sourdough toast, fresh avocado and cherry tomatoes.",
    price: "₹129.00",
    image: "/images/menu-2.png",
  },
  {
    name: "Cheesecake",
    description: "Creamy cheesecake topped with fresh seasonal berries.",
    price: "₹99.00",
    image: "/images/menu-3.png",
  },
  {
    name: "Pancakes",
    description: "Fluffy pancakes with fresh berries and maple syrup.",
    price: "₹120.00",
    image: "/images/menu-4.png",
  },
  {
    name: "Canelé",
    description: "Golden caramelized crust with a soft vanilla centre.",
    price: "₹49.00",
    image: "/images/menu-5.png",
  },
  {
    name: "Cappuccino",
    description: "Double espresso finished with silky steamed milk.",
    price: "₹49.00",
    image: "/images/menu-6.png",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

interface MenuProps {
  menuHref?: string;
}

export default function Menu({ menuHref = "/menu" }: MenuProps) {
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
      id="menu"
      className="w-full bg-background py-[var(--section-spacing)]"
    >
      <div className="mx-auto w-full max-w-[var(--container-width)] px-[var(--container-padding)]">
        {/* SECTION HEADER */}
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
          {/* LEFT HEADING */}
          <div>
            <span className="mb-2 block font-body text-md uppercase tracking-[var(--tracking-wide)] text-text-secondary">
              Top Dishes
            </span>

            <h2 className="font-display font-semibold text-[clamp(2.5rem,4vw,2.75rem)] uppercase leading-[0.9] tracking-tight md:text-[clamp(2rem,3vw,4rem)] text-text-primary">
              From Our Menu
            </h2>
          </div>

          {/* RIGHT DESCRIPTION */}
          <p className="max-w-[310px] font-[var(--font-body)] text-md leading-relaxed text-[var(--color-text-secondary)] md:text-right md:text-md">
            Freshly brewed coffee, satisfying brunch and little treats for every
            kind of craving.
          </p>
        </div>

        {/* MENU GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="grid grid-cols-1 gap-x-[var(--grid-gap-lg)] gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {menuItems.map((item) => (
            <motion.article
              key={item.name}
              variants={itemVariants}
              className="group min-w-0"
            >
              {/* IMAGE */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[var(--color-background-dark)]">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-105"
                />
              </div>

              {/* ITEM INFORMATION */}
              <div className="mt-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-[var(--font-display)] text-base font-bold uppercase leading-tight text-[var(--color-text-primary)] md:text-lg">
                    {item.name}
                  </h3>

                  <span className="shrink-0 font-[var(--font-display)] text-base font-bold text-[var(--color-primary)]">
                    {item.price}
                  </span>
                </div>

                <p className="mt-1 font-font-body text-sm leading-relaxed text-text-secondary md:text-md">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* VIEW FULL MENU */}
        <div className="mt-10 flex justify-center md:mt-12">
          <motion.a
            {...reveal(1.25)}
            href={menuHref}
            className="relative overflow-hidden group inline-flex shrink-0 items-stretch border border-[var(--color-text-light)] text-xs font-bold uppercase tracking-wide transition-colors duration-300 hover:text-background"
          >
            <span
              className="flex items-center
          px-5 py-3
          font-body text-md font-bold
          uppercase tracking-normal
          whitespace-nowrap
          transition-colors duration-350
          group-hover:text-text-light
          group-focus-visible:bg-primary-dark"
            >
              View Full Menu
            </span>

            <span className="flex w-11  items-center justify-center border-l border-primary bg-primary text-base text-[var(--color-text-light)] transition-colors group-hover:bg-[var(--color-primary-dark)]">
              <ArrowUpRight className="group-hover:rotate-45 transition" />
            </span>
            <span
              className="
                absolute inset-0 -z-10
          origin-right scale-x-0
          bg-primary
          transition-transform duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          group-hover:scale-x-100
          group-focus-visible:scale-x-100
              "
            />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
