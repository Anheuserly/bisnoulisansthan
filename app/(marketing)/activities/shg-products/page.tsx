import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ShgProductsGrid } from "@/components/products/ShgProductsGrid";
import { FaqSection } from "@/components/seo/FaqSection";
import { getCustomizerSettings } from "@/lib/customizer/get-customizer-settings";
import { buildMetadata, type FaqItem } from "@/lib/seo";

export const dynamic = "force-dynamic";

const SHG_FAQS: FaqItem[] = [
  {
    question: "How can we order samples or bulk quantities of BSGSS SHG products?",
    answer:
      "Click 'Request pricing & sample' on any product card to connect directly with our WhatsApp desk (+91 93505 07520) with the product photo and reference link pre-filled, or email bisnoulisansthan@gmail.com for institutional and festive gifting quotes.",
  },
  {
    question: "Do product proceeds directly benefit rural women artisans?",
    answer:
      "Yes. 100% of net community proceeds go directly to the women Self-Help Groups (SHGs) trained and supported by BSGSS across our active field clusters, building sustainable household income and financial independence.",
  },
  {
    question: "Does BSGSS supply customised conference kits and corporate CSR gifting?",
    answer:
      "Yes. Corporates and PSU partners regularly procure handcrafted jute/cotton conference bags, woollen shawls, stoles, and Madhubani home decor sets from BSGSS SHGs to meet ESG and social procurement goals.",
  },
  {
    question: "What is the typical dispatch timeline for ready stock vs. crafted-on-order items?",
    answer:
      "Ready-stock items are dispatched within 3–5 working days from our Delhi NCR / Noida coordination desk. Custom bulk orders for corporate events are crafted on order with timelines confirmed upfront.",
  },
];

export const metadata: Metadata = buildMetadata({
  title: "Women SHG Handcrafted Products | BSGSS",
  description:
    "Support rural women artisans. Explore handcrafted Khadi apparel, handloom textiles, and craft items produced by BSGSS village self-help groups (SHGs).",
  path: "/activities/shg-products",
});

export default async function ShgProductsPage() {
  const settings = await getCustomizerSettings();

  return (
    <>
      <PageHeader
        title="Women Self-Help Group (SHG) Products"
        lead="Handmade textiles, warm wear, and sustainable crafts created through women’s self-help groups supported by BSGSS."
        crumbs={[
          { name: "Activities", path: "/activities" },
          { name: "SHG products", path: "/activities/shg-products" },
        ]}
      />
      <div className="pt-8 pb-14 sm:pt-10 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
          <ShgProductsGrid config={settings.shgProducts} />

          {/* Documentary Workshop Story */}
          <section className="mt-14 sm:mt-18">
            <ScrollReveal direction="up" delay={40}>
              <div className="border-b border-line pb-3">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-700">Lived Agency</p>
                <h2 className="mt-1 font-display text-xl font-bold text-ink sm:text-2xl">
                  Behind the stitches: Women in training
                </h2>
              </div>
            </ScrollReveal>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <ScrollReveal direction="up" delay={60}>
                <div className="group overflow-hidden rounded-2xl border-2 border-white bg-white shadow-soft transition-all duration-300 hover:scale-[1.01] hover:shadow-xl">
                  <div className="relative aspect-[16/10] overflow-hidden bg-sand-100">
                    <img
                      src="/images/bsgss/gallery-training/185-tal1.jpeg"
                      alt="Village women learning sewing machine operations"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-106"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="font-display text-sm font-bold sm:text-base">Mastering Tailoring &amp; Cutting</p>
                      <p className="text-xs text-white/80">Intensive 3-month certified vocational course with modern sewing machines.</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={120}>
                <div className="group overflow-hidden rounded-2xl border-2 border-white bg-white shadow-soft transition-all duration-300 hover:scale-[1.01] hover:shadow-xl">
                  <div className="relative aspect-[16/10] overflow-hidden bg-sand-100">
                    <img
                      src="/images/bsgss/gallery-training/186-tal2.jpeg"
                      alt="Women self-help collective finishing textile garments"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-106"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="font-display text-sm font-bold sm:text-base">Cooperative SHG Production</p>
                      <p className="text-xs text-white/80">Graduates pool capital and resources to fulfill local school uniforms and market orders.</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* CSR Gifting Partnership CTA */}
          <ScrollReveal direction="up" delay={60}>
            <section className="mt-12 sm:mt-16 rounded-2xl border border-brand-200/80 bg-gradient-to-br from-sand-50 via-white to-brand-50/50 p-6 sm:p-8 shadow-2xs">
              <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                Partner with BSGSS for Corporate CSR Gifting
              </h2>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-ink-muted sm:text-sm">
                Companies seeking meaningful festive giftings, conference kits, and eco-totes can source directly from BSGSS Self-Help Groups, fulfilling ESG and CSR social procurement goals with audited transparency.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-2.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-brand-800 sm:text-sm"
                >
                  <span>Connect with Corporate Partnerships Desk</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/support"
                  className="inline-flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-5 py-2.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-50 sm:text-sm"
                >
                  <span>Support Artisan Training</span>
                </Link>
              </div>
            </section>
          </ScrollReveal>

          <FaqSection
            className="mt-14"
            heading="Ordering, bulk CSR gifting & artisan proceeds"
            items={SHG_FAQS}
          />
        </div>
      </div>
    </>
  );
}
