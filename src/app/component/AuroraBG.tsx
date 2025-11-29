"use client";

import { motion } from "framer-motion";

export default function AuroraBG() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 2 }}
        className="absolute inset-0"
      >
        {/* Layer 1 — Merah */}
        <motion.div
          className="absolute w-[140%] h-[60%] top-[-10%] left-[-20%] bg-[#d9083c] blur-[120px] opacity-50"
          animate={{
            x: ["0%", "10%", "-5%", "0%"],
            y: ["0%", "-10%", "5%", "0%"],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Layer 2 — Putih */}
        <motion.div
          className="absolute w-[140%] h-[70%] top-[20%] left-[10%] bg-white blur-[150px] opacity-30"
          animate={{
            x: ["0%", "-15%", "10%", "0%"],
            y: ["0%", "10%", "-5%", "0%"],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Layer 3 — Merah */}
        <motion.div
          className="absolute w-[140%] h-[50%] bottom-[-10%] right-[-20%] bg-[#d9083c] blur-[140px] opacity-40"
          animate={{
            x: ["0%", "8%", "-8%", "0%"],
            y: ["0%", "-5%", "10%", "0%"],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
}
