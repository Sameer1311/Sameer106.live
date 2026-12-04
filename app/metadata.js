export const SITE_URL = "https://negisameer.live";

const description =
  "Sameer Negi — Full Stack (MERN) Software Engineer from Dehradun, India. SDE1 at Famous Drive, building production apps with React, Next.js, Node.js, Express and MongoDB. Open to full-time roles and freelance work.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sameer Negi — Full Stack MERN Developer | React, Next.js, Node.js",
    template: "%s | Sameer Negi",
  },
  description,
  applicationName: "Sameer Negi Portfolio",
  authors: [{ name: "Sameer Negi", url: SITE_URL }],
  creator: "Sameer Negi",
  keywords: [
    "Sameer Negi",
    "Sameer Negi developer",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Software Engineer India",
    "Full Stack Developer Dehradun",
    "Freelance Web Developer India",
    "Remote Full Stack Developer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "Sameer Negi",
    title: "Sameer Negi — Full Stack MERN Developer",
    description,
    locale: "en_IN",
    firstName: "Sameer",
    lastName: "Negi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sameer Negi — Full Stack MERN Developer",
    description,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/weblogo.png",
  },
};

// schema.org Person data so Google can show a rich result for "Sameer Negi".
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sameer Negi",
  url: SITE_URL,
  image: `${SITE_URL}/Sameer_ai.png`,
  jobTitle: "Software Development Engineer (Full Stack)",
  worksFor: { "@type": "Organization", name: "Famous Drive" },
  address: { "@type": "PostalAddress", addressLocality: "Dehradun", addressRegion: "Uttarakhand", addressCountry: "IN" },
  email: "mailto:negisameer72@gmail.com",
  knowsAbout: ["React", "Next.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "WebSockets", "REST APIs", "Tailwind CSS"],
  sameAs: [
    "https://github.com/Sameer1311",
    "https://www.linkedin.com/in/sameer-negi-dev",
    "https://leetcode.com/u/CodeSameer",
    "https://www.youtube.com/@sameernegi2177",
  ],
};
