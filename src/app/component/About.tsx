/* eslint-disable react/no-unescaped-entities */
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface AboutProps {
  lang: "id" | "en";
}

export default function About({ lang }: AboutProps) {
  return (
    <section
      id="about"
      className="relative z-20 bg-[#121212] text-gray-200 md:pt-40 pb-20 px-6 flex flex-col gap-7"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h5 className="text-2xl font-bold mb-6 text-[#D9083C]">
          {lang === "id" ? "Tentang Saya" : "About Me"}
        </h5>
        <h1 className="text-4xl font-semibold mb-10">
          {lang === "id" ? "Sedikit tentang saya." : "Here's a bit about me."}
        </h1>
      </div>

      <div className="max-w-5xl mx-auto bg-[#1E1E1E] p-12 rounded-xl shadow-2xl">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16">
          <Image
            src="/image/571324836_17851169151574988_4247062578380281488_n.jpg"
            alt="Profile picture"
            width={200}
            height={200}
            className="rounded-full object-cover"
          />
          <motion.div
            key={lang}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full md:w-[60%] text-base md:text-lg leading-relaxed text-justify"
          >
            {lang === "id" ? (
              <>
                Saya adalah siswa aktif di <b>SMK Madinatul Quran</b> jurusan{" "}
                <b>Rekayasa Perangkat Lunak (RPL)</b>. Selama satu tahun
                terakhir, saya menyelesaikan proyek web laporan keuangan sebagai{" "}
                <b>frontend developer</b>, fokus pada tampilan yang bersih,
                responsif, dan modern. Saya memiliki kemampuan komunikasi yang
                baik serta dapat bekerja sama dalam tim maupun secara mandiri.
              </>
            ) : (
              <>
                I am an active student at <b>SMK Madinatul Quran</b> majoring in{" "}
                <b>Software Engineering (RPL)</b>. Over the past year, I've
                completed a financial report web project as a{" "}
                <b>frontend developer</b>, focusing on clean, responsive, and
                modern UI. I have strong communication skills and can work
                effectively both in teams and independently.
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
