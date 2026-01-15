'use client';

import { motion } from 'framer-motion';
import { FaChevronDown, FaHome, FaHandshake, FaMapMarkerAlt, FaShieldAlt, FaAward, FaUsers, FaArrowRight, FaPhone, FaEnvelope } from 'react-icons/fa';
import Link from 'next/link';
import { useState } from 'react';

export default function Hero() {
  const dannyImage = '/about.png';
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', reason: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setFormData({ name: '', email: '', phone: '', reason: '' });
  };

  return (
    <section id="home" className="relative min-h-screen bg-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute inset-0 z-[1]"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(105, 190, 40, 0.03) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(105, 190, 40, 0.03) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(105, 190, 40, 0.03) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[75vh]">
          
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center space-y-5"
          >
            {/* Headline */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-3"
            >
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-primary font-bold text-college-navy leading-[1.2]">
                Your Trusted Real<br />
                Estate Expert in<br />
                <span className="mt-1 inline-block">Kansas & Missouri</span>
              </h1>
              <div className="w-20 h-1 bg-action-green"></div>
              <p className="text-lg md:text-xl font-secondary font-semibold text-college-navy/90">
                Danny Tipton | GT Home Solutions
              </p>
            </motion.div>
          
            {/* Description */}
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-sm md:text-base text-gray-700 leading-relaxed max-w-xl"
            >
              Helping buyers and sellers across Kansas & Missouri with dual-industry expertise, personal investment experience, and a commitment to your success.
            </motion.p>

            {/* Areas Served */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex items-center gap-3 text-college-navy pt-2"
            >
              <FaMapMarkerAlt className="text-action-green text-2xl md:text-3xl flex-shrink-0" />
              <span className="text-base md:text-lg lg:text-xl font-bold">
                Serving: <span className="text-action-green font-extrabold">Kansas & Missouri</span>
              </span>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 pt-2"
            >
              <Link href="/buyers">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-college-navy text-white font-semibold px-6 py-3 rounded-lg flex items-center justify-center gap-2 text-sm transition-all duration-300 hover:bg-college-navy/90 hover:shadow-lg w-full sm:w-auto"
                >
                  <FaHome className="text-xs" /> Buy a Home
                </motion.button>
              </Link>
              
              <Link href="/sellers">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-action-green text-white font-semibold px-6 py-3 rounded-lg flex items-center justify-center gap-2 text-sm transition-all duration-300 hover:bg-action-green/90 hover:shadow-lg w-full sm:w-auto"
                >
                  <FaHandshake className="text-xs" /> Sell a Home
                </motion.button>
              </Link>
            </motion.div>

            {/* Trust Signals */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="grid grid-cols-3 gap-3 pt-4"
            >
              <div className="text-center">
                <FaAward className="text-action-green text-xl mx-auto mb-1" />
                <p className="text-xs font-semibold text-college-navy">6 Properties</p>
                <p className="text-[10px] text-gray-600">Owned</p>
              </div>
              <div className="text-center">
                <FaShieldAlt className="text-action-green text-xl mx-auto mb-1" />
                <p className="text-xs font-semibold text-college-navy">$1.4M</p>
                <p className="text-[10px] text-gray-600">Portfolio</p>
              </div>
              <div className="text-center">
                <FaUsers className="text-action-green text-xl mx-auto mb-1" />
                <p className="text-xs font-semibold text-college-navy">Dual</p>
                <p className="text-[10px] text-gray-600">Expertise</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Danny's Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative pt-12"
          >
            <div className="relative h-[500px] lg:h-[600px] overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={dannyImage}
                alt="Danny Tipton - GT Home Solutions"
                className="w-full h-full object-cover object-center"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              
              {/* Danny's Info Card */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="absolute bottom-6 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-action-green">
                    <img src={dannyImage} alt="Danny Tipton" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-bold text-college-navy text-base">Dr. Danny L. Tipton</h3>
                    <p className="text-action-green text-xs font-medium">GT Home Solutions</p>
                    <p className="text-gray-600 text-[10px]">Iron Key Realty</p>
                  </div>
                </div>
                <p className="text-xs text-gray-700 mb-2">
                  Realtor/Sales Associate with dual-industry expertise from education and real estate. Based in Kansas City metro area, serving both Kansas and Missouri.
                </p>
                <div className="flex gap-2">
                  <a href="tel:816-809-8298" className="flex-1 bg-college-navy text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-college-navy/90 transition-colors flex items-center justify-center gap-1">
                    <FaPhone className="text-xs" /> Call Now
                  </a>
                  <Link href="/about" className="flex-1 bg-action-green text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-action-green/90 transition-colors flex items-center justify-center gap-1">
                    Learn More
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="relative pb-4 pt-16 text-center"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-charcoal text-sm font-medium">Scroll to explore</span>
            <FaChevronDown className="text-charcoal text-lg" />
          </motion.div>
        </motion.div>

        {/* Buyer & Seller Pathways */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-12 grid md:grid-cols-2 gap-6"
        >
          <Link href="/buyers" className="group">
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-gradient-to-br from-college-navy to-college-navy/90 p-6 rounded-2xl text-white shadow-xl"
            >
              <FaHome className="text-3xl mb-3 text-action-green" />
              <h3 className="text-xl font-bold mb-2">Buying a Home?</h3>
              <p className="text-white/90 mb-3 text-sm">
                Whether you're a first-time buyer, senior, or looking for luxury or standard homes, I'll guide you through every step.
              </p>
              <div className="flex items-center gap-2 text-action-green font-semibold text-sm">
                Explore Buyer Resources <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          </Link>

          <Link href="/sellers" className="group">
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-gradient-to-br from-college-navy to-college-navy/90 p-6 rounded-2xl text-white shadow-xl"
            >
              <FaHandshake className="text-3xl mb-3 text-action-green" />
              <h3 className="text-xl font-bold mb-2">Selling a Home?</h3>
              <p className="text-white/90 mb-3 text-sm">
                Get a free home evaluation and expert guidance to maximize your property's value and find the right buyer.
              </p>
              <div className="flex items-center gap-2 text-action-green font-semibold text-sm">
                Explore Seller Resources <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          </Link>
        </motion.div>

        {/* Lead Capture Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="mt-12 bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl shadow-lg border border-gray-200"
        >
          <h3 className="text-xl font-bold text-college-navy mb-2 text-center">Get Started Today</h3>
          <p className="text-sm text-gray-600 text-center mb-4">Fill out this simple form and I'll get back to you within 2 hours</p>
          
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-3">
            <div className="grid md:grid-cols-2 gap-3">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="px-3 py-2 rounded-lg border border-gray-300 focus:border-action-green focus:outline-none text-sm"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                required
                className="px-3 py-2 rounded-lg border border-gray-300 focus:border-action-green focus:outline-none text-sm"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                required
                className="px-3 py-2 rounded-lg border border-gray-300 focus:border-action-green focus:outline-none text-sm"
              />
              <select
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                required
                className="px-3 py-2 rounded-lg border border-gray-300 focus:border-action-green focus:outline-none text-sm"
              >
                <option value="">I'm interested in...</option>
                <option value="buying">Buying a Home</option>
                <option value="selling">Selling a Home</option>
                <option value="investment">Investment Properties</option>
                <option value="financing">Financing Help</option>
                <option value="other">Other</option>
              </select>
            </div>
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-action-green text-white font-semibold px-6 py-3 rounded-lg hover:bg-action-green/90 transition-all duration-300 flex items-center justify-center gap-2 text-sm"
            >
              {isSubmitting ? 'Sending...' : 'Get Started'} <FaArrowRight />
            </motion.button>
          </form>
        </motion.div>

        {/* Areas Served Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="mt-12 bg-gradient-to-br from-college-navy to-college-navy/90 p-8 rounded-2xl text-white"
        >
          <div className="text-center mb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 2 }}
              className="inline-block mb-4"
            >
              <FaMapMarkerAlt className="text-action-green text-4xl mx-auto" />
            </motion.div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Areas Served
            </h2>
            <p className="text-lg md:text-xl font-semibold text-action-green mb-4">
              <span className="text-white">Serving </span>
              <span className="text-action-green font-extrabold">Kansas & Missouri</span>
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h3 className="text-xl font-bold mb-3 text-action-green">Kansas</h3>
              <p className="text-white/90 mb-3 text-sm">
                Based in the Kansas City metro area, I provide comprehensive real estate services throughout Kansas. Whether you're in Overland Park, Lenexa, Olathe, Shawnee, or anywhere in the greater Kansas City area, I have the local knowledge and expertise to help you achieve your real estate goals.
              </p>
              <ul className="space-y-2 text-sm text-white/80">
                <li className="flex items-start gap-2">
                  <span className="text-action-green mt-1">✓</span>
                  <span>Kansas City Metro Area</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-action-green mt-1">✓</span>
                  <span>Overland Park, Lenexa, Olathe</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-action-green mt-1">✓</span>
                  <span>Shawnee, Leawood, Mission</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-action-green mt-1">✓</span>
                  <span>And surrounding Kansas communities</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h3 className="text-xl font-bold mb-3 text-action-green">Missouri</h3>
              <p className="text-white/90 mb-3 text-sm">
                Seamlessly working across the state line, I serve clients throughout Missouri with the same dedication and expertise. From Kansas City, Missouri to Lee's Summit, Independence, and beyond, I understand the unique characteristics of Missouri's real estate market.
              </p>
              <ul className="space-y-2 text-sm text-white/80">
                <li className="flex items-start gap-2">
                  <span className="text-action-green mt-1">✓</span>
                  <span>Kansas City, Missouri</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-action-green mt-1">✓</span>
                  <span>Lee's Summit, Independence</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-action-green mt-1">✓</span>
                  <span>Blue Springs, Raytown</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-action-green mt-1">✓</span>
                  <span>And surrounding Missouri communities</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-white/90 text-sm md:text-base">
              With dual-state expertise and deep local knowledge, I work seamlessly across both sides of the <span className="text-action-green font-bold">Kansas/Missouri</span> state line to serve clients throughout the region.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
