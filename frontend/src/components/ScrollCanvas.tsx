"use client";

import { useRef, useEffect, useState } from "react";
import { useScroll, useSpring, useTransform, motion } from "framer-motion";

const FRAME_COUNT = 203; // Total frames (0 to 202)

export default function ScrollCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  // Scroll tracking (0 to 1 over the duration of the container limit)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Spring to smooth out fast scrolling
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Calculate current frame index based on smoothed scroll progress
  const frameIndex = useTransform(smoothProgress, [0, 1], [0, FRAME_COUNT - 1]);
  const scrollIndicatorOpacity = useTransform(smoothProgress, [0, 0.05], [1, 0]);

  useEffect(() => {
    // Preload images silently in background
    const loadedImages: HTMLImageElement[] = [];

    const preloadImages = async () => {
      const promises = Array.from({ length: FRAME_COUNT }).map((_, idx) => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          img.src = `/sequence/frame_${idx}.jpg`;
          img.onload = () => {
            loadedImages[idx] = img;
            resolve();
          };
          img.onerror = () => resolve(); // fail silently, continue loading others
        });
      });

      await Promise.all(promises);
      setImages(loadedImages);
    };

    preloadImages();
    return () => { setImages([]) };
  }, []);

  // Frame rendering logic
  useEffect(() => {
    if (images.length === 0) return; // wait until loaded to play animation without explicitly blocking UI
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let resizeObserver: ResizeObserver;

    const render = () => {
      const currentIndexFloat = frameIndex.get();
      const currentIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.floor(currentIndexFloat))
      );
      
      const img = images[currentIndex];
      if (img) {
        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, canvas.width, canvas.height); // Seamless match background

        // Full screen animation (cover logic)
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const drawWidth = img.width * scale;
        const drawHeight = img.height * scale;
        const x = (canvas.width - drawWidth) / 2;
        const y = (canvas.height - drawHeight) / 2;
        
        // Smoothing
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        
        ctx.drawImage(img, x, y, drawWidth, drawHeight);

        // Remove watermark at bottom right corner
        ctx.fillStyle = "#050505";
        ctx.fillRect(
          x + drawWidth - (300 * scale),
          y + drawHeight - (80 * scale),
          300 * scale,
          80 * scale
        );
      }
      
      animationFrameId = requestAnimationFrame(render);
    };

    // Configure resize observer to keep canvas perfectly scaled.
    resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
         canvas.width = entry.contentRect.width;
         canvas.height = entry.contentRect.height;
      }
    });

    if (canvas.parentElement) {
       resizeObserver.observe(canvas.parentElement);
    }

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [images, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full bg-[#050505]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2"
          style={{ opacity: scrollIndicatorOpacity }}
        >
          <span className="text-white/40 text-xs tracking-widest uppercase mb-2">Scroll to Explore</span>
          <motion.div 
            className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent"
            animate={{ y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
        </motion.div>

        {/* The Magic Canvas */}
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full object-contain"
        />
        
      </div>
    </div>
  );
}
