"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ShieldCheck, HeartHandshake,
  Sparkles, Phone, MessageSquare, MapPin,
  Gift, CreditCard, Wrench, Star, Tag,
  Clock, CheckCircle, AlertCircle, Package, Zap,
  ArrowUpRight, Search, Cpu, Radio
} from "lucide-react";
import { SiteContent, DEFAULT_SITE_CONTENT, STATIC_CONTENT } from "@/data/siteContent";
import { Product } from "@/data/products";
import { fetchSiteContent, fetchProducts } from "@/lib/apiClient";
import ProductCard, { calculateProductPricing } from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";

const OFFER_COLOURS: Record<string, { bg: string; text: string; border: string }> = {
  "Festival Offers":           { bg: "bg-amber-50",   text: "text-amber-900",   border: "border-amber-300" },
  "Wedding Package Discounts": { bg: "bg-rose-50",    text: "text-rose-900",    border: "border-rose-300" },
  "Combo Offers":              { bg: "bg-stone-100",  text: "text-stone-900",   border: "border-stone-300" },
  "Free Gifts":                { bg: "bg-emerald-50", text: "text-emerald-900", border: "border-emerald-300" },
  "Cashback Offers":           { bg: "bg-amber-50",   text: "text-amber-900",   border: "border-amber-300" },
  "EMI Available":             { bg: "bg-teal-50",    text: "text-teal-900",    border: "border-teal-300" },
  "Limited Time Deals":        { bg: "bg-red-50",     text: "text-red-900",     border: "border-red-300" },
};

/** Decorative 4-corner hardware mounting screws */
function CornerPins({ dark = false }: { dark?: boolean }) {
  const cls = dark ? "bg-[#2C3E37] border-[#435D53]" : "bg-[#E6E1D8] border-[#BEB6A8]";
  return (
    <>
      <span className={`pointer-events-none absolute top-2.5 left-2.5 w-2 h-2 rounded-full border ${cls}`} />
      <span className={`pointer-events-none absolute top-2.5 right-2.5 w-2 h-2 rounded-full border ${cls}`} />
      <span className={`pointer-events-none absolute bottom-2.5 left-2.5 w-2 h-2 rounded-full border ${cls}`} />
      <span className={`pointer-events-none absolute bottom-2.5 right-2.5 w-2 h-2 rounded-full border ${cls}`} />
    </>
  );
}

/** Horizontal Copper Wire & Solder-Pad Section Divider */
function CopperBusDivider({ label }: { label: string }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-3 flex items-center gap-3 select-none" aria-hidden="true">
      <span className="w-2.5 h-2.5 rounded-full border-2 border-[#C86D3B] bg-[#F2EFE9] shrink-0" />
      <div className="h-[2px] flex-1 bg-gradient-to-r from-[#C86D3B] via-[#C86D3B]/40 to-[#C86D3B]" />
      <span className="text-[10px] font-tech font-bold uppercase tracking-[0.22em] text-[#A85528] px-2.5 py-0.5 bg-white border border-[#D4CEC3] rounded">
        {label}
      </span>
      <div className="h-[2px] flex-1 bg-gradient-to-r from-[#C86D3B] via-[#C86D3B]/40 to-[#C86D3B]" />
      <span className="w-2.5 h-2.5 rounded-full border-2 border-[#C86D3B] bg-[#F2EFE9] shrink-0" />
    </div>
  );
}

export default function HomePage() {
  const router = useRouter();
  const [sc, setSc] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>("featured");
  const [heroIndex, setHeroIndex] = useState(0);
  const [quickSearch, setQuickSearch] = useState("");
  const [modalProduct, setModalProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchSiteContent().then(setSc);
    fetchProducts().then(setProducts);
  }, []);

  const whatsappLink = `https://wa.me/${sc.whatsapp}`;

  const iconMap: Record<string, React.ReactNode> = {
    shield:        <ShieldCheck size={18} />,
    handshake:     <HeartHandshake size={18} />,
    message:       <MessageSquare size={18} />,
    gift:          <Gift size={18} />,
    "credit-card": <CreditCard size={18} />,
    wrench:        <Wrench size={18} />,
    star:          <Star size={18} />,
  };

  const featuredProducts = products.filter((p) => p.featured);
  const newArrivals = [...products].sort((a, b) =>
    String(b.id || "").localeCompare(String(a.id || ""))
  );

  const heroPool = (featuredProducts.length > 0 ? featuredProducts : products).slice(0, 4);
  const safeHeroIndex = heroPool.length > 0 ? heroIndex % heroPool.length : 0;
  const heroProduct = heroPool[safeHeroIndex] ?? null;

  const heroEnquireLink = heroProduct
    ? `https://wa.me/${sc.whatsapp}?text=${encodeURIComponent(
        `Hi ${STATIC_CONTENT.ownerName}, I am interested in the ${heroProduct.brand} ${heroProduct.name} listed on your website.`
      )}`
    : whatsappLink;

  const sortedCategories = [...sc.categories].sort((a, b) => a.sortOrder - b.sortOrder);
  const activeOffers = sc.offers.filter((o) => o.enabled);
  const sortedGallery = [...sc.gallery].sort((a, b) => a.sortOrder - b.sortOrder);

  const shelfProducts = (() => {
    if (activeFilter === "featured") return featuredProducts.slice(0, 8);
    if (activeFilter === "new") return newArrivals.slice(0, 8);
    return products.filter((p) => p.category === activeFilter).slice(0, 8);
  })();

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickSearch.trim();
    router.push(q ? `/products?search=${encodeURIComponent(q)}` : "/products");
  };

  return (
    <div className="overflow-hidden bg-[#F2EFE9] text-[#18181B]">

      {/* 1. Hardware Workbench Hero (Wired Console + PCB Display Unit) */}
      <section className="drafting-dots pt-[112px] md:pt-[120px] pb-12 border-b border-[#D4CEC3] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">

          {/* Console + Copper Wire Connector + PCB Display */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-0 items-stretch">

            {/* Left Module: Input & Storefront Console */}
            <div className="lg:col-span-5 relative bg-white border border-[#D4CEC3] rounded-lg p-6 sm:p-8 flex flex-col justify-between shadow-sm">
              <CornerPins />

              <div>
                {/* Hardware Serial Header */}
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E6E1D8]">
                  <span className="text-[10px] font-tech font-bold tracking-[0.18em] uppercase text-[#18181B] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    {STATIC_CONTENT.heroBadge}
                  </span>
                  <span className="text-[10px] font-tech font-bold text-[#C86D3B] bg-[#F2EFE9] border border-[#D4CEC3] px-2 py-0.5 rounded">
                    UNIT // 01
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#18181B] leading-[1.08] font-display">
                  {STATIC_CONTENT.heroHeading}{" "}
                  <span className="text-[#C86D3B] underline decoration-[#C86D3B]/40 decoration-2 underline-offset-4">
                    {STATIC_CONTENT.heroHeadingAccent}.
                  </span>
                </h1>

                <p className="text-[#52525B] text-sm sm:text-[15px] leading-relaxed mt-3.5">
                  {STATIC_CONTENT.heroBody}
                </p>

                {/* Signal Search Input */}
                <form onSubmit={handleQuickSearch} className="mt-5">
                  <label className="text-[10px] font-tech font-bold uppercase tracking-widest text-[#52525B] block mb-1.5">
                    &gt; Query Inventory
                  </label>
                  <div className="relative flex items-center">
                    <Search size={15} className="absolute left-3.5 text-[#C86D3B]" />
                    <input
                      type="text"
                      value={quickSearch}
                      onChange={(e) => setQuickSearch(e.target.value)}
                      placeholder="Phone, TV, laptop, speaker..."
                      className="w-full bg-[#F2EFE9] border border-[#D4CEC3] focus:border-[#C86D3B] rounded-md pl-10 pr-24 py-3 text-sm font-tech text-[#18181B] placeholder:text-zinc-400 focus:outline-none focus:bg-white transition-colors"
                    />
                    <button
                      type="submit"
                      className="absolute right-1.5 px-3.5 py-1.5 bg-[#18181B] hover:bg-[#C86D3B] text-white text-[11px] font-tech font-bold uppercase tracking-wider rounded transition-colors cursor-pointer"
                    >
                      RUN
                    </button>
                  </div>
                </form>
              </div>

              {/* Tactile Switch Controls */}
              <div className="mt-6 pt-5 border-t border-[#E6E1D8] space-y-4">
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#C86D3B] hover:bg-[#A85528] text-white text-xs font-tech font-bold tracking-wider uppercase rounded-md transition-colors"
                  >
                    Catalog
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    href="/spin"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#111916] hover:bg-[#1E2C27] text-amber-300 text-xs font-tech font-bold tracking-wider uppercase rounded-md transition-colors"
                  >
                    <Gift size={14} />
                    Spin &amp; Win
                  </Link>
                </div>

                {/* Spec Readout Bar */}
                <div className="grid grid-cols-3 gap-2 pt-1 text-[10px] font-tech font-bold text-[#52525B]">
                  <div className="bg-[#F2EFE9] border border-[#D4CEC3] rounded px-2 py-1.5 text-center">
                    100% GENUINE
                  </div>
                  <div className="bg-[#F2EFE9] border border-[#D4CEC3] rounded px-2 py-1.5 text-center">
                    LIVE DEMO
                  </div>
                  <div className="bg-[#F2EFE9] border border-[#D4CEC3] rounded px-2 py-1.5 text-center">
                    0% EMI
                  </div>
                </div>
              </div>
            </div>

            {/* Copper Wire SVG Bridge (Desktop Horizontal / Mobile Vertical) */}
            <div className="lg:col-span-1 flex items-center justify-center py-2 lg:py-0" aria-hidden="true">
              {/* Desktop Horizontal Copper Traces */}
              <svg className="hidden lg:block w-full h-32" viewBox="0 0 64 128" fill="none" preserveAspectRatio="none">
                <circle cx="4" cy="34" r="4" fill="#C86D3B" />
                <path d="M8 34 H24 L40 50 H56" stroke="#C86D3B" strokeWidth="2.5" />
                <circle cx="60" cy="50" r="4" fill="#C86D3B" />

                <circle cx="4" cy="64" r="3" fill="#18181B" />
                <path d="M7 64 H57" stroke="#18181B" strokeWidth="2" strokeDasharray="4 3" />
                <circle cx="60" cy="64" r="3" fill="#18181B" />

                <circle cx="4" cy="94" r="4" fill="#C86D3B" />
                <path d="M8 94 H24 L40 78 H56" stroke="#C86D3B" strokeWidth="2.5" />
                <circle cx="60" cy="78" r="4" fill="#C86D3B" />
              </svg>

              {/* Mobile Vertical Copper Traces */}
              <svg className="lg:hidden w-28 h-8" viewBox="0 0 112 32" fill="none">
                <circle cx="28" cy="4" r="3.5" fill="#C86D3B" />
                <path d="M28 7 V16 L40 24 V28" stroke="#C86D3B" strokeWidth="2" />
                <circle cx="40" cy="28" r="3.5" fill="#C86D3B" />

                <circle cx="56" cy="4" r="3" fill="#18181B" />
                <path d="M56 7 V25" stroke="#18181B" strokeWidth="2" strokeDasharray="3 3" />
                <circle cx="56" cy="28" r="3" fill="#18181B" />

                <circle cx="84" cy="4" r="3.5" fill="#C86D3B" />
                <path d="M84 7 V16 L72 24 V28" stroke="#C86D3B" strokeWidth="2" />
                <circle cx="72" cy="28" r="3.5" fill="#C86D3B" />
              </svg>
            </div>

            {/* Right Module: Dark PCB Oscilloscope Product Stage */}
            <div className="lg:col-span-6 relative pcb-bench-bg text-white border-2 border-[#25352F] rounded-lg p-6 sm:p-8 flex flex-col justify-between shadow-xl">
              <CornerPins dark />

              {heroProduct ? (
                <>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={heroProduct.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                    >
                      {/* PCB Display Header */}
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div>
                          <div className="flex items-center gap-2 font-tech text-[10px]">
                            <span className="text-[#E29A6E] font-bold uppercase tracking-[0.18em]">
                              CH-0{safeHeroIndex + 1} // {STATIC_CONTENT.heroFeaturedLabel}
                            </span>
                            <span className="text-zinc-600">|</span>
                            <span className="text-zinc-300 uppercase tracking-wider">
                              {heroProduct.brand}
                            </span>
                          </div>
                          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1 leading-tight font-display">
                            {heroProduct.name}
                          </h2>
                        </div>

                        <span
                          className={`text-[10px] font-tech font-bold uppercase px-2.5 py-1 rounded border flex items-center gap-1.5 shrink-0 ${
                            heroProduct.stockStatus === "In Stock" ||
                            heroProduct.stockStatus === "Limited Stock"
                              ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/35"
                              : "bg-red-500/15 text-red-300 border-red-500/35"
                          }`}
                        >
                          {heroProduct.stockStatus === "In Stock" ? (
                            <CheckCircle size={10} />
                          ) : (
                            <AlertCircle size={10} />
                          )}
                          {heroProduct.stockStatus}
                        </span>
                      </div>

                      {/* Framed Hardware Viewport */}
                      <div
                        onClick={() => setModalProduct(heroProduct)}
                        className="relative rounded-md bg-[#0B110E] border border-[#2A3B34] p-5 flex items-center justify-center min-h-[205px] sm:min-h-[240px] group cursor-pointer overflow-hidden mb-4"
                      >
                        {heroProduct.images && heroProduct.images[0] ? (
                          <img
                            src={heroProduct.images[0]}
                            alt={heroProduct.name}
                            className="max-h-[190px] sm:max-h-[220px] w-auto object-contain transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_18px_30px_rgba(0,0,0,0.75)]"
                          />
                        ) : (
                          <Package size={48} className="text-zinc-600" />
                        )}

                        {(() => {
                          const { discountBadge } = calculateProductPricing(heroProduct);
                          return discountBadge ? (
                            <span className="absolute top-2.5 left-2.5 bg-[#D9381E] text-white text-[10px] font-tech font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                              {discountBadge}
                            </span>
                          ) : null;
                        })()}

                        <span className="absolute bottom-2.5 right-2.5 text-[10px] font-tech font-bold uppercase tracking-wider bg-[#18241F] border border-[#2F443C] text-zinc-200 px-2.5 py-1 rounded">
                          [CLICK TO INSPECT]
                        </span>
                      </div>

                      {(() => {
                        const { mainPrice, oldPrice } = calculateProductPricing(heroProduct);
                        return (
                          <div className="space-y-4">
                            {heroProduct.specifications &&
                              heroProduct.specifications.length > 0 && (
                                <div className="flex flex-wrap gap-1.5">
                                  {heroProduct.specifications.slice(0, 3).map((spec, i) => (
                                    <span
                                      key={i}
                                      className="text-[10px] font-tech text-zinc-200 bg-[#1A2521] border border-[#2A3B34] px-2.5 py-1 rounded flex items-center gap-1.5"
                                    >
                                      <Cpu size={10} className="text-[#C86D3B]" />
                                      {spec}
                                    </span>
                                  ))}
                                </div>
                              )}

                            <div className="pt-4 border-t border-[#25352F] flex flex-wrap items-center justify-between gap-4">
                              <div>
                                <span className="text-[9px] font-tech font-bold uppercase text-zinc-400 tracking-widest block">
                                  UNIT PRICE
                                </span>
                                <div className="flex items-baseline gap-2 mt-0.5">
                                  {mainPrice ? (
                                    <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-tech tabular-nums">
                                      {mainPrice}
                                    </span>
                                  ) : (
                                    <span className="text-sm font-tech text-zinc-400">
                                      Price on request
                                    </span>
                                  )}
                                  {oldPrice && (
                                    <span className="text-xs text-zinc-500 line-through font-tech tabular-nums">
                                      {oldPrice}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => setModalProduct(heroProduct)}
                                  className="px-4 py-2.5 rounded-md border border-[#32463E] hover:bg-[#1E2C27] text-white text-xs font-tech font-bold uppercase tracking-wider transition-colors cursor-pointer"
                                >
                                  Specs
                                </button>
                                <a
                                  href={heroEnquireLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-tech font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer"
                                >
                                  <MessageSquare size={13} />
                                  Enquire
                                </a>
                              </div>
                            </div>
                          </div>
                        );
                      })()}
                    </motion.div>
                  </AnimatePresence>

                  {/* Hardware Channel Selector */}
                  {heroPool.length > 1 && (
                    <div className="mt-4 pt-4 border-t border-[#25352F] flex items-center justify-between gap-2">
                      <span className="text-[10px] font-tech font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
                        <Radio size={11} className="text-[#C86D3B]" />
                        CHANNEL SELECT
                      </span>
                      <div className="flex items-center gap-1.5">
                        {heroPool.map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setHeroIndex(idx)}
                            className={`px-2.5 py-1 rounded text-[11px] font-bold font-tech transition-all cursor-pointer border ${
                              safeHeroIndex === idx
                                ? "bg-[#C86D3B] text-white border-[#C86D3B]"
                                : "bg-[#1A2521] text-zinc-300 border-[#2A3B34] hover:border-[#C86D3B]"
                            }`}
                            title={item.name}
                          >
                            CH-0{idx + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
                  <Package size={40} className="text-zinc-600" />
                  <p className="text-sm font-tech text-zinc-400">
                    Feature a product from Admin Panel to power this display.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Wired Department Bus */}
          {sortedCategories.length > 0 && (
            <div className="mt-8">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C86D3B]" />
                  <span className="text-[10px] font-tech font-bold uppercase tracking-[0.2em] text-[#18181B]">
                    SIGNAL BUS // DEPARTMENTS
                  </span>
                </div>
                <Link
                  href="/products"
                  className="text-[11px] font-tech font-bold text-[#C86D3B] hover:underline inline-flex items-center gap-1"
                >
                  ALL DEPARTMENTS <ArrowRight size={12} />
                </Link>
              </div>

              {/* Copper Bus Line */}
              <div className="h-[2px] w-full bg-[#C86D3B]/45 mb-3 relative hidden sm:block" aria-hidden="true" />

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {sortedCategories.map((cat, idx) => {
                  const catLink =
                    cat.name === "Accessories"
                      ? "/accessories"
                      : `/products?category=${encodeURIComponent(cat.name)}`;
                  return (
                    <Link
                      key={cat.id}
                      href={catLink}
                      className="relative bg-white border border-[#D4CEC3] hover:border-[#C86D3B] rounded-lg p-3.5 flex items-center gap-3 group transition-all hover:shadow-md"
                    >
                      <span className="hidden sm:block absolute -top-[18px] left-1/2 -translate-x-1/2 w-[2px] h-4 bg-[#C86D3B]/60" aria-hidden="true" />
                      <span className="hidden sm:block absolute -top-[21px] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#C86D3B]" aria-hidden="true" />

                      <div className="w-11 h-11 rounded bg-[#F2EFE9] border border-[#D4CEC3] flex items-center justify-center shrink-0 overflow-hidden p-1">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                          loading="lazy"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[9px] font-tech font-bold text-[#C86D3B] block">
                          NODE 0{idx + 1}
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-[#18181B] group-hover:text-[#C86D3B] truncate block transition-colors font-display">
                          {cat.name}
                        </span>
                      </div>
                      <ArrowUpRight size={13} className="text-zinc-400 group-hover:text-[#C86D3B] shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <CopperBusDivider label="INVENTORY BENCH" />

      {/* 2. Live Filterable Hardware Shelf */}
      <section className="py-12 md:py-16 bg-[#F2EFE9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-5">
            <div>
              <span className="text-[10px] font-tech font-bold tracking-[0.2em] text-[#C86D3B] uppercase">
                LIVE HARDWARE CATALOG
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#18181B] mt-1 tracking-tight font-display">
                Browse Devices &amp; Gear
              </h2>
            </div>

            {/* Hardware Channel Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveFilter("featured")}
                className={`px-3.5 py-2 text-[11px] font-tech font-bold uppercase tracking-wider rounded border transition-all cursor-pointer ${
                  activeFilter === "featured"
                    ? "bg-[#111916] text-amber-300 border-[#111916]"
                    : "bg-white text-[#52525B] border-[#D4CEC3] hover:border-[#18181B]"
                }`}
              >
                [01] Featured
              </button>
              <button
                onClick={() => setActiveFilter("new")}
                className={`px-3.5 py-2 text-[11px] font-tech font-bold uppercase tracking-wider rounded border transition-all cursor-pointer ${
                  activeFilter === "new"
                    ? "bg-[#111916] text-amber-300 border-[#111916]"
                    : "bg-white text-[#52525B] border-[#D4CEC3] hover:border-[#18181B]"
                }`}
              >
                [02] New
              </button>
              {sortedCategories.slice(0, 4).map((cat, i) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.name)}
                  className={`px-3.5 py-2 text-[11px] font-tech font-bold uppercase tracking-wider rounded border transition-all cursor-pointer ${
                    activeFilter === cat.name
                      ? "bg-[#C86D3B] text-white border-[#C86D3B]"
                      : "bg-white text-[#52525B] border-[#D4CEC3] hover:border-[#C86D3B]"
                  }`}
                >
                  [0{i + 3}] {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {shelfProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={setModalProduct}
                whatsappNumber={sc.whatsapp}
              />
            ))}
          </div>

          {shelfProducts.length === 0 && (
            <div className="text-center py-14 bg-white border border-[#D4CEC3] rounded-lg">
              <Package size={34} className="mx-auto text-zinc-300 mb-3" />
              <p className="text-[#52525B] text-sm font-tech">
                No products in this channel yet.
              </p>
            </div>
          )}

          <div className="mt-10 flex justify-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#18181B] hover:bg-[#C86D3B] text-white text-xs font-tech font-bold uppercase tracking-widest transition-colors"
            >
              Open Full Inventory
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Authorized Brands Bus */}
      <section className="py-8 bg-white border-y border-[#D4CEC3] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mb-3 flex items-center justify-between">
          <span className="text-[10px] font-tech font-bold tracking-[0.2em] text-[#C86D3B] uppercase">
            {STATIC_CONTENT.brandsLabel}
          </span>
          <span className="text-[10px] font-tech font-semibold text-[#52525B] uppercase tracking-wider hidden sm:block">
            AUTHORIZED HARDWARE PARTNERS
          </span>
        </div>
        <div className="marquee-mask overflow-hidden">
          <div className="flex w-[200%] gap-14 md:gap-24 animate-marquee items-center whitespace-nowrap">
            {[...STATIC_CONTENT.brands, ...STATIC_CONTENT.brands].map((brand, i) =>
              brand.startsWith("http") || brand.startsWith("/") ? (
                <img
                  key={i}
                  src={brand}
                  alt="Brand logo"
                  className="h-8 w-auto object-contain grayscale opacity-55 hover:grayscale-0 hover:opacity-100 transition-all duration-300 pointer-events-none"
                />
              ) : (
                <span
                  key={i}
                  className="text-xl md:text-2xl font-bold tracking-wider text-zinc-400 hover:text-[#C86D3B] transition-colors cursor-default uppercase font-display"
                >
                  {brand}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      <CopperBusDivider label="REWARDS & DEALS" />

      {/* 4. Spin & Win Circuit Module + Active Offers */}
      <section className="py-12 md:py-16 bg-[#F2EFE9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="relative pcb-bench-bg text-white rounded-lg p-7 sm:p-10 border-2 border-[#25352F] shadow-xl mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <CornerPins dark />
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-tech font-bold tracking-[0.2em] text-amber-400 uppercase mb-2.5">
                <Gift size={13} /> BONUS CIRCUIT // SPIN &amp; WIN
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight font-display leading-tight">
                Spin the Wheel &amp; Win{" "}
                <span className="text-[#E29A6E]">Instant Electronics Gifts</span>
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base mt-2.5 max-w-2xl leading-relaxed">
                Got a spin code from Maa Radio? Test your luck for instant accessories, cashback vouchers, and special store rewards.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/spin"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-amber-400 hover:bg-amber-300 text-[#111916] text-xs font-tech font-extrabold uppercase tracking-widest rounded-md transition-colors w-full sm:w-auto"
              >
                <Sparkles size={15} />
                Launch Wheel
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {activeOffers.length > 0 && (
            <>
              <div className="mb-8">
                <span className="text-[10px] font-tech font-bold tracking-[0.2em] text-[#C86D3B] uppercase">
                  ACTIVE PROMOTIONS
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#18181B] mt-1 tracking-tight font-display">
                  Current Store Offers
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {activeOffers.map((offer) => {
                  const colours = OFFER_COLOURS[offer.type] ?? {
                    bg: "bg-zinc-100",
                    text: "text-zinc-800",
                    border: "border-zinc-300",
                  };
                  return (
                    <div
                      key={offer.id}
                      className="bg-white border border-[#D4CEC3] rounded-lg flex flex-col overflow-hidden hover:border-[#C86D3B] hover:shadow-lg transition-all group"
                    >
                      {offer.image && (
                        <div className="w-full border-b border-[#E6E1D8] bg-[#F2EFE9] p-6 flex items-center justify-center h-[165px] overflow-hidden">
                          <img
                            src={offer.image}
                            alt={offer.title}
                            className="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}
                      <div className="p-6 flex flex-col gap-3 flex-1">
                        <span
                          className={`self-start px-2.5 py-1 text-[10px] font-tech font-bold uppercase tracking-wider rounded border ${colours.bg} ${colours.text} ${colours.border}`}
                        >
                          <Tag size={10} className="inline mr-1" />
                          {offer.type}
                        </span>
                        <h3 className="text-lg font-bold text-[#18181B] leading-snug font-display">
                          {offer.title}
                        </h3>
                        <p className="text-sm text-[#52525B] leading-relaxed flex-1">
                          {offer.description}
                        </p>
                        {offer.terms && (
                          <p className="text-[10px] font-tech font-bold uppercase tracking-wider text-zinc-500 border-t border-[#E6E1D8] pt-3">
                            T&amp;C: {offer.terms}
                          </p>
                        )}
                        {(offer.startDate || offer.endDate) && (
                          <p className="text-[11px] font-tech text-[#52525B] flex items-center gap-1.5">
                            <Clock size={12} className="text-[#C86D3B]" />
                            {offer.startDate ? `From ${offer.startDate}` : ""}
                            {offer.startDate && offer.endDate ? " – " : ""}
                            {offer.endDate ? `Until ${offer.endDate}` : ""}
                          </p>
                        )}
                        <a
                          href={whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 flex items-center justify-center gap-2 px-5 py-3 bg-[#18181B] hover:bg-[#C86D3B] text-white text-xs font-tech font-bold uppercase tracking-wider rounded-md transition-colors"
                        >
                          <MessageSquare size={13} />
                          Claim on WhatsApp
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      {/* 5. Hardware Guarantee & Philosophy */}
      <section className="py-16 bg-white border-y border-[#D4CEC3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center pb-12 border-b border-[#E6E1D8]">
            <span className="text-[10px] font-tech font-bold tracking-[0.22em] text-[#C86D3B] uppercase block mb-3">
              {STATIC_CONTENT.philosophyLabel}
            </span>
            <p className="text-xl sm:text-2xl md:text-3xl font-medium text-[#18181B] leading-snug text-balance font-display">
              &ldquo;{STATIC_CONTENT.philosophyQuote}&rdquo;
            </p>
          </div>

          <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {STATIC_CONTENT.whyCards.map((card, i) => (
              <div
                key={i}
                className="relative bg-[#F2EFE9] border border-[#D4CEC3] rounded-lg p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded bg-white border border-[#D4CEC3] text-[#C86D3B] flex items-center justify-center">
                    {iconMap[card.icon] || <Sparkles size={18} />}
                  </div>
                  <span className="text-xs font-tech font-bold text-[#C86D3B]">
                    SPEC-0{i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#18181B] font-display">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#52525B] leading-relaxed mt-1.5">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Customer Logs & Store Gallery */}
      <section className="py-16 bg-[#F2EFE9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="mb-10">
            <span className="text-[10px] font-tech font-bold tracking-[0.2em] text-[#C86D3B] uppercase">
              {STATIC_CONTENT.reviewsLabel}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#18181B] mt-1.5 tracking-tight font-display">
              {STATIC_CONTENT.reviewsHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STATIC_CONTENT.reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white border border-[#D4CEC3] rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-3.5">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-[#18181B] text-sm leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E6E1D8] mt-5 flex justify-between items-center">
                  <span className="text-xs font-tech font-bold text-[#18181B] uppercase tracking-wide">
                    {rev.author}
                  </span>
                  <span className="text-[10px] font-tech font-bold text-[#C86D3B] uppercase tracking-widest">
                    {rev.location}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {sortedGallery.length > 0 && (
            <div className="mt-16 pt-14 border-t border-[#D4CEC3]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
                <div>
                  <span className="text-[10px] font-tech font-bold tracking-[0.2em] text-[#C86D3B] uppercase">
                    {STATIC_CONTENT.galleryLabel}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#18181B] mt-1.5 tracking-tight font-display">
                    {STATIC_CONTENT.galleryHeading}
                  </h2>
                </div>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-tech font-bold text-[#C86D3B] hover:text-[#18181B] uppercase tracking-widest inline-flex items-center gap-1.5 transition-colors"
                >
                  Ask About Availability
                  <ArrowRight size={13} />
                </a>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
                {sortedGallery.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-[#D4CEC3] rounded-lg overflow-hidden group"
                  >
                    <div className="aspect-square overflow-hidden bg-[#E6E1D8]">
                      <img
                        src={item.imageUrl}
                        alt={item.category}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="px-4 py-3 border-t border-[#E6E1D8] flex items-center justify-between">
                      <span className="text-[10px] font-tech font-bold uppercase tracking-wider text-[#18181B]">
                        {item.category}
                      </span>
                      <ArrowUpRight size={12} className="text-[#C86D3B]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. Store Terminal & Live Map */}
      <section className="bg-white py-14 border-t border-[#D4CEC3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="relative pcb-bench-bg text-white rounded-lg p-7 sm:p-10 md:p-12 border-2 border-[#25352F] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <CornerPins dark />
            <div className="lg:col-span-5 flex flex-col items-start">
              <span className="text-[10px] font-tech font-bold tracking-[0.2em] text-[#E29A6E] uppercase mb-2.5">
                STORE TERMINAL // VISIT US
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3 font-display">
                Come Visit Maa Radio Today
              </h2>
              <p className="text-zinc-300 text-sm leading-relaxed mb-7">
                Experience the latest smartphones, smart TVs, home appliances, and accessories in person with live demos and expert guidance.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 w-full">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-tech font-bold uppercase tracking-wider rounded-md transition-colors"
                >
                  <MessageSquare size={15} /> Chat on WhatsApp
                </a>
                <a
                  href={`tel:${sc.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1A2521] hover:bg-[#25352F] border border-[#32463E] text-white text-xs font-tech font-bold uppercase tracking-wider rounded-md transition-colors"
                >
                  <Phone size={15} /> Call Store
                </a>
              </div>
              <div className="flex items-start gap-2.5 mt-6 text-xs font-tech text-zinc-300">
                <MapPin size={16} className="text-[#C86D3B] flex-shrink-0 mt-0.5" />
                <span>
                  {STATIC_CONTENT.address} · {sc.hours}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-md overflow-hidden border border-[#2A3B34] aspect-video relative">
              <iframe
                src={sc.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Maa Radio Store Location"
                className="w-full h-full min-h-[280px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Modal */}
      <ProductModal
        product={modalProduct}
        isOpen={Boolean(modalProduct)}
        onClose={() => setModalProduct(null)}
        whatsappNumber={sc.whatsapp}
        phoneNumber={sc.phone}
      />
    </div>
  );
}
