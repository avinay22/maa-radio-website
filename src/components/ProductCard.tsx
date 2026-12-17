"use client";

import React, { useState } from "react";
import { MessageSquare, Eye, Sparkles, CheckCircle, AlertCircle, Package, ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/data/products";
import { STATIC_CONTENT } from "@/data/siteContent";

export function formatPrice(price?: string | number): string {
  if (price === undefined || price === null || price === "") return "";
  const str = String(price).trim();
  const numericOnly = str.replace(/[^\d.]/g, "");
  if (!numericOnly) return str;
  const num = parseFloat(numericOnly);
  if (isNaN(num)) return str;
  const formatted = num.toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  });
  return `₹${formatted}`;
}

export function getDiscountBadge(
  original?: string | number,
  discount?: string | number,
  explicitDiscount?: string
): string {
  if (explicitDiscount) {
    const raw = String(explicitDiscount).trim();
    const numMatch = raw.match(/(\d+(?:\.\d+)?)/);
    if (numMatch) {
      return `${Math.round(parseFloat(numMatch[1]))}% OFF`;
    }
    return raw;
  }
  if (!original || !discount) return "";
  const origNum = parseFloat(String(original).replace(/[^\d.]/g, ""));
  const discNum = parseFloat(String(discount).replace(/[^\d.]/g, ""));
  if (origNum > 0 && discNum > 0 && origNum > discNum) {
    const pct = Math.round(((origNum - discNum) / origNum) * 100);
    if (pct > 0) return `${pct}% OFF`;
  }
  return "";
}

export function calculateProductPricing(product: {
  originalPrice?: string | number;
  discountPrice?: string | number;
  discountPercentage?: string;
}) {
  const origStr = String(product.originalPrice || "").trim();
  const discStr = String(product.discountPrice || "").trim();
  const origNum = parseFloat(origStr.replace(/[^\d.]/g, ""));
  let discNum = discStr ? parseFloat(discStr.replace(/[^\d.]/g, "")) : 0;

  let effectiveDiscountPrice = discStr;

  if (!effectiveDiscountPrice && product.discountPercentage && origNum > 0) {
    const pctMatch = String(product.discountPercentage).match(/(\d+(?:\.\d+)?)/);
    if (pctMatch) {
      const pct = parseFloat(pctMatch[1]);
      if (pct > 0 && pct < 100) {
        discNum = Math.round(origNum * (1 - pct / 100));
        effectiveDiscountPrice = String(discNum);
      }
    }
  }

  const hasDiscount = Boolean(
    effectiveDiscountPrice &&
    effectiveDiscountPrice !== "" &&
    origNum > 0 &&
    discNum > 0 &&
    origNum > discNum
  );

  const mainPrice = hasDiscount
    ? formatPrice(effectiveDiscountPrice)
    : (formatPrice(origStr) || (discStr ? formatPrice(discStr) : ""));
  const oldPrice = hasDiscount ? formatPrice(origStr) : "";
  const discountBadge = hasDiscount
    ? getDiscountBadge(origStr, effectiveDiscountPrice, product.discountPercentage)
    : "";

  return {
    hasDiscount,
    mainPrice,
    oldPrice,
    discountBadge,
    effectiveDiscountPrice,
  };
}

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  whatsappNumber?: string;
  className?: string;
}

export default function ProductCard({
  product,
  onViewDetails,
  whatsappNumber = "917002733658",
  className = "",
}: ProductCardProps) {
  const images = Array.isArray(product.images) && product.images.length > 0
    ? product.images.filter(Boolean)
    : ((product as any).image ? [(product as any).image] : []);

  const [activeIdx, setActiveIdx] = useState(0);
  const currentImage = images[activeIdx] || images[0] || "";

  const whatsappMessage = encodeURIComponent(
    `Hi ${STATIC_CONTENT.ownerName}, I am interested in buying the ${product.brand} ${product.name} listed on your website. Is it currently in stock?`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const { mainPrice, oldPrice, discountBadge } = calculateProductPricing(product);

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (images.length > 1) {
      setActiveIdx((prev) => (prev + 1) % images.length);
    }
  };

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (images.length > 1) {
      setActiveIdx((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  return (
    <div
      onClick={() => onViewDetails(product)}
      className={`relative bg-white rounded-lg border transition-all duration-200 flex flex-col justify-between p-4 sm:p-5 group cursor-pointer hover:-translate-y-1 hover:shadow-lg ${
        product.featured
          ? "border-[#C86D3B]/60 ring-1 ring-[#C86D3B]/20"
          : "border-[#D4CEC3] hover:border-[#18181B]"
      } ${className}`}
    >
      <div>
        {/* Top Badges Row */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-3 min-h-[22px]">
          <div className="flex flex-wrap items-center gap-1.5">
            {product.featured && (
              <span className="text-[9px] bg-[#111916] text-amber-300 px-2 py-0.5 font-bold font-tech uppercase tracking-wider rounded flex items-center gap-1">
                <Sparkles size={9} /> FEATURED
              </span>
            )}
            {product.newArrival && (
              <span className="text-[9px] bg-[#F2EFE9] border border-[#D4CEC3] text-[#18181B] px-2 py-0.5 font-bold font-tech uppercase tracking-wider rounded">
                NEW
              </span>
            )}
            {product.bestSeller && (
              <span className="text-[9px] bg-[#C86D3B]/15 border border-[#C86D3B]/35 text-[#A85528] px-2 py-0.5 font-bold font-tech uppercase tracking-wider rounded">
                TOP
              </span>
            )}
          </div>

          <span
            className={`text-[9px] font-bold font-tech uppercase px-2 py-0.5 rounded border flex items-center gap-1 ${
              product.stockStatus === "In Stock" || product.stockStatus === "Limited Stock"
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : "bg-red-50 text-red-700 border-red-200"
            }`}
          >
            {product.stockStatus === "In Stock" ? (
              <CheckCircle size={9} />
            ) : (
              <AlertCircle size={9} />
            )}
            {product.stockStatus}
          </span>
        </div>

        {/* Product Image Stage */}
        <div className="aspect-[4/3] w-full bg-[#F2EFE9] border border-[#D4CEC3] rounded-md p-4 mb-4 flex items-center justify-center overflow-hidden relative group/img">
          {currentImage ? (
            <img
              src={currentImage}
              alt={`${product.name} - photo ${activeIdx + 1}`}
              className="max-h-[145px] w-auto object-contain transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="text-zinc-300 flex flex-col items-center gap-1">
              <Package size={38} />
            </div>
          )}

          {discountBadge && (
            <div className="absolute top-2 left-2 z-10 bg-[#D9381E] text-white text-[10px] font-bold font-tech px-2 py-0.5 rounded uppercase tracking-wider">
              {discountBadge}
            </div>
          )}

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevPhoto}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded bg-white/95 hover:bg-white text-[#18181B] shadow-sm border border-[#D4CEC3] flex items-center justify-center transition-all opacity-0 group-hover/img:opacity-100 cursor-pointer"
                title="Previous photo"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                onClick={handleNextPhoto}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded bg-white/95 hover:bg-white text-[#18181B] shadow-sm border border-[#D4CEC3] flex items-center justify-center transition-all opacity-0 group-hover/img:opacity-100 cursor-pointer"
                title="Next photo"
              >
                <ChevronRight size={14} />
              </button>

              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 bg-[#111916]/75 px-2.5 py-1 rounded">
                {images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIdx(i);
                    }}
                    className={`h-1.5 rounded-sm transition-all ${
                      activeIdx === i ? "bg-[#C86D3B] w-3" : "bg-white/50 hover:bg-white w-1.5"
                    }`}
                    title={`View photo ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Brand & Name */}
        <div className="mb-2">
          <span className="text-[10px] font-bold font-tech text-[#C86D3B] uppercase tracking-[0.14em] block">
            {product.brand}
          </span>
          <h3 className="text-base font-bold text-[#18181B] mt-0.5 group-hover:text-[#C86D3B] transition-colors line-clamp-1 font-display">
            {product.name}
          </h3>
        </div>

        {/* Price Hierarchy */}
        <div className="flex items-baseline flex-wrap gap-2 mb-2.5">
          {mainPrice ? (
            <span className="text-xl sm:text-2xl font-bold text-[#18181B] tracking-tight font-tech tabular-nums">
              {mainPrice}
            </span>
          ) : (
            <span className="text-sm font-semibold text-zinc-500">
              Price on request
            </span>
          )}

          {oldPrice && (
            <span className="text-xs sm:text-sm text-zinc-400 line-through font-medium font-tech tabular-nums">
              {oldPrice}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-xs text-[#52525B] leading-relaxed line-clamp-2 mb-3">
          {product.description}
        </p>

        {/* Specs */}
        {Array.isArray(product.specifications) && product.specifications.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {product.specifications.slice(0, 2).map((spec, i) => (
              <span
                key={i}
                className="text-[10px] font-tech text-[#52525B] bg-[#F2EFE9] border border-[#D4CEC3] px-2 py-0.5 rounded tracking-wide line-clamp-1 max-w-full"
              >
                {spec}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="pt-3 border-t border-[#E6E1D8] grid grid-cols-2 gap-2 mt-auto">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(product);
          }}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md border border-[#D4CEC3] hover:border-[#18181B] text-[#18181B] hover:bg-[#F2EFE9] text-[11px] font-bold font-tech uppercase tracking-wider transition-all cursor-pointer"
        >
          <Eye size={13} />
          Specs
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md bg-[#18181B] hover:bg-[#C86D3B] text-white text-[11px] font-bold font-tech uppercase tracking-wider transition-colors cursor-pointer"
        >
          <MessageSquare size={13} />
          Enquire
        </a>
      </div>
    </div>
  );
}
