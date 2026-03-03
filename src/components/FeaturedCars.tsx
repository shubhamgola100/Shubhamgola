import React from 'react';
import { motion } from 'framer-motion';
import { Car, Zap, Truck, Sparkles, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const carCategories = [
  {
    icon: Car,
    title: 'Premium Sedans',
    description: 'Elegant, comfortable, and technologically advanced. Perfect for business class travel and everyday Royal comfort.',
    image: 'https://images.unsplash.com/photo-1547731269-e4073e054f12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzZWRhbiUyMGludGVyaW9yfGVufDF8fHx8MTc2NDY2MjU4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-blue-900/20 to-transparent'
  },
  {
    icon: Sparkles,
    title: 'Sports Cars',
    description: 'Adrenaline meets artistry. Engineered for performance, crafted for thrill-seekers.',
    image: 'https://images.unsplash.com/photo-1622945772259-d25c5a437f47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwc3BvcnRzJTIwY291cGV8ZW58MXx8fHwxNzY0NjYyNTgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-red-900/20 to-transparent'
  },
  {
    icon: Truck,
    title: 'Luxury SUVs',
    description: 'Powerful, bold, and commanding. Designed for families that demand luxury with strength.',
    image: 'https://images.unsplash.com/photo-1739950075618-f9ae2f90b0c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBTVVYlMjBibGFja3xlbnwxfHx8fDE3NjQ2NDA3NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-gray-900/20 to-transparent'
  },
  {
    icon: Zap,
    title: 'Electric Luxury',
    description: 'Silent, sustainable, and supercharged with futuristic tech.',
    image: 'https://images.unsplash.com/photo-1696276939049-15504f8b5d48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGx1eHVyeSUyMGNhcnxlbnwxfHx8fDE3NjQ2NjI1ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-green-900/20 to-transparent'
  }
];

export function FeaturedCars() {
  return (
    <section id="collection" className="py-24 bg-[#0F0F0F] relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        animate={{
          rotate: 360
        }}
        transition={{
          duration: 50,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-[#D4AF37]/5 rounded-full"
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-2 bg-[#D4AF37]/20 border border-[#D4AF37] rounded-full mb-4"
          >
            <span className="text-[#D4AF37]">🔥 Our Exclusive Collection</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl mb-6"
          >
            Featured <span className="text-[#D4AF37]">Luxury Cars</span>
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '96px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-1 bg-[#D4AF37] mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {carCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#D4AF37] transition-all duration-500 cursor-pointer"
              >
                {/* Shimmer effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.8 }}
                />

                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7 }}
                  >
                    <ImageWithFallback
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.gradient}`}></div>
                  
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
                    whileHover={{ rotate: 360 }}
                    className="absolute top-4 right-4 w-12 h-12 bg-[#D4AF37] flex items-center justify-center"
                  >
                    <Icon className="w-6 h-6 text-black" />
                  </motion.div>

                  {/* Hover overlay */}
                  <motion.div
                    className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                    initial={false}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      className="text-white text-lg"
                    >
                      View Details
                    </motion.div>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6 relative z-10">
                  <motion.h3
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.15 + 0.4 }}
                    className="text-2xl mb-3 text-[#D4AF37]"
                  >
                    {category.title}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.15 + 0.5 }}
                    className="text-gray-400 leading-relaxed"
                  >
                    {category.description}
                  </motion.p>

                  <motion.div
                    className="mt-4 flex items-center text-[#D4AF37] group-hover:translate-x-2 transition-transform"
                    whileHover={{ x: 10 }}
                  >
                    <span>Explore Collection</span>
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </motion.div>
                </div>

                {/* Corner decorations */}
                <motion.div
                  className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={false}
                />
                <motion.div
                  className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={false}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}