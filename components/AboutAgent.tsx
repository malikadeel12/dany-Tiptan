'use client';

import { motion } from 'framer-motion';
import { FaAward, FaHandshake, FaStar, FaQuoteLeft } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';

export default function AboutAgent() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { icon: FaAward, number: '6', label: 'Properties Owned' },
    { icon: FaHandshake, number: '$1.4M', label: 'Investment Portfolio' },
    { icon: FaStar, number: 'Dual', label: 'Industry Expertise' },
  ];

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 opacity-5"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.3), transparent)',
        }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 opacity-5"
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, -90, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.3), transparent)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Agent Image */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/abou.png"
                alt="Dr. Danny L. Tipton - Real Estate Agent"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center text-white text-2xl">
                  DT
                </div>
                <div>
                  <h4 className="font-bold text-charcoal">Dr. Danny L. Tipton</h4>
                  <p className="text-luxury-gold text-sm">Iron Key Realty</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Agent Content */}
          <motion.div
            ref={ref}
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-charcoal mb-4">
                Meet Your Trusted Real Estate Advisor
              </h2>
              <div className="w-20 h-1 bg-action-green rounded-full" />
            </div>

            <p className="text-lg text-charcoal/80 leading-relaxed">
              As a Realtor/Sales Associate at Iron Key Realty and Operating Partner at GT Home Solutions LLC, I bring unique dual-industry expertise from both education and real estate. Based in the Kansas City metro area, I work seamlessly across both sides of the Kansas/Missouri state line to serve clients throughout the region.
            </p>

            <p className="text-charcoal/70 leading-relaxed">
              My real-world experience as a real estate investor with 6 properties across 3 holding companies and $1.4M in recorded mortgage exposure gives me invaluable insight into both buying and selling. I transitioned from education to real estate to help people in a different way, combining my passion for service with deep market knowledge. Whether you're a first-time homebuyer or a seasoned investor, I provide comprehensive guidance through every step of your real estate journey.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 py-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 20, opacity: 0 }}
                  animate={inView ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-serif font-bold text-luxury-gold mb-1">
                    {stat.number}
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <stat.icon className="text-luxury-charcoal" />
                    <span className="text-sm text-charcoal/70">{stat.label}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Testimonial */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative bg-luxury-beige p-6 rounded-2xl shadow-lg"
            >
              <FaQuoteLeft className="absolute top-4 left-4 text-luxury-gold text-3xl opacity-20" />
              <p className="text-charcoal/80 italic mb-4">
                "Danny's unique background in both education and real estate, combined with his personal investment experience, provided us with insights we couldn't find elsewhere. His knowledge of the Kansas City market and dedication to helping clients navigate the real estate process is unmatched."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-luxury-gold rounded-full flex items-center justify-center text-white font-bold">
                  KC
                </div>
                <div>
                  <p className="font-semibold text-charcoal">Kansas City Client</p>
                  <p className="text-sm text-charcoal/70">Verified Review</p>
                </div>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg px-10 py-4"
            >
              Schedule a Consultation
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

