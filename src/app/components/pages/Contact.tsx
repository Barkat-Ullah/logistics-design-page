"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import contactTruck from "@/assets/contact_transparent.png";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="w-full pb-4" id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
        {/* Left Form Column */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-6 xl:col-span-5 flex flex-col max-w-xl"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#1A1A1A] mb-8 sm:mb-10">
            Contact Us!
          </h2>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-[24px] p-8 border border-[#E7E1D9] shadow-sm flex flex-col items-center text-center gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-[#F0501C]/10 text-[#F0501C] flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#1A1A1A]">Request Received!</h3>
              <p className="text-sm text-[#6E6C68]">
                Thank you, {formData.name}. Our logistics specialist will connect with you within 24 hours.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">
              <div>
                <label htmlFor="name" className="sr-only">
                  What is your name?
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="What is your name?"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl bg-white border border-[#E7E1D9] text-sm text-[#1A1A1A] placeholder-[#9E9B95] focus:outline-none focus:border-[#F0501C] focus:ring-2 focus:ring-[#F0501C]/20 transition-all shadow-sm"
                />
              </div>

              <div>
                <label htmlFor="company" className="sr-only">
                  Your company name?
                </label>
                <input
                  id="company"
                  type="text"
                  placeholder="Your company name?"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl bg-white border border-[#E7E1D9] text-sm text-[#1A1A1A] placeholder-[#9E9B95] focus:outline-none focus:border-[#F0501C] focus:ring-2 focus:ring-[#F0501C]/20 transition-all shadow-sm"
                />
              </div>

              <div>
                <label htmlFor="email" className="sr-only">
                  Your e-mail?
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="Your e-mail?"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl bg-white border border-[#E7E1D9] text-sm text-[#1A1A1A] placeholder-[#9E9B95] focus:outline-none focus:border-[#F0501C] focus:ring-2 focus:ring-[#F0501C]/20 transition-all shadow-sm"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-4 rounded-full bg-[#F0501C] text-white text-sm font-semibold hover:bg-[#D84210] hover:shadow-lg hover:shadow-[#F0501C]/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                >
                  Send request
                </button>
              </div>

              <p className="text-xs text-[#6E6C68] mt-2">
                By clicking Send request, you agree to our{" "}
                <Link href="#" className="underline font-medium text-[#1A1A1A] hover:text-[#F0501C] transition-colors">
                  Data Processing Policy
                </Link>
                .
              </p>
            </form>
          )}
        </motion.div>

        {/* Right Truck Image Column */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-6 xl:col-span-7 flex justify-center lg:justify-end items-center"
        >
          <div className="w-full max-w-[540px] lg:max-w-[620px] xl:max-w-[680px]">
            <Image
              src={contactTruck}
              alt="Payload Fleet Truck"
              className="w-full h-auto object-contain drop-shadow-2xl select-none"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>

  );
};

export default Contact;