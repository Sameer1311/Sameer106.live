// Newest first. Each slug has a page at app/blog/<slug>/page.js.
export const posts = [
  {
    slug: "pixel-perfect-nextjs-migration",
    title: "Migrating 118 static HTML pages to Next.js without moving a pixel",
    description:
      "How I ported a static website to Next.js and Tailwind with automated screenshot diffing, and the four CSS details that caused almost all of the drift.",
    date: "2026-12-04",
  },
  {
    slug: "realtime-notifications-sse-nextjs",
    title: "Real-time notifications in Next.js with Server-Sent Events (no WebSockets needed)",
    description:
      "Why I used Server-Sent Events instead of WebSockets for instant notifications in a task management app, with the route handler, keep-alive pings and a fallback for serverless hosting.",
    date: "2026-12-04",
  },
];
