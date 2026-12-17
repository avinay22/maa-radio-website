"use client";

import React, { useState } from "react";
import { MessageSquare, Eye, Sparkles, CheckCircle, AlertCircle, Package, ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/data/products";
import { STATIC_CONTENT } from "@/data/siteContent";

/**
 * Formats any price input into Indian Currency format (e.g. ₹16,499)
 */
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

/**
 * Extracts or computes the discount badge text (e.g. "20% OFF")
 */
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

/**
 * Calculates effective pricing and discount status for any product
 */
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
      className={`relative bg-white rounded-2xl border transition-all duration-300 flex flex-col justify-between p-5 group cursor-pointer hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#141210]/8 ${
        product.featured
          ? "border-[#9A7B4F]/60 ring-1 ring-[#9A7B4F]/20"
          : "border-[#E5E0D8] hover:border-[#7A2E2E]/45"
      } ${className}`}
    >
      <div>
        {/* Top Badges Row */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-3 min-h-[22px]">
          <div className="flex flex-wrap items-center gap-1.5">
            {product.featured && (
              <span className="text-[9px] bg-[#141210] text-[#F7F5F0] px-2.5 py-0.5 font-bold uppercase tracking-wider rounded-full flex items-center gap-1">
                <Sparkles size={9} className="text-amber-300" /> Featured
              </span>
            )}
            {product.newArrival && (
              <span className="text-[9px] bg-[#F7F5F0] border border-[#E5E0D8] text-[#141210] px-2.5 py-0.5 font-bold uppercase tracking-wider rounded-full">
                New
              </span>
            )}
            {product.bestSeller && (
              <span className="text-[9px] bg-[#7A2E2E]/10 border border-[#7A2E2E]/25 text-[#7A2E2E] px-2.5 py-0.5 font-bold uppercase tracking-wider rounded-full">
                Best Seller
              </span>
            )}
          </div>

          <span
            className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border flex items-center gap-1 ${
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

        {/* Product Image Stage with Interactive Multi-photo Browsing */}
        <div className="aspect-[4/3] w-full bg-[#F7F5F0] border border-[#E5E0D8]/80 rounded-xl p-4 mb-4 flex items-center justify-center overflow-hidden relative group/img">
          {currentImage ? (
            <img
              src={currentImage}
              alt={`${product.name} - photo ${activeIdx + 1}`}
              className="max-h-[145px] w-auto object-contain transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="text-[#C9C2B6] flex flex-col items-center gap-1">
              <Package size={38} />
            </div>
          )}

          {discountBadge && (
            <div className="absolute top-2.5 left-2.5 z-10 bg-[#7A2E2E] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-md uppercase tracking-wider font-display">
              {discountBadge}
            </div>
          )}

          {/* Navigation Arrows for Multiple Photos */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevPhoto}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white/95 hover:bg-white text-[#141210] shadow-sm border border-[#E5E0D8] flex items-center justify-center transition-all opacity-0 group-hover/img:opacity-100 cursor-pointer"
                title="Previous photo"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                onClick={handleNextPhoto}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white/95 hover:bg-white text-[#141210] shadow-sm border border-[#E5E0D8] flex items-center justify-center transition-all opacity-0 group-hover/img:opacity-100 cursor-pointer"
                title="Next photo"
              >
                <ChevronRight size={14} />
              </button>

              {/* Dot Indicators */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 bg-[#141210]/65 backdrop-blur-xs px-2.5 py-1 rounded-full">
                {images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIdx(i);
                    }}
                    className={`h-1.5 rounded-full transition-all ${
                      activeIdx === i ? "bg-white w-3" : "bg-white/50 hover:bg-white w-1.5"
                    }`}
                    title={`View photo ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Brand & Name */}
        <div className="mb-2.5">
          <span className="text-[10px] font-bold text-[#9A7B4F] uppercase tracking-[0.14em] block">
            {product.brand}
          </span>
          <h3 className="text-base font-bold text-[#141210] mt-0.5 group-hover:text-[#7A2E2E] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </div>

        {/* Price Hierarchy Section */}
        <div className="flex items-baseline flex-wrap gap-2 mb-3">
          {mainPrice ? (
            <span className="text-xl sm:text-2xl font-bold text-[#141210] tracking-tight font-display tabular-nums">
              {mainPrice}
            </span>
          ) : (
            <span className="text-sm font-semibold text-[#635E57]">
              Price on request
            </span>
          )}

          {oldPrice && (
            <span className="text-xs sm:text-sm text-[#A8A095] line-through font-medium font-display tabular-nums">
              {oldPrice}
            </span>
          )}
        </div>

        {/* Description snippet */}
        <p className="text-xs text-[#635E57] leading-relaxed line-clamp-2 mb-3">
          {product.description}
        </p>

        {/* Specifications preview badges */}
        {Array.isArray(product.specifications) && product.specifications.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {product.specifications.slice(0, 2).map((spec, i) => (
              <span
                key={i}
                className="text-[10px] text-[#635E57] bg-[#F7F5F0] border border-[#E5E0D8] px-2.5 py-0.5 rounded-md tracking-wide line-clamp-1 max-w-full font-medium"
              >
                {spec}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Action Buttons Row */}
      <div className="pt-3 border-t border-[#EFECE6] grid grid-cols-2 gap-2 mt-auto">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(product);
          }}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#E5E0D8] hover:border-[#141210] text-[#141210] hover:bg-[#F7F5F0] text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
        >
          <Eye size={13} />
          Details
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#141210] hover:bg-[#7A2E2E] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
        >
          <MessageSquare size={13} />
          Enquire
        </a>
      </div>
    </div>
  );
}
