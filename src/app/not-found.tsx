"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Compass, Search, MapPin, AlertCircle, Sparkles } from "lucide-react";
import Navbar from "./components/shared/Navbar";
import Footer from "./components/shared/Footer";
import containerImg from "@/assets/recognitionstate_transparent.png";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F3DFD3] p-2 sm:p-4 md:p-6 lg:p-8 flex justify-center items-start">
      <div className="w-full max-w-[1240px] bg-[#F7F3EE] rounded-[24px] sm:rounded-[32px] md:rounded-[40px] shadow-sm flex flex-col overflow-hidden">
        <Navbar />

        <main className="flex-1 w-full px-4 sm:px-8 md:px-12 lg:px-16 py-10 sm:py-16 md:py-20 flex flex-col items-center justify-center">
          <div className="w-full max-w-4xl flex flex-col items-center text-center">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F0501C]/10 border border-[#F0501C]/25 text-[#F0501C] text-xs sm:text-sm font-semibold mb-6 shadow-sm"
            >
              <AlertCircle className="w-4 h-4" />
              <span>Status 404 · Shipment Route Not Found</span>
            </motion.div>

            {/* Giant Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-normal text-[#1A1A1A] leading-[1.08] tracking-tight mb-4"
            >
              Lost In Transit
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="text-sm sm:text-base md:text-lg text-[#6E6C68] max-w-xl mb-10 leading-relaxed"
            >
              The dispatch coordinates you are looking for appear to be missing or redirected to an unknown terminal. Let&apos;s get your logistics back on schedule.
            </motion.p>

            {/* Visual Container Card with Telemetry Overlay */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-2xl my-4 sm:my-8"
            >
              {/* Shipping Container Graphic */}
              <div className="w-full flex justify-center">
                <div className="w-full max-w-[480px] sm:max-w-[560px] drop-shadow-2xl">
                  <Image
                    src={containerImg}
                    alt="Payload Container 404 Not Found"
                    priority
                    className="w-full h-auto object-contain select-none"
                  />
                </div>
              </div>

              {/* Floating Live Telemetry Error Card */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-auto sm:right-6 bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-5 border border-[#E7E1D9] shadow-xl text-left w-[90%] sm:w-[280px] z-10"
              >
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E7E1D9]/70">
                  <span className="text-xs font-bold text-[#1A1A1A]">
                    #ERR404 – LOST – ROUTE
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F0501C] text-white text-[10px] font-semibold">
                    Off Route
                  </span>
                </div>

                <div className="flex items-center gap-2.5 pt-3">
                  <div className="w-8 h-8 rounded-full bg-[#17140F] text-[#F0501C] flex items-center justify-center font-bold text-xs shrink-0">
                    <Compass className="w-4 h-4 animate-spin-slow" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#1A1A1A]">Waypoint Unknown</div>
                    <div className="text-[11px] text-[#6E6C68]">Re-calculating coordinates...</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center gap-4 mt-12 sm:mt-14"
            >
              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#F0501C] text-white text-sm font-semibold hover:bg-[#D84210] hover:shadow-lg hover:shadow-[#F0501C]/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <ArrowLeft className="w-4 h-4" />
                Return to Home Base
              </Link>

              <Link
                href="/#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-[#1A1A1A] border border-[#E7E1D9] text-sm font-semibold hover:bg-[#F7F3EE] hover:border-[#D8CFBF] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-sm"
              >
                <Search className="w-4 h-4 text-[#6E6C68]" />
                Contact Dispatch Support
              </Link>
            </motion.div>

            {/* Quick Navigation Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap justify-center items-center gap-6 mt-10 pt-8 border-t border-[#E7E1D9]/70 text-xs sm:text-sm text-[#6E6C68]"
            >
              <span className="font-medium text-[#1A1A1A]">Popular Destinations:</span>
              <Link href="/#about" className="hover:text-[#F0501C] transition-colors underline-offset-4 hover:underline">
                About Us
              </Link>
              <Link href="/#platform" className="hover:text-[#F0501C] transition-colors underline-offset-4 hover:underline">
                Our Platform
              </Link>
              <Link href="/#benefits" className="hover:text-[#F0501C] transition-colors underline-offset-4 hover:underline">
                Benefits
              </Link>
              <Link href="/#for-logistics" className="hover:text-[#F0501C] transition-colors underline-offset-4 hover:underline">
                Logistics Solutions
              </Link>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
