import Link from "next/link";

// Shared long-form layout (case study + blog), matching the site's bordered 768px column.
export default function Article({ eyebrow, title, intro, children }) {
  return (
    <main className="w-screen flex flex-col items-center pt-20">
      <div className="design_2 w-screen flex justify-center border-b border-gray-300 dark:border-neutral-800">
        <div className="w-full md:w-[768px] border-x border-gray-300 dark:border-neutral-800 py-5" />
      </div>
      <article className="w-full md:w-[768px] border-x border-gray-300 dark:border-neutral-800 px-5 md:px-8 py-10">
        <Link href="/" className="font-mono text-sm text-gray-500 hover:underline">← negisameer.live</Link>
        {eyebrow && <p className="mt-6 font-mono text-sm text-green-600 dark:text-green-400">{eyebrow}</p>}
        <h1 className="mt-2 text-3xl md:text-4xl font-bold leading-tight">{title}</h1>
        {intro && <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">{intro}</p>}
        <div className="article mt-10 space-y-5 leading-relaxed text-[15px]">{children}</div>
      </article>
      <div className="design_2 w-screen flex justify-center border-t border-gray-300 dark:border-neutral-800">
        <div className="w-full md:w-[768px] border-x border-gray-300 dark:border-neutral-800 py-5" />
      </div>
    </main>
  );
}

export function Stats({ items }) {
  return (
    <dl className="grid grid-cols-2 md:grid-cols-4 border border-gray-300 dark:border-neutral-800 rounded-md overflow-hidden">
      {items.map(([value, label]) => (
        <div key={label} className="p-4 border border-gray-300 dark:border-neutral-800 -m-px">
          <dt className="sr-only">{label}</dt>
          <dd className="text-2xl font-bold font-mono">{value}</dd>
          <dd className="text-xs text-gray-500 mt-1">{label}</dd>
        </div>
      ))}
    </dl>
  );
}
