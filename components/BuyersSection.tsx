'use client';

import { motion } from 'framer-motion';
import { FaHome, FaUserFriends, FaGem, FaHouseUser, FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import Link from 'next/link';

export default function BuyersSection() {
  const buyerTypes = [
    {
      icon: FaHome,
      title: 'First-Time Home Buyers',
      description: 'Navigating your first home purchase? Get expert guidance through every step of the process.',
      href: '/buyers/first-time',
      color: 'from-college-navy to-college-navy/90',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop&q=90',
      video: null
    },
    {
      icon: FaUserFriends,
      title: 'Seniors / Older Buyers',
      description: 'Specialized support for seniors looking to downsize, relocate, or find the perfect retirement home.',
      href: '/buyers/seniors',
      color: 'from-college-navy to-college-navy/90',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop&q=90',
      video: null
    },
    {
      icon: FaGem,
      title: 'Luxury Home Buyers',
      description: 'Discover premium properties with exceptional service and attention to detail.',
      href: '/buyers/luxury',
      color: 'from-college-navy to-college-navy/90',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=800&fit=crop&q=90',
      video: '/video/Luxury-real-state.mp4'
    },
    {
      icon: FaHouseUser,
      title: 'Standard Home Buyers',
      description: 'Find your perfect home in Kansas & Missouri with personalized service and local expertise.',
      href: '/buyers/standard',
      color: 'from-college-navy to-college-navy/90',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop&q=90',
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
            Buying a Home?
          </h1>
          <div className="w-20 h-1 bg-action-green mx-auto mb-4"></div>
          <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto">
            Whether you're a first-time buyer, senior, or looking for luxury or standard homes, I'll guide you through every step with expertise and care.
          </p>
        </motion.div>

        {/* Buyer Type Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {buyerTypes.map((type, index) => (
            <Link key={index} href={type.href} className="group">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="relative rounded-2xl text-white shadow-xl h-full overflow-hidden"
              >
                {/* Background Image/Video */}
                <div className="absolute inset-0">
                  {type.video ? (
                    <video
                      src={type.video}
                      className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500"
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      onMouseEnter={(e) => {
                        const video = e.currentTarget;
                        video.play().catch(() => {});
                      }}
                      onMouseLeave={(e) => {
                        const video = e.currentTarget;
                        video.pause();
                        video.currentTime = 0;
                      }}
                    />
                  ) : null}
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{backgroundImage: `url(${type.image})`}}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${type.color} opacity-85`} />
                  </div>
                </div>
                
                {/* Content */}
                <div className="relative z-10 p-6 h-full flex flex-col">
                  <type.icon className="text-3xl mb-3 text-white" />
                  <h3 className="text-xl font-bold mb-2">{type.title}</h3>
                  <p className="text-white/90 mb-3 text-sm flex-grow">{type.description}</p>
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    Learn More <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* How Danny Helps */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gray-50 p-6 rounded-2xl mb-12"
        >
          <h2 className="text-2xl font-bold text-college-navy mb-4 text-center">How I Help Buyers</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              'Market Analysis & Property Search',
              'Negotiation & Contract Guidance',
              'Financing Assistance & Lender Connections',
              'Home Inspection Coordination',
              'Closing Process Management',
              'Post-Purchase Support'
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <FaCheckCircle className="text-action-green text-xl mt-1 flex-shrink-0" />
                <p className="text-gray-700">{item}</p>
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
          <h2 className="text-2xl font-bold mb-3">Ready to Find Your Home?</h2>
          <p className="text-base text-white/90 mb-6 max-w-2xl mx-auto">
            Let's discuss your needs and start your home buying journey today.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-action-green text-white font-semibold px-6 py-3 rounded-lg hover:bg-action-green/90 transition-all duration-300 text-sm"
              >
                Get Help Buying
              </motion.button>
            </Link>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-college-navy font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-all duration-300 text-sm"
              >
                Talk to Danny
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
