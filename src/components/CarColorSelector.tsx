import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Palette } from 'lucide-react';

const carColors = [
  {
    name: 'Midnight Black',
    color: '#000000',
    image: 'https://images.unsplash.com/photo-1742056024244-02a093dae0b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcG9ydHMlMjBjYXJ8ZW58MXx8fHwxNzY0NTkzMzc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Racing Red',
    color: '#DC2626',
    image: 'https://images.unsplash.com/photo-1762295200311-d97c5251811c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBsdXh1cnklMjBjYXIlMjBzaWRlfGVufDF8fHx8MTc2NDY2MjkwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Ocean Blue',
    color: '#2563EB',
    image: 'https://images.unsplash.com/photo-1569021476330-3545605d7062?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwbHV4dXJ5JTIwY2FyJTIwc2lkZXxlbnwxfHx8fDE3NjQ2NjI5MDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Pearl White',
    color: '#F8F8F8',
    image: 'https://images.unsplash.com/photo-1730542254054-b13c967dad56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMGx1eHVyeSUyMGNhciUyMHNpZGV8ZW58MXx8fHwxNzY0NjYyOTA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Metallic Silver',
    color: '#9CA3AF',
    image: 'https://images.unsplash.com/photo-1708063786668-925a5baf7444?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBsdXh1cnklMjBjYXIlMjBzaWRlfGVufDF8fHx8MTc2NDY2MjkwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
];

export function CarColorSelector() {
  const [selectedColor, setSelectedColor] = useState(0);

  return (
    <section id="color-selector" className="py-24 bg-gradient-to-b from-[#0F0F0F] to-[#1A1A1A] overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/20 border border-[#D4AF37] rounded-full mb-4">
            <Palette className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37]">Color Your Dream</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-6">
            Choose Your <span className="text-[#D4AF37]">Perfect Color</span>
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto"></div>
        </motion.div>

        {/* Car Display */}
        <div className="relative max-w-5xl mx-auto mb-12 h-[500px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedColor}
              initial={{ opacity: 0, x: 100, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -100, scale: 0.8 }}
              transition={{ 
                duration: 0.7,
                ease: [0.43, 0.13, 0.23, 0.96]
              }}
              className="relative w-full h-full"
            >
              <ImageWithFallback
                src={carColors[selectedColor].image}
                alt={carColors[selectedColor].name}
                className="w-full h-full object-contain drop-shadow-2xl"
              />
              
              {/* Color glow effect */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                className="absolute inset-0 blur-3xl"
                style={{
                  background: `radial-gradient(circle at center, ${carColors[selectedColor].color}, transparent)`
                }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Selected Color Name */}
          <motion.div
            key={`name-${selectedColor}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 px-6 py-3 bg-[#1A1A1A] border border-[#D4AF37]"
          >
            <span className="text-2xl text-[#D4AF37]">{carColors[selectedColor].name}</span>
          </motion.div>
        </div>

        {/* Color Selector Buttons */}
        <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
          {carColors.map((car, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedColor(index)}
              className={`relative group ${
                selectedColor === index ? 'ring-4 ring-[#D4AF37]' : ''
              }`}
            >
              <div
                className="w-16 h-16 rounded-full border-4 border-white shadow-lg transition-all"
                style={{ backgroundColor: car.color }}
              />
              
              {selectedColor === index && (
                <motion.div
                  layoutId="colorSelector"
                  className="absolute inset-0 rounded-full"
                  style={{ boxShadow: `0 0 30px ${car.color}` }}
                />
              )}

              {/* Tooltip */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <span className="text-xs text-gray-400">{car.name}</span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Animated decorative elements */}
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-20 right-10 w-32 h-32 border-4 border-[#D4AF37]/20 rounded-full"
        />
      </div>
    </section>
  );
}
