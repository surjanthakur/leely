import { useRef } from 'react';
import { motion } from 'framer-motion';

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
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function HeroPage() {
  const ref = useRef(null);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-linear-to-b from-[#a3d2ff] via-[#c2e0ff] to-[#f9f6f0] px-4 pt-6 pb-32 sm:px-6 lg:px-8"
    >
      {/* Background Decorative Blur (Optional) */}
      <div className="absolute top-0 left-1/2 -z-10 h-125 w-200 -translate-x-1/2 rounded-full bg-white/40 blur-[120px]"></div>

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
          Tell us what you want to learn.
          <br />
          <span className="mt-2 inline px-3 py-1 [-webkit-box-decoration-break:clone] [box-decoration-break:clone] bg-[#fcd0e8]">
            Leely finds the best blogs or articles for you.
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg"
        >
          Read the best articles and blogs out there.
          <br className="hidden sm:block" /> Don&apos;t dig through the internet — we&apos;ll find
          them for you.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={itemVariants}
          className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
        >
          <button className="w-full rounded-full bg-[#111] px-8 py-3.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 sm:w-auto">
            Open Dashboard
          </button>
          <button className="group flex w-full items-center justify-center gap-2 rounded-xl border-2 border-black bg-[#d2ff4d] px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-black shadow-[4px_4px_0_#000] transition-all hover:-translate-y-0.5 active:translate-y-1 active:shadow-none sm:w-auto">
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
          </button>
        </motion.div>
      </motion.div>

      {/* Dashboard Mockup UI */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative mx-auto mt-20 max-w-6xl rounded-[2.5rem] border border-white/60 bg-white/80 p-3 shadow-2xl backdrop-blur-xl sm:p-5"
      >
        <div className="rounded-4xl bg-[#f8f9fc] p-4 sm:p-6 lg:p-8">
          {/* Dashboard Header */}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
              Today&apos;s Learning Overview
            </h2>
            <button className="flex items-center gap-1.5 rounded-full bg-[#2f80ed] px-4 py-1.5 text-xs font-medium text-white sm:text-sm">
              <span className="text-lg leading-none">+</span> Add Topic
            </button>
          </div>

          {/* Dashboard Grid */}
          <div className="grid gap-4 sm:gap-6 lg:grid-cols-12">
            {/* Left Column - Cards */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              {/* Card 1 */}
              <div className="flex items-center justify-between rounded-2xl border border-blue-100 bg-[#e8f4ff] p-4 sm:p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                    💻
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Tech Daily</h3>
                    <p className="text-xs text-gray-500">Engineering & AI</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#fdec8a] px-3 py-1 text-[10px] font-bold text-black uppercase tracking-wider sm:text-xs">
                  Active
                </span>
              </div>

              {/* Card 2 */}
              <div className="flex items-center justify-between rounded-2xl border border-blue-200 bg-white p-4 sm:p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-xl shadow-sm">
                    🎨
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Design Inspiration</h3>
                    <p className="text-xs text-gray-500">UI/UX Best Practices</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#fdec8a] px-3 py-1 text-[10px] font-bold text-black uppercase tracking-wider sm:text-xs">
                  Active
                </span>
              </div>

              {/* Wide Black Card */}
              <div className="flex items-center justify-between rounded-2xl bg-[#111] p-4 text-white sm:p-5">
                <div>
                  <p className="text-xs font-medium text-gray-400">Weekly Reading Goal</p>
                  <p className="text-xl font-bold tracking-tight">85% Completed</p>
                </div>
                <button className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur-sm transition-colors hover:bg-white/20">
                  View Analytics
                </button>
              </div>
            </div>

            {/* Right Column - Feature Image & Schedule */}
            <div className="rounded-2xl bg-white p-4 shadow-sm lg:col-span-4">
              <div className="relative h-40 overflow-hidden rounded-xl sm:h-48 lg:h-40 xl:h-48">
                {/* Fallback pattern/gradient for image */}
                <div className="absolute inset-0 bg-linear-to-tr from-[#d6e6ff] to-[#fcd0e8]"></div>
                <img
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Person reading"
                  className="h-full w-full object-cover mix-blend-overlay opacity-80"
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 overflow-hidden rounded-full bg-gray-200">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                      alt="Avatar"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 sm:text-xs">Up Next</p>
                    <p className="text-xs font-semibold sm:text-sm">The Future of AI</p>
                  </div>
                </div>
                <button className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50">
                  Read
                </button>
              </div>
            </div>

            {/* Far Right Column - Quick Actions */}
            <div className="flex flex-col gap-4 lg:col-span-3">
              <div className="flex flex-1 flex-col justify-between rounded-2xl bg-[#fdec8a] p-4 sm:p-5">
                <div className="flex justify-between">
                  <h3 className="text-sm font-bold text-black">Start New</h3>
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs">
                    →
                  </div>
                </div>
                <p className="mt-2 text-xs text-black/70">Add a new topic to your reading list</p>
              </div>
              <div className="flex flex-1 flex-col justify-between rounded-2xl bg-[#a3d2ff] p-4 sm:p-5">
                <div className="flex justify-between">
                  <h3 className="text-sm font-bold text-black">Explore</h3>
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs">
                    →
                  </div>
                </div>
                <p className="mt-2 text-xs text-black/70">Discover trending articles</p>
              </div>
            </div>
          </div>

          {/* Bottom Row - Table */}
          <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold text-gray-900">Recently Saved</h3>
              <div className="relative hidden sm:block">
                <input
                  type="text"
                  placeholder="Search articles..."
                  className="w-48 rounded-full border border-gray-200 bg-gray-50 py-1.5 pl-4 pr-8 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 md:w-64"
                />
                <svg
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="text-gray-400">
                  <tr>
                    <th className="pb-3 font-medium">Article</th>
                    <th className="pb-3 font-medium hidden sm:table-cell">Category</th>
                    <th className="pb-3 font-medium hidden sm:table-cell">Read Time</th>
                    <th className="pb-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="border-t border-gray-100">
                  <tr>
                    <td className="flex items-center gap-3 py-3">
                      <div className="h-8 w-8 overflow-hidden rounded-md bg-gray-100">
                        <img
                          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                          alt="Article"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <span className="font-semibold text-gray-800">
                        Mastering React Performance
                      </span>
                    </td>
                    <td className="py-3 text-gray-500 hidden sm:table-cell">Engineering</td>
                    <td className="py-3 text-gray-500 hidden sm:table-cell">8 min</td>
                    <td className="py-3">
                      <span className="inline-flex items-center rounded-full bg-[#e8f4ff] px-2.5 py-1 text-[10px] font-semibold text-[#2f80ed] sm:text-xs">
                        Unread
                      </span>
                    </td>
                  </tr>
                  <tr className="border-t border-gray-50">
                    <td className="flex items-center gap-3 py-3">
                      <div className="h-8 w-8 overflow-hidden rounded-md bg-gray-100">
                        <img
                          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                          alt="Article"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <span className="font-semibold text-gray-800">Design Systems in 2024</span>
                    </td>
                    <td className="py-3 text-gray-500 hidden sm:table-cell">Design</td>
                    <td className="py-3 text-gray-500 hidden sm:table-cell">5 min</td>
                    <td className="py-3">
                      <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-semibold text-gray-600 sm:text-xs">
                        Read
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
