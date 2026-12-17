"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ShieldCheck, HeartHandshake,
  Sparkles, Phone, MessageSquare, MapPin,
  Gift, CreditCard, Wrench, Star, Tag,
  Clock, CheckCircle, AlertCircle, Package, Zap, ArrowUpRight
} from "lucide-react";
import { SiteContent, DEFAULT_SITE_CONTENT, STATIC_CONTENT } from "@/data/siteContent";
import { Product } from "@/data/products";
import { fetchSiteContent, fetchProducts } from "@/lib/apiClient";
import ProductCard, { calculateProductPricing } from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";

const OFFER_COLOURS: Record<string, { bg: string; text: string; border: string }> = {
  "Festival Offers":           { bg: "bg-amber-50",   text: "text-amber-900",   border: "border-amber-200" },
  "Wedding Package Discounts": { bg: "bg-rose-50",    text: "text-rose-900",    border: "border-rose-200" },
  "Combo Offers":              { bg: "bg-stone-100",  text: "text-stone-800",   border: "border-stone-300" },
  "Free Gifts":                { bg: "bg-emerald-50", text: "text-emerald-900", border: "border-emerald-200" },
  "Cashback Offers":           { bg: "bg-amber-50",   text: "text-amber-900",   border: "border-amber-200" },
  "EMI Available":             { bg: "bg-teal-50",    text: "text-teal-900",    border: "border-teal-200" },
  "Limited Time Deals":        { bg: "bg-red-50",     text: "text-red-900",     border: "border-red-200" },
};

export default function HomePage() {
  const [sc, setSc] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [products, setProducts] = useState<Product[]>([]);
  const [homeTab, setHomeTab] = useState<"featured" | "new">("featured");
  const [heroIndex, setHeroIndex] = useState(0);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchSiteContent().then(setSc);
    fetchProducts().then(setProducts);
  }, []);

  const whatsappLink = `https://wa.me/${sc.whatsapp}`;

  const iconMap: Record<string, React.ReactNode> = {
    shield:        <ShieldCheck size={20} />,
    handshake:     <HeartHandshake size={20} />,
    message:       <MessageSquare size={20} />,
    gift:          <Gift size={20} />,
    "credit-card": <CreditCard size={20} />,
    wrench:        <Wrench size={20} />,
    star:          <Star size={20} />,
  };

  const featuredProducts = products.filter((p) => p.featured);
  const newArrivals = [...products].sort((a, b) =>
    String(b.id || "").localeCompare(String(a.id || ""))
  );

  // Interactive Hero Showcase: cycle through up to 4 featured products (or fallback to latest products)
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

  return (
    <div className="overflow-hidden bg-[#F7F5F0] text-[#141210]">

      {/* 1. Flagship Showroom Hero */}
      <section className="relative pt-32 md:pt-36 pb-16 md:pb-24 showroom-grid-pattern border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          {/* Hero Left — Editorial Copy & Quick Category Links */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-white border border-[#E5E0D8] rounded-full text-[#635E57] text-[11px] font-bold tracking-[0.14em] uppercase mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              <span>{STATIC_CONTENT.heroBadge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#141210] leading-[1.08] mb-5 text-balance font-display"
            >
              {STATIC_CONTENT.heroHeading}{" "}
              <span className="font-editorial italic font-normal text-[#7A2E2E] tracking-normal">
                {STATIC_CONTENT.heroHeadingAccent}.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="text-[#635E57] text-base md:text-[17px] leading-relaxed mb-7 max-w-lg text-pretty"
            >
              {STATIC_CONTENT.heroBody}
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-8"
            >
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#7A2E2E] hover:bg-[#5D2020] text-white text-xs font-bold tracking-widest uppercase rounded-xl transition-colors"
              >
                {STATIC_CONTENT.heroCTAPrimary}
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white hover:bg-[#EFECE6] border border-[#E5E0D8] text-[#141210] text-xs font-bold tracking-widest uppercase rounded-xl transition-colors"
              >
                {STATIC_CONTENT.heroCTASecondary}
              </Link>
            </motion.div>

            {/* Quick Category Jump Pills */}
            {sortedCategories.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.26 }}
                className="flex flex-wrap items-center gap-2 pt-5 border-t border-[#E5E0D8] w-full"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7B4F] mr-1">
                  Quick Browse:
                </span>
                {sortedCategories.slice(0, 4).map((cat) => {
                  const href =
                    cat.name === "Accessories"
                      ? "/accessories"
                      : `/products?category=${encodeURIComponent(cat.name)}`;
                  return (
                    <Link
                      key={cat.id}
                      href={href}
                      className="text-xs font-semibold text-[#141210] bg-white hover:bg-[#141210] hover:text-white border border-[#E5E0D8] px-3 py-1.5 rounded-lg transition-colors"
                    >
                      {cat.name}
                    </Link>
                  );
                })}
              </motion.div>
            )}
          </div>

          {/* Hero Right — Interactive Showroom Product Pedestal */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[500px] bg-white border border-[#E5E0D8] rounded-2xl p-6 md:p-8 shadow-xl shadow-[#141210]/6">
              {heroProduct ? (
                <>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={heroProduct.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                    >
                      {/* Top Header */}
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <div>
                          <span className="text-[10px] font-bold tracking-[0.18em] text-[#9A7B4F] uppercase block">
                            {STATIC_CONTENT.heroFeaturedLabel}
                          </span>
                          <h2 className="text-xl sm:text-2xl font-extrabold text-[#141210] mt-1 leading-tight font-display">
                            {heroProduct.name}
                          </h2>
                          <span className="text-xs font-bold text-[#7A2E2E] uppercase tracking-wider">
                            {heroProduct.brand}
                          </span>
                        </div>

                        <span
                          className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border flex items-center gap-1 shrink-0 ${
                            heroProduct.stockStatus === "In Stock" ||
                            heroProduct.stockStatus === "Limited Stock"
                              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                              : "bg-red-50 text-red-700 border-red-200"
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

                      {/* Studio Stage */}
                      <div
                        onClick={() => setModalProduct(heroProduct)}
                        className="relative aspect-[4/3] bg-[#F7F5F0] border border-[#E5E0D8] rounded-xl flex items-center justify-center p-6 mb-5 overflow-hidden group cursor-pointer"
                      >
                        {heroProduct.images && heroProduct.images[0] ? (
                          <img
                            src={heroProduct.images[0]}
                            alt={heroProduct.name}
                            className="max-h-[215px] w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="text-[#C9C2B6] flex flex-col items-center gap-2">
                            <Package size={52} />
                          </div>
                        )}
                        <span className="absolute bottom-3 right-3 text-[10px] font-bold uppercase tracking-wider bg-white/90 border border-[#E5E0D8] text-[#141210] px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                          Quick View
                        </span>
                      </div>

                      {/* Specs & Price */}
                      {(() => {
                        const { mainPrice, oldPrice, discountBadge } =
                          calculateProductPricing(heroProduct);
                        return (
                          <>
                            {heroProduct.specifications &&
                              heroProduct.specifications.length > 0 && (
                                <div className="flex flex-wrap gap-1.5 mb-5">
                                  {heroProduct.specifications.slice(0, 3).map((spec, i) => (
                                    <span
                                      key={i}
                                      className="text-[11px] text-[#635E57] bg-[#F7F5F0] border border-[#E5E0D8] px-2.5 py-1 rounded-md font-medium"
                                    >
                                      {spec}
                                    </span>
                                  ))}
                                </div>
                              )}

                            <div className="pt-4 border-t border-[#EFECE6] flex flex-wrap items-center justify-between gap-4">
                              <div>
                                <span className="text-[10px] font-bold uppercase text-[#9A7B4F] tracking-wider block">
                                  Store Price
                                </span>
                                <div className="flex items-baseline gap-2 mt-0.5">
                                  {mainPrice ? (
                                    <span className="text-2xl font-bold text-[#141210] tracking-tight font-display tabular-nums">
                                      {mainPrice}
                                    </span>
                                  ) : (
                                    <span className="text-sm font-semibold text-[#635E57]">
                                      Price on request
                                    </span>
                                  )}
                                  {oldPrice && (
                                    <span className="text-xs text-[#A8A095] line-through font-display tabular-nums">
                                      {oldPrice}
                                    </span>
                                  )}
                                  {discountBadge && (
                                    <span className="bg-[#7A2E2E] text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase font-display">
                                      {discountBadge}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => setModalProduct(heroProduct)}
                                  className="px-4 py-2.5 rounded-xl border border-[#E5E0D8] hover:border-[#141210] text-[#141210] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                                >
                                  Details
                                </button>
                                <a
                                  href={heroEnquireLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#141210] hover:bg-[#7A2E2E] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
                                >
                                  <MessageSquare size={13} />
                                  Enquire
                                </a>
                              </div>
                            </div>
                          </>
                        );
                      })()}
                    </motion.div>
                  </AnimatePresence>

                  {/* Interactive Switcher Thumbnails */}
                  {heroPool.length > 1 && (
                    <div className="mt-5 pt-4 border-t border-[#EFECE6] flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#635E57]">
                        Switch Showcase
                      </span>
                      <div className="flex items-center gap-2">
                        {heroPool.map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setHeroIndex(idx)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold font-display transition-all cursor-pointer border ${
                              safeHeroIndex === idx
                                ? "bg-[#141210] text-white border-[#141210]"
                                : "bg-[#F7F5F0] text-[#635E57] border-[#E5E0D8] hover:border-[#141210]"
                            }`}
                            title={item.name}
                          >
                            0{idx + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
                  <div className="w-16 h-16 bg-[#F7F5F0] border border-[#E5E0D8] rounded-2xl flex items-center justify-center text-[#A8A095]">
                    <Package size={28} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#141210]">Today&apos;s Pick</p>
                    <p className="text-xs text-[#635E57] mt-1">
                      Feature a product from the Admin Panel to showcase it here.
                    </p>
                  </div>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#7A2E2E] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
                  >
                    <MessageSquare size={12} />
                    Chat With Us
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Integrated Store Trust Strip */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-14">
          <div className="grid grid-cols-1 sm:grid-cols-3 bg-white border border-[#E5E0D8] rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-[#E5E0D8]">
            <div className="px-6 py-4 flex items-center gap-3.5">
              <ShieldCheck size={20} className="text-[#7A2E2E] shrink-0" />
              <div>
                <p className="text-xs font-bold text-[#141210] uppercase tracking-wider">100% Genuine Brands</p>
                <p className="text-[11px] text-[#635E57]">Official manufacturer warranty</p>
              </div>
            </div>
            <div className="px-6 py-4 flex items-center gap-3.5">
              <Zap size={20} className="text-[#9A7B4F] shrink-0" />
              <div>
                <p className="text-xs font-bold text-[#141210] uppercase tracking-wider">In-Store Live Demo</p>
                <p className="text-[11px] text-[#635E57]">Test devices hands-on before buying</p>
              </div>
            </div>
            <div className="px-6 py-4 flex items-center gap-3.5">
              <CreditCard size={20} className="text-emerald-700 shrink-0" />
              <div>
                <p className="text-xs font-bold text-[#141210] uppercase tracking-wider">Easy 0% EMI Options</p>
                <p className="text-[11px] text-[#635E57]">Flexible plans available in-store</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand Partners Ticker */}
      <section className="py-10 bg-white border-b border-[#E5E0D8] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-4 flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-[0.2em] text-[#9A7B4F] uppercase">
            {STATIC_CONTENT.brandsLabel}
          </span>
          <span className="text-[10px] font-medium text-[#635E57] uppercase tracking-wider hidden sm:block">
            Authorized Retail Partner
          </span>
        </div>
        <div className="marquee-mask overflow-hidden">
          <div className="flex w-[200%] gap-14 md:gap-28 animate-marquee items-center whitespace-nowrap">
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
                  className="text-xl md:text-2xl font-bold tracking-wider text-[#A8A095] hover:text-[#7A2E2E] transition-colors cursor-default uppercase font-display"
                >
                  {brand}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Bento Category Grid */}
      <section className="py-20 md:py-24 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#9A7B4F] uppercase">
                CURATED DEPARTMENTS
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#141210] mt-2 tracking-tight font-display">
                Shop by <span className="font-editorial italic font-normal text-[#7A2E2E]">Category</span>
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#141210] hover:text-[#7A2E2E] uppercase tracking-widest group"
            >
              View Full Catalog
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {sortedCategories.length === 0 ? (
            <div className="border border-dashed border-[#C9C2B6] bg-white rounded-2xl py-20 text-center">
              <p className="text-sm text-[#635E57]">
                Categories will appear here once added from the Admin Panel.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {sortedCategories.map((cat, idx) => {
                const gridSpan =
                  idx === 0 ? "md:col-span-7" : idx === 1 ? "md:col-span-5" : "md:col-span-4";
                const catLink =
                  cat.name === "Accessories"
                    ? "/accessories"
                    : `/products?category=${encodeURIComponent(cat.name)}`;
                return (
                  <motion.div
                    key={cat.id}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25 }}
                    className={`${gridSpan} bg-white border border-[#E5E0D8] hover:border-[#7A2E2E]/50 rounded-2xl min-h-[320px] p-7 md:p-9 flex flex-col justify-between group relative overflow-hidden transition-all hover:shadow-xl hover:shadow-[#141210]/6`}
                  >
                    <div className="z-10 flex items-start justify-between">
                      <div>
                        <span className="text-[11px] font-display text-[#9A7B4F] font-bold tracking-wider">
                          {String(idx + 1).padStart(2, "0")} / DEPARTMENT
                        </span>
                        <h3 className="text-2xl font-extrabold text-[#141210] mt-1 font-display group-hover:text-[#7A2E2E] transition-colors">
                          {cat.name}
                        </h3>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-[#F7F5F0] border border-[#E5E0D8] group-hover:bg-[#7A2E2E] group-hover:border-[#7A2E2E] group-hover:text-white flex items-center justify-center transition-colors text-[#141210]">
                        <ArrowUpRight size={16} />
                      </div>
                    </div>

                    <div className="relative self-center w-full max-w-[230px] aspect-[4/3] flex items-center justify-center z-10 mt-6">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-auto h-[170px] object-contain group-hover:scale-106 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <Link href={catLink} className="absolute inset-0 z-20" aria-label={`Browse ${cat.name}`} />
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. Featured & New Arrivals Showcase */}
      <section className="py-20 md:py-24 bg-white border-y border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#9A7B4F] uppercase">
                FRESH ON THE SHELF
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#141210] mt-2 tracking-tight font-display">
                Featured &amp; <span className="font-editorial italic font-normal text-[#7A2E2E]">New Arrivals</span>
              </h2>
            </div>

            {/* Segmented Switcher */}
            <div className="inline-flex bg-[#F7F5F0] p-1 rounded-xl border border-[#E5E0D8] self-start md:self-auto">
              <button
                onClick={() => setHomeTab("featured")}
                className={`px-5 py-2 text-xs font-bold tracking-wider uppercase rounded-lg transition-all cursor-pointer ${
                  homeTab === "featured"
                    ? "bg-[#141210] text-white"
                    : "text-[#635E57] hover:text-[#141210]"
                }`}
              >
                Featured
              </button>
              <button
                onClick={() => setHomeTab("new")}
                className={`px-5 py-2 text-xs font-bold tracking-wider uppercase rounded-lg transition-all cursor-pointer ${
                  homeTab === "new"
                    ? "bg-[#141210] text-white"
                    : "text-[#635E57] hover:text-[#141210]"
                }`}
              >
                New Arrivals
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(homeTab === "featured" ? featuredProducts : newArrivals)
              .slice(0, 4)
              .map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={setModalProduct}
                  whatsappNumber={sc.whatsapp}
                />
              ))}
          </div>

          {(homeTab === "featured" ? featuredProducts : newArrivals).length === 0 && (
            <div className="text-center py-16 bg-[#F7F5F0] border border-[#E5E0D8] rounded-2xl">
              <Package size={36} className="mx-auto text-[#A8A095] mb-3" />
              <p className="text-[#635E57] text-sm font-medium">
                No products in this section yet. Add products from the Admin Panel.
              </p>
            </div>
          )}

          <div className="mt-10 flex justify-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[#141210] text-[#141210] hover:bg-[#141210] hover:text-white text-xs font-bold uppercase tracking-widest transition-colors"
            >
              Explore All Products
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Active Offers & Spin-to-Win Engagement Band */}
      <section className="py-20 md:py-24 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Interactive Spin & Win Invite Banner */}
          <div className="bg-[#141210] text-white rounded-2xl p-8 md:p-12 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#2A2622]">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] text-amber-300 uppercase mb-3">
                <Gift size={13} /> IN-STORE &amp; ONLINE REWARDS
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight font-display leading-tight">
                Try Your Luck at the{" "}
                <span className="font-editorial italic font-normal text-amber-300">
                  Maa Radio Spin &amp; Win
                </span>
              </h2>
              <p className="text-[#A8A095] text-sm md:text-base mt-3 max-w-2xl leading-relaxed">
                Got a spin code from our Gogamukh store? Spin the wheel for instant accessories, cashback vouchers, and exclusive festival surprises.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/spin"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-amber-400 hover:bg-amber-300 text-[#141210] text-xs font-extrabold uppercase tracking-widest rounded-xl transition-colors w-full sm:w-auto"
              >
                <Sparkles size={15} />
                Play Spin &amp; Win
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Dynamic Store Offers */}
          {activeOffers.length > 0 && (
            <>
              <div className="mb-10">
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#9A7B4F] uppercase">
                  LIMITED TIME PROMOTIONS
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#141210] mt-2 tracking-tight font-display">
                  Current Store <span className="font-editorial italic font-normal text-[#7A2E2E]">Offers</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {activeOffers.map((offer) => {
                  const colours = OFFER_COLOURS[offer.type] ?? {
                    bg: "bg-stone-100",
                    text: "text-stone-800",
                    border: "border-stone-300",
                  };
                  return (
                    <div
                      key={offer.id}
                      className="bg-white border border-[#E5E0D8] rounded-2xl flex flex-col overflow-hidden hover:border-[#7A2E2E]/45 hover:shadow-lg transition-all group"
                    >
                      {offer.image && (
                        <div className="w-full border-b border-[#EFECE6] bg-[#F7F5F0] p-6 flex items-center justify-center h-[170px] overflow-hidden">
                          <img
                            src={offer.image}
                            alt={offer.title}
                            className="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}
                      <div className="p-6 flex flex-col gap-3 flex-1">
                        <span
                          className={`self-start px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md border ${colours.bg} ${colours.text} ${colours.border}`}
                        >
                          <Tag size={10} className="inline mr-1" />
                          {offer.type}
                        </span>
                        <h3 className="text-lg font-bold text-[#141210] leading-snug font-display">
                          {offer.title}
                        </h3>
                        <p className="text-sm text-[#635E57] leading-relaxed flex-1">
                          {offer.description}
                        </p>
                        {offer.terms && (
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#9A7B4F] border-t border-[#EFECE6] pt-3">
                            T&amp;C: {offer.terms}
                          </p>
                        )}
                        {(offer.startDate || offer.endDate) && (
                          <p className="text-[11px] text-[#635E57] font-medium flex items-center gap-1.5">
                            <Clock size={12} className="text-[#9A7B4F]" />
                            {offer.startDate ? `From ${offer.startDate}` : ""}
                            {offer.startDate && offer.endDate ? " – " : ""}
                            {offer.endDate ? `Until ${offer.endDate}` : ""}
                          </p>
                        )}
                        <a
                          href={whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 flex items-center justify-center gap-2 px-5 py-3 bg-[#141210] hover:bg-[#7A2E2E] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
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

      {/* 6. Editorial Philosophy & Store Promise */}
      <section className="py-20 md:py-24 bg-white border-y border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Editorial Pull-Quote */}
          <div className="max-w-4xl mx-auto text-center pb-16 border-b border-[#E5E0D8]">
            <span className="text-[10px] font-bold tracking-[0.22em] text-[#9A7B4F] uppercase block mb-4">
              {STATIC_CONTENT.philosophyLabel}
            </span>
            <blockquote className="text-2xl sm:text-3xl md:text-4xl font-editorial italic text-[#141210] leading-snug text-balance">
              &ldquo;{STATIC_CONTENT.philosophyQuote}&rdquo;
            </blockquote>
          </div>

          {/* 3-Pillar Architectural Spec Row */}
          <div className="pt-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#9A7B4F] uppercase">
                  {STATIC_CONTENT.whyLabel}
                </span>
                <h2 className="text-3xl font-extrabold text-[#141210] mt-2 tracking-tight font-display">
                  {STATIC_CONTENT.whyHeading}
                </h2>
              </div>
              <p className="text-[#635E57] text-sm max-w-md leading-relaxed">
                {STATIC_CONTENT.whyDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border border-[#E5E0D8] rounded-2xl divide-y md:divide-y-0 md:divide-x divide-[#E5E0D8] bg-[#F7F5F0]/50">
              {STATIC_CONTENT.whyCards.map((card, i) => (
                <div key={i} className="p-8 flex flex-col justify-between gap-5">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-white border border-[#E5E0D8] text-[#7A2E2E] flex items-center justify-center">
                      {iconMap[card.icon] || <Sparkles size={20} />}
                    </div>
                    <span className="text-xs font-display font-bold text-[#9A7B4F]">
                      0{i + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#141210] font-display">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#635E57] leading-relaxed mt-2">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Customer Voices & Store Lookbook Gallery */}
      <section className="py-20 md:py-24 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Reviews */}
          <div className="mb-12">
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#9A7B4F] uppercase">
              {STATIC_CONTENT.reviewsLabel}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#141210] mt-2 tracking-tight font-display">
              {STATIC_CONTENT.reviewsHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STATIC_CONTENT.reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white border border-[#E5E0D8] rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-[#141210] text-sm leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-5 border-t border-[#EFECE6] mt-6 flex justify-between items-center">
                  <span className="text-xs font-bold text-[#141210] uppercase tracking-wide">
                    {rev.author}
                  </span>
                  <span className="text-[10px] font-bold text-[#9A7B4F] uppercase tracking-widest">
                    {rev.location}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Shop Gallery */}
          {sortedGallery.length > 0 && (
            <div className="mt-20 pt-16 border-t border-[#E5E0D8]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
                <div>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#9A7B4F] uppercase">
                    {STATIC_CONTENT.galleryLabel}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-[#141210] mt-2 tracking-tight font-display">
                    {STATIC_CONTENT.galleryHeading}
                  </h2>
                </div>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#7A2E2E] hover:text-[#141210] uppercase tracking-widest inline-flex items-center gap-1.5 transition-colors"
                >
                  Ask About Availability
                  <ArrowRight size={13} />
                </a>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {sortedGallery.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden group"
                  >
                    <div className="aspect-square overflow-hidden bg-[#EFECE6]">
                      <img
                        src={item.imageUrl}
                        alt={item.category}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="px-4 py-3 border-t border-[#EFECE6] flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#141210]">
                        {item.category}
                      </span>
                      <ArrowUpRight size={12} className="text-[#9A7B4F]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. Flagship Store Locator */}
      <section className="bg-white py-16 border-t border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="bg-[#141210] text-white rounded-2xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col items-start">
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase mb-3">
                VISIT US IN STORE
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4 font-display">
                Come Visit{" "}
                <span className="font-editorial italic font-normal text-amber-300">
                  Maa Radio
                </span>{" "}
                Today
              </h2>
              <p className="text-[#A8A095] text-sm leading-relaxed mb-8">
                Explore the latest smartphones, accessories, and audio gear in person. Live product demos and honest guidance await you.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 w-full">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
                >
                  <MessageSquare size={15} /> Chat on WhatsApp
                </a>
                <a
                  href={`tel:${sc.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
                >
                  <Phone size={15} /> Call Store
                </a>
              </div>
              <div className="flex items-start gap-2.5 mt-7 text-xs text-[#D6C7B2]">
                <MapPin size={16} className="text-[#9A7B4F] flex-shrink-0 mt-0.5" />
                <span>
                  {STATIC_CONTENT.address} · {sc.hours}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl overflow-hidden border border-white/15 aspect-video relative">
              <iframe
                src={sc.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Maa Radio Store Location"
                className="w-full h-full min-h-[290px]"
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
