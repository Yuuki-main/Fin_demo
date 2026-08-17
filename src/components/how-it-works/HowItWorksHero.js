'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { fadeUp, fadeIn } from '@/lib/motion'
import { images } from '@/data/images'

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className="inline-block ml-1"
    >
      <path
        d="M3 8H13M13 8L9 4M13 8L9 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function HowItWorksHero() {
  return (
    <section className="relative bg-white pt-6 md:pt-10 pb-16 md:pb-24">
      <div className="mx-auto max-w-[1220px] px-5 lg:px-8">
        {/* Mobile: image first */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          custom={0}
          className="relative w-full h-[280px] sm:h-[320px] md:h-[540px] rounded-2xl overflow-hidden mb-0 md:mb-0"
        >
          <Image
            src={images.heroSolarHome}
            alt="Sustainable home with solar panels on the roof"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
          />

          {/* Desktop green panel overlay */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.15}
            className="hidden md:flex absolute left-8 lg:left-12 top-1/2 -translate-y-1/2 w-[480px] lg:w-[520px] min-h-[380px] lg:min-h-[400px] bg-brighte-blue/20 backdrop-blur-xl border border-white/20 rounded-2xl p-10 lg:p-12 flex-col justify-center shadow-lg overflow-hidden"
          >
            <DiagonalPattern />
            <h1 className="relative z-10 text-[44px] lg:text-[52px] font-extrabold text-white leading-[1.02] tracking-tight mb-5">
              How Solvanta works for our customers
            </h1>
            <p className="relative z-10 text-white/90 text-lg leading-relaxed mb-8 max-w-md">
              3 simple steps to make sustainable and comfortable homes more
              affordable for everyday Australians.
            </p>
            <a
              href="#timeline"
              className="relative z-10 group inline-flex items-center self-start bg-brighte-accent text-brighte-dark font-semibold text-[15px] px-6 py-3.5 rounded-lg hover:bg-[#f0ad4a] transition-colors"
            >
              Show me how
              <ArrowIcon />
            </a>
          </motion.div>
        </motion.div>

        {/* Mobile green panel */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.2}
          className="md:hidden -mt-6 mx-2 relative bg-brighte-green rounded-2xl p-8 shadow-lg overflow-hidden"
        >
          <DiagonalPattern />
          <h1 className="relative z-10 text-[36px] font-extrabold text-white leading-[1.05] tracking-tight mb-4">
            How Solvanta works for our customers
          </h1>
          <p className="relative z-10 text-white/90 text-base leading-relaxed mb-6">
            3 simple steps to make sustainable and comfortable homes more
            affordable for everyday Australians.
          </p>
          <a
            href="#timeline"
            className="relative z-10 group inline-flex items-center bg-brighte-accent text-brighte-dark font-semibold text-[15px] px-6 py-3.5 rounded-lg"
          >
            Show me how
            <ArrowIcon />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function DiagonalPattern() {
  return (
    <div className="absolute bottom-0 right-0 w-[180px] h-[120px] opacity-[0.12] pointer-events-none overflow-hidden">
      <svg viewBox="0 0 180 120" className="w-full h-full" fill="none">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line
            key={i}
            x1={i * 24 - 20}
            y1="120"
            x2={i * 24 + 60}
            y2="0"
            stroke="white"
            strokeWidth="1.5"
          />
        ))}
      </svg>
    </div>
  )
}
