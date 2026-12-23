import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Coffee,
  CookingPot,
  Droplets,
  LayoutGrid,
  Package,
  type LucideIcon,
} from "lucide-react";
// Adjust this path to wherever your categories.json lives
import categoryData from "../pages/products/categories.json";

type Category = { name: string; group: string; image: string };

const GROUP_META: Record<string, { icon: LucideIcon; blurb: string }> = {
  Beverages: {
    icon: Coffee,
    blurb:
      "Fizzy drinks, juices, energy drinks, bottled water and instant tea and coffee.",
  },
  Food: {
    icon: CookingPot,
    blurb:
      "Rice, pulses, oils, snacks, sweets and ready meals for everyday kitchens.",
  },
  "Personal Care & Household": {
    icon: Droplets,
    blurb:
      "Toiletries, baby care, cleaning supplies, kitchenware and disposable packaging.",
  },
  "General Merchandise": {
    icon: Package,
    blurb: "Batteries, electricals, stationery, gift sets and other essentials.",
  },
};

// Group the flat category list, keeping the order from categories.json
const groups = (categoryData as Category[]).reduce<
  { name: string; categories: Category[] }[]
>((acc, category) => {
  let group = acc.find((g) => g.name === category.group);
  if (!group) {
    group = { name: category.group, categories: [] };
    acc.push(group);
  }
  group.categories.push(category);
  return acc;
}, []);

const items = [
  ...groups.map((group) => ({
    key: group.name,
    title: group.name,
    icon: GROUP_META[group.name]?.icon ?? Package,
    blurb: GROUP_META[group.name]?.blurb ?? "",
    countLabel: `${group.categories.length} categories`,
    categories: group.categories,
    cover: group.categories.find((c) => c.image)?.image ?? "",
    to: "/products/",
    cta: `Explore ${group.name}`,
  })),
  {
    key: "catalogue",
    title: "The full range",
    icon: LayoutGrid,
    blurb: "Every category and product we supply, all in one place.",
    countLabel: `${(categoryData as Category[]).length} categories`,
    categories: [] as Category[],
    cover: groups[0]?.categories.find((c) => c.image)?.image ?? "",
    to: "/products/",
    cta: "View everything",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProductsSection() {
  const [active, setActive] = useState<number | null>(null);
  // Image of the category chip being hovered, so the background can preview it
  const [preview, setPreview] = useState<string | null>(null);
  const anyActive = active !== null;

  // Download and decode every category image up front so hover never waits on the network.
  // Covers go first; the remaining chip-preview images follow shortly after.
  const preloaded = useRef<HTMLImageElement[]>([]);
  useEffect(() => {
    const load = (src: string) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
      img.decode?.().catch(() => {});
      preloaded.current.push(img);
    };

    const covers = items.map((it) => it.cover).filter(Boolean);
    covers.forEach(load);

    const rest = Array.from(
      new Set(
        (categoryData as Category[])
          .map((c) => c.image)
          .filter((src) => src && !covers.includes(src)),
      ),
    );
    const timer = window.setTimeout(() => rest.forEach(load), 400);
    return () => window.clearTimeout(timer);
  }, []);

  const activate = (i: number | null) => {
    setActive(i);
    setPreview(null);
  };

  return (
    <section id="products" className="relative bg-[#77aca2]/30 py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="text-center"
        >
          <p
            className="font-generalsans text-lg font-medium uppercase tracking-[0.4em]"
            style={{ color: "#254D58" }}
          >
            What we stock
          </p>

          <h2
            className="mx-auto mt-8 max-w-2xl font-sentient font-regular"
            style={{
              fontSize: "clamp(1.5rem, 2.75vw, 3.5rem)",
              lineHeight: 1.15,
              letterSpacing: "0.05em",
              color: "#031926",
            }}
          >
            Everything your shelves need.
          </h2>

          <p
            className="mx-auto mt-8 max-w-2xl font-generalsans text-lg font-regular tracking-normal lg:tracking-wide"
            style={{ color: "#254D58" }}
          >
            From drinks and pantry staples to household goods and daily
            essentials, we supply it all, as a single order or combined into
            one shipment.
          </p>
        </motion.div>

        {/* Accordion: the hovered card widens and reveals its image, the rest make room */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, delay: 0.15, ease: EASE }}
          className="mt-16 flex flex-col gap-4 md:h-[26rem] md:flex-row md:items-center md:gap-3"
          onMouseLeave={() => activate(null)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              activate(null);
            }
          }}
        >
          {items.map((item, i) => {
            const isActive = active === i;
            const dimmed = anyActive && !isActive;
            const Icon = item.icon;

            return (
              <div
                key={item.key}
                onMouseEnter={() => activate(i)}
                onFocus={() => activate(i)}
                className={`group relative isolate min-w-0 overflow-hidden rounded-3xl bg-white/70 transition-[flex-grow,height,opacity,background-color] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] max-md:min-h-[22rem] md:basis-0 ${
                  isActive
                    ? "md:h-full md:grow-[4.5]"
                    : dimmed
                      ? "md:h-[14rem] md:grow-[0.8] md:opacity-60"
                      : "md:h-[14rem] md:grow"
                } ${isActive ? "md:opacity-100" : ""}`}
              >
                {/* Background image (always visible on mobile, revealed on hover for desktop) */}
                <div
                  className={`absolute inset-0 -z-10 transition-opacity duration-700 ease-out ${
                    isActive ? "md:opacity-100" : "md:opacity-0"
                  }`}
                  aria-hidden="true"
                >
                  {/* Cover stays mounted so it is already loaded when you hover */}
                  {item.cover && (
                    <img
                      src={item.cover}
                      alt=""
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out will-change-transform ${
                        isActive ? "scale-100" : "scale-110"
                      }`}
                    />
                  )}
                  {/* Category chip preview (images are preloaded, so this is instant) */}
                  <AnimatePresence>
                    {isActive && preview && preview !== item.cover && (
                      <motion.img
                        key={preview}
                        src={preview}
                        alt=""
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                  </AnimatePresence>
                  {/* Overlay keeps text readable on any image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#031926]/90 via-[#031926]/55 to-[#031926]/25" />
                </div>

                {/* Card content */}
                <div className="flex h-full flex-col justify-between p-6 md:p-7">
                  {/* Icon + title */}
                  <Link
                    to={item.to}
                    className="flex w-fit max-w-full flex-col items-start gap-4 outline-none"
                  >
                    <span
                      className={`grid h-16 w-16 shrink-0 place-items-center rounded-full border transition-all duration-700 ease-out ${
                        isActive
                          ? "border-white/40 bg-white/15 text-white backdrop-blur-sm md:scale-105"
                          : "border-[#254D58]/20 bg-white text-[#254D58] max-md:border-white/40 max-md:bg-white/15 max-md:text-white"
                      }`}
                    >
                      <Icon size={28} strokeWidth={1.6} />
                    </span>
                    <span className="block">
                      <span
                        className={`block font-generalsans text-base font-semibold leading-snug transition-colors duration-700 ${
                          isActive
                            ? "text-white"
                            : "text-[#031926] max-md:text-white"
                        }`}
                      >
                        {item.title}
                      </span>
                      <span
                        className={`mt-1 block font-generalsans text-xs font-light transition-colors duration-700 ${
                          isActive
                            ? "text-white/75"
                            : "text-[#254D58]/70 max-md:text-white/75"
                        }`}
                      >
                        {item.countLabel}
                      </span>
                    </span>
                  </Link>

                  {/* Details: slide up and fade in once the card has opened */}
                  <div
                    className={`mt-6 w-full transition-all ease-[cubic-bezier(0.22,1,0.36,1)] lg:w-[34rem] ${
                      isActive
                        ? "translate-y-0 opacity-100 duration-700 md:delay-200"
                        : "md:pointer-events-none md:translate-y-4 md:opacity-0 md:duration-300"
                    }`}
                  >
                    <p className="max-w-md font-generalsans text-base leading-relaxed text-white/90">
                      {item.blurb}
                    </p>

                    {item.categories.length > 0 && (
                      <ul className="mt-4 flex max-h-24 flex-wrap gap-2 overflow-y-auto pr-1">
                        {item.categories.map((category) => (
                          <li key={category.name}>
                            <Link
                              to={`/products?category=${encodeURIComponent(
                                category.name,
                              )}`}
                              tabIndex={isActive ? 0 : -1}
                              onMouseEnter={() =>
                                setPreview(category.image || null)
                              }
                              onMouseLeave={() => setPreview(null)}
                              onFocus={() => setPreview(category.image || null)}
                              className="block rounded-full border border-white/30 bg-white/10 px-3 py-1 font-generalsans text-xs text-white backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#031926]"
                            >
                              {category.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}

                    <Link
                      to={item.to}
                      tabIndex={isActive ? 0 : -1}
                      className="group/cta mt-5 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-6 py-3 font-generalsans text-xs font-medium uppercase tracking-[0.15em] text-[#031926] transition-colors duration-300 hover:bg-[#77aca2]"
                    >
                      {item.cta}
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-300 group-hover/cta:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}