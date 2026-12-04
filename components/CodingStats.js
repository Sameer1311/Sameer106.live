import Link from "next/link";

const DAY = 86400;

async function getLeetCode() {
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
      body: JSON.stringify({
        query:
          "query($u:String!){matchedUser(username:$u){submitStatsGlobal{acSubmissionNum{difficulty count}}}}",
        variables: { u: "CodeSameer" },
      }),
      next: { revalidate: DAY },
    });
    const list = (await res.json()).data.matchedUser.submitStatsGlobal.acSubmissionNum;
    return Object.fromEntries(list.map((d) => [d.difficulty, d.count]));
  } catch {
    return null;
  }
}

async function getGitHub() {
  try {
    const res = await fetch("https://api.github.com/users/Sameer1311/repos?per_page=100", {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: DAY },
    });
    const repos = (await res.json()).filter((r) => !r.fork);
    const langs = {};
    for (const r of repos) if (r.language) langs[r.language] = (langs[r.language] || 0) + 1;
    return {
      repos: repos.length,
      languages: Object.entries(langs).sort((a, b) => b[1] - a[1]).map(([l]) => l).slice(0, 4),
    };
  } catch {
    return null;
  }
}

const cell = "p-5 border-gray-300 dark:border-neutral-800";

export default async function CodingStats() {
  const [lc, gh] = await Promise.all([getLeetCode(), getGitHub()]);
  if (!lc && !gh) return null;

  return (
    <section id="stats" className="w-screen flex flex-col items-center">
      <div className="w-screen flex justify-center border-b border-gray-300 dark:border-neutral-800">
        <h2 className="w-full md:w-[768px] border-x border-gray-300 dark:border-neutral-800 px-4 py-2 text-3xl font-bold">
          Coding stats
        </h2>
      </div>
      <div className="w-full md:w-[768px] border-x border-gray-300 dark:border-neutral-800 grid md:grid-cols-2">
        {lc && (
          <Link href="https://leetcode.com/u/CodeSameer" target="_blank" className={`${cell} md:border-r hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors`}>
            <p className="font-mono text-sm text-gray-500">LeetCode · live</p>
            <p className="text-4xl font-bold font-mono mt-1">{lc.All}</p>
            <p className="text-sm text-gray-500">problems solved</p>
            <div className="flex gap-4 mt-3 font-mono text-sm">
              <span className="text-green-600 dark:text-green-400">Easy {lc.Easy}</span>
              <span className="text-amber-600 dark:text-amber-400">Medium {lc.Medium}</span>
              <span className="text-red-600 dark:text-red-400">Hard {lc.Hard}</span>
            </div>
          </Link>
        )}
        {gh && (
          <Link href="https://github.com/Sameer1311" target="_blank" className={`${cell} border-t md:border-t-0 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors`}>
            <p className="font-mono text-sm text-gray-500">GitHub · live</p>
            <p className="text-4xl font-bold font-mono mt-1">{gh.repos}</p>
            <p className="text-sm text-gray-500">public projects</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {gh.languages.map((l) => (
                <span key={l} className="px-2 py-0.5 text-xs font-mono rounded-md border border-gray-300 dark:border-neutral-700">{l}</span>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-3">Production work at Famous Drive lives in private company repos.</p>
          </Link>
        )}
      </div>
      <div className="design_2 w-screen flex justify-center border-y border-gray-300 dark:border-neutral-800">
        <div className="w-full md:w-[768px] border-x border-gray-300 dark:border-neutral-800 py-5" />
      </div>
    </section>
  );
}
