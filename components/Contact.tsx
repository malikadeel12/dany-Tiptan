'use client';

import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaPlay, FaStar, FaCalendarAlt, FaUserTie, FaWhatsapp, FaLinkedin, FaInstagram, FaArrowRight } from 'react-icons/fa';
import { BsBuilding, BsHouseDoor, BsCalculator } from 'react-icons/bs';
import { useState, useRef } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    propertyInterest: '',
    budget: '',
    timeline: '',
    contactMethod: 'phone',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setSubmitSuccess(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitSuccess(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
        propertyInterest: '',
        budget: '',
        timeline: '',
        contactMethod: 'phone',
      });
    }, 3000);
  };

  return (
    <section id="contact" className="py-32 bg-gradient-to-br from-slate-900 via-luxury-charcoal to-black text-white relative overflow-hidden">
      
      {/* Premium Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Elegant Pattern */}
        <motion.div
          className="absolute inset-0 opacity-5"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 50px,
              rgba(212, 175, 55, 0.1) 50px,
              rgba(212, 175, 55, 0.1) 100px
            )`,
            backgroundSize: '200px 200px',
          }}
        />

        {/* Floating Elements */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-luxury-gold/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-luxury-gold/5 via-transparent to-luxury-gold/5" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Premium Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
            className="inline-block mb-6"
          >
            <div className="bg-action-green text-white px-6 py-2 rounded-full text-sm font-medium tracking-wider hover:bg-action-green/90 transition-colors">
              PREMIUM SERVICE
            </div>
          </motion.div>

          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-5xl md:text-6xl font-serif font-bold bg-gradient-to-r from-white via-white to-luxury-gold bg-clip-text text-transparent mb-6"
          >
            Let's Find Your Dream Home
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed"
          >
            Experience personalized real estate service with unmatched expertise and attention to detail
          </motion.p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid xl:grid-cols-5 gap-12 items-center">
          
          {/* Left Column - Contact Info (2/5 width) */}
          <div className="xl:col-span-2 space-y-8">
            
            {/* Agent Profile Card */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/10"
            >
              <div className="flex items-center gap-6 mb-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white">
                    <img
                      src="/dany.jpg"
                      alt="Dr. Danny L. Tipton"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-white">Dr. Danny L. Tipton</h3>
                  <p className="text-action-green font-medium">Realtor/Sales Associate | Iron Key Realty</p>
                  <p className="text-white/80 text-sm">Operating Partner at GT Home Solutions LLC</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 text-xs" />
                    ))}
                    <span className="text-white/70 text-sm ml-2">Active Reviews</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-white/80">
                  <FaUserTie className="text-action-green" />
                  <span>Dual Industry Expertise</span>
                </div>
                <div className="flex items-center gap-3 text-white/80">
                  <BsBuilding className="text-action-green" />
                  <span>6 Properties | $1.4M Portfolio</span>
                </div>
                <div className="flex items-center gap-3 text-white/80">
                  <FaStar className="text-action-green" />
                  <span>Kansas City Metro Area</span>
                </div>
                <div className="flex items-center gap-3 text-white/80">
                  <FaMapMarkerAlt className="text-action-green" />
                  <span>KS/MO State Line Coverage</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-3 mt-6">
                <motion.a
                  href="https://www.linkedin.com/in/dannyltipton"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-all duration-300"
                  title="LinkedIn"
                >
                  <FaLinkedin className="text-sm" />
                </motion.a>
                <motion.a
                  href="https://www.instagram.com/dannyltipton"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-pink-500 transition-all duration-300"
                  title="Instagram"
                >
                  <FaInstagram className="text-sm" />
                </motion.a>
                <motion.a
                  href="tel:816-809-8298"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-green-500 transition-all duration-300"
                  title="Call"
                >
                  <FaPhone className="text-sm" />
                </motion.a>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: BsCalculator, title: 'Mortgage Calculator', desc: 'Calculate payments' },
                { icon: FaCalendarAlt, title: 'Schedule Viewing', desc: 'Book appointment' },
                { icon: BsHouseDoor, title: 'Property Valuation', desc: 'Get free estimate' },
                { icon: FaPhone, title: 'Quick Call', desc: '15-min consultation' }
              ].map((action, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10 cursor-pointer hover:border-luxury-gold/50 transition-all duration-300"
                >
                  <action.icon className="text-action-green text-xl mb-2" />
                  <h4 className="text-white font-semibold text-sm mb-1">{action.title}</h4>
                  <p className="text-white/60 text-xs">{action.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Form (3/5 width) */}
          <div className="xl:col-span-3">
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/10"
            >
              <div className="mb-8">
                <h3 className="text-3xl font-serif font-bold text-white mb-2">Start Your Journey</h3>
                <p className="text-white/70">Fill out the form below and I'll get back to you within 2 hours</p>
              </div>

              {/* Success Message */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="mb-6 p-4 bg-green-500/20 border border-green-500/30 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <FaStar className="text-green-400" />
                      <span className="text-green-200">Thank you! I'll contact you within 2 hours.</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/80 text-sm mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-luxury-gold focus:outline-none transition-colors text-white placeholder-white/40"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-white/80 text-sm mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-luxury-gold focus:outline-none transition-colors text-white placeholder-white/40"
                      placeholder="(816) 809-8298"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-luxury-gold focus:outline-none transition-colors text-white placeholder-white/40"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Property Requirements */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/80 text-sm mb-2">Property Type</label>
                    <select
                      name="propertyInterest"
                      value={formData.propertyInterest}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-luxury-gold focus:outline-none transition-colors text-white"
                    >
                      <option value="" className="text-charcoal">Select Property Type</option>
                      <option value="luxury-home" className="text-charcoal">Luxury Home</option>
                      <option value="penthouse" className="text-charcoal">Penthouse</option>
                      <option value="villa" className="text-charcoal">Villa</option>
                      <option value="condo" className="text-charcoal">Condominium</option>
                      <option value="investment" className="text-charcoal">Investment Property</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white/80 text-sm mb-2">Budget Range</label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-luxury-gold focus:outline-none transition-colors text-white"
                    >
                      <option value="" className="text-charcoal">Select Budget</option>
                      <option value="1-2m" className="text-charcoal">$1M - $2M</option>
                      <option value="2-5m" className="text-charcoal">$2M - $5M</option>
                      <option value="5-10m" className="text-charcoal">$5M - $10M</option>
                      <option value="10m+" className="text-charcoal">$10M+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-luxury-gold focus:outline-none transition-colors text-white placeholder-white/40 resize-none"
                    placeholder="Tell me about your dream property..."
                  />
                </div>

                {/* Submit Button - Premium Style */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
                    isSubmitting 
                      ? 'bg-gray-600 cursor-not-allowed' 
                      : 'bg-gradient-to-br from-action-green via-green-500 to-green-600 hover:shadow-lg hover:shadow-action-green/25'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <FaArrowRight />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>

        {/* Trusted By Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <p className="text-white/60 text-sm mb-6">TRUSTED BY DISCERNING CLIENTS</p>
          <div className="flex justify-center items-center gap-8 opacity-60">
            {['Sotheby\'s', 'Coldwell Banker', 'Compass', 'Douglas Elliman'].map((brand, index) => (
              <motion.div
                key={index}
                whileHover={{ opacity: 1, scale: 1.05 }}
                className="text-white/40 hover:text-white transition-all duration-300"
              >
                <span className="text-lg font-serif">{brand}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}