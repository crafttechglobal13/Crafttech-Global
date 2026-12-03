export type PortfolioCategory =
  | "All"
  | "Web & E-Commerce"
  | "Shopify"
  | "SEO & Marketing"
  | "Branding"
  | "Custom Software";

export interface PortfolioMetric {
  label: string;
  value: string;
}

export interface TechPortfolioProject {
  id: string;
  title: string;
  client: string;
  industry: string;
  category: Exclude<PortfolioCategory, "All">;
  serviceParam: string;
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  techStack: string[];
  metrics: PortfolioMetric[];
  deliverables: string[];
  accentBg: string;
  accentBadge: string;
  previewDomain: string;
  previewHeadline: string;
  year: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Web & E-Commerce",
  "Shopify",
  "SEO & Marketing",
  "Branding",
  "Custom Software",
];

export const TECH_PORTFOLIO_DATA: TechPortfolioProject[] = [
  {
    id: "heritage-loom-commerce",
    title: "Luxury Artisan Multi-Currency Storefront",
    client: "Aurelia Loom & Carpets",
    industry: "Luxury Home Decor • UK & India",
    category: "Web & E-Commerce",
    serviceParam: "Website Development",
    tagline: "Sub-second Next.js storefront with live INR/USD/GBP/EUR pricing",
    summary:
      "Engineered a high-speed custom e-commerce storefront showcasing hand-knotted rugs and bespoke brass art for international interior designers.",
    challenge:
      "Their legacy platform took over 6 seconds to load high-resolution lookbooks and lacked multi-currency checkout for international buyers.",
    solution:
      "Built a static-first Next.js architecture backed by Cloudflare edge caching, dynamic currency switching, and a custom room-dimension filter.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare", "Stripe"],
    metrics: [
      { label: "Page Load Speed", value: "0.8s" },
      { label: "Conversion Lift", value: "+142%" },
      { label: "Lighthouse Score", value: "99/100" },
    ],
    deliverables: [
      "Custom storefront UI/UX & responsive build",
      "Multi-currency cart & international checkout",
      "Trade & bulk quotation workflow",
    ],
    accentBg: "from-[#7A0D2E] via-[#5C0822] to-[#0D2D5B]",
    accentBadge: "Web Platform",
    previewDomain: "aurelialoom.com",
    previewHeadline: "Heirloom Textiles • Global Store",
    year: "2026",
  },
  {
    id: "verve-shopify-plus",
    title: "Custom Shopify Plus Theme & Wholesale Portal",
    client: "Verve Botanica Atelier",
    industry: "D2C Wellness & Lifestyle • UAE",
    category: "Shopify",
    serviceParam: "Shopify Development",
    tagline: "Bespoke Shopify Liquid theme with bundled gifting & B2B tiers",
    summary:
      "Designed and launched a custom-coded Shopify store featuring an interactive gift-box builder, fast slide-out cart drawer, and automated regional shipping rules.",
    challenge:
      "Off-the-shelf Shopify themes slowed down checkout due to bloated third-party apps and could not support tiered B2B wholesale pricing.",
    solution:
      "Replaced 9 heavy apps with clean native Shopify Liquid sections, custom cart drawer upsells, and an integrated B2B wholesale portal.",
    techStack: ["Shopify Plus", "Liquid", "JavaScript", "Storefront API", "Klaviyo"],
    metrics: [
      { label: "Checkout Speed", value: "+68%" },
      { label: "Average Order Value", value: "+37%" },
      { label: "Apps Removed", value: "9" },
    ],
    deliverables: [
      "Custom Liquid theme architecture",
      "Interactive bundle & gift configurator",
      "Automated ERP & fulfillment sync",
    ],
    accentBg: "from-[#0D2D5B] via-[#133B73] to-[#1A1A1A]",
    accentBadge: "Shopify Build",
    previewDomain: "shop.vervebotanica.ae",
    previewHeadline: "Bespoke Bundles • Slide Cart",
    year: "2026",
  },
  {
    id: "global-exporter-erp",
    title: "Artisan Inventory & Export Order Portal",
    client: "Kesar Craft Exports Pvt. Ltd.",
    industry: "Handicraft Manufacturing & Export",
    category: "Custom Software",
    serviceParam: "Custom Software Development",
    tagline: "Centralized ERP dashboard tracking workshop stock to customs dispatch",
    summary:
      "Built a custom full-stack operations portal connecting artisan workshops, quality inspection logs, barcoded warehouse inventory, and buyer shipment tracking.",
    challenge:
      "Manual spreadsheets across 4 workshops caused stock mismatches, delayed shipping invoices, and zero visibility for international trade clients.",
    solution:
      "Delivered a role-based web dashboard with real-time stock alerts, automated packing list PDFs, and REST API webhooks for courier updates.",
    techStack: ["React", "Node.js", "PostgreSQL", "Prisma", "REST API"],
    metrics: [
      { label: "Dispatch Time", value: "-55%" },
      { label: "Inventory Accuracy", value: "99.4%" },
      { label: "Hours Saved / Wk", value: "28 hrs" },
    ],
    deliverables: [
      "Admin & workshop operator portals",
      "Automated invoice & packing slip engine",
      "Courier tracking API integration",
    ],
    accentBg: "from-[#1A1A1A] via-[#2D2427] to-[#7A0D2E]",
    accentBadge: "Enterprise SaaS",
    previewDomain: "erp.kesarexports.in",
    previewHeadline: "Live Inventory • Dispatch Queue",
    year: "2026",
  },
  {
    id: "heritage-seo-domination",
    title: "International Organic SEO & Google Ads Funnel",
    client: "Rajputana Stone & Brass Studio",
    industry: "Architectural Decor • US & EU",
    category: "SEO & Marketing",
    serviceParam: "SEO Services",
    tagline: "First-page organic rankings for 45+ high-intent commercial keywords",
    summary:
      "Executed a full technical SEO overhaul, rich product schema rollout, and targeted Google Search + Meta retargeting campaigns for luxury architectural buyers.",
    challenge:
      "Zero organic visibility outside India and high cost-per-click on poorly structured ad campaigns with weak landing pages.",
    solution:
      "Rebuilt site information architecture, added JSON-LD structured data, optimized Core Web Vitals, and launched segmented Google Shopping & Meta lookalike funnels.",
    techStack: ["Technical SEO", "Schema.org", "Google Ads", "Meta Ads", "GA4"],
    metrics: [
      { label: "Organic Traffic", value: "+310%" },
      { label: "Blended ROAS", value: "4.6x" },
      { label: "Top-3 Keywords", value: "48" },
    ],
    deliverables: [
      "Full technical SEO & Core Web Vitals fix",
      "High-intent keyword & content roadmap",
      "Google & Meta conversion tracking setup",
    ],
    accentBg: "from-[#0D2D5B] via-[#261B47] to-[#7A0D2E]",
    accentBadge: "SEO & Growth",
    previewDomain: "analytics • organic growth",
    previewHeadline: "4.6x ROAS • +310% Traffic",
    year: "2025",
  },
  {
    id: "royal-maison-rebrand",
    title: "Luxury Maison Identity & Packaging System",
    client: "Zari & Rosewood Collective",
    industry: "Bespoke Home & Gifting",
    category: "Branding",
    serviceParam: "Branding & Graphic Design",
    tagline: "Complete visual identity, monogram crest, and digital lookbook kit",
    summary:
      "Crafted an unmistakable heritage-meets-modern brand book featuring custom vector crests, refined serif typography pairings, rigid box packaging, and social templates.",
    challenge:
      "Inconsistent product photography and fragmented visuals made a premium handcrafted collection look generic on social channels.",
    solution:
      "Established a cohesive royal gold and deep maroon visual system across web banners, embossed packaging dies, and modular Instagram carousel templates.",
    techStack: ["Brand Identity", "Figma", "Vector Systems", "Print Packaging", "UI Kit"],
    metrics: [
      { label: "Social Engagement", value: "+220%" },
      { label: "Brand Recall Lift", value: "3.1x" },
      { label: "Design Assets", value: "85+" },
    ],
    deliverables: [
      "Primary crest, wordmark & usage guidelines",
      "Luxury packaging & hangtag print files",
      "Social media & ad creative template kit",
    ],
    accentBg: "from-[#5A0922] via-[#7A0D2E] to-[#9E731D]",
    accentBadge: "Brand Identity",
    previewDomain: "brandbook • zari & rosewood",
    previewHeadline: "Crest System • Packaging Suite",
    year: "2025",
  },
  {
    id: "trade-lead-automation",
    title: "B2B Trade Concierge & Lead Routing Portal",
    client: "IndoGlobal Trade Associates",
    industry: "B2B Sourcing & Hospitality Supply",
    category: "Custom Software",
    serviceParam: "Digital Marketing",
    tagline: "Automated inquiry scoring, instant WhatsApp routing & CRM sync",
    summary:
      "Engineered a frictionless B2B consultation funnel with instant email/WhatsApp dispatch, anti-spam protection, and automated CRM lead qualification.",
    challenge:
      "Hospitality procurement inquiries were getting lost in shared inboxes with 48-hour response delays, losing high-value hotel contracts.",
    solution:
      "Implemented rate-limited validated intake forms, instant account-manager notifications, and category-based service routing.",
    techStack: ["TypeScript", "Firebase Auth", "WhatsApp API", "Cloudflare", "Webhooks"],
    metrics: [
      { label: "Response Speed", value: "< 15 min" },
      { label: "Qualified Leads", value: "+95%" },
      { label: "Spam Blocked", value: "99.8%" },
    ],
    deliverables: [
      "Validated consultation intake engine",
      "Instant WhatsApp & email lead routing",
      "Analytics & conversion attribution setup",
    ],
    accentBg: "from-[#0D2D5B] via-[#0B3D4E] to-[#1A1A1A]",
    accentBadge: "Automation",
    previewDomain: "concierge • lead pipeline",
    previewHeadline: "<15m Response • CRM Synced",
    year: "2026",
  },
];

