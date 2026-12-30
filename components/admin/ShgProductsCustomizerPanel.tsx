"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Plus,
  RotateCcw,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
} from "lucide-react";
import {
  DEFAULT_CUSTOMIZER_SETTINGS,
  type CustomizerShgProductsConfig,
  type ShgProductCardConfig,
} from "@/config/customizer";
import { slugifyProduct } from "@/config/shg-products";

const GLOW_PRESETS = [
  { label: "Forest Green", color: "#15803d" },
  { label: "Emerald", color: "#059669" },
  { label: "Warm Gold", color: "#d97706" },
  { label: "Saffron", color: "#ea580c" },
  { label: "Royal Blue", color: "#2563eb" },
];

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return `rgba(21, 128, 61, ${alpha})`;
  return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
}

export function ShgProductsCustomizerPanel({
  value,
  onChange,
}: {
  value: CustomizerShgProductsConfig;
  onChange: (next: CustomizerShgProductsConfig) => void;
}) {
  const [search, setSearch] = useState("");
  const [previewSelected, setPreviewSelected] = useState(true);
  const [previewHovered, setPreviewHovered] = useState(false);

  const config = value || DEFAULT_CUSTOMIZER_SETTINGS.shgProducts;
  const products = config.products || [];
  const intensity = Math.max(0, Math.min(100, config.glowIntensity ?? 70));
  const glowColor = config.glowColor || "#15803d";

  const updateProduct = (idx: number, patch: Partial<ShgProductCardConfig>) => {
    const currentItem = products[idx];
    if (!currentItem) return;
    const next = [...products];
    next[idx] = { ...currentItem, ...patch };
    onChange({ ...config, products: next });
  };

  const moveProduct = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= products.length) return;
    const next = [...products];
    const [item] = next.splice(idx, 1);
    if (!item) return;
    next.splice(target, 0, item);
    onChange({ ...config, products: next });
  };

  const deleteProduct = (idx: number) => {
    const next = products.filter((_, i) => i !== idx);
    onChange({ ...config, products: next });
  };

  const addProduct = () => {
    const newName = `New SHG Craft ${products.length + 1}`;
    const newItem: ShgProductCardConfig = {
      slug: `${slugifyProduct(newName)}-${Date.now().toString().slice(-4)}`,
      name: newName,
      tag: "Handcrafted",
      description: "Handcrafted by women Self-Help Group artisans supported by BSGSS.",
      image: "/images/bsgss/shg-products/Shawl_01.jpg",
      leadTime: "Crafted on Order & Ready Stock",
      enabled: true,
      featured: false,
    };
    onChange({ ...config, products: [newItem, ...products] });
  };

  const filteredIndices = products
    .map((p, idx) => ({ p, idx }))
    .filter(({ p }) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });

  const sampleProduct = products[2] || products[0] || DEFAULT_CUSTOMIZER_SETTINGS.shgProducts.products[0];
  const previewActive = previewSelected || previewHovered;
  const previewGlowStyle =
    previewActive && config.glowEnabled
      ? {
          borderColor: glowColor,
          boxShadow: `0 0 ${Math.round(14 + (intensity / 100) * 26)}px ${hexToRgba(
            glowColor,
            0.22 + (intensity / 100) * 0.48
          )}, 0 12px 28px -8px ${hexToRgba(glowColor, 0.18 + (intensity / 100) * 0.32)}`,
        }
      : undefined;

  return (
    <div className="space-y-6">
      {/* Glow, Alignment & Header Controls */}
      <div className="rounded-2xl border border-line bg-white p-6 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-line pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-700 text-white">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <h3 className="font-display text-lg font-bold text-ink">
                SHG Products Page, Selection Glow &amp; Catalog Manager
              </h3>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-ink-muted">
              Control card selection glow intensity &amp; color, text alignment, full-text visibility, and every listed SHG product.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChange({ ...DEFAULT_CUSTOMIZER_SETTINGS.shgProducts })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:bg-sand-50 transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Defaults
          </button>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-3">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex items-center justify-between rounded-xl border border-line bg-sand-50/50 px-4 py-3">
                <div>
                  <p className="text-xs font-bold text-ink">Selection Glow Effect</p>
                  <p className="text-[11px] text-ink-muted">Highlight card when user selects it</p>
                </div>
                <input
                  type="checkbox"
                  checked={config.glowEnabled !== false}
                  onChange={(e) => onChange({ ...config, glowEnabled: e.target.checked })}
                  className="h-4 w-4 accent-brand-700"
                />
              </label>

              <label className="flex items-center justify-between rounded-xl border border-line bg-sand-50/50 px-4 py-3">
                <div>
                  <p className="text-xs font-bold text-ink">Show Full Text (No Truncation)</p>
                  <p className="text-[11px] text-ink-muted">Never hide description behind &quot;...&quot;</p>
                </div>
                <input
                  type="checkbox"
                  checked={config.showFullDescription !== false}
                  onChange={(e) => onChange({ ...config, showFullDescription: e.target.checked })}
                  className="h-4 w-4 accent-brand-700"
                />
              </label>
            </div>

            <div className="rounded-xl border border-line bg-sand-50/40 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-ink">Glow Intensity</span>
                <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-bold text-brand-800">
                  {intensity}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={intensity}
                onChange={(e) => onChange({ ...config, glowIntensity: Number(e.target.value) })}
                className="w-full accent-brand-700"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-ink-muted">Glow Color:</span>
                  <input
                    type="color"
                    value={glowColor}
                    onChange={(e) => onChange({ ...config, glowColor: e.target.value })}
                    className="h-7 w-9 cursor-pointer rounded border border-line bg-white p-0.5"
                  />
                  <span className="font-mono text-xs text-ink-muted">{glowColor}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {GLOW_PRESETS.map((preset) => (
                    <button
                      key={preset.color}
                      type="button"
                      title={preset.label}
                      onClick={() => onChange({ ...config, glowColor: preset.color })}
                      className={`h-6 w-6 rounded-full border-2 transition ${
                        glowColor.toLowerCase() === preset.color ? "border-ink scale-110" : "border-white shadow-xs"
                      }`}
                      style={{ backgroundColor: preset.color }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-ink mb-1.5">Card Text Alignment</label>
                <div className="grid grid-cols-2 gap-2">
                  {(["center", "left"] as const).map((align) => (
                    <button
                      key={align}
                      type="button"
                      onClick={() => onChange({ ...config, textAlign: align })}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold capitalize transition ${
                        (config.textAlign || "center") === align
                          ? "border-brand-700 bg-brand-50 text-brand-900"
                          : "border-line bg-white text-ink-muted hover:bg-sand-50"
                      }`}
                    >
                      {align === "center" ? "Centered (Default)" : "Left Aligned"}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-ink mb-1.5">Collection Counter Label</label>
                <input
                  type="text"
                  value={config.badgeLabel || ""}
                  onChange={(e) => onChange({ ...config, badgeLabel: e.target.value })}
                  className="w-full rounded-lg border border-line px-3 py-2 text-xs text-ink"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-ink mb-1.5">Section Eyebrow</label>
                <input
                  type="text"
                  value={config.eyebrow || ""}
                  onChange={(e) => onChange({ ...config, eyebrow: e.target.value })}
                  className="w-full rounded-lg border border-line px-3 py-2 text-xs text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-ink mb-1.5">Section Heading</label>
                <input
                  type="text"
                  value={config.heading || ""}
                  onChange={(e) => onChange({ ...config, heading: e.target.value })}
                  className="w-full rounded-lg border border-line px-3 py-2 text-xs text-ink"
                />
              </div>
            </div>
          </div>

          {/* Live Interactive Preview Card */}
          <div className="lg:col-span-2 flex flex-col items-center justify-center rounded-2xl border border-dashed border-brand-300 bg-sand-50/60 p-5">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-brand-700">
              Live Card Preview (Click to toggle glow)
            </p>
            {sampleProduct && (
              <div
                role="button"
                tabIndex={0}
                onMouseEnter={() => setPreviewHovered(true)}
                onMouseLeave={() => setPreviewHovered(false)}
                onClick={() => setPreviewSelected((v) => !v)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setPreviewSelected((v) => !v);
                  }
                }}
                style={previewGlowStyle}
                className={`w-full max-w-[260px] cursor-pointer rounded-2xl border bg-white p-4 transition-all duration-300 ${
                  previewActive ? "border-2 scale-[1.01]" : "border-line"
                }`}
              >
                <div className="relative aspect-square overflow-hidden rounded-xl border border-line/50 bg-sand-50/70 p-3 flex items-center justify-center">
                  <img src={sampleProduct.image} alt={sampleProduct.name} className="h-full w-full object-contain" />
                  <span className="absolute top-2 left-2 rounded-sm bg-white/95 px-2 py-0.5 text-[10px] font-bold uppercase text-ink-muted">
                    {sampleProduct.tag}
                  </span>
                  {previewSelected && (
                    <span
                      className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase text-white"
                      style={{ backgroundColor: glowColor }}
                    >
                      <Sparkles className="h-2.5 w-2.5" />
                      Selected
                    </span>
                  )}
                </div>
                <div
                  className={`mt-3 flex flex-col ${
                    (config.textAlign || "center") === "center" ? "items-center text-center" : "items-start text-left"
                  }`}
                >
                  <p className={`font-display text-sm font-bold text-ink ${config.showFullDescription === false ? "line-clamp-1" : ""}`}>
                    {sampleProduct.name}
                  </p>
                  <p className={`mt-1 text-xs text-ink-muted ${config.showFullDescription === false ? "line-clamp-2" : ""}`}>
                    {sampleProduct.description}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Catalog List Manager */}
      <div className="rounded-2xl border border-line bg-white p-6 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-line pb-4">
          <div>
            <h4 className="font-display text-base font-bold text-ink">
              Listed SHG Products ({products.filter((p) => p.enabled !== false).length} visible / {products.length} total)
            </h4>
            <p className="text-xs text-ink-muted">
              Add new products, hide/show items, reorder cards, mark featured, or edit titles, descriptions, tags, and photos.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="rounded-lg border border-line pl-8 pr-3 py-1.5 text-xs text-ink"
              />
            </div>
            <button
              type="button"
              onClick={addProduct}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-800 transition"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Product
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {filteredIndices.map(({ p, idx }) => (
            <div
              key={p.slug + idx}
              className={`rounded-xl border p-4 transition ${
                p.enabled !== false ? "border-line bg-white" : "border-dashed border-line/70 bg-sand-50/50 opacity-75"
              }`}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-20 w-20 shrink-0 rounded-lg border border-line bg-sand-50 object-contain p-1"
                />
                <div className="grid flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className="block text-[11px] font-bold text-ink-muted mb-1">Product Name</label>
                    <input
                      type="text"
                      value={p.name}
                      onChange={(e) => updateProduct(idx, { name: e.target.value })}
                      className="w-full rounded-lg border border-line px-2.5 py-1.5 text-xs font-semibold text-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-ink-muted mb-1">Category / Tag Badge</label>
                    <input
                      type="text"
                      value={p.tag}
                      onChange={(e) => updateProduct(idx, { tag: e.target.value })}
                      className="w-full rounded-lg border border-line px-2.5 py-1.5 text-xs text-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-ink-muted mb-1">Lead Time / Availability</label>
                    <input
                      type="text"
                      value={p.leadTime}
                      onChange={(e) => updateProduct(idx, { leadTime: e.target.value })}
                      className="w-full rounded-lg border border-line px-2.5 py-1.5 text-xs text-ink"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-ink-muted mb-1">Full Description</label>
                    <textarea
                      rows={2}
                      value={p.description}
                      onChange={(e) => updateProduct(idx, { description: e.target.value })}
                      className="w-full rounded-lg border border-line px-2.5 py-1.5 text-xs text-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-ink-muted mb-1">Image Path / URL</label>
                    <input
                      type="text"
                      value={p.image}
                      onChange={(e) => updateProduct(idx, { image: e.target.value })}
                      className="w-full rounded-lg border border-line px-2.5 py-1.5 text-xs font-mono text-ink"
                    />
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-1.5 md:flex-col md:items-end">
                  <button
                    type="button"
                    onClick={() => updateProduct(idx, { enabled: p.enabled === false })}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      p.enabled !== false
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-line bg-white text-ink-muted"
                    }`}
                  >
                    {p.enabled !== false ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    {p.enabled !== false ? "Listed" : "Hidden"}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateProduct(idx, { featured: !p.featured })}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      p.featured
                        ? "border-amber-200 bg-amber-50 text-amber-800"
                        : "border-line bg-white text-ink-muted"
                    }`}
                  >
                    <Star className="h-3.5 w-3.5" />
                    {p.featured ? "Featured" : "Feature"}
                  </button>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveProduct(idx, -1)}
                      disabled={idx === 0}
                      className="rounded border border-line p-1 text-ink-muted hover:bg-sand-50 disabled:opacity-40"
                      title="Move up"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveProduct(idx, 1)}
                      disabled={idx === products.length - 1}
                      className="rounded border border-line p-1 text-ink-muted hover:bg-sand-50 disabled:opacity-40"
                      title="Move down"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProduct(idx)}
                      className="rounded border border-rose-200 p-1 text-rose-600 hover:bg-rose-50"
                      title="Delete product"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
