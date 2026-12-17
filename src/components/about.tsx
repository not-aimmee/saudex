import { memo, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { SEO } from './SEO';
import { Link } from "react-router-dom";

// Each circle is one stage of how goods move through Saudex Global.
// Links point to your existing service pages.
const pillars = [
  {
    id: "cold-chain",
    name: "Cold Chain",
    label: "Cold Chain",
    link: "/industries/cold-chain/",
    text: "Refrigerated storage and transport that keeps perishable cargo at the right temperature.",
  },
  {
    id: "warehousing",
    name: "Warehousing",
    label: "Warehousing",
    link: "/services/warehousing/",
    text: "Secure storage and consolidation, with stock ready to ship when you are.",
  },
  {
    id: "impo-expo",
    name: "Import & Export",
    label: "Import & Export",
    link: "/services/impo-expo/",
    text: "Supplier sourcing and coordination, plus sea, air and land freight, managed from start to finish.",
  },
  {
    id: "fmcg",
    name: "FMCG Distribution",
    label: "FMCG",
    link: "/services/fmcg/",
    text: "Reliable everyday goods supplied to retailers and distributors in your region.",
  },
  {
    id: "freight-forwarding",
    name: "Freight Forwarding",
    label: "Freight Forwarding",
    link: "/services/freight/",
    text: "Sea, air and land shipments arranged, tracked and delivered on your behalf.",
  },
  {
    id: "supply-chain",
    name: "Supply Chain Logistics",
    label: "Supply Chain",
    link: "/services/Supply-chain/",
    text: "Coordinated planning across suppliers, inventory and shipments.",
  },
  {
    id: "distribution",
    name: "Distribution & Transportation",
    label: "Distribution",
    link: "/services/distribution/",
    text: "Orders delivered to the right destination, in the right quantity, on time.",
  },
  {
    id: "customs",
    name: "Customs clearance & Compliance",
    label: "Customs",
    link: "/services/customs/",
    text: "Documentation and clearance handled correctly, so borders don't slow your cargo.",
  },
];

// Diagram layout (all values are % of the square diagram, so it scales to any screen)
const RING_RADIUS = 37;
const CIRCLE_SIZE = 24; // 8 circles on the ring: neighbours are ~28% apart, so 24% keeps a gap even on hover

const positions = pillars.map((_, i) => {
  const angle = (i / pillars.length) * Math.PI * 2; // start at the top, go clockwise
  return {
    left: 50 + RING_RADIUS * Math.sin(angle),
    top: 50 - RING_RADIUS * Math.cos(angle),
  };
});

// The SEO tag lives in its own memoised component with a constant schema object.
// Hover and the "settled" timer change state in AboutIntro on every re-render, and
// without this Helmet re-processed the <head> in the middle of the entrance animation,
// which made the circles stutter and pop in out of order.
const ABOUT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Saudex Global",
  url: "https://saudexglobal.com",
  description: "Singapore-based trading and freight forwarding company.",
  makesOffer: pillars.map((p) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: p.name },
  })),
};

const AboutSEO = memo(function AboutSEO() {
  return (
    <SEO
      title="About Saudex Global | Singapore Trading & Freight Forwarding Company"
      description="Saudex Global is a Singapore-based trading and freight forwarding company. Import and export, FMCG, cold chain, warehousing, distribution and customs clearance."
      canonical="https://saudexglobal.com/about/"
      schemaMarkup={ABOUT_SCHEMA}
    />
  );
});

const EASE = [0.22, 1, 0.36, 1] as const;

// Last circle finishes at 0.6s + (n-1)*0.12s delay + 1.2s duration. Only after that
// should hover reactions drop the stagger delay (it was 2s, which cut in mid-animation).
const SETTLE_MS = Math.ceil((0.6 + (pillars.length - 1) * 0.12 + 1.2) * 1000) + 300;

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 1, delay, ease: EASE },
});

export default function AboutIntro() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [settled, setSettled] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const shown = inView || !!reduceMotion;

  // Once the entrance has played, hover reactions should have no stagger delay
  useEffect(() => {
    if (!shown) return;
    const t = window.setTimeout(() => setSettled(true), SETTLE_MS);
    return () => window.clearTimeout(t);
  }, [shown]);

  return (
    <>
    <AboutSEO />
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#031926]"
    >
      {/* Soft glow behind the diagram */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 28% 50%, #25455855 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-8 py-20 sm:px-12 lg:grid-cols-2 lg:gap-8 lg:py-28">
        {/* ── Text (right on desktop, first on mobile) ── */}
        <div className="flex max-w-lg flex-col gap-7 lg:order-2 lg:justify-self-end">
          <motion.span
            {...reveal(0)}
            className="font-generalsans text-lg font-medium"
            style={{
              letterSpacing: "0.42em",
              textTransform: "uppercase",
              color: "#77aca2",
            }}
          >
            About Saudex Global
          </motion.span>

          <motion.h2
            id="about-heading"
            {...reveal(0.1)}
            className="font-sentient font-regular text-white"
            style={{
              fontSize: "clamp(1.5rem, 2.75vw, 3.5rem)",
              lineHeight: 1.35,
              letterSpacing: "0.05em",
            }}
          >
            Your Singapore-based partner for trading and freight forwarding.
          </motion.h2>

          <motion.div
            {...reveal(0.2)}
            className="flex flex-col gap-5 font-generalsans text-lg font-medium text-[#d9edf0]/80"
            style={{ lineHeight: 1.78, maxWidth: "40ch" }}
          >
            <p>
              Saudex Global is a Singapore-based trading and freight forwarding
              company. We connect businesses with quality products, vetted
              suppliers and markets across the world.
            </p>
            <p>
              From sourcing and customs clearance to warehousing, cold chain,
              freight and final delivery, one team manages the whole process, so
              you can concentrate on running your business.
            </p>
          </motion.div>

          <motion.div
            {...reveal(0.3)}
            className="flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <Link
              to="/about-us/"
              className="font-generalsans text-md font-medium text-[#d9edf0] underline decoration-[#d9edf0]/30 underline-offset-4 transition-colors duration-300 hover:decoration-[#d9edf0]"
            >
              Learn more about us<span className="sr-only"> Saudex Global</span>
            </Link>
            <Link
              to="/Contact/"
              className="font-generalsans text-md font-medium text-[#d9edf0] underline decoration-[#d9edf0]/30 underline-offset-4 transition-colors duration-300 hover:decoration-[#d9edf0]"
            >
              Request a quote<span className="sr-only"> from Saudex Global</span>
            </Link>
          </motion.div>
        </div>

        {/* ── Circle diagram (left on desktop) ── */}
        <div className="flex justify-center lg:order-1 lg:justify-start">
          <div
            ref={ref}
            className="relative aspect-square w-full max-w-[32rem]"
            onMouseLeave={() => setActiveId(null)}
          >
            {/* Ring that draws itself once */}
            <svg
              viewBox="0 0 100 100"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <motion.circle
                cx="50"
                cy="50"
                r={RING_RADIUS}
                fill="none"
                stroke="rgba(217,237,240,0.22)"
                strokeWidth="1"
                strokeDasharray="1 2.2"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: reduceMotion ? 1 : 0, opacity: 0 }}
                animate={shown ? { pathLength: 1, opacity: 1 } : {}}
                transition={{
                  duration: reduceMotion ? 0 : 2,
                  ease: "easeInOut",
                }}
                style={{ rotate: -90, originX: "50%", originY: "50%" }}
              />
            </svg>

            {/* Centre circle: brand by default, the hovered stage's description otherwise.
                All texts stay mounted and simply crossfade, so there is no mount delay. */}
            <motion.div
              initial={{ scale: reduceMotion ? 1 : 0.7, opacity: 0 }}
              animate={shown ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: reduceMotion ? 0 : 1.2, ease: EASE }}
              className="absolute left-1/2 top-1/2 aspect-square w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d9edf0]/45"
            >
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center px-[12%] text-center transition-[opacity,transform] duration-500 ease-out ${
                  activeId === null
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-2 opacity-0"
                }`}
              >
                <span className="font-sentient text-lg text-white sm:text-2xl">
                  Saudex Global
                </span>
                <span className="mt-2 font-generalsans text-[0.7rem] leading-snug text-white/70 sm:text-sm">
                  Trading and logistics under one roof
                </span>
              </div>

              {pillars.map((p) => (
                <div
                  key={p.id}
                  aria-hidden={activeId !== p.id}
                  className={`absolute inset-0 flex flex-col items-center justify-center px-[12%] text-center transition-[opacity,transform] duration-500 ease-out ${
                    activeId === p.id
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none -translate-y-2 opacity-0"
                  }`}
                >
                  <span className="font-generalsans text-sm font-semibold text-white sm:text-base">
                    {p.name}
                  </span>
                  <span className="mt-2 font-generalsans text-[0.68rem] leading-snug text-white/75 sm:text-xs">
                    {p.text}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* The eight stages, marked up as a list of links inside a nav so crawlers
                and screen readers read them as the site's service links.
                The outer wrapper sits at the final spot and never animates. The inner
                element only animates transforms (x, y, scale) and opacity, which the
                browser can run smoothly on the GPU. */}
            <nav aria-label="Our services" className="pointer-events-none absolute inset-0">
            <ul className="absolute inset-0 m-0 list-none p-0">
            {pillars.map((pillar, i) => {
              const pos = positions[i];
              const isActive = activeId === pillar.id;
              const isOther = activeId !== null && !isActive;
              const delay = settled ? 0 : 0.6 + i * 0.12;

              // Start at the centre of the diagram, expressed in the circle's own width
              const startX = `${((50 - pos.left) / CIRCLE_SIZE) * 100}%`;
              const startY = `${((50 - pos.top) / CIRCLE_SIZE) * 100}%`;

              return (
                <li
                  key={pillar.id}
                  className="pointer-events-auto absolute"
                  style={{
                    left: `${pos.left}%`,
                    top: `${pos.top}%`,
                    width: `${CIRCLE_SIZE}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <motion.div
                    initial={{
                      x: reduceMotion ? 0 : startX,
                      y: reduceMotion ? 0 : startY,
                      scale: reduceMotion ? 1 : 0,
                      opacity: 0,
                    }}
                    animate={
                      shown
                        ? {
                            x: 0,
                            y: 0,
                            scale: isActive ? 1.1 : 1,
                            opacity: isOther ? 0.4 : 1,
                          }
                        : {}
                    }
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : {
                            x: { duration: 1.2, ease: EASE, delay },
                            y: { duration: 1.2, ease: EASE, delay },
                            scale: {
                              duration: settled ? 0.6 : 1,
                              ease: EASE,
                              delay,
                            },
                            opacity: { duration: 0.5, ease: "easeOut", delay },
                          }
                    }
                    className="aspect-square w-full will-change-transform"
                  >
                    <Link
                      to={pillar.link}
                      title={`${pillar.name} – ${pillar.text}`}
                      aria-label={pillar.name}
                      onMouseEnter={() => setActiveId(pillar.id)}
                      onFocus={() => setActiveId(pillar.id)}
                      onBlur={() => setActiveId(null)}
                      className={`flex h-full w-full items-center justify-center rounded-full border px-2 text-center font-generalsans text-[0.68rem] font-medium leading-tight text-white outline-none transition-[border-color,background-color,box-shadow] duration-500 ease-out focus-visible:ring-2 focus-visible:ring-[#d9edf0] sm:text-sm ${
                        isActive
                          ? "border-[#d9edf0] bg-[#d9edf0]/10 shadow-[0_0_40px_rgba(217,237,240,0.14)]"
                          : "border-[#d9edf0]/40 bg-transparent shadow-[0_0_0_rgba(217,237,240,0)]"
                      }`}
                    >
                      {pillar.label}
                    </Link>
                  </motion.div>
                </li>
              );
            })}
            </ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
    </>
  );
  
}