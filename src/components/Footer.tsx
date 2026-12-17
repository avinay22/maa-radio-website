import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import { Phone, MessageSquare, ShieldCheck, MapPin, Smartphone, Gift } from "lucide-react";
import { fetchSiteContent } from "@/lib/apiClient";
import { STATIC_CONTENT } from "@/data/siteContent";

export default async function Footer() {
  const sc = await fetchSiteContent();
  const currentYear = new Date().getFullYear();

  const sortedCategories = [...sc.categories].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <footer className="bg-[#111916] text-zinc-300 border-t-2 border-[#C86D3B] mt-auto pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 relative z-10">

        {/* Brand Column */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <Link href="/" className="focus:outline-none inline-block w-fit">
            <Logo size="md" light />
          </Link>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-sm" id="footer-tagline">
            {STATIC_CONTENT.footerTagline}
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <div className="inline-flex items-center gap-2 bg-[#1A2521] border border-[#2A3B34] px-3 py-1.5 rounded-md text-[11px] font-tech text-emerald-400">
              <ShieldCheck size={14} className="text-emerald-400" />
              <span>100% GENUINE CERTIFIED</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-[#1A2521] border border-[#2A3B34] px-3 py-1.5 rounded-md text-[11px] font-tech text-[#E29A6E]">
              <Smartphone size={14} className="text-[#C86D3B]" />
              <span>OFFICIAL WARRANTY</span>
            </div>
          </div>
        </div>

        {/* Sitemap */}
        <div className="md:col-span-2 flex flex-col gap-5">
          <h4 className="text-[11px] font-bold font-tech uppercase tracking-[0.18em] text-white">Explore</h4>
          <ul className="flex flex-col gap-3">
            {["Home", "Products", "Accessories", "About", "Contact"].map((item) => (
              <li key={item}>
                <Link
                  href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className="text-sm text-zinc-400 hover:text-white transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/spin"
                className="text-sm text-amber-400 hover:text-amber-300 font-medium transition-colors inline-flex items-center gap-1.5"
              >
                <Gift size={13} />
                <span>Spin &amp; Win</span>
              </Link>
            </li>
            <li>
              <Link href="/admin" className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors font-tech">
                Owner Portal
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div className="md:col-span-2 flex flex-col gap-5">
          <h4 className="text-[11px] font-bold font-tech uppercase tracking-[0.18em] text-white">Departments</h4>
          <ul className="flex flex-col gap-3">
            {sortedCategories.length === 0 ? (
              <li className="text-sm text-zinc-500 italic">No categories yet</li>
            ) : (
              sortedCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={cat.name === "Accessories" ? "/accessories" : `/products?category=${encodeURIComponent(cat.name)}`}
                    className="text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))
            )}
          </ul>
        </div>

        {/* Store Info */}
        <div className="md:col-span-3 flex flex-col gap-5">
          <h4 className="text-[11px] font-bold font-tech uppercase tracking-[0.18em] text-white">Store Terminal</h4>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3">
              <MapPin size={17} className="text-[#C86D3B] flex-shrink-0 mt-0.5" />
              <div className="text-sm text-zinc-300 leading-snug">
                <strong className="text-white">{STATIC_CONTENT.businessName}</strong><br />
                <span className="text-zinc-400">{STATIC_CONTENT.address}</span>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={15} className="text-[#C86D3B] flex-shrink-0" />
              <a href={`tel:${sc.phone.replace(/\s/g, "")}`} className="text-sm text-zinc-300 hover:text-white transition-colors font-tech">
                {sc.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MessageSquare size={15} className="text-emerald-400 flex-shrink-0" />
              <a href={`https://wa.me/${sc.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors font-medium">
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mt-14 pt-8 border-t border-[#25352F] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-zinc-500 font-tech tracking-wide text-center sm:text-left">
          © {currentYear} {STATIC_CONTENT.businessName}. ALL RIGHTS RESERVED.
        </p>
        <p className="text-xs text-zinc-500 font-tech tracking-wider uppercase text-center sm:text-right">
          MANAGED BY <span className="text-zinc-300 font-bold">{STATIC_CONTENT.ownerName}</span>
        </p>
      </div>
    </footer>
  );
}
