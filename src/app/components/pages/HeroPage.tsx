"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight } from "lucide-react";
import heroTruck from "@/assets/heropage_transparent.png";

const partnerLogos = [
  { name: "NETFLIX", style: "font-black tracking-widest text-lg sm:text-xl font-sans" },
  { name: "TIBCO", style: "font-bold tracking-wider text-lg sm:text-xl font-sans" },
  { name: "Spotify", style: "font-bold tracking-tight text-lg sm:text-xl font-sans" },
  { name: "zoom", style: "font-extrabold tracking-normal text-lg sm:text-xl font-sans" },
  { name: "T · · Mobile · ·", style: "font-bold tracking-wider text-base sm:text-lg font-sans" },
];

const HeroPage = () => {
  return (
    <section className="w-full" id="about">
      {/* Top Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-normal leading-[1.08] tracking-tight text-[#1A1A1A]">
            Worldwide Goods<br />
            Shipping Service
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-start xl:items-center gap-4 lg:max-w-md"
        >
          <p className="text-sm sm:text-base text-[#6E6C68] leading-relaxed">
            The platform will be easily accessible to everyone from anywhere, and fast, low-cost freight transport options.
          </p>
          <Link
            href="#contact"
            className="shrink-0 inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#F0501C] text-white text-sm font-semibold hover:bg-[#D84210] hover:shadow-lg hover:shadow-[#F0501C]/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            Book a Call
          </Link>
        </motion.div>
      </div>

      {/* Main Hero Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
        className="relative w-full rounded-[28px] sm:rounded-[36px] md:rounded-[44px] bg-[#EBE3D8]/55 border border-[#E4DCD0] overflow-hidden p-6 sm:p-10 lg:p-14 min-h-[460px] md:min-h-[520px] flex flex-col justify-between shadow-sm"
      >
        {/* Floating Info Overlay (Left Column) */}
        <div className="relative z-10 max-w-sm sm:max-w-md">
          {/* Orange Badge Icon */}
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#F0501C] flex items-center justify-center text-white shadow-md shadow-[#F0501C]/20 mb-4">
            <Sparkles className="w-5 h-5 fill-current" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1A1A] mb-2 tracking-tight">
            Iveco Stralis Hi-Way
          </h2>
          <p className="text-xs sm:text-sm text-[#6E6C68] leading-relaxed mb-6 sm:mb-8 max-w-xs sm:max-w-sm">
            Discover the best heavy vehicle for long-haul logistics with optimal aerodynamic efficiency and payload capacity.
          </p>

          {/* Stat Chips / Pills */}
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <div className="bg-white/90 backdrop-blur-sm rounded-full px-5 py-2.5 border border-[#E7E1D9] shadow-sm flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
              <span className="text-[11px] uppercase tracking-wider text-[#6E6C68] font-medium">Payload</span>
              <span className="text-sm font-bold text-[#1A1A1A]">3.125 lbs</span>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-full px-5 py-2.5 border border-[#E7E1D9] shadow-sm flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
              <span className="text-[11px] uppercase tracking-wider text-[#6E6C68] font-medium">Load Volume</span>
              <span className="text-sm font-bold text-[#1A1A1A]">463 in</span>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-full px-5 py-2.5 border border-[#E7E1D9] shadow-sm flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
              <span className="text-[11px] uppercase tracking-wider text-[#6E6C68] font-medium">Load Length</span>
              <span className="text-sm font-bold text-[#1A1A1A]">318 in</span>
            </div>
          </div>
        </div>

        {/* Truck Image Visual (Right / Background on Mobile) */}
        <div className="relative mt-8 sm:mt-6 lg:mt-0 lg:absolute lg:right-[-20px] lg:bottom-[-20px] xl:right-[10px] xl:bottom-[-10px] lg:w-[62%] xl:w-[58%] z-0 flex justify-end">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
            className="w-full max-w-[620px] lg:max-w-none"
          >
            <Image
              src={heroTruck}
              alt="Iveco Stralis Hi-Way Orange Truck"
              priority
              className="w-full h-auto object-contain drop-shadow-2xl select-none pointer-events-none"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Partner Logo Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-12 sm:mt-16 pt-6 border-t border-[#E7E1D9]/70 flex flex-wrap items-center justify-between gap-6 sm:gap-8 px-4"
      >
        {partnerLogos.map((partner) => (
          <div
            key={partner.name}
            className="text-[#9E9B95] hover:text-[#1A1A1A] transition-colors duration-200 select-none cursor-default"
          >
            <span className={partner.style}>{partner.name}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default HeroPage;