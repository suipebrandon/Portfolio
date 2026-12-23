/** Contact details and links used across the site. Change them here only. */
const url =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site = {
  url,
  brand: "Brandon Stack",
  person: "Suipe Brandon Vernyuy",
  description:
    "Suipe Brandon Vernyuy is a software engineer in Buea, Cameroon and the founder of Stack Forge. Web apps, machine learning tools, AI automation and free learning resources.",
  email: "suipebrandon@gmail.com",
  whatsappNumber: "237688904865",
  whatsappLabel: "+237 688 904 865",
  cv: "/files/Suipe_Brandon_Vernyuy_CV.pdf",
};

export const social = {
  GitHub: { href: "https://github.com/suipebrandon", label: "suipebrandon" },
  LinkedIn: {
    href: "https://linkedin.com/in/suipe-brandon-vernyuy-4b77",
    label: "suipe-brandon-vernyuy",
  },
  WhatsApp: { href: `https://wa.me/${site.whatsappNumber}`, label: site.whatsappLabel },
  TikTok: { href: "https://www.tiktok.com/@brandonstack26", label: "@brandonstack26" },
  Email: { href: `mailto:${site.email}`, label: site.email },
} as const;

export type SocialName = keyof typeof social;

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const mailLink = (subject: string, body: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
