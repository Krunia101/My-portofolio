/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";
import { useCallback } from "react";

export default function ParticlesBG() {
  const particlesInit = useCallback(async (engine: any) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      className="absolute inset-0"
      options={{
        background: { color: { value: "#121212" } },
        fpsLimit: 60,
        detectRetina: true,
        interactivity: {
          events: {
            onHover: { enable: true, mode: "repulse" },
            onClick: { enable: true, mode: "push" },
          },
          modes: {
            repulse: { distance: 100, duration: 0.3 },
            push: { quantity: 3 },
          },
        },
        particles: {
          number: {
            value: 45, // 🧠 Lebih sedikit partikel
            density: { enable: true, area: 800 },
          },
          color: { value: "#D9083C" },
          links: {
            enable: true,
            distance: 140,
            color: "#D9083C",
            opacity: 0.5, // lebih solid
            width: 1.2, // agak tebal
          },
          move: {
            enable: true,
            speed: 0.6,
            direction: "none",
            random: false,
            straight: false,
            outModes: { default: "out" },
          },
          opacity: {
            value: 0.7,
            animation: { enable: false },
          },
          shape: { type: "circle" },
          size: {
            value: { min: 2, max: 5 },
            animation: { enable: false },
          },
        },
      }}
    />
  );
}
