/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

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
      subtitle: "Beberapa teknologi yang saya pelajari",
      frontend: "Frontend",
      tools: "Tools & Desain",
    },
    en: {
      title: "My Skills",
      subtitle: "Technologies I learn with",
      frontend: "Frontend",
      tools: "Tools & Design",
    },
  };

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

  return (
    <section
      id="skills"
      className="relative z-20 bg-[#121212] text-gray-200 py-24 px-6 flex flex-col gap-16"
    >
      <div className="max-w-5xl mx-auto text-center">
        <h5 className="text-4xl font-bold mb-4 text-[#D9083C] tracking-wide">
          {translations[lang].title}
        </h5>
        <h2 className="text-3xl font-semibold mb-12 text-gray-100">
          {translations[lang].subtitle}
        </h2>
      </div>

      {/* FRONTEND */}
      <SkillGrid title={translations[lang].frontend} items={skills.frontend} />

      {/* TOOLS */}
      <SkillGrid title={translations[lang].tools} items={skills.tools} />
    </section>
  );
}

function SkillGrid({
  title,
  items,
}: {
  title: string;
  items: Array<{ name: string; icon: React.ComponentType<any> }>;
}) {
  return (
    <div className="max-w-8xl mx-auto w-full" data-aos="fade-up">
      <h3 className="text-[#D9083C] font-semibold text-center text-3xl mb-8 tracking-wide">
        {title}
      </h3>

      <div className="flex flex-wrap justify-center gap-10">
        {items.map((skill, i) => {
          const Icon = skill.icon;
          return (
<div
  key={skill.name}
  data-aos="zoom-in"
  data-aos-delay={i * 100}
  className="
    relative bg-[#1E1E1E]
    rounded-xl p-8 shadow-lg
    flex flex-col items-center justify-center gap-4
    overflow-hidden group
    w-[220px] h-[200px]
    transform-gpu
    transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
    hover:-translate-y-2 hover:scale-[1.07] hover:duration-1000
  "
>
  {/* shimmer looping */}
  <div
    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D9083C]/20 to-transparent 
    w-[55%] h-full skew-x-[25deg] pointer-events-none animate-shimmer-loop"
    style={{ animationDelay: `${i * 0.8}s` }}
  />

  {/* efek glow dinamis */}
  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[#D9083C]/10 blur-2xl"></div>

  {/* icon dan text */}
  <Icon
    className="
      w-14 h-14 text-white
      drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]
      transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
      group-hover:drop-shadow-[0_0_25px_rgba(217,8,60,0.5)]
      group-hover:text-[#D9083C]
    "
  />
  <p
    className="
      text-base md:text-lg text-center font-medium text-gray-300
      transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
      group-hover:text-[#D9083C]
    "
  >
    {skill.name}
  </p>
</div>

          );
        })}
      </div>
    </div>
  );
}
