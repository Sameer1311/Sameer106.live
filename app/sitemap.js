import { SITE_URL } from "./metadata";

export default function sitemap() {
  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/Comp_page`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ];
}
