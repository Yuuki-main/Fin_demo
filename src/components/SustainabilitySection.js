"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { sustainabilityCards } from "@/data/home";

function ActGovBadge() {
  return (
    <div className="w-14 h-14 rounded-full bg-white flex flex-col items-center justify-center shadow-sm shrink-0">
      <span className="text-[8px] font-bold text-brighte-navy leading-none tracking-wide">ACT</span>
      <span className="text-[6px] text-brighte-grey leading-tight text-center px-1 mt-0.5">
        Sustainable Household Scheme
      </span>
    </div>
  );
}

function LearnMoreFooter({ variant = "teal" }) {
  const color =
    variant === "navy" ? "text-brighte-navy" : "text-[#5ec4c4]";

  return (
    <div className={`flex items-center justify-between ${color}`}>
      <span className="text-[11px] font-semibold tracking-[0.14em] uppercase">
        Learn More
      </span>
      <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
    </div>
  );
}

function OverlayCard({ card, index }) {
  return (
    <motion.a
      href="#"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      whileHover={{ y: -2 }}
      className="group relative block h-full overflow-hidden rounded-xl"
    >
      <Image
        src={card.image}
        alt={card.title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        sizes="(max-width: 768px) 100vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 p-4">
        {card.actBadge && (
          <div className="mb-3">
            <ActGovBadge />
          </div>
        )}
        <h3 className="text-white text-[15px] font-bold leading-snug whitespace-pre-line mb-3">
          {card.title}
        </h3>
        <LearnMoreFooter variant="teal" />
      </div>
    </motion.a>
  );
}

function SlantCard({ card, index }) {
  return (
    <motion.a
      href="#"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      whileHover={{ y: -2 }}
      className="group relative block h-full overflow-hidden rounded-xl bg-[#e8eaf0]"
    >
      <div
        className="absolute inset-y-0 right-0 w-[72%] overflow-hidden"
        style={{ clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0% 100%)" }}
      >
        <Image
          src={card.image}
          alt="Family with solar panels"
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="300px"
        />
      </div>
    </motion.a>
  );
}

function ChevronCard({ card, index }) {
  return (
    <motion.a
      href="#"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      whileHover={{ y: -2 }}
      className="group relative block h-full overflow-hidden rounded-xl bg-white border border-gray-100"
    >
      <div
        className="absolute inset-y-0 right-0 w-[58%] overflow-hidden"
        style={{ clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0% 100%)" }}
      >
        <Image
          src={card.image}
          alt="Modern sustainable home"
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="300px"
        />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4">
        <LearnMoreFooter variant="navy" />
      </div>
    </motion.a>
  );
}

export default function SustainabilitySection() {
  const act = sustainabilityCards.find((c) => c.id === "act-scheme");
  const electrify = sustainabilityCards.find((c) => c.id === "electrify");
  const family = sustainabilityCards.find((c) => c.id === "family-panels");
  const modern = sustainabilityCards.find((c) => c.id === "modern-home");
  const hesl = sustainabilityCards.find((c) => c.id === "hesl");

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-[26px] md:text-[30px] font-extrabold text-brighte-navy mb-6 md:mb-8 tracking-tight"
        >
          Making your home sustainable
        </motion.h2>

        {/* Desktop grid — compact masonry matching reference proportions */}
        <div className="hidden md:grid md:grid-cols-3 md:grid-rows-[172px_128px] gap-3 h-[308px]">
          <div className="row-span-2 relative">
            <OverlayCard card={act} index={0} />
          </div>
          <div className="relative">
            <OverlayCard card={electrify} index={1} />
          </div>
          <div className="relative">
            <ChevronCard card={modern} index={3} />
          </div>
          <div className="relative">
            <SlantCard card={family} index={2} />
          </div>
          <div className="relative">
            <OverlayCard card={hesl} index={4} />
          </div>
        </div>

        {/* Mobile stack */}
        <div className="grid grid-cols-1 gap-3 md:hidden">
          <div className="h-[280px]">
            <OverlayCard card={act} index={0} />
          </div>
          <div className="h-[180px]">
            <OverlayCard card={electrify} index={1} />
          </div>
          <div className="h-[140px]">
            <SlantCard card={family} index={2} />
          </div>
          <div className="h-[140px]">
            <ChevronCard card={modern} index={3} />
          </div>
          <div className="h-[180px]">
            <OverlayCard card={hesl} index={4} />
          </div>
        </div>
      </div>
    </section>
  );
}
