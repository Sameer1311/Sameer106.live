import { FaJs, FaNodeJs, FaReact, FaGitAlt, FaHtml5, FaCss3Alt } from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiNextdotjs,
  SiVercel,
  SiExpress,
  SiPostman,
  SiOpenai,
  SiSocketdotio,
  SiNetlify,
  SiTypescript,
  SiSupabase,
  SiPostgresql,
  SiStripe,
  SiPrisma,
  SiThreedotjs,
  SiMysql,
  SiLangchain,
  SiZapier,
  SiClaude,
  SiRedux,
} from "react-icons/si";

// color: null = follows the text colour, so black logos stay visible in dark mode.
const groups = [
  {
    title: "Frontend",
    items: [
      [FaReact, "React", "#61DAFB"],
      [SiNextdotjs, "Next.js", null],
      [SiTypescript, "TypeScript", "#3178C6"],
      [FaJs, "JavaScript", "#F7DF1E"],
      [SiTailwindcss, "Tailwind CSS", "#38BDF8"],
      [SiRedux, "Redux Toolkit", "#764ABC"],
      [SiThreedotjs, "Three.js", null],
      [FaHtml5, "HTML5", "#E34F26"],
      [FaCss3Alt, "CSS3", "#1572B6"],
    ],
  },
  {
    title: "Backend",
    items: [
      [FaNodeJs, "Node.js", "#339933"],
      [SiExpress, "Express.js", null],
      [SiSocketdotio, "WebSockets / Socket.IO", null],
      [SiStripe, "Stripe", "#635BFF"],
      [SiPrisma, "Prisma", null],
    ],
  },
  {
    title: "Databases",
    items: [
      [SiMongodb, "MongoDB", "#47A248"],
      [SiSupabase, "Supabase", "#3ECF8E"],
      [SiPostgresql, "PostgreSQL", "#4169E1"],
      [SiMysql, "MySQL", "#4479A1"],
    ],
  },
  {
    title: "Tools & AI",
    items: [
      [FaGitAlt, "Git", "#F05032"],
      [SiVercel, "Vercel", null],
      [SiNetlify, "Netlify", "#00C7B7"],
      [SiPostman, "Postman", "#FF6C37"],
      [SiOpenai, "OpenAI API", null],
      [SiClaude, "Claude API", "#D97757"],
      [SiLangchain, "LangChain", null],
      [SiZapier, "Zapier", "#FF4F00"],
    ],
  },
];

export default function Stack() {
  return (
    <section id="stack" className="w-screen flex flex-col items-center justify-center">
      <div className="w-screen flex items-center justify-center border-b border-gray-300 dark:border-neutral-800">
        <h2 className="w-full md:w-[768px] border-x py-2 px-4 border-gray-300 dark:border-neutral-800 font-bold text-3xl">
          Tech Stack
        </h2>
      </div>

      <div className="design w-full md:w-[768px] border-x border-gray-300 dark:border-neutral-800 divide-y divide-gray-300 dark:divide-neutral-800">
        {groups.map((g) => (
          <div key={g.title} className="px-4 py-4">
            <h3 className="font-mono text-sm text-gray-500 mb-3">{g.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map(([Icon, label, color]) => (
                <li
                  key={label}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-sm font-mono"
                >
                  <Icon aria-hidden size={18} style={color ? { color } : undefined} />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="design_2 border-y border-gray-300 dark:border-neutral-800 flex items-center justify-center w-screen">
        <div className="w-full md:w-[768px] border-x border-gray-300 dark:border-neutral-800 py-5"></div>
      </div>
    </section>
  );
}
