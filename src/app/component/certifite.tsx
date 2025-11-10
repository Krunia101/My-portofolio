/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom"; // Tambahkan ini
import AOS from "aos";
import "aos/dist/aos.css";
import { FileText, X } from "lucide-react";

export default function Certificate({ lang }: { lang: "id" | "en" }) {
  const [certificates, setCertificates] = useState<any[]>([]);
  const [selectedCert, setSelectedCert] = useState<any | null>(null);

  useEffect(() => {
    // Init animation
    AOS.init({
      duration: 10,
      once: false,
      offset: 100,
      easing: "ease-in-out",
    });

    fetch("/api/certificates")
      .then((res) => res.json())
      .then((data) => setCertificates(data))
      .catch((err) => console.error("❌ Error loading certificates:", err));
  }, []);

  const t = {
    id: {
      title: "Sertifikat Saya",
      subtitle: "Beberapa sertifikat yang telah saya peroleh",
      view: "Lihat Sertifikat",
      close: "Tutup",
    },
    en: {
      title: "My Certificates",
      subtitle: "Some certificates I have earned",
      view: "View Certificate",
      close: "Close",
    },
  };

  // Lock body scroll saat modal terbuka
  useEffect(() => {
    document.body.style.overflow = selectedCert ? "hidden" : "auto";
  }, [selectedCert]);

  // MODAL JSX
  const modal = selectedCert && (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[9999] p-4 overflow-y-auto flex justify-center items-center">
      <div
        className="relative bg-[#1E1E1E] rounded-2xl shadow-2xl p-5 w-full max-w-2xl flex flex-col gap-4 animate-[modal-slide-up_0.3s_ease-out] max-h-[90vh] overflow-y-auto"
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={() => setSelectedCert(null)}
          className="absolute top-3 right-3 text-gray-300 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
        {/* TITLE */}
        <div className="text-center mb-1">
          <h2 className="text-lg font-semibold text-white mb-1 line-clamp-2">
            {selectedCert.name}
          </h2>
        </div>
        {/* PREVIEW */}
        <div className="flex-1 flex items-center justify-center">
          {selectedCert.type === "image" ? (
            <img
              src={selectedCert.file}
              alt={selectedCert.name}
              className="w-full h-auto max-h-[75vh] object-contain rounded-lg shadow-lg"
            />
          ) : (
            <object
              data={selectedCert.file}
              type="application/pdf"
              className="w-full h-[70vh] rounded-lg"
            >
              <div className="flex flex-col items-center justify-center text-gray-400">
                <FileText className="w-10 h-10" />
                <p className="text-sm mt-2">Preview tidak tersedia</p>
              </div>
            </object>
          )}
        </div>
        {/* BUTTON */}
        <div className="text-center mt-2">
          <a
            href={selectedCert.file}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-semibold px-5 py-2 border border-[#D9083C] rounded-md text-[#D9083C] transition-all duration-500 hover:bg-[#D9083C] hover:text-white"
          >
            {t[lang].view}
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="certificate"
      className="relative z-20 bg-[#121212] text-gray-200 py-24 px-6 flex flex-col gap-16"
      data-aos="fade-up"
    >
      {/* TITLE */}
      <div className="max-w-5xl mx-auto text-center">
        <h5 className="text-2xl font-bold mb-4 text-[#D9083C] tracking-wide">
          {t[lang].title}
        </h5>
        <h2 className="text-3xl font-semibold mb-12 text-gray-100">
          {t[lang].subtitle}
        </h2>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 items-center sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {certificates.map((cert, i) => (
          <div
            key={i}
            data-aos="zoom-in"
            data-aos-delay={i * 100}
            className="relative bg-[#1E1E1E] rounded-xl shadow-lg flex flex-col items-center overflow-hidden group w-full h-[340px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:scale-[1.05] hover:shadow-[0_0_25px_rgba(217,8,60,0.35)]"
          >
            {/* PREVIEW */}
            <div className="w-full h-[180px] flex items-center justify-center bg-[#181818]">
              {cert.type === "image" ? (
                <img
                  src={cert.file}
                  alt={cert.name}
                  className="w-full h-full object-cover rounded-t-xl transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <object
                  data={cert.file}
                  type="application/pdf"
                  className="w-full h-full rounded-t-xl pointer-events-none transition-transform duration-500 group-hover:scale-105"
                >
                  <FileText className="w-12 h-12 text-gray-400" />
                </object>
              )}
            </div>

            {/* CONTENT */}
            <div className="p-4 text-center flex flex-col justify-between flex-1 w-full">
              <p className="font-medium text-gray-100 text-base mb-2 line-clamp-2">
                {cert.name}
              </p>
              <button
                onClick={() => setSelectedCert(cert)}
                className="text-sm font-semibold px-4 py-2 border border-[#D9083C] rounded-md text-[#D9083C] transition-all duration-500 hover:bg-[#D9083C] hover:text-white"
              >
                {t[lang].view}
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* MODAL */}
      {typeof window !== "undefined" && createPortal(modal, document.body)}
      {/* ANIMATION STYLE */}
      <style jsx global>{`
        @keyframes modal-slide-up {
          from {
            transform: translateY(30px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
