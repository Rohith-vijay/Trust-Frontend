/**
 * Default Impact Showcase Configuration
 * -----------------------------------------------------------------------------
 * Used until IMPACT_SHOWCASE_CONFIG / showcase cards are saved from the admin panel.
 * Only put facts here that the Trust can prove: real photos, real dates, real counts.
 * The numbers bar is NOT configured here; it shows the live impact counters
 * (see `fallbackImpactStats` for the values used if those cannot be loaded).
 */
const CLOUD = "https://res.cloudinary.com/ddanrt1pn/image/upload/w_1200,h_750,c_fill,g_auto,q_auto,f_auto";

/** Last known impact counters (25 December 2026), same shape as GET /impact-stats. */
export const fallbackImpactStats = [
  { id: "students", category: "Students", currentValue: 60 },
  { id: "water", category: "Liters of water", currentValue: 200000 },
  { id: "trees", category: "Trees", currentValue: 110 },
  { id: "patients", category: "Patients helped", currentValue: 100 },
  { id: "carriages", category: "Carriages", currentValue: 50 }
];

export const defaultShowcaseConfig = {
  hero: {
    enabled: true,
    eyebrow: "K.V.G. Shanmuka Sai Charitable Trust",
    titlePart1: "Impact",
    titlePart2: "Showcase",
    description: "Real photos of our work in and around Harischandrapuram, Andhra Pradesh, since the Trust began in October 2025.",
    scrollLabel: "Scroll to explore"
  },
  stats: {
    enabled: true,
    eyebrow: "Our work so far"
  },
  galleryTitle: {
    enabled: true,
    eyebrow: "Photo Gallery",
    title: "What we have done so far",
    description: "These are our own photos. Move your cursor over a photo to see the one beneath it."
  },
  cards: [
    {
      id: "education",
      enabled: true,
      baseImage: `${CLOUD}/v1786709544/WhatsApp_Image_2026-08-14_at_17.40.58_gvrthb.jpg`,
      revealImage: "https://res.cloudinary.com/ddanrt1pn/image/upload/c_limit,w_1200,q_auto,f_auto/v1786731080/trust_platform/ogsfqjseu1ghhqo2ezny.jpg",
      title: "Free tuition for village children",
      subtitle: "Education",
      description: "Since 31 October 2025 we have run a free tuition point in Harischandrapuram. Children get study help, learning material and guidance after school, at no cost to their families.",
      stat: "60",
      statLabel: "Students",
      tags: ["Education", "Harischandrapuram"],
      accentColor: "rgba(245, 158, 11, 0.18)"
    },
    {
      id: "water",
      enabled: true,
      baseImage: `${CLOUD}/v1778919972/WhatsApp_Image_2026-05-16_at_13.54.53_filbcs.jpg`,
      revealImage: `${CLOUD}/v1780245144/WhatsApp_Image_2026-05-31_at_21.32.28_1_aqy1wy.jpg`,
      title: "Clean drinking water, close to home",
      subtitle: "Drinking Water",
      description: "Many families used to travel about 2 km for drinking water. On 12 December 2025 we opened a water filtration plant in Harischandrapuram.",
      stat: "2,00,000",
      statLabel: "Litres of water",
      tags: ["Water", "Harischandrapuram"],
      accentColor: "rgba(56, 189, 248, 0.18)"
    },
    {
      id: "health",
      enabled: true,
      baseImage: `${CLOUD}/v1797948959/DSC04606_feymjl.jpg`,
      revealImage: `${CLOUD}/v1797949308/DSC04568_fumwmi.jpg`,
      title: "Free medical camp",
      subtitle: "Healthcare",
      description: "On 30 October 2026, specialists from Aditya MediCare Hospitals saw patients in Harischandrapuram. Consultations, heart scans, ECGs, health checks and medicines were all free.",
      stat: "100+",
      statLabel: "Patients helped",
      tags: ["Healthcare", "Medical Camp"],
      accentColor: "rgba(52, 211, 153, 0.18)"
    },
    {
      id: "trees",
      enabled: true,
      baseImage: `${CLOUD}/v1780307934/trust_platform/d96uvmfryonm7eghvoos.jpg`,
      revealImage: `${CLOUD}/v1780307953/trust_platform/dme4otmc42cbqn7exflo.jpg`,
      title: "Trees planted and looked after",
      subtitle: "Environment",
      description: "The Trust's first activity was a tree plantation drive across the village on 30 October 2025. We continue to water and care for the trees we planted.",
      stat: "110",
      statLabel: "Trees",
      tags: ["Environment", "Tree Plantation"],
      accentColor: "rgba(132, 204, 22, 0.18)"
    }
  ],
  footerCta: {
    enabled: true,
    subtitle: "Be part of this work",
    title: "Help us do more in our villages",
    description: "Your donation supports free tuition, clean drinking water, medical camps, food support and tree planting.",
    btnText: "Donate Now",
    btnLink: "/donation"
  }
};

export default defaultShowcaseConfig;
