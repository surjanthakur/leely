import { useRef } from 'react';
import { motion, useScroll, useMotionValue, useMotionValueEvent, useSpring } from 'framer-motion';

import DashboardRedirectButton from '../DashboardRedirectButton';
import { PeaceHandSticker, NazarSticker, CuriousGlobeSticker } from 'stick-it-up';

// Reusable animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function HeroPage() {
  const ref = useRef(null);

  // Track page scrolling
  const { scrollY } = useScroll();

  // Full rounded initially
  const targetRadius = useMotionValue(9999);

  // Smooth radius animation
  const borderRadius = useSpring(targetRadius, {
    stiffness: 160,
    damping: 25,
    mass: 0.8,
  });

  // Detect scroll direction
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious();

    if (previous === undefined) return;

    if (latest > previous) {
      // Scrolling down: reduce radius
      targetRadius.set(48);
    } else if (latest < previous) {
      // Scrolling up: increase radius
      targetRadius.set(9999);
    }
  });

  return (
    <motion.section
      ref={ref}
      style={{
        borderTopLeftRadius: borderRadius,
        borderTopRightRadius: borderRadius,
      }}
      className="
        relative isolate overflow-hidden
        bg-linear-to-b from-[#a3d2ff] via-[#c2e0ff] to-[#f9f6f0]
        px-4 pt-6 pb-32 sm:px-6 lg:px-8
      "
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(#eaf3ff 1px, transparent 1px), linear-gradient(90deg, #eaf3ff 1px, transparent 1px)',
          backgroundSize: '40px 80px',
        }}
      />
      {/* Main Hero Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto mt-20 flex max-w-4xl flex-col items-center text-center sm:mt-28"
      >
        <motion.h1
          variants={itemVariants}
          className="font-serif text-4xl font-normal leading-[1.1] tracking-tight text-gray-900 text-balance sm:text-6xl lg:text-[72px] lg:tracking-[-2px]"
        >
          <PeaceHandSticker size={80} peel />
          Tell us what you want to learn.
          <br />
          <span className="mt-2 inline px-3 py-1 [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">
            Leely finds the best bl
            <CuriousGlobeSticker size={55} />
            gs or articles for you.
            <NazarSticker size={80} peel />
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg"
        >
          Read the best articles and blogs out there.
          <br className="hidden sm:block" /> Don't dig through the internet — we'll find them for
          you.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={itemVariants}
          className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
        >
          <DashboardRedirectButton />

          <a
            href="#features"
            className="group flex w-full items-center justify-center gap-2 rounded-xl border-2 border-black bg-[#d2ff4d] px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-black shadow-[4px_4px_0_#000] transition-all hover:-translate-y-0.5 active:translate-y-1 active:shadow-none sm:w-auto"
          >
            How it works
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform group-hover:translate-x-1"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
