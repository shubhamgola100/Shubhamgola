import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Users, DollarSign, Headphones, CreditCard } from 'lucide-react';

const features = [
  {
    icon: CheckCircle,
    title: 'Unmatched Quality',
    description: 'Every vehicle is certified and inspected under strict luxury standards.'
  },
  {
    icon: Users,
    title: 'Personalized Buying Experience',
    description: 'VIP showroom visits, private test drives, and dedicated sales experts.'
  },
  {
    icon: DollarSign,
    title: 'Transparent Luxury Pricing',
    description: 'No hidden charges. Just premium cars at fair, honest pricing.'
  },
  {
    icon: Headphones,
    title: 'Premium After-Sales Support',
    description: '24x7 assistance, service scheduling, and maintenance packages.'
  },
  {
    icon: CreditCard,
    title: 'Finance & Leasing Options',
    description: 'Exclusive plans tailored for luxury buyers.'
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#0F0F0F] via-[#1A1A1A] to-[#0F0F0F] relative overflow-hidden">
      {/* Animated background circles */}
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
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF37] rounded-full blur-[150px]"
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl mb-6"
          >
            Why Choose <span className="text-[#D4AF37]">Us?</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '96px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-[#D4AF37] mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group p-8 bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#D4AF37] transition-all duration-300 relative overflow-hidden"
              >
                {/* Animated background gradient on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={false}
                />

                {/* Number indicator */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 0.1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                  className="absolute top-4 right-4 text-6xl text-[#D4AF37] opacity-10"
                >
                  {index + 1}
                </motion.div>

                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  className="w-16 h-16 bg-[#D4AF37]/10 flex items-center justify-center mb-6 group-hover:bg-[#D4AF37] transition-colors relative z-10"
                >
                  <Icon className="w-8 h-8 text-[#D4AF37] group-hover:text-black transition-colors" />
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                  className="text-xl mb-3 text-white group-hover:text-[#D4AF37] transition-colors relative z-10"
                >
                  ⭐ {feature.title}
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                  className="text-gray-400 leading-relaxed relative z-10"
                >
                  {feature.description}
                </motion.p>

                {/* Animated corner lines */}
                <motion.div
                  className="absolute top-0 left-0 w-0 h-0.5 bg-[#D4AF37] group-hover:w-12 transition-all duration-300"
                  initial={false}
                />
                <motion.div
                  className="absolute top-0 left-0 w-0.5 h-0 bg-[#D4AF37] group-hover:h-12 transition-all duration-300"
                  initial={false}
                />
                <motion.div
                  className="absolute bottom-0 right-0 w-0 h-0.5 bg-[#D4AF37] group-hover:w-12 transition-all duration-300"
                  initial={false}
                />
                <motion.div
                  className="absolute bottom-0 right-0 w-0.5 h-0 bg-[#D4AF37] group-hover:h-12 transition-all duration-300"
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