'use client';

import { motion } from 'framer-motion';
import { FaHome, FaHandshake, FaDollarSign, FaBuilding, FaCheckCircle, FaArrowRight, FaPhone } from 'react-icons/fa';
import Link from 'next/link';

export default function ServicesSection() {
  const services = [
    {
      icon: FaHome,
      title: 'Free Home Evaluations',
      description: 'Get a professional evaluation of your home\'s value with no obligation. Understand your property\'s worth in today\'s market.',
      whoFor: 'Homeowners considering selling',
      cta: 'Get Free Evaluation',
      href: '/sellers',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop&q=90',
      video: null
    },
    {
      icon: FaHandshake,
      title: 'Seller Guidance',
      description: 'Expert guidance through the entire selling process, from pricing strategy to closing. Maximize your sale price and minimize time on market.',
      whoFor: 'Homeowners ready to sell',
      cta: 'Sell Your Home',
      href: '/sellers',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop&q=90',
      video: null
    },
    {
      icon: FaHome,
      title: 'Buyer Assistance',
      description: 'Comprehensive support for buyers at every stage, from first-time buyers to luxury home purchases. Find your perfect home with expert guidance.',
      whoFor: 'Anyone looking to buy a home',
      cta: 'Buy a Home',
      href: '/buyers',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop&q=90',
      video: null
    },
    {
      icon: FaDollarSign,
      title: 'Financing Help',
      description: 'Remove confusion around financing. Get educational guidance and connect with trusted lenders who specialize in your needs.',
      whoFor: 'Buyers needing financing guidance',
      cta: 'Get Financing Help',
      href: '/financing',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop&q=90',
      video: null
    },
    {
      icon: FaBuilding,
      title: 'Investment Property Support',
      description: 'Expert guidance for investors, whether you\'re flipping properties or building a buy-and-hold portfolio. Real-world investment experience.',
      whoFor: 'Real estate investors',
      cta: 'Explore Investments',
      href: '/investment',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop&q=90',
      video: null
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
            Our Services
          </h1>
          <div className="w-20 h-1 bg-action-green mx-auto mb-4"></div>
          <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto">
            Comprehensive real estate services for buyers, sellers, and investors in Kansas & Missouri.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white rounded-xl border border-gray-200 shadow-lg hover:shadow-xl transition-all overflow-hidden group"
            >
              {/* High-Quality Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                {/* Icon Overlay */}
                <div className="absolute top-4 left-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3">
                    <service.icon className="text-action-green text-2xl" />
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-5">
                <h3 className="text-xl font-bold text-college-navy mb-2">{service.title}</h3>
                <p className="text-gray-700 mb-3 text-sm">{service.description}</p>
                <div className="mb-4">
                  <p className="text-sm font-semibold text-college-navy mb-1">Who it's for:</p>
                  <p className="text-sm text-gray-600">{service.whoFor}</p>
                </div>
                <Link href={service.href}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-action-green text-white font-semibold px-6 py-3 rounded-lg hover:bg-action-green/90 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    {service.cta} <FaArrowRight />
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Services */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-gray-50 p-6 rounded-2xl mb-12"
        >
          <h2 className="text-2xl font-bold text-college-navy mb-4 text-center">Additional Support</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {[
              'Market analysis and pricing strategies',
              'Negotiation and contract guidance',
              'Home inspection coordination',
              'Closing process management',
              'Post-purchase support',
              'Relocation assistance'
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <FaCheckCircle className="text-action-green text-lg mt-1 flex-shrink-0" />
                <p className="text-gray-700 text-sm">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center bg-gradient-to-br from-college-navy to-college-navy/90 p-8 rounded-2xl text-white"
        >
          <h2 className="text-2xl font-bold mb-3">Ready to Get Started?</h2>
          <p className="text-base text-white/90 mb-6 max-w-2xl mx-auto">
            Let's discuss how I can help with your real estate needs in Kansas & Missouri.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-action-green text-white font-semibold px-6 py-3 rounded-lg hover:bg-action-green/90 transition-all duration-300 text-sm"
              >
                Contact Us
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
