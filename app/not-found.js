import Link from "next/link";

export const metadata = { title: "Page not found" };

const links = [
  ["/", "Home"],
  ["/#projects", "Projects"],
  ["/work/bookmycarnyc", "Case study"],
  ["/blog", "Blog"],
  ["/hire", "Hire me"],
];

export default function NotFound() {
  return (
    <main className="w-screen flex flex-col items-center pt-20">
      <div className="design_2 w-screen flex justify-center border-b border-gray-300 dark:border-neutral-800">
        <div className="w-full md:w-[768px] border-x border-gray-300 dark:border-neutral-800 py-5" />
      </div>
      <div className="design w-full md:w-[768px] border-x border-gray-300 dark:border-neutral-800 px-6 py-20 text-center">
        <p className="font-pixelify text-8xl font-bold">404</p>
        <h1 className="mt-4 text-2xl font-bold">This page doesn&apos;t exist</h1>
        <p className="mt-2 font-mono text-sm text-gray-500">
          It may have moved, or the link has a typo. Press <kbd className="px-1.5 py-0.5 rounded border border-gray-300 dark:border-neutral-700">Ctrl K</kbd> to search.
        </p>
        <nav className="mt-8 flex flex-wrap justify-center gap-2">
          {links.map(([href, label], i) => (
            <Link
              key={href}
              href={href}
              className={
                i === 0
                  ? "rounded-md bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 text-sm"
                  : "rounded-md border border-gray-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 px-4 py-2 text-sm"
              }
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="design_2 w-screen flex justify-center border-t border-gray-300 dark:border-neutral-800">
        <div className="w-full md:w-[768px] border-x border-gray-300 dark:border-neutral-800 py-5" />
      </div>
    </main>
  );
}
