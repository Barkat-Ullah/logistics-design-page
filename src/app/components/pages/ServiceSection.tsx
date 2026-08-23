"use client";

import { motion, type Variants } from "framer-motion";
import { Package, Tag, ShieldCheck } from "lucide-react";

const services = [
  {
    icon: Package,
    title: "Easy Shipment",
    description:
      "Shipping cargo safely with our modern fleet and real-time tracking from start to finish.",
  },
  {
    icon: Tag,
    title: "Cheap Price",
    description:
      "Enjoy competitive rates tailored to your budget without compromising on quality or security.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Delivery",
    description:
      "End-to-end security protocols ensuring your goods arrive intact and on schedule every single time.",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};


const ServiceSection = () => {
  return (
    <section className="w-full" id="benefits">
      {/* Centered Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#1A1A1A] leading-tight">
          The Safest Shipping<br />
          Service In USA
        </h2>
      </motion.div>

      {/* 3-Column Card Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
      >
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-[28px] sm:rounded-[32px] p-7 sm:p-9 border border-[#E7E1D9] shadow-sm flex flex-col items-start gap-4 transition-shadow hover:shadow-md"
            >
              {/* Orange Rounded Badge Icon */}
              <div className="w-12 h-12 rounded-2xl bg-[#F0501C] flex items-center justify-center text-white shadow-md shadow-[#F0501C]/20">
                <Icon className="w-6 h-6" />
              </div>

              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1A1A1A] mt-2">
                {service.title}
              </h3>

              <p className="text-sm text-[#6E6C68] leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default ServiceSection;