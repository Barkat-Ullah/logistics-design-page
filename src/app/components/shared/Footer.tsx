"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Mail } from "lucide-react";
import containerImg from "@/assets/recognitionstate_transparent.png";

const cargoSupportLinks = [
  { name: "Domestic Moves", href: "#" },
  { name: "Secure Storage", href: "#" },
  { name: "Offline", href: "#" },
  { name: "Camping", href: "#" },
];

const servicesLinks = [
  { name: "Solutions", href: "#" },
  { name: "Teams", href: "#" },
  { name: "Countries", href: "#" },
  { name: "Platform", href: "#" },
];

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="w-full p-3 sm:p-4 md:p-6">
      <div className="bg-[#17140F] text-white rounded-[28px] sm:rounded-[36px] md:rounded-[44px] p-8 sm:p-12 lg:p-16 relative overflow-hidden">
        {/* Subtle Background Container Mockup Graphic (Bottom-Right) */}
        <div className="absolute -bottom-16 -right-16 w-96 md:w-[540px] opacity-[0.07] pointer-events-none select-none grayscale invert">
          <Image
            src={containerImg}
            alt="Container Background Silhouette"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-8 lg:gap-10 relative z-10">
          {/* Col 1: Brand & Contact Info */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link href="/" className="inline-block">
              <div className="relative h-8 w-auto aspect-[3.7/1]">
                <Image
                  src="/images/logo.png"
                  alt="Payload White Logo"
                  width={140}
                  height={38}
                  className="h-full w-auto object-contain brightness-0 invert"
                />
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm mt-2">
              Next-generation freight forwarding, container shipping telemetry, and end-to-end logistics platform.
            </p>

            <div className="flex flex-col gap-2 mt-2 text-xs sm:text-sm text-neutral-300">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F0501C]" />
                <span>+1 (800) 456-7890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#F0501C]" />
                <span>support@payload.com</span>
              </div>
            </div>
          </div>

          {/* Col 2: Cargo Support */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-sm sm:text-base font-serif font-medium text-white mb-1 tracking-wide">
              Cargo Support
            </h4>
            <ul className="flex flex-col gap-2.5">
              {cargoSupportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-sm sm:text-base font-serif font-medium text-white mb-1 tracking-wide">
              Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {servicesLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter & Socials */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h4 className="text-sm sm:text-base font-serif font-medium text-white mb-1 tracking-wide">
              Join our newsletter
            </h4>

            {subscribed ? (
              <div className="p-4 rounded-2xl bg-white/5 border border-[#F0501C]/40 text-xs text-[#F0501C]">
                Thank you for subscribing to Payload updates!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex items-center">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full pl-5 pr-14 py-3.5 rounded-full bg-white/5 border border-white/15 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F0501C] transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Submit newsletter"
                  className="absolute right-1.5 w-9 h-9 rounded-full bg-[#F0501C] text-white flex items-center justify-center hover:bg-[#D84210] transition-transform active:scale-95 shadow-sm"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* Social Icons Row */}
            <div className="flex items-center gap-3 mt-3">
              <Link
                href="#"
                aria-label="X / Twitter"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-[#F0501C] hover:border-[#F0501C] transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </Link>
              <Link
                href="#"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-[#F0501C] hover:border-[#F0501C] transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </Link>
              <Link
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-[#F0501C] hover:border-[#F0501C] transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </Link>
              <Link
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-[#F0501C] hover:border-[#F0501C] transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </Link>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 mt-12 sm:mt-16 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-400 relative z-10">
          <div>©2023 Payload. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;