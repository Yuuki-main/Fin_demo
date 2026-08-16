"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { images } from "@/data/images";

export default function WhatsTheCatch() {
  return (
    <section className="py-16 md:py-24 lg:py-28 bg-white">
      <div className="mx-auto max-w-[1220px] px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="space-y-6"
          >
            <h2 className="text-[32px] md:text-[40px] lg:text-[44px] font-extrabold text-brighte-dark tracking-tight leading-tight">
              What&apos;s the catch?
            </h2>

            <p className="text-[17px] text-brighte-dark/75 leading-relaxed">
              We get this a lot. The only fees we charge on our 0% Interest Payment Plan is our
              $2.30/weekly account keeping fee (which is calculated in your fortnightly repayment)
              and our $75 establishment fee payable on your first repayment date.
            </p>

            <p className="text-[17px] text-brighte-dark/75 leading-relaxed">
              If you miss a payment, there&apos;s a late fee of $4.99 (but these are capped at
              $49.90/year). If you need to adjust your plan for hardship or any other reason, call
              us up. Our friendly customer support team is available 7 days a week on{" "}
              <a href="tel:1300274448" className="text-brighte-green font-medium hover:underline">
                1300 274 448
              </a>
              .
            </p>

            <p className="text-[17px] text-brighte-dark/75 leading-relaxed">
              We have a mutually beneficial relationship with our network of trusted tradies. They
              don&apos;t have the hassle of chasing up customers for payment. They should never
              charge you more just for using finance either.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative w-full max-w-[480px] mx-auto lg:mx-0 lg:ml-auto"
          >
            <div className="absolute -bottom-4 -left-4 w-[80%] h-[80%] bg-brighte-accent/45 rounded-2xl -z-10" />
            <div className="relative aspect-[7/8] rounded-2xl overflow-hidden shadow-md">
              <Image
                src={images.catchHome}
                alt="Sustainable home interior with solar energy"
                fill
                className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                sizes="(max-width: 1024px) 90vw, 480px"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
