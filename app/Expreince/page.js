"use client";
import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

// Source of truth: resume (newest first).
const Experience_ = [
    {
        title: "Software Development Engineer I (SDE1)",
        company: "Famous Drive",
        logo: "/logos/famous-drive.png",
        duration: "Aug 2026 – Present",
        current: true,
        stack: ["Next.js", "React", "TypeScript", "Node.js", "Supabase", "MongoDB", "Stripe"],
        caseStudy: "/work/bookmycarnyc",
        description: [
            "Designed and built BookMyCarNYC, a live chauffeur and ride-booking platform: online booking, Stripe payments, customer accounts and a dispatch dashboard (Next.js, TypeScript, Supabase).",
            "Migrated 118 static HTML pages into 94 prerendered SEO pages from one typed content model, verified pixel-for-pixel by automated screenshot tests at 3 screen sizes.",
            "Platform grew to 48 API routes, 74 database migrations and 600+ commits, with authorization and pricing-integrity checks running on every deploy.",
            "Built TaskFlow, an internal task management system (Next.js, Prisma, MongoDB) with recurring task scheduling, review workflows, scorecards and real-time notifications over Server-Sent Events, plus an internal CRM.",
        ],
    },
    {
        title: "Full Stack Engineer",
        company: "Quantum University",
        logo: "/logos/quantum-university.svg",
        duration: "May 2026 – Aug 2026",
        stack: ["MERN", "WebSockets", "Socket.IO"],
        description: [
            "Built QFlow end to end as the sole developer: a real-time task management system for office teams on the MERN stack.",
            "Implemented WebSocket-based live sync so task assignments and status changes appear instantly for every user.",
        ],
    },
    {
        title: "Full Stack Developer Intern",
        company: "TalentRise",
        duration: "Apr 2026 – May 2026",
        stack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
        description: [
            "Built responsive frontend features with React.js and Tailwind CSS, turning design mockups into reusable components.",
            "Developed REST APIs with Node.js and Express.js, handling data validation, error states and MongoDB queries.",
        ],
    },
    {
        title: "Full Stack Developer Intern",
        company: "TechEve",
        duration: "Nov 2025 – Mar 2026",
        stack: ["Next.js", "Node.js", "Tailwind CSS"],
        description: [
            "Developed a full-stack web application with Next.js and Node.js, improving page load performance and user experience.",
            "Took part in code reviews and sprint planning in an Agile team.",
        ],
    },
];

const Experience = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section id="experience">
            <div className="flex w-screen justify-center items-center flex-col">
                <div className="border-b border-gray-300 dark:border-neutral-800 w-screen flex justify-center">
                    <h2 className="text-2xl font-bold w-full md:w-[768px] border-gray-300 px-3 dark:border-neutral-800 border-l border-r py-2">
                        Experience
                    </h2>
                </div>
                <div className="border-r border-l border-gray-300 w-full md:w-[768px] dark:border-neutral-800">
                    <ol className="px-6 py-8 space-y-6">
                        {Experience_.map((exp, index) => {
                            const open = openIndex === index;
                            return (
                                <li key={exp.company + exp.duration}>
                                    <button
                                        type="button"
                                        onClick={() => setOpenIndex(open ? -1 : index)}
                                        aria-expanded={open}
                                        className="w-full text-left flex items-start justify-between gap-4"
                                    >
                                        <span className="flex items-start gap-3">
                                        <span className="relative shrink-0 w-11 h-11 rounded-md bg-neutral-900 border border-gray-300 dark:border-neutral-700 flex items-center justify-center overflow-hidden">
                                            {exp.logo ? (
                                                <Image src={exp.logo} alt={`${exp.company} logo`} fill sizes="44px" className="object-contain p-1.5" />
                                            ) : (
                                                <span aria-hidden className="font-mono font-bold text-sm text-white">
                                                    {exp.company.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                                                </span>
                                            )}
                                        </span>
                                        <span>
                                            <span className="flex flex-wrap items-center gap-2">
                                                <h3 className="text-xl font-semibold">{exp.title}</h3>
                                                {exp.current && (
                                                    <span className="text-xs font-mono px-2 py-0.5 rounded-full border border-green-500 text-green-600 dark:text-green-400">
                                                        Current
                                                    </span>
                                                )}
                                            </span>
                                            <span className="block text-sm opacity-80 font-mono mt-1">
                                                {exp.company} | {exp.duration}
                                            </span>
                                        </span>
                                        </span>
                                        <FaChevronDown
                                            aria-hidden
                                            className={`mt-2 shrink-0 transition-transform duration-500 ${open ? "rotate-180" : ""}`}
                                        />
                                    </button>
                                    <div
                                        className={`transition-all duration-500 ease-in-out overflow-hidden ${open ? "max-h-[600px] opacity-100 mt-3" : "max-h-0 opacity-0"}`}
                                    >
                                        <div className="text-sm leading-relaxed border-l-2 border-gray-300 dark:border-neutral-700 pl-4">
                                            <ul className="list-disc pl-5 space-y-2">
                                                {exp.description.map((desc) => (
                                                    <li key={desc}>{desc}</li>
                                                ))}
                                            </ul>
                                            <div className="flex flex-wrap gap-2 mt-3">
                                                {exp.stack.map((t) => (
                                                    <span key={t} className="px-2 py-0.5 text-xs font-mono rounded-md border border-gray-300 dark:border-neutral-700">
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                            {exp.caseStudy && (
                                                <Link href={exp.caseStudy} className="inline-block mt-3 font-mono text-sm text-green-600 dark:text-green-400 hover:underline">
                                                    Read the case study →
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </div>
                <div className="design_2 flex items-center justify-center w-screen border-t border-gray-300 dark:border-neutral-800 border">
                    <div className="w-full md:w-[768px] border-l border-r border-gray-300 dark:border-neutral-800 py-5" />
                </div>
            </div>
        </section>
    );
};

export default Experience;
