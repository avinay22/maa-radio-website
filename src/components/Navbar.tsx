"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, PhoneCall, MapPin, Clock, Gift } from "lucide-react";
import Logo from "./Logo";
import { fetchSiteContent } from "@/lib/apiClient";
import { STATIC_CONTENT } from "@/data/siteContent";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Accessories", href: "/accessories" },
  { name: "Spin & Win", href: "/spin", isSpecial: true },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [whatsapp, setWhatsapp] = useState("917002733658");
  const [phone, setPhone] = useState("+91 70027 33658");
  const [hours, setHours] = useState("9:00 AM – 8:30 PM");

  useEffect(() => {
    fetchSiteContent().then((sc) => {
      setWhatsapp(sc.whatsapp);
      setPhone(sc.phone);
      if (sc.hours) setHours(sc.hours);
    });
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        {/* Top Store Utility Bar (collapses smoothly on scroll) */}
        <div
          className={`bg-[#141210] text-[#E5E0D8] transition-all duration-300 overflow-hidden ${
            scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 h-9 flex items-center justify-between text-[11px] font-medium tracking-wide">
            <div className="flex items-center gap-4 truncate">
              <span className="inline-flex items-center gap-1.5 text-[#D6C7B2]">
                <MapPin size={12} className="text-[#9A7B4F]" />
                <span className="truncate">{STATIC_CONTENT.address}</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[#A8A095]">
                <Clock size={12} className="text-[#9A7B4F]" />
                {hours}
              </span>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <Link
                href="/spin"
                className="hidden sm:inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 transition-colors font-semibold"
              >
                <Gift size={12} />
                Spin &amp; Win Rewards
              </Link>
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="hover:text-white transition-colors font-display"
              >
                {phone}
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div
          className={`transition-all duration-300 border-b ${
            scrolled
              ? "glass-nav border-[#E5E0D8] shadow-sm py-3"
              : "bg-[#F7F5F0]/92 backdrop-blur-md border-[#E5E0D8]/70 py-4"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
            <Link href="/" className="focus:outline-none hover:opacity-90 transition-opacity">
              <Logo size="md" />
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-7 lg:gap-9">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-[13px] font-semibold tracking-wide transition-all relative py-1.5 focus:outline-none flex items-center gap-1.5 ${
                      link.isSpecial
                        ? "text-[#7A2E2E] bg-[#7A2E2E]/8 hover:bg-[#7A2E2E]/14 border border-[#7A2E2E]/25 px-3.5 py-1.5 rounded-full"
                        : isActive
                        ? "text-[#141210]"
                        : "text-[#635E57] hover:text-[#141210]"
                    }`}
                  >
                    {link.isSpecial && <Gift size={13} className="text-[#7A2E2E]" />}
                    {link.name}
                    {isActive && !link.isSpecial && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#7A2E2E] rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA Button */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#141210] hover:bg-[#7A2E2E] text-white text-xs font-bold tracking-wider uppercase rounded-full transition-colors duration-200"
              >
                <PhoneCall size={13} />
                Enquire Now
              </a>
            </div>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-[#141210] hover:text-[#7A2E2E] rounded-xl hover:bg-[#EFECE6] transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-0 top-[104px] z-40 bg-[#F7F5F0]/98 backdrop-blur-xl border-t border-[#E5E0D8] flex flex-col md:hidden overflow-y-auto"
          >
            <div className="flex-1 flex flex-col justify-between px-6 py-8 gap-6">
              <div className="flex flex-col divide-y divide-[#E5E0D8]">
                {navLinks.map((link, idx) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`text-lg font-bold tracking-tight transition-colors flex items-center justify-between py-4 ${
                          link.isSpecial
                            ? "text-[#7A2E2E]"
                            : isActive
                            ? "text-[#7A2E2E]"
                            : "text-[#141210]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {link.isSpecial && <Gift size={18} />}
                          {link.name}
                        </span>
                        <span className="text-xs font-display text-[#9A7B4F]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-[#7A2E2E] hover:bg-[#5D2020] text-white text-xs font-bold uppercase tracking-wider rounded-xl text-center flex items-center justify-center gap-2 transition-colors"
                >
                  <PhoneCall size={14} />
                  Chat on WhatsApp
                </a>
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="w-full py-3.5 bg-white border border-[#E5E0D8] text-[#141210] text-xs font-bold uppercase tracking-wider rounded-xl text-center flex items-center justify-center gap-2"
                >
                  Call Store: {phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
