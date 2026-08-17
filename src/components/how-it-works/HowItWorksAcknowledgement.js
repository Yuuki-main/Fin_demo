'use client'

import { motion } from 'framer-motion'

function IndigenousArtwork() {
  return (
    <div className="relative w-full max-w-[360px] mx-auto lg:mx-0 lg:ml-auto h-[200px] md:h-[260px] opacity-30">
      <svg viewBox="0 0 360 260" className="w-full h-full" fill="none">
        <path
          d="M40 200 Q80 160 120 180 Q160 200 200 170 Q240 140 280 160 Q320 180 340 150"
          stroke="#00C98B"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M60 220 Q100 190 140 200 Q180 210 220 185 Q260 160 300 175"
          stroke="#00C98B"
          strokeWidth="1"
          fill="none"
          opacity="0.6"
        />
        {[
          [80, 175],
          [120, 165],
          [160, 155],
          [200, 148],
          [240, 155],
          [280, 168],
          [320, 160],
          [100, 190],
          [180, 180],
          [260, 185],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={i % 3 === 0 ? 3 : 2}
            fill="#00C98B"
            opacity={0.5 + (i % 3) * 0.15}
          />
        ))}
        <path
          d="M300 80 L310 60 L320 80 L310 100 Z"
          stroke="#00C98B"
          strokeWidth="1"
          fill="none"
          opacity="0.4"
        />
        <path
          d="M250 100 L260 85 L270 100 L260 115 Z"
          stroke="#00C98B"
          strokeWidth="1"
          fill="none"
          opacity="0.3"
        />
      </svg>
    </div>
  )
}

export default function HowItWorksAcknowledgement() {
  return (
    <footer className="bg-brighte-cream pt-20 md:pt-28 pb-16 md:pb-20">
      <div className="mx-auto max-w-[1220px] px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <div className="w-10 h-0.5 bg-brighte-green mb-6" />
            <h2 className="text-[22px] md:text-[26px] font-bold text-brighte-dark mb-5 tracking-tight">
              Acknowledgement of Country
            </h2>
            <p className="text-[17px] text-brighte-dark/70 leading-relaxed max-w-lg">
              Solvanta acknowledges Aboriginal and Torres Strait Islander peoples
              as the traditional custodians of our land - Australia. We pay our
              respect to them and their cultures and to the elders past, present
              and emerging. The Gadigal of the Eora Nation are the traditional
              custodians of the land on which Solvanta&apos;s office stands.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <IndigenousArtwork />
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
