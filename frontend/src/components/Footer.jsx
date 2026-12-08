// Footer.tsx
import { motion, useReducedMotion } from 'motion/react';
import { Ascii } from 'ascii.rest/react';
import { bigText } from 'ascii.rest/pieces';

const currentYear = new Date().getFullYear();

const linkGroups = [
  {
    title: 'Product',
    links: [
      // wire these to real section ids on the landing page
      { label: 'Explore', href: '#explore', external: false },
      { label: 'How it works', href: '#how-it-works', external: false },
    ],
  },
  {
    title: 'Social',
    links: [
      { label: 'X', href: 'https://x.com/tsurjan16', external: true },
      { label: 'GitHub', href: 'https://github.com/surjanthakur', external: true },
    ],
  },
];
export default function Footer() {
  const prefersReduced = useReducedMotion();

  /* staggered container — direct children reveal one by one */
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: prefersReduced ? 0 : 0.06,
      },
    },
  };

  /* subtle editorial fade-up — plain ease, no spring */
  const fadeUp = {
    hidden: { opacity: 0, y: prefersReduced ? 0 : 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: prefersReduced ? { duration: 0 } : { duration: 0.5, ease: [0.2, 0, 0, 1] },
    },
  };

  const viewport = { once: true, amount: 0.15 };

  return (
    <footer className="relative w-full bg-white font-['Inter']">
      <div className="mx-auto w-full max-w-300 px-5 pt-16 pb-8 sm:px-8 md:px-12 md:pt-20 md:pb-10">
        {/* -------------------------- brand + link columns ------------------------- */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:gap-16"
        >
          {/* Brand */}
          <motion.div variants={fadeUp} className="flex max-w-md flex-col gap-5">
            <a
              href="/"
              aria-label="Leely home"
              className="group inline-flex w-fit items-baseline gap-1.5 rounded-sm outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#7655E8]"
            >
              <span className="font-['Space_Grotesk'] text-[26px] font-bold leading-none tracking-[-0.02em] text-[#171717]">
                leely
              </span>
              <span
                aria-hidden="true"
                className="mb-1 inline-block h-2 w-2 rounded-full bg-[#7655E8] transition-transform duration-200 ease-out group-hover:scale-125"
              />
            </a>
            <p className="text-[15px] leading-[1.65] text-[#5F5B68]">
              Leely helps you discover useful articles, blogs, discussions, and research — all from
              one search.
            </p>
          </motion.div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:gap-12">
            {linkGroups.map((group) => (
              <motion.div key={group.title} variants={fadeUp} className="flex flex-col gap-4">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#85818D]">
                  {group.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                        className="relative inline-block rounded-sm text-[15px] font-medium text-[#171717] outline-offset-4 transition-colors duration-200 hover:text-[#6543D3] focus-visible:outline-2 focus-visible:outline-[#7655E8]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ------------------------------- meta row ------------------------------- */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          variants={fadeUp}
          className="mt-14 flex flex-col gap-3 border-t border-[#E9E6EF] pt-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-[13px] text-[#85818D]">© {currentYear} Leely. All rights reserved.</p>
          <p className="text-[13px] text-[#85818D]">
            Made with care by{' '}
            <a
              href="https://x.com/tsurjan16"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[#171717] underline decoration-[#E9E6EF] underline-offset-[3px] transition-colors duration-200 hover:text-[#6543D3] hover:decoration-[#6543D3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7655E8]"
            >
              Surjan Thakur
            </a>
          </p>
        </motion.div>

        {/* ---------------------------- ASCII sign-off ---------------------------- */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeUp}
          aria-hidden="true"
          className="mt-12 w-full select-none overflow-hidden sm:mt-16"
        >
          <div
            className="flex w-full justify-center whitespace-nowrap font-mono text-[#171717] **:leading-none! **:text-[#171717]!"
            style={{
              fontSize: 'clamp(5px, 1.5vw, 20px)',
              lineHeight: 1,
            }}
          >
            <Ascii piece={bigText} options={{ text: 'leely.fun' }} />
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
