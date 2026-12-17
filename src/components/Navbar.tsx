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
        {/* Top Hardware Bus Utility Bar */}
        <div
          className={`bg-[#111916] text-zinc-300 transition-all duration-300 overflow-hidden border-b border-[#25352F] ${
            scrolled ? "max-h-0 opacity-0 border-b-0" : "max-h-10 opacity-100"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 h-9 flex items-center justify-between text-[11px] font-tech">
            <div className="flex items-center gap-4 truncate">
              <span className="inline-flex items-center gap-1.5 text-zinc-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                <MapPin size={11} className="text-[#C86D3B]" />
                <span className="truncate">{STATIC_CONTENT.address}</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-zinc-400">
                <Clock size={11} className="text-[#C86D3B]" />
                {hours}
              </span>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <Link
                href="/spin"
                className="hidden sm:inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 transition-colors font-bold"
              >
                <Gift size={11} />
                SPIN &amp; WIN
              </Link>
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="hover:text-white transition-colors"
              >
                {phone}
              </a>
            </div>
          </div>
        </div>

        {/* Main Hardware Navigation Bar */}
        <div
          className={`transition-all duration-300 border-b ${
            scrolled
              ? "glass-nav border-[#D4CEC3] shadow-sm py-3"
              : "bg-[#F2EFE9]/95 backdrop-blur-md border-[#D4CEC3] py-3.5"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex items-center justify-between">
            <Link href="/" className="focus:outline-none hover:opacity-90 transition-opacity">
              <Logo size="md" />
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-xs font-bold uppercase tracking-wider transition-all relative py-1.5 focus:outline-none flex items-center gap-1.5 font-tech ${
                      link.isSpecial
                        ? "text-[#18181B] bg-amber-300/80 hover:bg-amber-300 border border-amber-500/50 px-3 py-1.5 rounded-md"
                        : isActive
                        ? "text-[#C86D3B]"
                        : "text-zinc-600 hover:text-[#18181B]"
                    }`}
                  >
                    {link.isSpecial && <Gift size={12} />}
                    {link.name}
                    {isActive && !link.isSpecial && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C86D3B]"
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
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#18181B] hover:bg-[#C86D3B] text-white text-[11px] font-bold font-tech tracking-wider uppercase rounded-md transition-colors duration-200"
              >
                <PhoneCall size={13} />
                Enquire
              </a>
            </div>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-[#18181B] hover:text-[#C86D3B] rounded-md border border-[#D4CEC3] bg-white transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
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
            className="fixed inset-0 top-[96px] z-40 bg-[#F2EFE9]/98 backdrop-blur-xl border-t border-[#D4CEC3] flex flex-col md:hidden overflow-y-auto"
          >
            <div className="flex-1 flex flex-col justify-between px-6 py-8 gap-6">
              <div className="flex flex-col divide-y divide-[#D4CEC3]">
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
                        className={`text-base font-bold font-tech uppercase tracking-wider transition-colors flex items-center justify-between py-4 ${
                          link.isSpecial
                            ? "text-[#C86D3B]"
                            : isActive
                            ? "text-[#C86D3B]"
                            : "text-[#18181B]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {link.isSpecial && <Gift size={16} />}
                          {link.name}
                        </span>
                        <span className="text-xs text-zinc-400">
                          CH-{String(idx + 1).padStart(2, "0")}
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
                  className="w-full py-3.5 bg-[#C86D3B] hover:bg-[#A85528] text-white text-xs font-bold font-tech uppercase tracking-wider rounded-md text-center flex items-center justify-center gap-2 transition-colors"
                >
                  <PhoneCall size={14} />
                  Chat on WhatsApp
                </a>
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="w-full py-3.5 bg-white border border-[#D4CEC3] text-[#18181B] text-xs font-bold font-tech uppercase tracking-wider rounded-md text-center flex items-center justify-center gap-2"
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
