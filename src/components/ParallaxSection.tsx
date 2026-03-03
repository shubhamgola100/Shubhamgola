import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Gauge, Zap, Shield } from 'lucide-react';

export function ParallaxSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0F0F0F]">
      {/* Background layer with parallax */}
      <motion.div
        style={{ y: y2, opacity }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#D4AF37]/10 via-transparent to-[#D4AF37]/10" />
      </motion.div>

      {/* Car image with parallax and scale */}
      <motion.div
        style={{ y: y1, scale, opacity }}
        className="relative z-10 w-full max-w-6xl px-4"
      >
        <div className="relative">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1742056024244-02a093dae0b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcG9ydHMlMjBjYXJ8ZW58MXx8fHwxNzY0NTkzMzc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Luxury Car Parallax"
            className="w-full h-auto object-contain drop-shadow-2xl"
          />

          {/* Floating feature cards */}
          <motion.div
            style={{ y: y1 }}
            className="absolute top-20 left-10 bg-[#1A1A1A]/90 backdrop-blur-sm border border-[#D4AF37] p-6"
          >
            <Gauge className="w-8 h-8 text-[#D4AF37] mb-2" />
            <div className="text-sm text-gray-400">Max Speed</div>
            <div className="text-2xl text-white">340 km/h</div>
          </motion.div>

          <motion.div
            style={{ y: y2 }}
            className="absolute top-40 right-10 bg-[#1A1A1A]/90 backdrop-blur-sm border border-[#D4AF37] p-6"
          >
            <Zap className="w-8 h-8 text-[#D4AF37] mb-2" />
            <div className="text-sm text-gray-400">Acceleration</div>
            <div className="text-2xl text-white">0-100 in 2.9s</div>
          </motion.div>

          <motion.div
            style={{ y: y1 }}
            className="absolute bottom-20 left-1/2 -translate-x-1/2 bg-[#1A1A1A]/90 backdrop-blur-sm border border-[#D4AF37] p-6"
          >
            <Shield className="w-8 h-8 text-[#D4AF37] mb-2 mx-auto" />
            <div className="text-sm text-gray-400 text-center">Safety Rating</div>
            <div className="text-2xl text-white text-center">5-Star</div>
          </motion.div>
        </div>
      </motion.div>

      {/* Animated particles */}
      {[...Array(20)].map((_, i) => {
        const yTransform = useTransform(scrollYProgress, [0, 1], [0, (i % 2 === 0 ? -200 : 200)]);
        return (
          <motion.div
            key={i}
            style={{
              y: yTransform,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5
            }}
            className="absolute w-1 h-1 bg-[#D4AF37] rounded-full"
          />
        );
      })}
    </section>
  );
}