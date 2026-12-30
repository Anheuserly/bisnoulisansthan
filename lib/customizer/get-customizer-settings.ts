import { db } from "@/lib/db";
import { DEFAULT_CUSTOMIZER_SETTINGS, type CustomizerSettings } from "@/config/customizer";

export async function getCustomizerSettings(): Promise<CustomizerSettings> {
  if (!process.env.DATABASE_URL) {
    return DEFAULT_CUSTOMIZER_SETTINGS;
  }

  try {
    const { rows } = await db.query<{ value: Partial<CustomizerSettings> }>(
      "SELECT value FROM site_settings WHERE setting_key = 'site_customizer' LIMIT 1"
    );

    if (rows[0]?.value && typeof rows[0].value === "object") {
      const val = rows[0].value;
      return {
        sections: Array.isArray(val.sections) && val.sections.length > 0
          ? val.sections
          : DEFAULT_CUSTOMIZER_SETTINGS.sections,
        audio: {
          ...DEFAULT_CUSTOMIZER_SETTINGS.audio,
          ...(val.audio || {}),
        },
        typing: {
          ...DEFAULT_CUSTOMIZER_SETTINGS.typing,
          ...(val.typing || {}),
        },
        images: {
          ...DEFAULT_CUSTOMIZER_SETTINGS.images,
          ...(val.images || {}),
        },
        footprint: {
          ...DEFAULT_CUSTOMIZER_SETTINGS.footprint,
          ...(val.footprint || {}),
        },
        texts: {
          ...DEFAULT_CUSTOMIZER_SETTINGS.texts,
          ...(val.texts || {}),
          hero: {
            ...DEFAULT_CUSTOMIZER_SETTINGS.texts.hero,
            ...(val.texts?.hero || {}),
          },
          about: {
            ...DEFAULT_CUSTOMIZER_SETTINGS.texts.about,
            ...(val.texts?.about || {}),
            highlights: val.texts?.about?.highlights && Array.isArray(val.texts.about.highlights) && val.texts.about.highlights.length > 0
              ? val.texts.about.highlights
              : DEFAULT_CUSTOMIZER_SETTINGS.texts.about.highlights,
          },
          programmes: {
            ...DEFAULT_CUSTOMIZER_SETTINGS.texts.programmes,
            ...(val.texts?.programmes || {}),
          },
          government: {
            ...DEFAULT_CUSTOMIZER_SETTINGS.texts.government,
            ...(val.texts?.government || {}),
          },
          partners: {
            ...DEFAULT_CUSTOMIZER_SETTINGS.texts.partners,
            ...(val.texts?.partners || {}),
            stats: val.texts?.partners?.stats && Array.isArray(val.texts.partners.stats) && val.texts.partners.stats.length > 0
              ? val.texts.partners.stats
              : DEFAULT_CUSTOMIZER_SETTINGS.texts.partners.stats,
          },
          support: {
            ...DEFAULT_CUSTOMIZER_SETTINGS.texts.support,
            ...(val.texts?.support || {}),
          },
        },
        impactMetrics: Array.isArray(val.impactMetrics) && val.impactMetrics.length > 0
          ? val.impactMetrics
          : DEFAULT_CUSTOMIZER_SETTINGS.impactMetrics,
        layout: {
          ...DEFAULT_CUSTOMIZER_SETTINGS.layout,
          ...(val.layout || {}),
        },
        offices: {
          registeredOffice: {
            ...DEFAULT_CUSTOMIZER_SETTINGS.offices.registeredOffice,
            ...(val.offices?.registeredOffice || {}),
            mapsUrl: (val.offices?.registeredOffice?.mapsUrl && !val.offices.registeredOffice.mapsUrl.includes("Dadri") && !val.offices.registeredOffice.mapsUrl.includes("Tilapta"))
              ? val.offices.registeredOffice.mapsUrl
              : DEFAULT_CUSTOMIZER_SETTINGS.offices.registeredOffice.mapsUrl,
          },
          adminOffice: {
            ...DEFAULT_CUSTOMIZER_SETTINGS.offices.adminOffice,
            ...(val.offices?.adminOffice || {}),
            mapsUrl: (val.offices?.adminOffice?.mapsUrl && !val.offices.adminOffice.mapsUrl.includes("Dadri") && !val.offices.adminOffice.mapsUrl.includes("Tilapta") && !val.offices.adminOffice.mapsUrl.includes("Bisnouli+Village"))
              ? val.offices.adminOffice.mapsUrl
              : DEFAULT_CUSTOMIZER_SETTINGS.offices.adminOffice.mapsUrl,
          },
        },
        contactActions: {
          ...DEFAULT_CUSTOMIZER_SETTINGS.contactActions,
          ...(val.contactActions || {}),
        },
        popup: {
          ...DEFAULT_CUSTOMIZER_SETTINGS.popup,
          ...(val.popup || {}),
        },
        storyPresentation: val.storyPresentation === "photographic"
          ? "photographic"
          : "editorial",
        storyMilestones: Array.isArray(val.storyMilestones) && val.storyMilestones.length === 4 && !val.storyMilestones.some(m => m.id === "community" || m.id === "today" || m.title?.includes("village-rooted"))
          ? val.storyMilestones
          : DEFAULT_CUSTOMIZER_SETTINGS.storyMilestones,
        socialLinks: {
          ...DEFAULT_CUSTOMIZER_SETTINGS.socialLinks,
          ...(val.socialLinks || {}),
        },
        videos: Array.isArray(val.videos) && val.videos.length > 0
          ? val.videos
          : DEFAULT_CUSTOMIZER_SETTINGS.videos,
        certificate: {
          ...DEFAULT_CUSTOMIZER_SETTINGS.certificate,
          ...(val.certificate || {}),
        },
        voices: Array.isArray(val.voices)
          ? val.voices
          : DEFAULT_CUSTOMIZER_SETTINGS.voices,
        shgProducts: {
          ...DEFAULT_CUSTOMIZER_SETTINGS.shgProducts,
          ...(val.shgProducts || {}),
          products: Array.isArray(val.shgProducts?.products) && val.shgProducts.products.length > 0
            ? val.shgProducts.products
            : DEFAULT_CUSTOMIZER_SETTINGS.shgProducts.products,
        },
      };
    }
  } catch (err) {
    console.warn("Could not load customizer settings from DB, using defaults:", err);
  }

  return DEFAULT_CUSTOMIZER_SETTINGS;
}
