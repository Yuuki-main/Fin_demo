"use client";

import Image from "next/image";
import { motion } from "framer-motion";

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="inline-block ml-1.5 group-hover:translate-x-0.5 transition-transform">
      <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function StepImage({ src, alt }) {
  return (
    <div className="relative w-full max-w-[320px] mx-auto lg:mx-0">
      <div className="absolute -bottom-3 -right-3 w-[85%] h-[85%] bg-brighte-accent/50 rounded-2xl -z-10" />
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-md">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover transition-transform duration-500 hover:scale-[1.03]"
          sizes="(max-width: 768px) 80vw, 320px"
        />
      </div>
    </div>
  );
}

function HighlightText({ text, bold }) {
  if (!bold) return text;
  const parts = text.split(bold);
  return (
    <>
      {parts[0]}
      <strong className="font-bold text-brighte-dark">{bold}</strong>
      {parts[1]}
    </>
  );
}

function StepContent({ step }) {
  return (
    <div className="space-y-4 lg:space-y-5">
      <span className="block text-sm font-semibold text-brighte-green tracking-wide">
        {step.number}
      </span>
      <h3 className="text-[28px] md:text-[34px] lg:text-[38px] font-extrabold text-brighte-dark leading-[1.1] tracking-tight">
        {step.title}
      </h3>
      <p className="text-[17px] text-brighte-dark/75 leading-relaxed max-w-md">
        {step.body}
      </p>
      {step.bodyExtra && (
        <p className="text-[17px] text-brighte-dark/75 leading-relaxed max-w-md">
          {step.bodyExtra}
        </p>
      )}
      {step.highlight && (
        <p className="text-[17px] text-brighte-dark/75 leading-relaxed max-w-md">
          <HighlightText text={step.highlight} bold="$1000" />
        </p>
      )}
      {step.cta && (
        <a
          href={step.cta.href}
          className="group inline-flex items-center bg-brighte-green text-white font-semibold text-[15px] px-6 py-3 rounded-lg hover:bg-[#00b57d] transition-colors mt-2"
        >
          {step.cta.label}
          <ArrowIcon />
        </a>
      )}
    </div>
  );
}

export default function TimelineStep({ step, index, isLast }) {
  const imageOrder = step.imageOnRight ? "order-2 lg:order-2" : "order-2 lg:order-1";
  const contentOrder = step.imageOnRight ? "order-1 lg:order-1" : "order-1 lg:order-2";

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        className="hidden lg:flex absolute left-1/2 top-12 -translate-x-1/2 z-10 w-8 h-8 rounded-full border-2 border-brighte-green bg-white items-center justify-center"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-brighte-green" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="lg:hidden absolute left-0 top-2 w-6 h-6 rounded-full border-2 border-brighte-green bg-white flex items-center justify-center z-10"
      >
        <span className="w-2 h-2 rounded-full bg-brighte-green" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center pl-10 lg:pl-0">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className={contentOrder}
        >
          <StepContent step={step} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className={imageOrder}
        >
          <StepImage src={step.image} alt={step.imageAlt} />
        </motion.div>
      </div>

      {!isLast && <div className="hidden lg:block h-16" />}
    </div>
  );
}
