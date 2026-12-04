"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import useSound from "use-sound";

export const ModeToggle = React.memo(function ModeToggle() {
  // resolvedTheme is the actual light/dark in use, even when the setting is "system".
  const { resolvedTheme, setTheme } = useTheme();

  const [playClick] = useSound("/audio/mouse_click.mp3", {
    volume: 0.5,
    interrupt: true,
    preload: true,
  });

  const toggleTheme = React.useCallback(() => {
    playClick();
    React.startTransition(() => {
      setTheme(resolvedTheme === "dark" ? "light" : "dark");
    });
  }, [resolvedTheme, setTheme, playClick]);

  return (
    <Button
      className="border border-gray-300 rounded-full dark:border-neutral-700"
      size="icon"
      variant="ghost"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
    >
      {/* CSS picks the icon, so server and client HTML always match. */}
      <Moon className="w-5 h-5 dark:hidden" />
      <Sun className="w-5 h-5 hidden dark:block" />
    </Button>
  );
});
