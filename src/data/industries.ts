import type { ServiceSlug } from "./services";

/** Industries page copy, adapted from https://bytesplatform.com/industries. */
export const industries = {
  intro: "We build software for four sectors with strict rules: government contracting, retail, banking and finance, and healthcare.",
  chapterIntro: "Four sectors, each with its own rules. We build secure, scalable technology that works within them.",
  sectors: [
    {
      slug: "government",
      name: "Federal government contractors",
      word: "Government",
      intro: "Secure, compliant websites, portals and automation for federal and state government contractors and the agencies they serve.",
      points: [
        "Delivering secure, compliant technology for federal and state agencies",
        "Supporting digital modernization initiatives across public services",
        "Improving efficiency with workflow automation and cloud infrastructure",
        "Partnering with government contractors to meet mission-critical needs",
      ],
      services: ["web", "advanced-services"],
    },
    {
      slug: "retail",
      name: "Retail",
      word: "Retail",
      intro: "Online stores, customer data and marketing for retailers selling across more than one channel, with inventory and supply chain kept in view.",
      points: [
        "Driving omnichannel retail strategies for better customer experiences",
        "Leveraging data analytics to optimize inventory and personalization",
        "Enhancing e-commerce platforms with fast, responsive interfaces",
        "Enabling supply chain visibility and operational efficiency",
      ],
      services: ["web", "marketing", "seo"],
    },
    {
      slug: "finance",
      name: "Banking & finance",
      word: "Finance",
      intro: "Secure platforms, automation and customer apps for banks, fintechs and investment firms, built with compliance and risk in mind.",
      points: [
        "Empowering banks, fintechs and investment firms with secure, scalable platforms",
        "Streamlining operations through intelligent automation and data-driven decisions",
        "Enhancing customer engagement with seamless digital experiences",
        "Ensuring compliance and risk mitigation through robust security architecture",
      ],
      services: ["app", "advanced-services"],
    },
    {
      slug: "health",
      name: "Health",
      word: "Health",
      intro: "HIPAA-compliant apps, patient portals and data tools for clinics, hospitals and health systems.",
      points: [
        "Supporting patient-centric care through digital transformation",
        "Developing HIPAA-compliant solutions for clinics, hospitals and health systems",
        "Improving health outcomes with data interoperability and AI-driven insights",
        "Enhancing patient engagement via mobile apps and portals",
      ],
      services: ["app", "web", "advanced-services"],
    },
  ] satisfies { slug: string; name: string; word: string; intro: string; points: string[]; services: ServiceSlug[] }[],
  cta: { heading: "Ready to revolutionize your sector", body: "Tell us where your industry is heading. We'll build the technology that gets you there first." },
};
