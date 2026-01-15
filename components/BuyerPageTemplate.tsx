'use client';

import { motion } from 'framer-motion';
import { FaCheckCircle, FaArrowRight, FaPhone } from 'react-icons/fa';
import Link from 'next/link';
import { useState } from 'react';

interface BuyerPageProps {
  title: string;
  subtitle: string;
  whoIsThisFor: string;
  challenges: string[];
  howDannyHelps: string[];
  ctaText: string;
}

export default function BuyerPageTemplate({ title, subtitle, whoIsThisFor, challenges, howDannyHelps, ctaText }: BuyerPageProps) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setFormData({ name: '', email: '', phone: '', message: '' });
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
            {title}
          </h1>
          <div className="w-20 h-1 bg-action-green mx-auto mb-4"></div>
          <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto">
            {subtitle}
          </p>
        </motion.div>

        {/* Who This Page Is For */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-gradient-to-br from-college-navy to-college-navy/90 p-6 rounded-2xl text-white mb-10"
        >
          <h2 className="text-2xl font-bold mb-3">Who This Page Is For</h2>
          <p className="text-base text-white/90">{whoIsThisFor}</p>
        </motion.div>

        {/* Common Challenges */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-10"
        >
          <h2 className="text-2xl font-bold text-college-navy mb-4">Common Challenges</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {challenges.map((challenge, index) => (
              <div key={index} className="flex items-start gap-3 bg-gray-50 p-5 rounded-xl">
                <FaCheckCircle className="text-action-green text-lg mt-1 flex-shrink-0" />
                <p className="text-gray-700 text-sm">{challenge}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* How Danny Helps */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-10"
        >
          <h2 className="text-2xl font-bold text-college-navy mb-4">How Danny Helps</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {howDannyHelps.map((help, index) => (
              <div key={index} className="flex items-start gap-3 bg-action-green/10 p-5 rounded-xl border border-action-green/20">
                <FaCheckCircle className="text-action-green text-lg mt-1 flex-shrink-0" />
                <p className="text-gray-700 text-sm">{help}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Lead Capture Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-gray-50 p-6 rounded-2xl mb-10"
        >
          <h2 className="text-2xl font-bold text-college-navy mb-3 text-center">Get Started Today</h2>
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
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                required
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-action-green focus:outline-none text-sm"
              />
            </div>
            <div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your home buying needs..."
                rows={4}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-action-green focus:outline-none text-sm"
              />
            </div>
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-action-green text-white font-semibold px-6 py-3 rounded-lg hover:bg-action-green/90 transition-all duration-300 flex items-center justify-center gap-2 text-sm"
            >
              {isSubmitting ? 'Sending...' : ctaText} <FaArrowRight />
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
          <h2 className="text-2xl font-bold mb-3">Ready to Get Started?</h2>
          <p className="text-base text-white/90 mb-6 max-w-2xl mx-auto">
            Let's discuss your home buying needs and find the perfect property for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-action-green font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-all duration-300 flex items-center gap-2 text-sm"
              >
                {ctaText} <FaArrowRight />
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
