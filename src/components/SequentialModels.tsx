import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const carModels = [
  {
    name: 'Prestige Elite GT',
    type: 'Sports Coupe',
    power: '650 HP',
    speed: '0-60 in 3.2s',
    price: '₹2.5 Cr',
    image: 'https://images.unsplash.com/photo-1622945772259-d25c5a437f47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwc3BvcnRzJTIwY291cGV8ZW58MXx8fHwxNzY0NjYyNTgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Royal Sedan X',
    type: 'Luxury Sedan',
    power: '450 HP',
    speed: '0-60 in 4.5s',
    price: '₹1.8 Cr',
    image: 'https://images.unsplash.com/photo-1547731269-e4073e054f12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzZWRhbiUyMGludGVyaW9yfGVufDF8fHx8MTc2NDY2MjU4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Titan SUV Pro',
    type: 'Luxury SUV',
    power: '550 HP',
    speed: '0-60 in 4.0s',
    price: '₹2.2 Cr',
    image: 'https://images.unsplash.com/photo-1739950075618-f9ae2f90b0c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBTVVYlMjBibGFja3xlbnwxfHx8fDE3NjQ2NDA3NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Quantum E-Drive',
    type: 'Electric Luxury',
    power: '700 HP',
    speed: '0-60 in 2.8s',
    price: '₹3.0 Cr',
    image: 'https://images.unsplash.com/photo-1696276939049-15504f8b5d48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGx1eHVyeSUyMGNhcnxlbnwxfHx8fDE3NjQ2NjI1ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
];

export function SequentialModels() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carModels.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const nextModel = () => {
    setCurrentIndex((prev) => (prev + 1) % carModels.length);
  };

  const prevModel = () => {
    setCurrentIndex((prev) => (prev - 1 + carModels.length) % carModels.length);
  };

  return (
    <section className="py-24 bg-[#0F0F0F] relative overflow-hidden">
      {/* Animated background grid */}
      <motion.div
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%']
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-[#D4AF37]/20 border border-[#D4AF37] rounded-full mb-4">
            <span className="text-[#D4AF37]">Sequential Showcase</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-6">
            Discover Our <span className="text-[#D4AF37]">Premium Models</span>
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto"></div>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Main Car Display */}
          <div className="relative h-[600px] mb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 200, rotateY: 45 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -200, rotateY: -45 }}
                transition={{ 
                  duration: 0.8,
                  ease: [0.43, 0.13, 0.23, 0.96]
                }}
                className="absolute inset-0"
              >
                <div className="relative w-full h-full">
                  <ImageWithFallback
                    src={carModels[currentIndex].image}
                    alt={carModels[currentIndex].name}
                    className="w-full h-full object-contain drop-shadow-2xl"
                  />

                  {/* Car Info Overlay */}
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-8"
                  >
                    <div className="max-w-4xl mx-auto">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '100px' }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="h-1 bg-[#D4AF37] mb-4"
                      />
                      <h3 className="text-4xl md:text-5xl mb-2 text-white">{carModels[currentIndex].name}</h3>
                      <p className="text-xl text-[#D4AF37] mb-6">{carModels[currentIndex].type}</p>
                      
                      <div className="grid grid-cols-3 gap-4 max-w-2xl">
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6 }}
                          className="bg-[#1A1A1A] p-4 border border-[#D4AF37]/30"
                        >
                          <div className="text-sm text-gray-400">Power</div>
                          <div className="text-xl text-white">{carModels[currentIndex].power}</div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.7 }}
                          className="bg-[#1A1A1A] p-4 border border-[#D4AF37]/30"
                        >
                          <div className="text-sm text-gray-400">Speed</div>
                          <div className="text-xl text-white">{carModels[currentIndex].speed}</div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.8 }}
                          className="bg-[#1A1A1A] p-4 border border-[#D4AF37]/30"
                        >
                          <div className="text-sm text-gray-400">Starting at</div>
                          <div className="text-xl text-[#D4AF37]">{carModels[currentIndex].price}</div>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={prevModel}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#1A1A1A]/80 backdrop-blur-sm border border-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all group z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextModel}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#1A1A1A]/80 backdrop-blur-sm border border-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all group z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Auto-play toggle */}
            <button
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              className="absolute top-4 right-4 w-12 h-12 bg-[#1A1A1A]/80 backdrop-blur-sm border border-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all z-10"
            >
              {isAutoPlay ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>
          </div>

          {/* Model Indicators */}
          <div className="flex justify-center gap-3">
            {carModels.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className="relative"
                whileHover={{ scale: 1.2 }}
              >
                <div
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-[#D4AF37] w-12'
                      : 'bg-gray-600 w-8 hover:bg-gray-500'
                  }`}
                />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
