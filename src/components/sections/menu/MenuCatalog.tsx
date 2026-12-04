import { useEffect, useState } from "react";

interface MenuItem {
  name: string;
  price: string;
  description: string;
  image: string;
}

interface MenuCategory {
  id: string;
  title: string;
  items: MenuItem[];
  mark: string;
}

const menuCategories: MenuCategory[] = [
  {
    id: "coffee",
    title: "Coffee",
    mark: "coffee",
    items: [
      {
        name: "House Latte",
        price: "₹180",
        description:
          "Smooth espresso with silky steamed milk and a delicate finish.",
        image: "/images/menu/house-latte.png",
      },
      {
        name: "Iced Latte",
        price: "₹200",
        description: "Chilled espresso, chocolate, and creamy milk over ice.",
        image: "/images/menu/iced-latte.png",
      },
      {
        name: "Cappuccino",
        price: "₹180",
        description: "Double espresso with steamed milk and a velvety foam.",
        image: "/images/menu/cappuccino.png",
      },
      {
        name: "Americano",
        price: "₹150",
        description: "Rich espresso with hot water for a clean, bold taste.",
        image: "/images/menu/americano.png",
      },
    ],
  },
  {
    id: "brunch",
    title: "Brunch",
    mark: "brunch",
    items: [
      {
        name: "Eggs Benedict",
        price: "₹320",
        description: "Poached eggs, hollandaise, sourdough, and greens.",
        image: "/images/menu/eggs-benedict.png",
      },
      {
        name: "Buttermilk Pancakes",
        price: "₹280",
        description: "Fluffy pancakes with fresh berries and maple syrup.",
        image: "/images/menu/pancakes.png",
      },
      {
        name: "House Breakfast",
        price: "₹350",
        description: "Eggs, house-roasted tomatoes, mushrooms, and greens.",
        image: "/images/menu/house-breakfast.png",
      },
      {
        name: "Avocado Toast",
        price: "₹240",
        description: "Sourdough, smashed avocado, cherry tomatoes, and seeds.",
        image: "/images/menu/avocado-toast.png",
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    mark: "dessert",
    items: [
      {
        name: "Fruit Tart",
        price: "₹220",
        description:
          "Crispy buttery tart filled with vanilla pastry cream and fresh seasonal fruits.",
        image: "/images/menu/fruit-tart.png",
      },
      {
        name: "Tiramisu",
        price: "₹240",
        description:
          "Classic Italian dessert layered with espresso-soaked sponge and mascarpone cream.",
        image: "/images/menu/tiramisu.png",
      },
      {
        name: "Chocolate Brownie",
        price: "₹220",
        description:
          "Rich, fudgy chocolate brownie served with vanilla ice cream.",
        image: "/images/menu/brownie.png",
      },
      {
        name: "Berry Cheesecake",
        price: "₹240",
        description:
          "Creamy baked cheesecake topped with fresh seasonal berry compote.",
        image: "/images/menu/berry-cheesecake.png",
      },
    ],
  },
  {
    id: "pastries",
    title: "Pastries",
    mark: "pastry",
    items: [
      {
        name: "Cinnamon Roll",
        price: "₹150",
        description:
          "Soft, buttery pastry swirled with cinnamon filling and finished with smooth vanilla glaze.",
        image: "/images/menu/cinnamon-roll.png",
      },
      {
        name: "Canelé",
        price: "₹140",
        description:
          "A classic French pastry with a rich caramelized crust and soft custardy centre.",
        image: "/images/menu/canele.png",
      },
      {
        name: "Pain au Chocolat",
        price: "₹160",
        description: "Flaky pastry filled with rich chocolate ribbons.",
        image: "/images/menu/pain-au-chocolat.png",
      },
      {
        name: "Croissant",
        price: "₹130",
        description: "Buttery, flaky, and freshly baked every morning.",
        image: "/images/menu/croissant.png",
      },
    ],
  },
  {
    id: "matcha-tea",
    title: "Matcha & Tea",
    mark: "tea",
    items: [
      {
        name: "Iced Hibiscus Tea",
        price: "₹160",
        description: "Refreshing floral tea served over ice.",
        image: "/images/menu/hibiscus-tea.png",
      },
      {
        name: "Matcha Latte",
        price: "₹200",
        description: "Ceremonial-grade matcha with steamed milk.",
        image: "/images/menu/matcha-latte.png",
      },
      {
        name: "Iced Matcha",
        price: "₹220",
        description: "Chilled matcha with milk, served over ice.",
        image: "/images/menu/iced-matcha.png",
      },
      {
        name: "Green Tea",
        price: "₹140",
        description: "A soothing cup of premium green tea.",
        image: "/images/menu/green-tea.png",
      },
    ],
  },
];

function CategoryMark({ type }: { type: string }) {
  return (
    <svg
      viewBox="0 0 80 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-9 w-12 shrink-0 text-[var(--color-primary)] md:h-11 md:w-14"
      aria-hidden="true"
    >
      {type === "coffee" && (
        <>
          <path d="M23 25h32l-3 21H27l-4-21Z" />
          <path d="M55 29h7a8 8 0 0 1 0 14h-9" />
          <path d="M31 20c-5-6 5-7 1-14M43 20c-5-6 5-7 1-14" />
          <path d="M18 49h43" />
          <path d="M28 31c8 5 17 5 25 0" />
        </>
      )}

      {type === "brunch" && (
        <>
          <ellipse cx="40" cy="34" rx="31" ry="16" />
          <ellipse cx="40" cy="34" rx="25" ry="11" />
          <circle cx="32" cy="31" r="5" />
          <circle cx="48" cy="34" r="5" />
          <path d="M20 13c5 0 8 4 8 8m8-13c4 2 5 6 3 10m14-8c-1 4-3 7-7 8" />
        </>
      )}

      {type === "dessert" && (
        <>
          <path d="M17 43 36 15l28 28H17Z" />
          <path d="M17 43h47l-5 7H22l-5-7Z" />
          <path d="M30 34c5-8 13-8 18 0" />
          <path d="M36 15c-2-8 9-9 9-1" />
          <circle cx="44" cy="13" r="3" />
        </>
      )}

      {type === "pastry" && (
        <>
          <path d="M10 40c0-15 12-26 30-26s30 11 30 26c-7 10-53 10-60 0Z" />
          <path d="M20 39c1-12 8-19 20-21m-11 24c3-12 9-20 18-23m-4 25c3-11 9-18 16-20" />
          <path d="M13 45c14 7 40 7 54 0" />
          <path d="M35 12c-4-6 4-8 2-11" />
        </>
      )}

      {type === "tea" && (
        <>
          <path d="M22 27h35v19H22z" />
          <path d="M57 30h5a7 7 0 0 1 0 14h-5" />
          <path d="M28 22c-3-5 3-8 8-7 5-6 15-3 16 3" />
          <path d="M37 15c-4-7 4-10 5-13" />
          <path d="M19 49h43" />
        </>
      )}
    </svg>
  );
}

export default function MenuCatalog() {
  const [activeCategory, setActiveCategory] = useState("coffee");

  useEffect(() => {
    const sections = menuCategories
      .map((category) => document.getElementById(category.id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections[0]) {
          setActiveCategory(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToCategory = (id: string) => {
    setActiveCategory(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative w-full bg-[var(--color-background)]">
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 gap-6 px-[var(--container-padding)] pb-[var(--section-spacing)] pt-10 md:grid-cols-[clamp(120px,15%,190px)_minmax(0,1fr)] md:gap-8 md:pt-16">
        {/* MOBILE CATEGORY NAVIGATION */}
        <nav
          aria-label="Menu categories"
          className="sticky top-[72px] z-30 -mx-[var(--container-padding)] flex gap-2 overflow-x-auto border-b border-[var(--color-border-light)] bg-[var(--color-background)] px-[var(--container-padding)] py-3 md:hidden"
        >
          {menuCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => scrollToCategory(category.id)}
              className={`shrink-0 rounded-[var(--radius-full)] border px-4 py-2 font-display text-md font-bold uppercase transition-colors duration-300 ${
                activeCategory === category.id
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-text-light)]"
                  : "border-[var(--color-border)] text-[var(--color-primary)]"
              }`}
            >
              {category.title}
            </button>
          ))}
        </nav>

        {/* DESKTOP SIDEBAR */}
        <aside className="hidden md:block">
          <nav
            aria-label="Menu categories"
            className="sticky top-28 flex flex-col gap-2"
          >
            {menuCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => scrollToCategory(category.id)}
                className={`w-full rounded-[var(--radius-full)] border px-3 py-2 font-display text-md font-bold uppercase transition-all duration-300 ${
                  activeCategory === category.id
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-text-light)]"
                    : "border-[var(--color-border)] bg-transparent text-[var(--color-primary)] hover:bg-[var(--color-background-light)]"
                }`}
              >
                {category.title}
              </button>
            ))}
          </nav>
        </aside>

        {/* MENU CATEGORY CONTENT */}
        <div className="min-w-0">
          {menuCategories.map((category) => (
            <section
              key={category.id}
              id={category.id}
              className="mb-16 scroll-mt-28 last:mb-0 md:mb-24"
            >
              {/* CATEGORY HEADING */}
              <div className="mb-4 flex items-center justify-between gap-4 md:mb-5">
                <h2 className="font-display text-[clamp(2rem,3vw,3rem)] font-extrabold uppercase leading-[0.9] tracking-[var(--tracking-tight)] text-[var(--color-primary)]">
                  {category.title}
                </h2>

                <CategoryMark type={category.mark} />
              </div>

              {/* PRODUCT GRID */}
              <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-2 md:grid-cols-3 md:gap-x-4 md:gap-y-8 lg:gap-x-5">
                {category.items.map((item) => (
                  <article key={item.name} className="group min-w-0">
                    {/* PRODUCT IMAGE */}
                    <div className="relative aspect-square rounded-lg overflow-hidden bg-[var(--color-background-dark)]">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full  object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-105"
                      />
                    </div>

                    {/* NAME AND PRICE */}
                    <div className="mt-2 flex items-baseline justify-between gap-2">
                      <h3 className="min-w-0 font-display text-md font-bold leading-tight text-[var(--color-text-primary)] md:text-lg">
                        {item.name}
                      </h3>

                      <span className="shrink-0 font-body text-[10px] font-bold text-[var(--color-primary)] md:text-md">
                        {item.price}
                      </span>
                    </div>

                    {/* DESCRIPTION */}
                    <p className="mt-1 font-[var(--font-body)] text-[10px] leading-[1.45] text-[var(--color-text-secondary)] md:text-md">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
