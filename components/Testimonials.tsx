'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef } from 'react';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight, FaPlay } from 'react-icons/fa';

const testimonials = [
  {
    name: 'Michael & Jennifer Chen',
    location: 'Kansas City, MO',
    text: 'Danny\'s exceptional market knowledge and dual-industry expertise made our dream home purchase a reality. His personal investment experience gave us insights we couldn\'t find elsewhere.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=100&h=100&fit=crop',
    rating: 5,
    hasVideo: true,
  },
  {
    name: 'David Rodriguez',
    location: 'Overland Park, KS',
    text: 'Working with Danny was a game-changer. He understood exactly what we were looking for and found us the perfect investment property. His knowledge of both sides of the state line was invaluable!',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=100&h=100&fit=crop',
    rating: 5,
    hasVideo: false,
  },
  {
    name: 'Amanda Thompson',
    location: 'Kansas City, MO',
    text: 'Danny\'s expertise in real estate investment and his personal portfolio experience is unmatched. He guided us through every step with patience and professionalism. Five stars!',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=100&h=100&fit=crop',
    rating: 5,
    hasVideo: true,
  },
  {
    name: 'Robert & Lisa Park',
    location: 'Lee\'s Summit, MO',
    text: 'The best real estate experience we\'ve ever had. Danny\'s strategic approach, negotiation skills, and understanding of the Kansas City market saved us both time and money.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=100&h=100&fit=crop',
    rating: 5,
    hasVideo: false,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const nextTestimonial = () => {
    setShowVideo(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setShowVideo(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-luxury-beige relative overflow-hidden">
      {/* Animated Gradient Background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(ellipse at top left, rgba(212, 175, 55, 0.08), transparent 50%)',
            'radial-gradient(ellipse at bottom right, rgba(212, 175, 55, 0.08), transparent 50%)',
            'radial-gradient(ellipse at top left, rgba(212, 175, 55, 0.08), transparent 50%)',
          ],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Subtle Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-charcoal mb-4">
            Client Success Stories
          </h2>
          <p className="text-xl text-charcoal/70">
            Hear from our satisfied clients about their exceptional experiences
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-xl"
            >
              {/* Video Testimonial Option */}
              {testimonials[currentIndex].hasVideo && !showVideo && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6"
                >
                  <button
                    onClick={() => setShowVideo(true)}
                    className="flex items-center gap-2 text-luxury-gold hover:text-yellow-600 transition-colors font-medium"
                  >
                    <FaPlay className="text-sm" />
                    <span>Watch Video Testimonial</span>
                  </button>
                </motion.div>
              )}

              {showVideo && testimonials[currentIndex].hasVideo ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-6"
                >
                  <div className="relative rounded-lg overflow-hidden bg-black shadow-2xl">
                    <video
                      ref={videoRef}
                      src="/video/Luxury-real-state.mp4"
                      className="w-full h-auto max-h-[500px] object-contain"
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      poster={testimonials[currentIndex].image}
                    />
                  </div>
                  <button
                    onClick={() => {
                      setShowVideo(false);
                      if (videoRef.current) {
                        videoRef.current.pause();
                      }
                    }}
                    className="mt-4 text-charcoal/70 hover:text-charcoal text-sm font-medium transition-colors"
                  >
                    ← Back to Text Testimonial
                  </button>
                </motion.div>
              ) : (
                <>
                  {/* Quote Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                    className="mb-6"
                  >
                    <FaQuoteLeft className="text-4xl text-luxury-gold opacity-30" />
                  </motion.div>

                  {/* Stars */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex mb-6"
                  >
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <FaStar key={i} className="text-2xl text-yellow-400 mr-1" />
                    ))}
                  </motion.div>

                  {/* Testimonial Text */}
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-xl md:text-2xl font-serif text-charcoal mb-8 leading-relaxed"
                  >
                    {testimonials[currentIndex].text}
                  </motion.p>
                </>
              )}

              {/* Client Info */}
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex items-center justify-between"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-luxury-gold">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-charcoal text-lg">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-charcoal/70">
                      {testimonials[currentIndex].location}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute top-1/2 -left-12 transform -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-luxury-gold hover:text-white transition-all duration-300"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute top-1/2 -right-12 transform -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-luxury-gold hover:text-white transition-all duration-300"
          >
            <FaChevronRight />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index ? 'bg-luxury-gold w-8' : 'bg-charcoal/30 hover:bg-charcoal/50'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

