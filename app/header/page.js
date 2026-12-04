"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { MenuSquareIcon, Search } from "lucide-react";
import { openCommandMenu } from "@/components/CommandMenu";
import { ModeToggle } from "../component/mode";

const links = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
  { href: "/pdfs/Sameer_Negi_Resume_2026.pdf", label: "Resume", external: true },
];

const NavLinks = ({ onLinkClick }) => (
  <nav className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6 p-4 md:p-0">
    {links.map((l) => (
      <Link
        key={l.label}
        href={l.href}
        onClick={onLinkClick}
        target={l.external ? "_blank" : undefined}
        className="font-mono text-m text-gray-500 hover:text-foreground transition-all duration-300"
      >
        {l.label}
      </Link>
    ))}
  </nav>
);

const SearchButton = ({ wide }) => (
  <Button
    variant="ghost"
    size={wide ? "sm" : "icon"}
    onClick={openCommandMenu}
    aria-label="Search (Ctrl K)"
    className="border border-gray-300 dark:border-neutral-700 rounded-full gap-2 text-gray-500"
  >
    <Search className="w-4 h-4" />
    {wide && <kbd className="font-mono text-xs">Ctrl K</kbd>}
  </Button>
);

const GithubButton = () => (
  <Button asChild size="icon" className="border-[1px] rounded-full border-gray-300 dark:border-neutral-800">
    <Link href="https://github.com/Sameer1311" target="_blank" aria-label="GitHub profile">
      <FontAwesomeIcon icon={faGithub} />
    </Link>
  </Button>
);

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-screen z-50 bg-white dark:bg-neutral-900 fixed border-t border-b border-gray-300 dark:border-neutral-800 md:mt-2 shadow-md md:shadow-none">
      {/* Desktop Navbar */}
      <div className="hidden md:flex items-center justify-between max-w-3xl w-full mx-auto border-l border-r border-gray-300 dark:border-neutral-800 p-2">
        <Link href="/" aria-label="Home">
          <div className="text-4xl font-pixelify font-bold text-black dark:text-zinc-100 mx-5">SM</div>
        </Link>
        <div className="flex items-center space-x-6">
          <NavLinks />
          <SearchButton wide />
          <GithubButton />
          <ModeToggle />
        </div>
      </div>

      {/* Mobile Header */}
      <div className="flex md:hidden bg-white dark:bg-neutral-900 my_code justify-between items-center p-2">
        <Link href="/" aria-label="Home">
          <div className="text-2xl font-pixelify text-black dark:text-zinc-100 font-bold">SM</div>
        </Link>
        <div className="flex items-center justify-center space-x-4">
          <SearchButton />
          <GithubButton />
          <ModeToggle />
          <Button onClick={() => setMenuOpen((p) => !p)} aria-label="Toggle menu" aria-expanded={menuOpen}>
            <MenuSquareIcon className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-300 dark:border-neutral-800">
          <NavLinks onLinkClick={() => setMenuOpen(false)} />
        </div>
      )}
    </header>
  );
};

export default Header;
