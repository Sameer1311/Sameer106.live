"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";

// Server-renders the full page (good for SEO); next-themes sets the class before paint.
export function ThemeProvider({ children }) {
  return (
    <NextThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemeProvider>
  );
}
