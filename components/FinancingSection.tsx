'use client';

import { motion } from 'framer-motion';
import { FaHome, FaHandshake, FaPhone, FaMedal, FaBuilding, FaGem, FaSyncAlt } from 'react-icons/fa';
import Link from 'next/link';
import { useState } from 'react';

export default function FinancingSection() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', financingNeed: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setFormData({ name: '', email: '', phone: '', financingNeed: '' });
  };

  const lenders = [
    {
      name: 'Local Mortgage Lender',
      specialty: 'First-Time Buyers & Conventional Loans',
      description: 'Specializes in helping first-time homebuyers and conventional financing options.'
    },
    {
      name: 'Investment Property Lender',
      specialty: 'Investment & Rental Property Financing',
      description: 'Expert in financing investment properties, fix-and-flip loans, and rental property mortgages.'
    },
    {
      name: 'Luxury Home Lender',
      specialty: 'Jumbo Loans & High-Value Properties',
      description: 'Specializes in jumbo loans and financing for luxury and high-value properties.'
    }
  ];

  const financingOptions = [
    {
      title: 'Conventional Loans',
      description: 'Traditional financing options with competitive rates for qualified buyers.',
      icon: FaHome
    },
    {
      title: 'FHA Loans',
      description: 'Government-backed loans with lower down payment requirements, ideal for first-time buyers.',
      icon: FaHandshake
    },
    {
      title: 'VA Loans',
      description: 'Special financing for veterans and active military with no down payment required.',
      icon: FaMedal
    },
    {
      title: 'Investment Property Loans',
      description: 'Financing options for investors, including fix-and-flip and rental property loans.',
      icon: FaBuilding
    },
    {
      title: 'Jumbo Loans',
      description: 'Financing for high-value properties that exceed conventional loan limits.',
      icon: FaGem
    },
    {
      title: 'Refinancing',
      description: 'Lower your rate, cash out equity, or change your loan terms.',
      icon: FaSyncAlt
    }
  ];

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
            Financing Your Home
          </h1>
          <div className="w-20 h-1 bg-action-green mx-auto mb-4"></div>
          <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto">
            Remove fear and confusion around financing. Get educational guidance and connect with trusted lenders who specialize in your needs.
          </p>
        </motion.div>

        {/* Financing Options Overview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-college-navy mb-6 text-center">Financing Options</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {financingOptions.map((option, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="bg-gray-50 p-5 rounded-xl border border-gray-200"
              >
                <option.icon className="text-action-green text-2xl mb-3" />
                <h3 className="text-lg font-bold text-college-navy mb-2">{option.title}</h3>
                <p className="text-gray-700 text-sm">{option.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Lender Profiles */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-college-navy mb-6 text-center">Trusted Lender Partners</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {lenders.map((lender, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="bg-gradient-to-br from-college-navy to-college-navy/90 p-5 rounded-xl text-white"
              >
                <div className="w-16 h-16 bg-action-green rounded-full flex items-center justify-center mb-3 mx-auto">
                  <FaHandshake className="text-2xl text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-center">{lender.name}</h3>
                <p className="text-action-green font-semibold mb-2 text-center text-sm">{lender.specialty}</p>
                <p className="text-white/90 text-xs text-center">{lender.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Educational Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gray-50 p-6 rounded-2xl mb-12"
        >
          <h2 className="text-2xl font-bold text-college-navy mb-4 text-center">Understanding Financing</h2>
          <div className="max-w-3xl mx-auto space-y-3 text-gray-700 text-sm">
            <p>
              Financing a home doesn't have to be confusing. I work with trusted lenders who can explain your options clearly and help you find the best loan for your situation.
            </p>
            <p>
              Whether you're a first-time buyer, investor, or looking for a jumbo loan, I can connect you with lenders who specialize in your specific needs. My goal is to remove the fear and confusion around financing so you can make informed decisions.
            </p>
            <p>
              I'll help you understand pre-approval, down payments, interest rates, and all the financing terminology so you feel confident throughout the process.
            </p>
          </div>
        </motion.div>

        {/* Lead Capture Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="bg-gradient-to-br from-action-green to-action-green/90 p-6 rounded-2xl text-white mb-12"
        >
          <h2 className="text-2xl font-bold mb-3 text-center">Get Financing Guidance</h2>
          <p className="text-white/90 text-center mb-4 text-sm">
            Tell me about your financing needs and I'll connect you with the right lender.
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
                name="financingNeed"
                value={formData.financingNeed}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded-lg border border-white/20 bg-white/10 text-white focus:border-white focus:outline-none text-sm"
              >
                <option value="">Financing Need</option>
                <option value="first-time">First-Time Buyer</option>
                <option value="conventional">Conventional Loan</option>
                <option value="fha">FHA Loan</option>
                <option value="va">VA Loan</option>
                <option value="investment">Investment Property</option>
                <option value="jumbo">Jumbo Loan</option>
                <option value="refinance">Refinancing</option>
                <option value="other">Other</option>
              </select>
            </div>
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-white text-action-green font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-all duration-300 text-sm"
            >
              {isSubmitting ? 'Sending...' : 'Get Financing Guidance'}
            </motion.button>
          </form>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center bg-gradient-to-br from-college-navy to-college-navy/90 p-8 rounded-2xl text-white"
        >
          <h2 className="text-2xl font-bold mb-3">Ready to Explore Financing?</h2>
          <p className="text-base text-white/90 mb-6 max-w-2xl mx-auto">
            Let's discuss your financing options and connect you with the right lender for your situation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-action-green text-white font-semibold px-6 py-3 rounded-lg hover:bg-action-green/90 transition-all duration-300 text-sm"
              >
                Get Financing Guidance
              </motion.button>
            </Link>
            <a href="tel:816-809-8298">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-college-navy font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-all duration-300 flex items-center gap-2 text-sm"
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
