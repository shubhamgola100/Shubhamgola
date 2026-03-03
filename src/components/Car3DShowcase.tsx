import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Move3d, Maximize2, Play, Pause } from 'lucide-react';

export function Car3DShowcase() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <section className="py-24 bg-gradient-to-b from-[#1A1A1A] to-[#0F0F0F] relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.05, 0.03]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF37] rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.03, 0.05, 0.03]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D4AF37] rounded-full blur-[120px]"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/20 border border-[#D4AF37] rounded-full mb-4">
            <Move3d className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37]">Interactive 3D Model</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-6">
            Experience in <span className="text-[#D4AF37]">3D Dimension</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '96px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-[#D4AF37] mx-auto mb-4"
          />
          <p className="text-gray-400 text-lg">Drag to rotate, scroll to zoom, and explore every detail</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-6xl mx-auto"
        >
          {/* 3D Model Container */}
          <div className="relative group">
            {/* Decorative corners */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -top-4 -left-4 w-16 h-16 border-l-2 border-t-2 border-[#D4AF37] z-10"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -top-4 -right-4 w-16 h-16 border-r-2 border-t-2 border-[#D4AF37] z-10"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -bottom-4 -left-4 w-16 h-16 border-l-2 border-b-2 border-[#D4AF37] z-10"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="absolute -bottom-4 -right-4 w-16 h-16 border-r-2 border-b-2 border-[#D4AF37] z-10"
            />

            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#D4AF37]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Sketchfab 3D Model */}
            <div className="relative border-2 border-[#2A2A2A] group-hover:border-[#D4AF37] transition-all duration-500 overflow-hidden bg-[#0A0A0A]">
              <div className="sketchfab-embed-wrapper">
                <iframe
                  title="Porsche GT3 RS - Luxury Car Showcase"
                  className="w-full h-[600px] md:h-[700px]"
                  frameBorder="0"
                  allowFullScreen
                  allow="autoplay; fullscreen; xr-spatial-tracking"
                  src="https://sketchfab.com/models/e738eae819c34d19a31dd066c45e0f3d/embed?autostart=1&ui_theme=dark&ui_controls=1&ui_infos=0&ui_inspector=0&ui_stop=0&ui_watermark=0&ui_hint=2&preload=1"
                />
              </div>

              {/* Model Info Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute bottom-4 left-4 bg-[#1A1A1A]/95 backdrop-blur-md border border-[#D4AF37]/50 px-6 py-3 z-10"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse" />
                  <div>
                    <div className="text-sm text-gray-400">Featured Model</div>
                    <div className="text-lg text-[#D4AF37]">Porsche GT3 RS</div>
                  </div>
                </div>
              </motion.div>

              {/* Fullscreen hint */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute top-4 right-4 bg-[#1A1A1A]/95 backdrop-blur-md border border-[#D4AF37]/50 px-4 py-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Maximize2 className="w-4 h-4 text-[#D4AF37]" />
                  <span>Click fullscreen for immersive view</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8"
          >
            {[
              { label: 'Engine Power', value: '520 HP' },
              { label: 'Top Speed', value: '320 km/h' },
              { label: 'Acceleration', value: '0-100 in 3.2s' },
              { label: 'Weight', value: '1,430 kg' }
            ].map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#D4AF37] p-6 text-center transition-all group"
              >
                <div className="text-sm text-gray-400 mb-2">{spec.label}</div>
                <div className="text-2xl text-[#D4AF37] group-hover:scale-110 transition-transform">{spec.value}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Instructions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="text-center mt-12"
          >
            <div className="inline-flex flex-wrap items-center justify-center gap-6 px-6 py-4 bg-[#1A1A1A] border border-[#2A2A2A]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 border-2 border-[#D4AF37] rounded-full flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 0.8, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-2 h-2 bg-[#D4AF37] rounded-full"
                  />
                </div>
                <span className="text-gray-400 text-sm md:text-base">Drag to Rotate</span>
              </div>
              <div className="w-px h-6 bg-[#2A2A2A]" />
              <div className="flex items-center gap-2">
                <Move3d className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-gray-400 text-sm md:text-base">Scroll to Zoom</span>
              </div>
              <div className="w-px h-6 bg-[#2A2A2A]" />
              <div className="flex items-center gap-2">
                <Maximize2 className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-gray-400 text-sm md:text-base">Fullscreen Available</span>
              </div>
            </div>
          </motion.div>

          {/* Credit */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
            className="text-center mt-6"
          >
            <p className="text-xs text-gray-600">
              3D Model by{' '}
              <a
                href="https://sketchfab.com/BlackSnow02"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-[#D4AF37] hover:underline"
              >
                Black Snow
              </a>
              {' '}on{' '}
              <a
                href="https://sketchfab.com"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-[#D4AF37] hover:underline"
              >
                Sketchfab
              </a>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
