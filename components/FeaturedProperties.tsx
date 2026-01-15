'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaChevronRight, FaArrowRight, FaPlay, FaExpand, FaStar } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';
import { useState, useEffect, useRef } from 'react';

const properties = [
  {
    id: 1,
    title: 'Modern Waterfront Estate',
    price: '$850,000',
    location: 'Kansas City, MO',
    beds: 6,
    baths: 5,
    sqft: '5,200',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=1080&fit=crop',
    video: '/video/Luxury-real-state.mp4',
    featured: true,
    type: 'For Sale',
    description: 'Stunning estate with panoramic views of the Kansas City skyline',
    highlights: ['City View', 'Smart Home', 'Wine Cellar', 'Pool']
  },
  {
    id: 2,
    title: 'Contemporary Hillside Villa',
    price: '$650,000',
    location: 'Overland Park, KS',
    beds: 4,
    baths: 4,
    sqft: '4,100',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&h=1080&fit=crop',
    video: '/video/Luxury-real-state.mp4',
    featured: false,
    type: 'For Sale',
    description: 'Architectural masterpiece with beautiful suburban views',
    highlights: ['Suburban View', 'Modern Design', 'Home Theater', 'Gym']
  },
  {
    id: 3,
    title: 'Luxury Downtown Penthouse',
    price: '$750,000',
    location: 'Kansas City, MO',
    beds: 3,
    baths: 3,
    sqft: '3,800',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&h=1080&fit=crop',
    video: '/video/Luxury-real-state.mp4',
    featured: true,
    type: 'For Sale',
    description: 'Exclusive penthouse with private terrace in downtown KC',
    highlights: ['Private Terrace', 'Downtown', 'Modern Finishes', 'Investment Ready']
  }
];

export default function FeaturedProperties() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [particlePositions, setParticlePositions] = useState<Array<{ left: number; top: number; x: number; duration: number; delay: number }>>([]);
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 5]);

  const featuredProperty = properties[0];
  const allProperties = properties;

  // Initialize particle positions on client side only
  useEffect(() => {
    setParticlePositions(
      Array.from({ length: 15 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        x: Math.random() * 40 - 20,
        duration: 3 + Math.random() * 2,
        delay: Math.random() * 2,
      }))
    );
  }, []);

  return (
    <section id="properties" className="py-24 bg-gradient-to-br from-slate-50 via-white to-amber-50 relative overflow-hidden">
      {/* Subtle Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating Particles - Reduced from 20 to 15 */}
        {particlePositions.map((pos, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-luxury-gold/15 rounded-full"
            style={{
              left: `${pos.left}%`,
              top: `${pos.top}%`,
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, pos.x, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: pos.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: pos.delay,
            }}
          />
        ))}
      </div>

      {/* Section Header - Simplified Animation */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <div className="text-center mb-20">
          {/* Elegant Badge - Subtle Animation */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block mb-6"
          >
            <div className="bg-action-green text-white px-5 py-1.5 rounded-full text-sm font-medium tracking-wide hover:bg-action-green/90 transition-colors">
              EXCLUSIVE COLLECTION
            </div>
          </motion.div>

          {/* Main Title - Professional Gradient */}
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold bg-gradient-to-r from-luxury-charcoal to-gray-700 bg-clip-text text-transparent mb-4"
          >
            Curated Properties
          </motion.h2>

          {/* Elegant Divider */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-px bg-gradient-to-r from-transparent via-luxury-gold to-transparent mx-auto mb-4"
          />

          {/* Subtitle - Clean Typography */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-charcoal/70 max-w-2xl mx-auto leading-relaxed"
          >
            Discover extraordinary residences that redefine luxury living
          </motion.p>
        </div>

        {/* Featured Property - Cinematic but Clean */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24 relative"
        >
          <motion.div
            whileHover={{ scale: 1.01, y: -5 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative group cursor-pointer overflow-hidden rounded-2xl"
            style={{ boxShadow: '0 20px 40px rgba(105, 190, 40, 0.15)' }}
          >
            {/* Video Background - Optimized */}
            <div className="absolute inset-0">
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              >
                <source src={featuredProperty.video} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
            </div>

            {/* Content Panel - Glass Effect Subtle */}
            <div className="absolute inset-0 flex items-end">
              <div className="w-full p-6 md:p-10 lg:p-12 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                <div className="max-w-2xl">
                  {/* Badge - Minimal */}
                  <motion.div
                    initial={{ x: -30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="mb-4"
                  >
                    <span className="inline-block bg-luxury-gold text-white px-4 py-2 text-sm font-medium tracking-wide">
                      SIGNATURE PROPERTY
                    </span>
                  </motion.div>

                  {/* Price - Elegant Typography */}
                  <motion.h3
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-3"
                  >
                    {featuredProperty.price}
                  </motion.h3>

                  {/* Title - Clean */}
                  <motion.h4
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="text-2xl md:text-3xl font-serif font-semibold text-white/95 mb-4"
                  >
                    {featuredProperty.title}
                  </motion.h4>

                  {/* Description - Subtle */}
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="text-white/80 mb-6 max-w-xl"
                  >
                    {featuredProperty.description}
                  </motion.p>

                  {/* Highlights - Clean Pills */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="flex flex-wrap gap-2 mb-6"
                  >
                    {featuredProperty.highlights?.map((highlight, index) => (
                      <span
                        key={index}
                        className="bg-white/10 text-white px-3 py-1 rounded-full text-sm border border-white/20"
                      >
                        {highlight}
                      </span>
                    ))}
                  </motion.div>

                  {/* CTA Buttons - Minimal */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="flex flex-wrap gap-3"
                  >
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-luxury-gold text-white px-6 py-3 font-medium rounded-lg hover:bg-yellow-600 transition-colors flex items-center gap-2"
                    >
                      Schedule Tour
                      <FaArrowRight className="text-sm" />
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-white/20 text-white px-6 py-3 font-medium rounded-lg border border-white/30 hover:bg-white/30 transition-colors flex items-center gap-2"
                    >
                      <FaPlay className="text-luxury-gold" />
                      Virtual Tour
                    </motion.button>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Property Grid - Clean & Professional */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProperties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(105, 190, 40, 0.2)' }}
              className="group bg-white rounded-xl overflow-hidden transition-all duration-300"
              style={{ boxShadow: '0 10px 25px rgba(105, 190, 40, 0.1)' }}
            >
              {/* Image/Video Container - Clean Hover Effect */}
              <div className="relative h-64 overflow-hidden">
                {/* Video on Hover */}
                <video
                  src={property.video}
                  className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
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
                
                {/* Image as Fallback/Poster */}
                <img
                  src={property.image}
                  alt={property.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:opacity-0 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                
                {/* Price Tag - Elegant Positioning */}
                <div className="absolute bottom-4 left-4 z-10">
                  <span className="bg-luxury-gold text-white px-3 py-1.5 rounded-lg font-bold text-sm shadow-md">
                    {property.price}
                  </span>
                </div>

                {/* Video Play Indicator */}
                <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <div className="bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1 text-white text-xs">
                    <FaPlay className="text-xs" />
                    <span>Video Tour</span>
                  </div>
                </div>

                {/* Quick Actions - Subtle Hover */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <button className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-charcoal hover:bg-luxury-gold hover:text-white transition-colors">
                    <FaExpand className="text-xs" />
                  </button>
                </div>
              </div>

              {/* Content - Clean Layout */}
              <div className="p-5">
                {/* Title & Location */}
                <h4 className="text-xl font-serif font-bold text-luxury-charcoal mb-2 line-clamp-1">
                  {property.title}
                </h4>
                
                <div className="flex items-center text-charcoal/60 mb-3">
                  <FaMapMarkerAlt className="mr-2 text-luxury-gold text-sm" />
                  <span className="text-sm">{property.location}</span>
                </div>

                {/* Description - Subtle */}
                <p className="text-charcoal/70 text-sm mb-4 line-clamp-2">
                  {property.description}
                </p>

                {/* Features - Clean Grid */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { icon: FaBed, value: property.beds, label: 'Beds' },
                    { icon: FaBath, value: property.baths, label: 'Baths' },
                    { icon: FaRulerCombined, value: property.sqft, label: 'sqft' }
                  ].map((item, i) => (
                    <div key={i} className="text-center py-2 bg-luxury-soft-gray/50 rounded-lg">
                      <item.icon className="text-luxury-gold text-base mx-auto mb-1" />
                      <div className="text-xs text-charcoal/70">{item.value} {item.label}</div>
                    </div>
                  ))}
                </div>

                {/* Highlights - Minimal Tags */}
                {property.highlights && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {property.highlights.slice(0, 3).map((highlight, i) => (
                      <span
                        key={i}
                        className="bg-luxury-gold/10 text-luxury-gold px-2 py-1 rounded text-xs font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                )}

                {/* CTA - Clean Button */}
                <button className="w-full bg-luxury-charcoal text-white py-2.5 rounded-lg font-medium hover:bg-luxury-gold transition-colors flex items-center justify-center gap-2">
                  View Details
                  <FaChevronRight className="text-xs" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All - Subtle CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-action-green text-white px-8 py-3 rounded-lg font-medium hover:bg-action-green/90 hover:shadow-lg transition-all duration-300 flex items-center gap-3 mx-auto"
          >
            View Complete Portfolio
            <FaArrowRight />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}