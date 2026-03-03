import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export function CustomerExperience() {
  const steps = [
    {
      number: 1,
      title: 'Consultation',
      description: 'Understand your needs & preferences'
    },
    {
      number: 2,
      title: 'Selection',
      description: 'Choose from our premium collection'
    },
    {
      number: 3,
      title: 'Test Drive',
      description: 'Experience the luxury firsthand'
    },
    {
      number: 4,
      title: 'Delivery',
      description: 'Ceremonial handover to you'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-[#1A1A1A] to-[#0F0F0F] relative overflow-hidden">
      {/* Decorative Elements */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.03, 0.06, 0.03]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-0 left-0 w-64 h-64 bg-[#D4AF37] rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.03, 0.06, 0.03]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4
        }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl"
      />

      {/* Animated grid background */}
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
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/20 border border-[#D4AF37] rounded-full mb-6"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            </motion.div>
            <span className="text-[#D4AF37]">Exceptional Service</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl mb-6"
          >
            Luxury Begins the Moment You
            <br />
            <span className="text-[#D4AF37]">Enter Our Showroom</span>
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '96px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-1 bg-[#D4AF37] mx-auto mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-xl text-gray-300 mb-6 leading-relaxed"
          >
            From your first consultation to the final delivery, we ensure a smooth, personalized, and stress-free experience.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-lg text-gray-400 leading-relaxed"
          >
            Each car is delivered with full ceremonial presentation—because your journey deserves grandeur.
          </motion.p>

          {/* Experience Steps */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.15 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="relative group"
              >
                {/* Connecting line (except for last item) */}
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 1 + index * 0.15 }}
                    className="hidden md:block absolute top-8 left-[calc(50%+32px)] w-full h-0.5 bg-[#D4AF37]/30"
                  />
                )}

                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.15 }}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  className="w-16 h-16 bg-[#D4AF37] text-black flex items-center justify-center mx-auto mb-4 text-2xl relative z-10 group-hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-shadow"
                >
                  <motion.span
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.5
                    }}
                  >
                    {step.number}
                  </motion.span>
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.9 + index * 0.15 }}
                  className="text-lg mb-2 text-white group-hover:text-[#D4AF37] transition-colors"
                >
                  {step.title}
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 1 + index * 0.15 }}
                  className="text-sm text-gray-400"
                >
                  {step.description}
                </motion.p>

                {/* Decorative accent on hover */}
                <motion.div
                  className="absolute inset-0 border-2 border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={false}
                />
              </motion.div>
            ))}
          </div>

          {/* Additional animated decoration */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-12"
          >
            <motion.div
              animate={{
                boxShadow: [
                  '0 0 20px rgba(212, 175, 55, 0.2)',
                  '0 0 40px rgba(212, 175, 55, 0.4)',
                  '0 0 20px rgba(212, 175, 55, 0.2)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block px-8 py-4 bg-[#1A1A1A] border border-[#D4AF37]/30"
            >
              <span className="text-[#D4AF37]">✨ Your Premium Experience Awaits</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
