"use client";
import { useState, useEffect } from "react";
import { CheckCircle, Download, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const Hero = () => {
  const skills = [
    "SDE1 @ Famous Drive",
    "full stack MERN developer",
    "real-time apps with WebSockets",
    "open to full-time & freelance",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % skills.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="flex flex-col items-center justify-center w-screen h-full border-b border-gray-300 dark:border-neutral-800">
      <div className="flex flex-col items-center justify-center">
        {/* outer */}
        <div className="flex items-center justify-center w-screen border-b border-gray-300 dark:border-neutral-800">
          <div className="relative">
            {/* SM text */}
            <div aria-hidden className="md:w-[768px] w-screen font-pixelify text-8xl design flex items-center justify-center border-x border-gray-300 dark:border-neutral-800 p-2 py-20">
              SM
            </div>

            {/* Open to work badge */}
            <div className="absolute top-[40%] left-[67%] md:top-1/3 md:left-[27%] w-fit flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/100 border border-green-500  text-xs font-semibold shadow-lg animate-pulse">
              <span className="w-2 h-2 rounded-full bg-slate-900 animate-ping"></span>
              Open to work
            </div>
          </div>
        </div>

        {/* second */}
        <div className="flex items-center justify-center w-screen border-b border-gray-300 dark:border-neutral-800">
          <div className="flex items-center w-full md:w-[768px] border-x border-gray-300 dark:border-neutral-800">
            {/* Avatar */}
            <div className="relative flex-shrink-0 p-1 border-r border-gray-300 dark:border-neutral-800">
              <Image
  alt="Sameer (creator image)"
  width={140}
  height={120}
  src="/Sameer_ai.png"
  className="rounded-[20px] border-[1px]  hover:cursor-pointer p-1 border-gray-300 dark:border-neutral-700"
/>
              {/* Flag overlay */}
              <div className="absolute  top-[-10px] left-[-5px] w-16 h-16 text-xs flex items-center justify-center">
                <Image
                  alt="India flag"
                  width={150}
                  height={150}
                  src="/India.svg"
                  className="p-1 rounded-full"
                />
              </div>
            </div>

            {/* Text Block */}
            <div className="flex flex-col flex-1 h-full min-w-0">
              <div className="relative px-10 pt-[3.5rem] pb-[2.5rem] design_2">              </div>

              <div className="px-4 py-2 border-gray-300 bg-diagonal-stripes border-y dark:border-neutral-800">
                <h1 className="flex items-center gap-2 text-2xl font-bold text-black font-pixelify dark:text-white">
                  Sameer Negi
                  <CheckCircle className="w-5 h-5 text-blue-500" />
                </h1>
              </div>

              {/* Animated Skills */}
              <div className="px-4 py-2 text-sm dark:text-zinc-400 font-mono h-[24px] flex items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={skills[index]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                    className="block "
                  >
                    {skills[index]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to action */}
      <div className="flex items-center justify-center w-screen design_2">
        <div className="w-full md:w-[768px] border-x border-gray-300 dark:border-neutral-800 px-4 py-4 flex flex-wrap items-center gap-3">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-md bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2"
          >
            <Mail className="w-4 h-4" aria-hidden />
            Hire me
          </Link>
          <a
            href="/pdfs/Sameer_Negi_Resume_2026.pdf"
            download
            className="inline-flex items-center gap-2 rounded-md border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 font-semibold px-4 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
          >
            <Download className="w-4 h-4" aria-hidden />
            Download resume
          </a>
          <span className="font-mono text-xs text-gray-500">Full-time · Freelance · Remote or on-site</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
