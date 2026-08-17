"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { images } from "@/data/images";

export default function Testimonial() {
  return (
    <section className="bg-white py-10 md:py-14 lg:py-16">
      <div className="mx-auto max-w-[1000px] px-5 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative flex items-stretch overflow-hidden rounded-2xl md:rounded-[22px] bg-[#E7EEF8] shadow-[0_1px_3px_rgba(20,38,61,0.08)]"
        >
          {/* Quote */}
          <div className="relative z-10 flex min-w-0 flex-1 flex-col justify-center py-6 px-6 sm:py-7 sm:px-9 md:px-11">
            <svg width="30" height="24" viewBox="0 0 48 40" fill="none" className="mb-2 md:mb-3 text-brighte-blue shrink-0">
              <path d="M0 40V24.8C0 14.4 4.8 6.4 14.4 0L17.6 4.8C12.8 8 9.6 11.2 8 14.4C6.4 17.6 5.6 20.8 5.6 24H17.6V40H0ZM28.8 40V24.8C28.8 14.4 33.6 6.4 43.2 0L46.4 4.8C41.6 8 38.4 11.2 36.8 14.4C35.2 17.6 34.4 20.8 34.4 24H46.4V40H28.8Z" fill="currentColor"/>
            </svg>

            <blockquote className="text-sm sm:text-[15px] md:text-base leading-relaxed text-brighte-navy">
              &ldquo;VERY GOOD SERVICE. Solvanta approved my $3,000 loan within minutes.
              The installation went smoothly and the system proved to be
              everything I expected and more.&rdquo;
            </blockquote>

            <p className="mt-3 text-xs sm:text-sm text-brighte-grey">
              – Bill, Father of four from Sheidow Park, SA
            </p>
          </div>

          {/* Family image */}
          <div className="relative w-[36%] sm:w-[40%] shrink-0 testimonial-fade">
            <Image
              src={images.testimonialFamily}
              alt="Happy Solvanta customer family"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 45vw, 400px"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
