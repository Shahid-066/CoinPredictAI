"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import ScrollCanvas from "@/components/ScrollCanvas";

export default function Page() {
  const { scrollYProgress } = useScroll();

  // Opacity transitions: [start, start + 0.1, end - 0.1, end] -> [0, 1, 1, 0]
  const opacityA = useTransform(scrollYProgress, [0, 0.1, 0.15, 0.25], [0, 1, 1, 0]);
  const yA = useTransform(scrollYProgress, [0, 0.1, 0.15, 0.25], [20, 0, 0, -20]);

  const opacityB = useTransform(scrollYProgress, [0.25, 0.35, 0.40, 0.50], [0, 1, 1, 0]);
  const yB = useTransform(scrollYProgress, [0.25, 0.35, 0.40, 0.50], [20, 0, 0, -20]);

  const opacityC = useTransform(scrollYProgress, [0.50, 0.60, 0.65, 0.75], [0, 1, 1, 0]);
  const yC = useTransform(scrollYProgress, [0.50, 0.60, 0.65, 0.75], [20, 0, 0, -20]);

  const opacityD = useTransform(scrollYProgress, [0.75, 0.85, 0.95, 1], [0, 1, 1, 0]);
  const yD = useTransform(scrollYProgress, [0.75, 0.85, 0.95, 1], [20, 0, 0, -20]);

  return (
    <main className="bg-[#050505] min-h-screen text-white font-sans selection:bg-white/20">
      <ScrollCanvas />
      
      <div className="fixed inset-0 pointer-events-none flex flex-col items-center justify-center z-20">
        
        {/* Beat A — 0–20% */}
        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
          style={{ opacity: opacityA, y: yA }}
        >
          <h1 className="text-7xl md:text-9xl font-semibold tracking-tighter text-white drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]">
            THE ENTITY
          </h1>
          <p className="mt-6 max-w-lg text-lg md:text-xl text-white/90 tracking-tight font-medium drop-shadow-[0_0_10px_rgba(0,0,0,0.9)]">
            A vision from the void, assembling before your eyes. Witness the evolution of form.
          </p>
        </motion.div>

        {/* Beat B — 25–45% */}
        <motion.div 
          className="absolute inset-y-0 left-0 w-full md:w-1/2 flex flex-col justify-center px-8 md:pl-24 lg:pl-32"
          style={{ opacity: opacityB, y: yB }}
        >
          <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-white drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]">
            Precision Core
          </h2>
          <p className="mt-6 max-w-sm text-base md:text-lg text-white/90 font-medium drop-shadow-[0_0_10px_rgba(0,0,0,0.9)]">
            Engineered through meticulous rendering, each fragment aligns precisely, showcasing an uncompromised structural integrity.
          </p>
        </motion.div>

        {/* Beat C — 50–70% */}
        <motion.div 
          className="absolute inset-y-0 right-0 w-full md:w-1/2 flex flex-col justify-center text-right px-8 md:pr-24 lg:pr-32"
          style={{ opacity: opacityC, y: yC }}
        >
          <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-white drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]">
            Fluid Force
          </h2>
          <p className="mt-6 max-w-sm ml-auto text-base md:text-lg text-white/90 font-medium drop-shadow-[0_0_10px_rgba(0,0,0,0.9)]">
            Kinetic energy bounds every piece. The dynamic states remain robust, blending agility with a raw, imposing aesthetic.
          </p>
        </motion.div>

        {/* Beat D — 75–100% */}
        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center pb-24 text-center px-4"
          style={{ opacity: opacityD, y: yD }}
        >
          <h2 className="text-6xl md:text-8xl font-semibold tracking-tighter text-white drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]">
            PERFECTION
          </h2>
          <p className="mt-6 max-w-md text-lg text-white/90 font-medium drop-shadow-[0_0_10px_rgba(0,0,0,0.9)]">
            The final form is fully realized. A masterpiece of design.
          </p>
          <button className="mt-12 px-10 py-4 rounded-full bg-white text-black font-semibold tracking-wide hover:bg-white/90 transition-all pointer-events-auto shadow-[0_0_40px_rgba(255,255,255,0.4)]">
            Discover More
          </button>
        </motion.div>
        
      </div>
    </main>
  );
}
