"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, fadeIn, scaleIn } from "@/lib/motion";
import { images } from "@/data/images";

function HomeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 10.5L12 3L21 10.5V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V10.5Z"/>
      <path d="M9 21V14H15V21"/>
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="9" cy="7" r="3"/>
      <circle cx="17" cy="8" r="2.5"/>
      <path d="M3 20C3 16.6863 5.68629 14 9 14C12.3137 14 15 16.6863 15 20"/>
      <path d="M15 17.5C15 15.567 16.3431 14 18 14C19.6569 14 21 15.567 21 17.5"/>
    </svg>
  );
}

function ArrowIcon({ className }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8 pt-10 md:pt-12 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-8 lg:gap-6 items-center min-h-[380px] md:min-h-[420px]">
          {/* Left content */}
          <div className="order-1 lg:order-none z-10">
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-[11px] md:text-xs font-bold tracking-[0.12em] text-brighte-blue uppercase mb-3 md:mb-4"
            >
              Official NSW Government Launch Partner
            </motion.p>

            <motion.h1
              custom={0.1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-[36px] md:text-[44px] lg:text-[48px] font-extrabold leading-[1.08] text-brighte-navy tracking-tight mb-4 md:mb-5"
            >
              Home Energy
              <br />
              Saver loan by Solvanta
            </motion.h1>

            <motion.p
              custom={0.2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-base md:text-lg text-brighte-charcoal leading-relaxed mb-6 md:mb-8 max-w-md"
            >
              Take control of your energy costs.
              <br className="hidden sm:block" />
              A 0% interest, no-fee loan, funded by the
              <br className="hidden sm:block" />
              NSW Government.
            </motion.p>

            <motion.div
              custom={0.3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row gap-3 md:gap-4"
            >
              <a
                href="/apply"
                className="group flex items-center gap-3 bg-brighte-blue text-white rounded-lg px-4 py-4 md:px-5 md:py-4 flex-1 max-w-[220px] hover:bg-[#123d7a] transition-colors shadow-sm"
              >
                <HomeIcon />
                <div className="flex-1 text-sm leading-snug">
                  <span className="block opacity-90">For Households:</span>
                  <span className="font-bold">Start Saving</span>
                </div>
                <ArrowIcon className="shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href="#"
                className="group flex items-center gap-3 bg-white text-brighte-navy border border-brighte-navy/30 rounded-lg px-4 py-4 md:px-5 md:py-4 flex-1 max-w-[220px] hover:border-brighte-navy hover:shadow-sm transition-all"
              >
                <UsersIcon />
                <div className="flex-1 text-sm leading-snug">
                  <span className="block text-brighte-grey">For Vendors:</span>
                  <span className="font-bold">Partner with Us</span>
                </div>
                <ArrowIcon className="shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </motion.div>
          </div>

          {/* Right visual composition */}
          <div className="order-2 lg:order-none relative h-[280px] sm:h-[340px] md:h-[400px] lg:h-[420px]">
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="absolute inset-0 hero-clip rounded-2xl overflow-hidden"
            >
              <Image
                src={images.heroFamilySolar}
                alt="Family in front of solar panels"
                fill
                className="object-cover object-center"
                priority
                sizes="(max-width: 768px) 100vw, 55vw"
              />
            </motion.div>

            {/* House illustration */}
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              custom={0.5}
              className="absolute right-0 top-4 md:top-8 w-[100px] md:w-[130px] h-auto z-10 hidden sm:block"
            >
              <Image
                src="/images/hero-house-illustration.svg"
                alt="Sustainable home illustration"
                width={130}
                height={143}
                className="w-full h-auto"
              />
            </motion.div>

            {/* 0% badge */}
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              custom={0.6}
              className="absolute left-[8%] md:left-[12%] top-[30%] md:top-[28%] z-20"
            >
              <div className="w-[90px] h-[90px] md:w-[110px] md:h-[110px] rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex flex-col items-center justify-center border border-white/60">
                <span className="text-[32px] md:text-[40px] font-extrabold text-brighte-navy leading-none">0%</span>
                <span className="text-xs md:text-sm font-medium text-brighte-grey mt-0.5">interest</span>
              </div>
            </motion.div>

            {/* Decorative energy dots */}
            <div className="absolute right-[20%] bottom-[25%] w-3 h-3 rounded-full bg-brighte-yellow/60 hidden md:block" />
            <div className="absolute right-[30%] top-[20%] w-2 h-2 rounded-full bg-brighte-blue/40 hidden md:block" />
            <div className="absolute left-[5%] bottom-[15%] w-2 h-2 rounded-full bg-brighte-yellow/50 hidden md:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
