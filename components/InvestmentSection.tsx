'use client';

import { motion } from 'framer-motion';
import { FaTools, FaBuilding, FaChartLine, FaDollarSign, FaArrowRight, FaCheckCircle, FaPhone } from 'react-icons/fa';
import Link from 'next/link';
import { useState } from 'react';

export default function InvestmentSection() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', interest: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setFormData({ name: '', email: '', phone: '', interest: '' });
  };

  return (
    <section className="py-12 bg-white relative overflow-hidden min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 pt-8"
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-primary font-bold text-college-navy mb-3">
            Flips & Investment Properties
          </h1>
          <div className="w-20 h-1 bg-action-green mx-auto mb-4"></div>
          <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto">
            Speak directly to investors. Whether you're looking to flip properties or build a buy-and-hold portfolio, I understand the investment side of real estate.
          </p>
        </motion.div>

        {/* Types of Investment Properties */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-college-navy mb-6 text-center">Types of Investment Properties</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-gradient-to-br from-college-navy to-college-navy/90 p-6 rounded-2xl text-white"
            >
              <FaTools className="text-3xl mb-3 text-action-green" />
              <h3 className="text-xl font-bold mb-2">Fix & Flip Properties</h3>
              <p className="text-white/90 mb-4">
                Properties that need renovation and can be quickly resold for profit. I help investors find, evaluate, and sell fix-and-flip opportunities.
              </p>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-action-green mt-1" />
                  <span>Distressed property identification</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-action-green mt-1" />
                  <span>After-repair value (ARV) analysis</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-action-green mt-1" />
                  <span>Quick sale strategies</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-gradient-to-br from-action-green to-action-green/90 p-6 rounded-2xl text-white"
            >
              <FaBuilding className="text-3xl mb-3 text-white" />
              <h3 className="text-xl font-bold mb-2">Buy-and-Hold Properties</h3>
              <p className="text-white/90 mb-4">
                Long-term rental properties for steady cash flow and appreciation. I help investors find properties with strong rental potential.
              </p>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-white mt-1" />
                  <span>Cash flow analysis</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-white mt-1" />
                  <span>Rental market evaluation</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-white mt-1" />
                  <span>Long-term appreciation potential</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* How GT Home Solutions Helps Investors */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-gray-50 p-6 rounded-2xl mb-12"
        >
          <h2 className="text-2xl font-bold text-college-navy mb-4 text-center">How GT Home Solutions Helps Investors</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                icon: FaChartLine,
                title: 'Market Analysis',
                description: 'Deep understanding of investment property markets in Kansas & Missouri'
              },
              {
                icon: FaDollarSign,
                title: 'Financial Expertise',
                description: 'Personal experience with $1.4M portfolio and 6 properties across 3 holding companies'
              },
              {
                icon: FaBuilding,
                title: 'Property Evaluation',
                description: 'Identify properties with strong investment potential and calculate returns'
              },
              {
                icon: FaTools,
                title: 'Renovation Insight',
                description: 'Understand renovation costs and after-repair values for flip properties'
              },
              {
                icon: FaCheckCircle,
                title: 'Due Diligence',
                description: 'Thorough property inspection and analysis before investment decisions'
              },
              {
                icon: FaArrowRight,
                title: 'Quick Transactions',
                description: 'Efficient processes for investors who need to move fast'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="bg-white p-5 rounded-xl border border-gray-200"
              >
                <item.icon className="text-action-green text-2xl mb-3" />
                <h3 className="text-lg font-bold text-college-navy mb-2">{item.title}</h3>
                <p className="text-gray-700 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Lead Capture Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-gradient-to-br from-college-navy to-college-navy/90 p-6 rounded-2xl text-white mb-12"
        >
          <h2 className="text-2xl font-bold mb-3 text-center">Discuss Investment Opportunities</h2>
          <p className="text-white/90 text-center mb-4 text-sm">
            Tell me about your investment goals and I'll help you find the right opportunities.
          </p>
          
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-3">
            <div className="grid md:grid-cols-2 gap-3">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="px-3 py-2 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/60 focus:border-white focus:outline-none text-sm"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                required
                className="px-3 py-2 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/60 focus:border-white focus:outline-none text-sm"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                required
                className="w-full px-3 py-2 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/60 focus:border-white focus:outline-none text-sm"
              />
            </div>
            <div>
              <select
                name="interest"
                value={formData.interest}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded-lg border border-white/20 bg-white/10 text-white focus:border-white focus:outline-none text-sm"
              >
                <option value="">Investment Interest</option>
                <option value="flip">Fix & Flip</option>
                <option value="rental">Buy & Hold / Rental</option>
                <option value="both">Both</option>
                <option value="other">Other</option>
              </select>
            </div>
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-action-green text-white font-semibold px-6 py-3 rounded-lg hover:bg-action-green/90 transition-all duration-300 text-sm"
            >
              {isSubmitting ? 'Sending...' : 'Discuss Investment Opportunities'}
            </motion.button>
          </form>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center bg-gradient-to-br from-action-green to-action-green/90 p-8 rounded-2xl text-white"
        >
          <h2 className="text-2xl font-bold mb-3">Ready to Build Your Portfolio?</h2>
          <p className="text-base text-white/90 mb-6 max-w-2xl mx-auto">
            With personal experience owning 6 properties and $1.4M in mortgage exposure, I understand the investor's perspective.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-action-green font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-all duration-300 text-sm"
              >
                Discuss Investment Opportunities
              </motion.button>
            </Link>
            <a href="tel:816-809-8298">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-college-navy text-white font-semibold px-6 py-3 rounded-lg hover:bg-college-navy/90 transition-all duration-300 flex items-center gap-2 text-sm"
              >
                <FaPhone /> Call (816) 809-8298
              </motion.button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
