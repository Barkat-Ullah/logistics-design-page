"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "What additional fee apply?",
    answer:
      "Customs duties, terminal handling fees, and destination port clearance may vary based on country regulations and commodity specifications. All costs are itemized upfront with zero hidden charges.",
  },
  {
    question: "What are basic logistics?",
    answer:
      "Basic logistics involves the systematic planning, warehousing, inventory management, and transport of freight from production origin to the destination terminal.",
  },
  {
    question: "What is logistic and importance?",
    answer:
      "Logistics is critical for supply chain resilience, enabling cost reduction, timely delivery fulfillment, and global trade synchronization.",
  },
  {
    question: "What are the goals of logistics services?",
    answer:
      "The primary goals are continuous cargo visibility, maximum transport safety, fuel and route optimization, and reliable delivery schedules.",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full" id="faq">
      {/* Centered Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#1A1A1A] leading-tight">
          Got Question ?
        </h2>
      </motion.div>

      {/* Accordion List */}
      <div className="max-w-3xl mx-auto flex flex-col gap-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`rounded-[22px] sm:rounded-[26px] overflow-hidden transition-all duration-300 ${
                isOpen
                  ? "bg-[#F0501C] text-white shadow-lg shadow-[#F0501C]/25"
                  : "bg-white text-[#1A1A1A] border border-[#E7E1D9] hover:border-[#D8CFBF] shadow-sm"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleFaq(index)}
                className="w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between text-left gap-4 focus:outline-none"
                aria-expanded={isOpen}
              >
                <span
                  className={`text-base sm:text-lg md:text-xl font-serif font-medium ${
                    isOpen ? "text-white" : "text-[#1A1A1A]"
                  }`}
                >
                  {faq.question}
                </span>

                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isOpen
                      ? "bg-white/20 text-white"
                      : "bg-[#F7F3EE] text-[#1A1A1A] border border-[#E7E1D9]"
                  }`}
                >
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 sm:px-8 pb-6 text-xs sm:text-sm text-white/90 leading-relaxed max-w-2xl">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Faq;