import React from "react";
import {
  Globe,
  TrendingUp,
  ShoppingBag,
  Palette,
  Code2,
  Smartphone,
  ShoppingCart,
  Bot,
  Headphones,
} from "lucide-react";

export interface TechService {
  id: string;
  title: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  features: string[];
  serviceParam: string;
  tags: string[];
  deliverables: string[];
  timeline: string;
}

export const TECH_SERVICES_DATA: TechService[] = [
  {
    id: "web-dev",
    title: "Website Development",
    shortDesc:
      "High-performance, modern digital storefronts and web portals engineered for speed, conversion, and effortless user journeys.",
    icon: Globe,
    features: [
      "Business websites",
      "E-commerce websites",
      "Custom web applications",
      "Responsive website design",
    ],
    serviceParam: "Website Development",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Fast Loading"],
    deliverables: [
      "Custom UI/UX & Responsive Layout",
      "Clean, SEO-Optimized Codebase",
      "Cross-Browser & Device QA Testing",
      "Content Management & Hosting Setup",
    ],
    timeline: "2 – 4 Weeks",
  },
  {
    id: "shopify-dev",
    title: "Shopify Development & Shopify App Development",
    shortDesc:
      "Bespoke Shopify store builds, custom Liquid themes, and scalable private or public Shopify app integrations.",
    icon: ShoppingBag,
    features: [
      "Shopify store development",
      "Custom Shopify theme development",
      "Shopify app development",
      "Storefront & checkout customization",
    ],
    serviceParam: "Shopify Development",
    tags: ["Shopify Plus", "Liquid", "Shopify Apps", "Storefront API"],
    deliverables: [
      "Bespoke Shopify Theme Architecture",
      "Custom Shopify App & Webhook Integration",
      "Payment & Shipping Gateway Setup",
      "Third-Party ERP Synchronization",
    ],
    timeline: "2 – 5 Weeks",
  },
  {
    id: "custom-software",
    title: "Custom Software Development",
    shortDesc:
      "Tailor-made software architectures, enterprise management dashboards, and robust API workflows that scale your operations.",
    icon: Code2,
    features: [
      "Business management systems",
      "Enterprise portals & ERPs",
      "REST & GraphQL API integrations",
      "Cloud-native architecture",
    ],
    serviceParam: "Custom Software Development",
    tags: ["Full-Stack", "REST & GraphQL APIs", "PostgreSQL", "Cloud"],
    deliverables: [
      "Architecture Blueprint & Scope Spec",
      "Custom Admin / Operator Portals",
      "Secure REST / GraphQL API Layer",
      "Automated Webhooks & Reporting",
    ],
    timeline: "4 – 8 Weeks",
  },
  {
    id: "web-mobile-apps",
    title: "Web & Mobile App Development",
    shortDesc:
      "Cross-platform iOS, Android, and progressive web applications built for reliability, speed, and seamless user engagement.",
    icon: Smartphone,
    features: [
      "iOS & Android mobile apps",
      "Progressive web applications",
      "Real-time sync & push notifications",
      "App Store & Play Store deployment",
    ],
    serviceParam: "Web & Mobile App Development",
    tags: ["React Native", "Next.js", "iOS & Android", "PWA"],
    deliverables: [
      "Interactive Prototypes & App Architecture",
      "Cross-Platform Mobile & Web Builds",
      "API & Authentication Integration",
      "Store Submission & Release Support",
    ],
    timeline: "4 – 10 Weeks",
  },
  {
    id: "ecommerce-dev",
    title: "E-commerce Development",
    shortDesc:
      "Conversion-focused online storefronts with multi-currency checkout, inventory management, and global shipping workflows.",
    icon: ShoppingCart,
    features: [
      "Custom e-commerce platforms",
      "Multi-currency & global shipping",
      "Payment gateway integration",
      "Inventory & order management",
    ],
    serviceParam: "E-commerce Development",
    tags: ["Headless Commerce", "Stripe & Razorpay", "Cart & Checkout", "B2B/B2C"],
    deliverables: [
      "High-Converting Product & Checkout Flows",
      "Secure Payment & Tax Configuration",
      "Order & Inventory Management Dashboard",
      "Performance & Core Web Vitals Optimization",
    ],
    timeline: "3 – 6 Weeks",
  },
  {
    id: "branding-design",
    title: "UI/UX & Graphic Design",
    shortDesc:
      "Distinctive visual identities, intuitive product interfaces, and high-impact design systems that command brand authority.",
    icon: Palette,
    features: [
      "UI/UX product & web design",
      "Logo & brand identity",
      "Design systems & prototypes",
      "Marketing & social creatives",
    ],
    serviceParam: "UI/UX & Graphic Design",
    tags: ["Figma", "Design Systems", "Brand Book", "Prototyping"],
    deliverables: [
      "Wireframes & Interactive UI/UX Prototypes",
      "Primary Logo, Marks & Brand Guidelines",
      "Component Library & Typography System",
      "Marketing & Social Media Asset Kit",
    ],
    timeline: "1 – 3 Weeks",
  },
  {
    id: "ai-automation",
    title: "AI & Business Automation",
    shortDesc:
      "Intelligent AI workflows, custom chatbots, and process automation that eliminate repetitive manual tasks and boost productivity.",
    icon: Bot,
    features: [
      "AI assistants & customer support bots",
      "Workflow & CRM automation",
      "Data extraction & reporting",
      "Custom LLM integrations",
    ],
    serviceParam: "AI & Business Automation",
    tags: ["AI Agents", "LLM APIs", "Workflow Automation", "Python & Node.js"],
    deliverables: [
      "Automation Opportunity Audit",
      "Custom AI Assistant or Workflow Pipeline",
      "CRM / Email / ERP Integration",
      "Monitoring & Guardrail Configuration",
    ],
    timeline: "2 – 5 Weeks",
  },
  {
    id: "seo",
    title: "SEO & Digital Marketing",
    shortDesc:
      "Data-driven search visibility, technical SEO, and targeted performance campaigns that turn high-intent traffic into customers.",
    icon: TrendingUp,
    features: [
      "Technical & on-page SEO",
      "Google & Meta Ads campaigns",
      "Keyword & competitor strategy",
      "Lead generation & analytics",
    ],
    serviceParam: "SEO & Digital Marketing",
    tags: ["Technical SEO", "Google Ads", "Meta Ads", "Conversion Tracking"],
    deliverables: [
      "Comprehensive Technical SEO Audit",
      "High-Intent Keyword & Content Map",
      "Targeted Ad Creative & Funnel Setup",
      "Monthly Ranking & ROAS Reports",
    ],
    timeline: "Ongoing (Monthly)",
  },
  {
    id: "it-consulting",
    title: "IT Consulting & Support",
    shortDesc:
      "Strategic technology advisory, cloud infrastructure guidance, security hardening, and dedicated ongoing technical support.",
    icon: Headphones,
    features: [
      "Technology strategy & roadmapping",
      "Cloud hosting & DevOps support",
      "Security & performance audits",
      "Dedicated maintenance & SLA",
    ],
    serviceParam: "IT Consulting & Support",
    tags: ["Cloud Advisory", "DevOps", "Security Audits", "24/7 Support"],
    deliverables: [
      "Infrastructure & Stack Assessment",
      "Scalability & Security Roadmap",
      "CI/CD & Backup Configuration",
      "Ongoing Monitoring & Priority Support",
    ],
    timeline: "Flexible / Retainer",
  },
];
