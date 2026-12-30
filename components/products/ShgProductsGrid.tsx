"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ProductInquiryButton } from "@/components/products/ProductInquiryButton";
import type { CustomizerShgProductsConfig } from "@/config/customizer";

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return `rgba(21, 128, 61, ${alpha})`;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function ShgProductsGrid({ config }: { config: CustomizerShgProductsConfig }) {
  const visibleProducts = (config.products || []).filter((p) => p.enabled !== false);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const isCentered = config.textAlign !== "left";
  const showFull = config.showFullDescription !== false;
  const glowOn = config.glowEnabled !== false && (config.glowIntensity ?? 70) > 0;
  const intensity = Math.max(0, Math.min(100, config.glowIntensity ?? 70)) / 100;
  const glowColor = config.glowColor || "#15803d";

  return (
    <section>
      <ScrollReveal direction="up" delay={40}>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-line pb-3">
          <div>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-700">
              {config.eyebrow || "Artisan Catalog"}
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-ink sm:text-2xl">
              {config.heading || "Made with care, connected to community dignity."}
            </h2>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-700">
            <ShoppingBag className="h-4 w-4" />
            <span>
              {visibleProducts.length} {config.badgeLabel || "Collections Available"}
            </span>
          </div>
        </div>
      </ScrollReveal>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
        {visibleProducts.map((product, idx) => {
          const isSelected = selectedSlug === product.slug;
          const isHovered = hoveredSlug === product.slug;
          const isHighlighted = isSelected || isHovered;
          const cardStyle =
            isHighlighted && glowOn
              ? {
                  borderColor: glowColor,
                  boxShadow: `0 0 ${Math.round(14 + intensity * 26)}px ${hexToRgba(
                    glowColor,
                    0.22 + intensity * 0.48
                  )}, 0 12px 28px -8px ${hexToRgba(glowColor, 0.18 + intensity * 0.32)}`,
                }
              : undefined;

          return (
            <ScrollReveal key={product.slug} staggerIndex={idx} direction="up">
              <article
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onMouseEnter={() => setHoveredSlug(product.slug)}
                onMouseLeave={() => setHoveredSlug((prev) => (prev === product.slug ? null : prev))}
                onClick={() =>
                  setSelectedSlug((prev) => (prev === product.slug ? null : product.slug))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedSlug((prev) => (prev === product.slug ? null : product.slug));
                  }
                }}
                style={cardStyle}
                className={`group flex h-full cursor-pointer flex-col rounded-2xl border bg-white p-4 transition-all duration-300 focus:outline-none ${
                  isHighlighted
                    ? "scale-[1.015] border-2"
                    : "border-line/70"
                }`}
              >
                <div className="relative aspect-square overflow-hidden rounded-xl border border-line/50 bg-sand-50/70 p-3 flex items-center justify-center">
                  <Link
                    href={`/activities/shg-products/${product.slug}`}
                    onClick={(e) => e.stopPropagation()}
                    className="flex h-full w-full items-center justify-center"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                      loading={idx < 10 ? "eager" : "lazy"}
                    />
                  </Link>
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="text-[0.625rem] font-bold uppercase tracking-wider text-ink-muted bg-white/95 px-2 py-0.5 rounded-sm shadow-2xs">
                      {product.tag}
                    </span>
                  </div>
                  {(isSelected || product.featured) && (
                    <div className="absolute top-2.5 right-2.5">
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-wider text-white shadow-sm"
                        style={{ backgroundColor: glowColor }}
                      >
                        <Sparkles className="h-2.5 w-2.5" />
                        {isSelected ? "Selected" : "Featured"}
                      </span>
                    </div>
                  )}
                </div>

                <div
                  className={`flex flex-1 flex-col pt-3.5 ${
                    isCentered ? "items-center text-center" : "items-start text-left"
                  }`}
                >
                  <Link
                    href={`/activities/shg-products/${product.slug}`}
                    onClick={(e) => e.stopPropagation()}
                    className={`font-display text-sm sm:text-base font-bold text-ink group-hover:text-brand-800 hover:underline ${
                      showFull ? "" : "line-clamp-1"
                    }`}
                  >
                    {product.name}
                  </Link>

                  <p
                    className={`mt-1.5 flex-1 text-xs leading-relaxed text-ink-muted ${
                      showFull ? "" : "line-clamp-2"
                    }`}
                  >
                    {product.description}
                  </p>

                  {product.leadTime && (
                    <p className="mt-2 text-[0.6875rem] font-medium text-brand-700/90">
                      {product.leadTime}
                    </p>
                  )}

                  <div
                    className={`mt-3 w-full pt-2.5 border-t border-line/60 flex ${
                      isCentered ? "justify-center" : "justify-start"
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ProductInquiryButton
                      productName={product.name}
                      productTag={product.tag}
                      productImage={product.image}
                      productSlug={product.slug}
                    />
                  </div>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
