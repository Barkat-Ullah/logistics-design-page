"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "@/assets/../asset/../asset/../public/images/logo.png";

const navLinks = [
  { name: "About Us", href: "#about" },
  { name: "Our Platform", href: "#platform" },
  { name: "Benefits", href: "#benefits" },
  { name: "For logistics companies", href: "#for-logistics" },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full px-4 sm:px-8 md:px-12 lg:px-16 pt-6 pb-4">
      <nav className="flex items-center justify-between relative" aria-label="Main Navigation">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative h-7 sm:h-8 w-auto aspect-[3.7/1]">
            <Image
              src="/images/logo.png"
              alt="Payload Logo"
              width={140}
              height={38}
              priority
              className="h-full w-auto object-contain transition-transform group-hover:scale-105 duration-200"
            />
          </div>
        </Link>

        {/* Center Nav Links (Desktop) */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#6E6C68] hover:text-[#1A1A1A] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#F0501C] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right CTA Button (Desktop) */}
        <div className="hidden md:flex items-center">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#17140F] text-white text-sm font-medium hover:bg-black/85 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-sm"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-[#1A1A1A] hover:bg-black/5 transition-colors focus:outline-none focus:ring-2 focus:ring-[#F0501C]"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden mt-3 bg-white rounded-2xl border border-[#E7E1D9] shadow-lg p-5"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-[#1A1A1A] hover:text-[#F0501C] transition-colors py-1.5 border-b border-[#E7E1D9]/50"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 w-full flex items-center justify-center py-3 rounded-full bg-[#17140F] text-white text-sm font-medium hover:bg-black/85 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;