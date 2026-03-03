import React from 'react';
import { motion } from 'framer-motion';
import { Award, Shield, TrendingUp } from 'lucide-react';

export function About() {
  const stats = [
    { icon: Award, value: '15+', label: 'Years of Excellence' },
    { icon: Shield, value: '100%', label: 'Certified Vehicles' },
    { icon: TrendingUp, value: '5000+', label: 'Happy Customers' }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-[#0F0F0F] to-[#1A1A1A] relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.03, 0.06, 0.03]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37] rounded-full blur-[150px]"
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl mb-6">
              About <span className="text-[#D4AF37]">the Brand</span>
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '96px' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-1 bg-[#D4AF37] mx-auto mb-8"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-300 mb-6 leading-relaxed"
          >
            At <span className="text-[#D4AF37]">Prestige Motors</span>, we believe luxury is more than a feature—it's an experience.
          </motion.p>

          {[
            "We bring you a curated selection of world-class luxury vehicles, combining advanced engineering, timeless design, and cutting-edge technology.",
            "From premium sedans and sports coupes to elite SUVs, our collection redefines sophistication on every road.",
            "With seamless service, transparent pricing, and unmatched customer experience, we help you drive home a symbol of success."
          ].map((text, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
              className="text-lg text-gray-400 leading-relaxed mb-6"
            >
              {text}
            </motion.p>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="relative group text-center p-8 bg-[#1A1A1A] border border-[#D4AF37]/20 hover:border-[#D4AF37] transition-all overflow-hidden"
            >
              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                initial={false}
              />

              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                className="relative z-10"
              >
                <stat.icon className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
              </motion.div>

              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
                className="text-4xl text-[#D4AF37] mb-2 relative z-10"
              >
                {stat.value}
              </motion.div>

              <div className="text-gray-400 relative z-10">{stat.label}</div>

              {/* Animated corner accents */}
              <motion.div
                className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-[#D4AF37]"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.2 + 0.7 }}
              />
              <motion.div
                className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-[#D4AF37]"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.2 + 0.7 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}