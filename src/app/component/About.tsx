/* eslint-disable react/no-unescaped-entities */
"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface AboutProps {
  lang: "id" | "en";
}

export default function About({ lang }: AboutProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: false,
    margin: "0px 0px -10% 0px", // mengurangi margin
  });

  return (
    <motion.section
      ref={ref}
      id="about"
      className="relative z-20 bg-transparent text-gray-200 md:pt-40 pb-20 px-6 flex flex-col gap-7"
      initial={{ opacity: 0, y: 60 }} // menambahkan state awal
      animate={{
        opacity: isInView ? 1 : 0,
        y: isInView ? 0 : 60,
      }}
      transition={{
        duration: 0.5, // mengurangi durasi
        ease: "easeInOut",
      }}
    >
      {/* TITLE */}
      <div className="max-w-4xl mx-auto text-center">
        <h5 className="text-2xl font-bold mb-6 text-[#DCB13C]">
          {lang === "id" ? "Tentang Saya" : "About Me"}
        </h5>
        <h1 className="text-4xl text-[#F3F4F5] font-semibold mb-10">
          {lang === "id" ? "Sedikit tentang saya." : "Here's a bit about me."}
        </h1>
      </div>

      {/* CARD */}
      <div className="max-w-5xl mx-auto bg-[#2C3E55] p-12 rounded-xl shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16">
          <Image
            src="/image/571324836_17851169151574988_4247062578380281488_n.jpg"
            alt="Profile picture"
            width={200}
            height={200}
            className="rounded-full object-cover shadow-[0_0_25px_rgba(255,255,255,0.1)]"
          />

          {/* isi tetap seperti aslinya */}
          <div className="w-full md:w-[60%] text-base md:text-lg leading-relaxed text-justify">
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
          </div>
        </div>
      </div>
    </motion.section>
  );
}
