"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  FileCode,
  Layout,
  Terminal,
  Palette,
  GitBranch,
  Monitor,
  FolderGit2,
} from "lucide-react";

interface MySkillsProps {
  lang: "id" | "en";
}

export default function MySkills({ lang }: MySkillsProps) {
  const translations = {
    id: {
      title: "Keahlian Saya",
      subtitle: "Beberapa teknologi yang saya kuasai",
      frontend: "Frontend",
      tools: "Tools & Desain",
    },
    en: {
      title: "My Skills",
      subtitle: "Technologies I work with",
      frontend: "Frontend",
      tools: "Tools & Design",
    },
  };

  // Daftar skill pakai icon component lucide
  const skills = {
    frontend: [
      { name: "HTML", icon: FileCode },
      { name: "CSS", icon: Palette },
      { name: "JavaScript", icon: Code2 },
      { name: "TypeScript", icon: Terminal },
      { name: "React.js", icon: Layout },
      { name: "Next.js", icon: Monitor },
    ],
    tools: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: FolderGit2 },
      { name: "VS Code", icon: FileCode },
      { name: "Figma", icon: Palette },
    ],
  };

  // state untuk arah shimmer dan trigger pengulangan
  const [direction, setDirection] = useState<"ltr" | "rtl">("ltr");
  const [trigger, setTrigger] = useState(0);

  // jalankan shimmer setiap 10 detik, dan bolak-balik arah
  useEffect(() => {
    const interval = setInterval(() => {
      setTrigger((p) => p + 1);
      setDirection((p) => (p === "ltr" ? "rtl" : "ltr"));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="skills"
      className="relative z-20 bg-[#121212] text-gray-200 py-20 px-6 flex flex-col gap-12"
    >
      <div className="max-w-5xl mx-auto text-center">
        <h5 className="text-2xl font-bold mb-4 text-[#D9083C]">
          {translations[lang].title}
        </h5>
        <h2 className="text-3xl font-semibold mb-12 text-gray-100">
          {translations[lang].subtitle}
        </h2>
      </div>

      {/* FRONTEND */}
      <SkillGrid
        title={translations[lang].frontend}
        items={skills.frontend}
        direction={direction}
        trigger={trigger}
      />

      {/* TOOLS */}
      <SkillGrid
        title={translations[lang].tools}
        items={skills.tools}
        direction={direction}
        trigger={trigger}
      />
    </section>
  );
}

/**
 * SkillGrid menggunakan FLEX (bukan grid) agar setiap baris selalu centered.
 * - setiap card diberi responsive basis sehingga layout tetap rapih.
 * - shimmer di-handle lewat motion.div yang key-nya berubah saat `trigger` berubah.
 */
function SkillGrid({
  title,
  items,
  direction,
  trigger,
}: {
  title: string;
  items: { name: string; icon: React.ElementType }[];
  direction: "ltr" | "rtl";
  trigger: number;
}) {
  return (
    <div className="max-w-6xl mx-auto">
      <h3 className="text-[#D9083C] font-semibold text-center text-lg mb-6">{title}</h3>

      {/* flex-wrap + justify-center bikin baris selalu center */}
      <div className="flex flex-wrap justify-center gap-8">
        {items.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.45 }}
              whileHover={{ scale: 1.06 }}
              className={
                // Memperbesar basis khusus untuk tools section
                "relative bg-[#1E1E1E] rounded-xl p-8 shadow-lg flex flex-col items-center justify-center gap-4 overflow-hidden group " +
                (title === "Tools & Design" || title === "Tools & Desain"
                  ? "basis-[45%] sm:basis-[45%] md:basis-[40%] lg:basis-[30%] max-w-[320px]"
                  : "basis-[45%] sm:basis-[30%] md:basis-[28%] lg:basis-[23%] max-w-[280px]")
              }
            >
              {/* shimmer layer */}
              <motion.div
                // key berubah ketika trigger/direction berubah --> retrigger animasi
                key={`${trigger}-${direction}-${index}`}
                initial={{
                  x: direction === "ltr" ? "-140%" : "140%",
                  opacity: 0,
                }}
                animate={{
                  x: direction === "ltr" ? "140%" : "-140%",
                  // opasitas melakukan fade-in di awal, intens di tengah, lalu fade-out
                  opacity: [0, 0.65, 0],
                }}
                transition={{
                  duration: 3.5, // durasi per sweep
                  ease: "easeInOut",
                }}
                className={
                  // gradient center lebih terang, pinggir transparan; skew agar natural
                  "absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent " +
                  "w-[55%] h-full skew-x-[25deg] pointer-events-none"
                }
              />

              {/* ICON */}
              <Icon className="w-14 h-14 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.18)]" />

              {/* Memperbesar text */}
              <p className="text-base md:text-lg text-center font-medium text-gray-300">
                {skill.name}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
