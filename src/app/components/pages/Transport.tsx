"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, MessageSquare, Megaphone, CheckCircle2 } from "lucide-react";
import phoneMockup from "@/assets/transport_transparent.png";

const Transport = () => {
  return (
    <section className="w-full" id="platform">
      {/* Centered Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#1A1A1A] leading-tight">
          Everything Is Ready<br />
          To Transport
        </h2>
      </motion.div>

      <div className="flex flex-col gap-8 sm:gap-10">
        {/* Top Featured Card with Phone Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="bg-white rounded-[28px] sm:rounded-[36px] md:rounded-[44px] px-8 sm:px-12 lg:px-16 pt-8 sm:pt-12 lg:pt-14 pb-0 border border-[#E7E1D9] shadow-sm flex flex-col lg:flex-row items-center lg:items-end justify-between gap-6 lg:gap-10 overflow-hidden"
        >
          <div className="max-w-xl pb-8 sm:pb-12 lg:pb-14 self-center">
            <h3 className="text-2xl sm:text-4xl md:text-5xl font-serif font-normal text-[#1A1A1A] leading-[1.18] tracking-tight">
              Enhanced Container Handling And{" "}
              <span className="italic font-medium text-[#F0501C]">Storage</span>{" "}
              For Increased Efficiency
            </h3>
            <p className="text-sm sm:text-base text-[#6E6C68] mt-4 leading-relaxed max-w-md">
              Streamline terminal operations with intelligent route dispatching, real-time container metrics, and direct telematics.
            </p>
          </div>

          <div className="w-full sm:w-auto flex justify-center lg:justify-end self-end shrink-0">
            <div className="w-[240px] sm:w-[280px] md:w-[320px] lg:w-[340px] drop-shadow-xl transform hover:scale-[1.02] transition-transform duration-300 flex items-end">
              <Image
                src={phoneMockup}
                alt="Driver Statistic Mobile Interface"
                className="w-full h-auto object-contain object-bottom block -mb-1 sm:-mb-2"
                priority
              />
            </div>
          </div>
        </motion.div>


        {/* Bottom 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left Column: AI Description + Live Tracking Card */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col justify-between gap-4"
          >
            <h4 className="text-base sm:text-lg font-serif font-medium text-[#1A1A1A] leading-snug px-1">
              The Artificial Intelligence Works With The Database And Transmits The Data To The Terminal Operating System
            </h4>

            {/* Tracking Card */}
            <div className="bg-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 border border-[#E7E1D9] shadow-sm flex flex-col gap-6">
              {/* Header: ID + Status Badges */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E7E1D9]/60">
                <span className="text-sm sm:text-base font-bold tracking-tight text-[#1A1A1A]">
                  #RNDAXZH – KL – NY
                </span>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#F0501C] text-white text-xs font-semibold shadow-sm">
                    In Transit
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#F7F3EE] text-[#6E6C68] text-xs font-medium border border-[#E7E1D9]">
                    Document
                  </span>
                </div>
              </div>

              {/* Courier Profile Row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F0501C]/10 text-[#F0501C] border border-[#F0501C]/30 flex items-center justify-center font-bold text-sm">
                    OW
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#1A1A1A]">Oliver Wright</div>
                    <div className="text-xs text-[#6E6C68]">Lead Logistics Courier</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Call courier"
                    className="w-9 h-9 rounded-full bg-[#F7F3EE] border border-[#E7E1D9] flex items-center justify-center text-[#1A1A1A] hover:bg-[#F0501C] hover:text-white hover:border-[#F0501C] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Message courier"
                    className="w-9 h-9 rounded-full bg-[#F7F3EE] border border-[#E7E1D9] flex items-center justify-center text-[#1A1A1A] hover:bg-[#F0501C] hover:text-white hover:border-[#F0501C] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Timeline Rows */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3 relative">
                  <div className="w-3 h-3 rounded-full bg-[#F0501C] ring-4 ring-[#F0501C]/20 mt-1 shrink-0" />
                  <div className="flex-1 flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-semibold text-[#1A1A1A]">Package Left Houston Warehouse</span>
                    <span className="text-[#6E6C68] font-medium">12.15 – 3 May</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 relative">
                  <div className="w-3 h-3 rounded-full bg-[#F0501C] ring-4 ring-[#F0501C]/20 mt-1 shrink-0" />
                  <div className="flex-1 flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-semibold text-[#1A1A1A]">Package Left Houston Warehouse</span>
                    <span className="text-[#6E6C68] font-medium">15.30 – 4 May</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Dark Card + Innovative Solution Card */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col justify-between gap-6"
          >
            {/* Dark Card */}
            <div className="flex-1 bg-[#17140F] text-white rounded-[28px] sm:rounded-[36px] p-8 sm:p-10 md:p-12 flex flex-col justify-center shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#F0501C]/10 rounded-full blur-3xl pointer-events-none" />
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal leading-[1.2] relative z-10">
                The Platform Offers A{" "}
                <span className="text-[#F0501C] font-semibold">User-Friendly Interface</span>{" "}
                For Computers And Mobile Devices.
              </h3>
            </div>

            {/* Innovative Solution White Card */}
            <div className="bg-white rounded-[24px] sm:rounded-[28px] p-6 sm:p-7 border border-[#E7E1D9] shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#17140F] flex items-center justify-center text-white shrink-0 shadow-sm">
                <Megaphone className="w-6 h-6 text-[#F0501C]" />
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#1A1A1A] leading-relaxed">
                An innovative economic solution for companies in the container shipping industry
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Transport;