"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Poppins } from "next/font/google";
import { useEffect, useState } from "react";
import Certificate from "./component/certifite";
import AOS from "aos";
import "aos/dist/aos.css";

import MySkill from "./component/MySkills";
import About from "./component/About";
import ParticlesBG from "./component/ParticlesBG"; // 🚀 Import baru

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "700"] });

export default function Home() {
  const { scrollY } = useScroll();
  const overlayOpacity = useTransform(scrollY, [0, 300], [0.6, 1]);
  const [lang, setLang] = useState<"id" | "en">("id");
  const [isVisible, setIsVisible] = useState(true);

  const handleToggle = () => {
    setLang((prev) => (prev === "id" ? "en" : "id"));
  };

  useEffect(() => {
    AOS.init({
      duration: 1,
      once: false,
      mirror: false,
      offset: 100,
      easing: "ease-in-out",
    });

    // 🧹 Hapus hash dari URL (#about, #skills, dll)
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      setIsVisible(scrolled < window.innerHeight);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`w-full bg-[#121212] ${poppins.className}`}>
      {/* ================= HERO ================= */}
      <section className="relative h-screen overflow-hidden">
        <div className="sticky top-0 h-screen w-full">
          {/* ✨ Particles Background */}
          {isVisible && <ParticlesBG />}

          {/* Overlay Gradient */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c] via-[#121212] to-[#1a1a1a]"
            style={{ opacity: overlayOpacity }}
          />

          {/* Hero Content */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
            <h5 className="text-[#D9083C] text-xl md:text-[23px] font-bold uppercase">
              {lang === "id" ? "Selamat datang di" : "Welcome to"}{" "}
              <span className="text-[#D9083C] font-bold">My Portfolio</span>
            </h5>
            <h1 className="text-gray-200 text-2xl md:text-[84px]">
              {lang === "id"
                ? "Saya Karunia Ibrahim.A"
                : "I'm Karunia Ibrahim.A"}
            </h1>
            <div className="flex items-center gap-4 justify-center text-white text-sm md:text-xl font-semibold tracking-[0.2em] uppercase mt-4">
              <p className="border-r px-4">UI/UX Designer</p>
              <p>Frontend Developer</p>
            </div>

            <div className="mt-8 flex flex-col items-center gap-4">
              <a className="scroll-smooth" href="#about">
                <button
                  onClick={() => {
                    const aboutSection = document.getElementById("about");
                    if (aboutSection) {
                      aboutSection.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="px-6 py-3 bg-transparent border border-white text-white rounded-lg font-semibold shadow-lg transition-all duration-300 ease-in-out hover:bg-white hover:text-black hover:shadow-[0_10px_25px_rgba(255,255,255,0.4)] hover:-translate-y-1 hover:scale-105"
                >
                  {lang === "id" ? "Tentang Saya" : "More About Me"}
                </button>
              </a>

              {/* SWITCH BAHASA */}
              <div
                className="relative inline-flex items-center cursor-pointer select-none mt-2"
                onClick={handleToggle}
              >
                <span
                  className={`text-sm font-semibold mr-3 transition-colors ${
                    lang === "id" ? "text-[#D9083C]" : "text-gray-500"
                  }`}
                >
                  INDONESIA
                </span>

                <div className="relative w-14 h-6 bg-[#222] rounded-full flex items-center px-1">
                  <motion.div
                    layout
                    transition={{
                      type: "spring",
                      stiffness: 700,
                      damping: 30,
                    }}
                    className="w-4 h-4 bg-[#D9083C] rounded-full shadow-lg"
                    animate={{ x: lang === "id" ? 0 : 32 }}
                  />
                </div>

                <span
                  className={`text-sm font-semibold ml-3 transition-colors ${
                    lang === "en" ? "text-[#D9083C]" : "text-gray-500"
                  }`}
                >
                  ENGLISH
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <div className="flex flex-col gap-42">
        <About lang={lang} />
        <MySkill lang={lang} />
        <Certificate lang={lang} />
      </div>
    </div>
  );
}