"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { Phone, MessageSquare } from "lucide-react";
import containerImg from "@/assets/recognitionstate_transparent.png";

const stats = [
  {
    number: "#5",
    label: "Top Leader In Worldwide SaaS Industry",
  },
  {
    number: "14",
    label: "Years Of Experience In The Business",
  },
  {
    number: "30K+",
    label: "Active Customers Worldwide",
  },
  {
    number: "4.9/5",
    label: "Average Rating Review Score",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};


const RecognitionStat = () => {
  return (
    <section className="w-full" id="for-logistics">
      {/* Centered Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#1A1A1A] leading-tight">
          We Gained Recognition<br />
          Through Our Accomplishments
        </h2>
      </motion.div>

      {/* Container Showcase with Floating Tracking Card */}
      <div className="relative w-full flex justify-center items-center py-4 sm:py-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative w-full max-w-4xl"
        >
          {/* Shipping Container Image */}
          <div className="w-full">
            <Image
              src={containerImg}
              alt="Orange Payload Shipping Container Mockup"
              className="w-full h-auto object-contain drop-shadow-2xl select-none"
              priority
            />
          </div>

          {/* Floating Tracking Card Overlay (Right side of container) */}
          <motion.div
            initial={{ opacity: 0, y: 20, x: 20 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="absolute top-4 right-2 sm:top-8 sm:right-6 md:top-12 md:right-10 bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-5 border border-[#E7E1D9] shadow-xl max-w-[220px] sm:max-w-[260px] z-10"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E7E1D9]/70">
              <span className="text-xs sm:text-sm font-bold text-[#1A1A1A]">
                #TX8921 – NY – LA
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#F0501C] text-white text-[10px] sm:text-xs font-semibold">
                In Transit
              </span>
            </div>

            <div className="flex items-center justify-between pt-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#17140F] text-white flex items-center justify-center font-bold text-xs">
                  LW
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-[#1A1A1A]">Lucian Walker</div>
                  <div className="text-[10px] text-[#6E6C68]">Port Operator</div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Call Lucian Walker"
                  className="w-7 h-7 rounded-full bg-[#F7F3EE] border border-[#E7E1D9] flex items-center justify-center text-[#1A1A1A] hover:bg-[#F0501C] hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Message Lucian Walker"
                  className="w-7 h-7 rounded-full bg-[#F7F3EE] border border-[#E7E1D9] flex items-center justify-center text-[#1A1A1A] hover:bg-[#F0501C] hover:text-white transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* 4 Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 pt-10 sm:pt-14 border-t border-[#E7E1D9]/70 mt-6 sm:mt-10"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.number}
            variants={itemVariants}
            className="flex flex-col gap-2"
          >
            <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#1A1A1A] tracking-tight">
              {stat.number}
            </div>
            <div className="text-xs sm:text-sm text-[#6E6C68] font-medium leading-snug">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default RecognitionStat;