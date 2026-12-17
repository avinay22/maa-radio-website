import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import { Phone, MessageSquare, ShieldCheck, MapPin, Smartphone, Gift } from "lucide-react";
import { fetchSiteContent } from "@/lib/apiClient";
import { STATIC_CONTENT } from "@/data/siteContent";

// Footer fetches live dynamic data from Supabase (Server Component).
// Static text (businessName, address, ownerName, tagline) comes from STATIC_CONTENT.
export default async function Footer() {
  const sc = await fetchSiteContent();
  const currentYear = new Date().getFullYear();

  const sortedCategories = [...sc.categories].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <footer className="bg-[#141210] text-[#D6C7B2] border-t border-[#2A2622] mt-auto pt-20 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 relative z-10">

        {/* Brand Column */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <Link href="/" className="focus:outline-none inline-block w-fit">
            <Logo size="md" light />
          </Link>
          <p className="text-[#A8A095] text-sm leading-relaxed max-w-sm" id="footer-tagline">
            {STATIC_CONTENT.footerTagline}
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <div className="inline-flex items-center gap-2 bg-[#1E1B18] border border-[#2E2A24] px-3.5 py-1.5 rounded-full text-xs font-medium text-emerald-400">
              <ShieldCheck size={14} className="text-emerald-400" />
              <span>100% Genuine Certified</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-[#1E1B18] border border-[#2E2A24] px-3.5 py-1.5 rounded-full text-xs font-medium text-[#D6C7B2]">
              <Smartphone size={14} className="text-[#9A7B4F]" />
              <span>Official Brand Warranty</span>
            </div>
          </div>
        </div>

        {/* Sitemap */}
        <div className="md:col-span-2 flex flex-col gap-5">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">Explore</h4>
          <ul className="flex flex-col gap-3">
            {["Home", "Products", "Accessories", "About", "Contact"].map((item) => (
              <li key={item}>
                <Link
                  href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className="text-sm text-[#A8A095] hover:text-white transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/spin"
                className="text-sm text-amber-300 hover:text-amber-200 font-medium transition-colors inline-flex items-center gap-1.5"
              >
                <Gift size={13} />
                <span>Spin &amp; Win</span>
              </Link>
            </li>
            <li>
              <Link href="/admin" className="text-xs text-[#6E685F] hover:text-[#A8A095] transition-colors font-medium">
                Owner Portal
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories (dynamic from admin) */}
        <div className="md:col-span-2 flex flex-col gap-5">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">Categories</h4>
          <ul className="flex flex-col gap-3">
            {sortedCategories.length === 0 ? (
              <li className="text-sm text-[#6E685F] italic">No categories yet</li>
            ) : (
              sortedCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={cat.name === "Accessories" ? "/accessories" : `/products?category=${encodeURIComponent(cat.name)}`}
                    className="text-sm text-[#A8A095] hover:text-white transition-colors"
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
          <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">Store Info</h4>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3">
              <MapPin size={17} className="text-[#9A7B4F] flex-shrink-0 mt-0.5" />
              <div className="text-sm text-[#D6C7B2] leading-snug">
                <strong className="text-white">{STATIC_CONTENT.businessName}</strong><br />
                <span className="text-[#A8A095]">{STATIC_CONTENT.address}</span>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={15} className="text-[#9A7B4F] flex-shrink-0" />
              <a href={`tel:${sc.phone.replace(/\s/g, "")}`} className="text-sm text-[#D6C7B2] hover:text-white transition-colors font-display">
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

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-[#2A2622] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[#6E685F] tracking-wide text-center sm:text-left">
          © {currentYear} {STATIC_CONTENT.businessName}. All Rights Reserved.
        </p>
        <p className="text-xs text-[#6E685F] tracking-wider uppercase font-medium text-center sm:text-right">
          Managed by <span className="text-[#D6C7B2] font-semibold">{STATIC_CONTENT.ownerName}</span>
        </p>
      </div>
    </footer>
  );
}
