"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { posts } from "@/app/blog/posts";

const EMAIL = "negisameer72@gmail.com";

const baseItems = [
  ["Go to", "Home", "/"],
  ["Go to", "Experience", "/#experience"],
  ["Go to", "Projects", "/#projects"],
  ["Go to", "Coding stats", "/#stats", "leetcode github"],
  ["Go to", "About", "/#About"],
  ["Go to", "Contact form", "/#contact", "message email"],
  ["Go to", "Tech stack", "/#stack", "skills"],
  ["Pages", "Hire me", "/hire", "availability freelance job"],
  ["Pages", "Case study: BookMyCarNYC", "/work/bookmycarnyc"],
  ["Pages", "Blog", "/blog", "posts articles"],
  ...posts.map((p) => ["Blog", p.title, `/blog/${p.slug}`]),
  ["Links", "Download resume", "/pdfs/Sameer_Negi_Resume_2026.pdf", "cv pdf", true],
  ["Links", "GitHub", "https://github.com/Sameer1311", "code", true],
  ["Links", "LinkedIn", "https://www.linkedin.com/in/sameer-negi-dev", "", true],
  ["Links", "LeetCode", "https://leetcode.com/u/CodeSameer", "dsa", true],
  ["Links", "WhatsApp", "https://wa.me/919058420228", "phone chat", true],
].map(([group, label, href, keywords = "", external = false]) => ({ group, label, href, keywords, external }));

export function openCommandMenu() {
  window.dispatchEvent(new Event("open-command-menu"));
}

export default function CommandMenu() {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [note, setNote] = useState("");

  const items = useMemo(
    () => [
      ...baseItems,
      { group: "Actions", label: "Copy email address", keywords: "mail", action: "copy" },
      { group: "Actions", label: "Toggle dark mode", keywords: "theme light", action: "theme" },
    ],
    []
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => `${i.label} ${i.keywords} ${i.group}`.toLowerCase().includes(q)) : items;
  }, [items, query]);

  const open = () => {
    setQuery("");
    setActive(0);
    setNote("");
    dialogRef.current?.showModal();
    inputRef.current?.focus();
  };
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        dialogRef.current?.open ? close() : open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-menu", open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-menu", open);
    };
  }, []);

  const run = async (item) => {
    if (!item) return;
    if (item.action === "copy") {
      await navigator.clipboard.writeText(EMAIL);
      setNote(`Copied ${EMAIL}`);
      return;
    }
    if (item.action === "theme") setTheme(resolvedTheme === "dark" ? "light" : "dark");
    else if (item.external) window.open(item.href, "_blank", "noopener,noreferrer");
    else router.push(item.href);
    close();
  };

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    }
  };

  useEffect(() => {
    document.getElementById(`cmd-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search the site"
      onClick={(e) => e.target === dialogRef.current && close()}
      className="backdrop:bg-black/50 backdrop:backdrop-blur-sm p-0 rounded-xl w-[min(560px,calc(100vw-2rem))] mt-[12vh] mx-auto border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white shadow-2xl"
    >
      <div className="flex items-center border-b border-gray-300 dark:border-neutral-700 px-4">
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKey}
          placeholder="Search pages, projects, links..."
          aria-label="Search"
          role="combobox"
          aria-expanded="true"
          aria-controls="cmd-list"
          aria-activedescendant={results[active] ? `cmd-${active}` : undefined}
          className="flex-1 bg-transparent py-4 outline-none font-mono text-sm"
        />
        <kbd className="font-mono text-xs text-gray-500 border border-gray-300 dark:border-neutral-700 rounded px-1.5 py-0.5">Esc</kbd>
      </div>
      <ul id="cmd-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
        {results.length === 0 && <li className="p-4 text-sm text-gray-500">No results for &quot;{query}&quot;</li>}
        {results.map((item, i) => (
          <li
            key={`${item.group}-${item.label}`}
            id={`cmd-${i}`}
            role="option"
            aria-selected={i === active}
            onMouseMove={() => setActive(i)}
            onClick={() => run(item)}
            className={`flex items-center justify-between gap-3 rounded-md px-3 py-2 cursor-pointer text-sm ${
              i === active ? "bg-green-600 text-white" : ""
            }`}
          >
            <span className="truncate">{item.label}</span>
            <span className={`shrink-0 font-mono text-xs ${i === active ? "text-green-100" : "text-gray-500"}`}>
              {item.group}
              {item.external ? " ↗" : ""}
            </span>
          </li>
        ))}
      </ul>
      <div className="border-t border-gray-300 dark:border-neutral-700 px-4 py-2 font-mono text-xs text-gray-500 flex justify-between">
        <span aria-live="polite">{note || "↑↓ to move · Enter to open"}</span>
        <span>Ctrl K</span>
      </div>
    </dialog>
  );
}
