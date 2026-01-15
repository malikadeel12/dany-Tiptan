'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhone, FaEnvelope, FaInstagram, FaLinkedin, FaBars, FaTimes } from 'react-icons/fa';
import { useTheme } from 'next-themes';
import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Buyers', href: '/buyers' },
    { name: 'Sellers', href: '/sellers' },
    { name: 'Investment', href: '/investment' },
    { name: 'Financing', href: '/financing' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-xl shadow-lg border-b border-white/20' 
          : 'bg-white/70 backdrop-blur-md border-b border-white/10'
      }`}
      style={{
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/">
            <motion.div
              initial={{ x: -50 }}
              animate={{ x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center cursor-pointer"
            >
            <Image
              src="/logo.svg"
              alt="GT Home Solutions"
              width={150}
              height={50}
              className="h-12 w-auto"
              priority
            />
          </motion.div>
          </Link>

          {/* Desktop Navigation - Moved to Right */}
          <div className="hidden lg:flex items-center space-x-4 ml-auto mr-6">
            {navLinks.map((link, index) => (
              <Link key={link.name} href={link.href}>
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative font-medium transition-colors duration-300 text-charcoal hover:text-action-green cursor-pointer"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-action-green transition-all duration-300 group-hover:w-full"></span>
                </motion.div>
              </Link>
            ))}
          </div>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-6">
            <motion.a
              href="tel:816-809-8298"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 0.8 }}
              className="flex items-center space-x-2 text-action-green hover:text-action-green/80 font-medium"
            >
              <FaPhone />
              <span>(816) 809-8298</span>
            </motion.a>
            <motion.a
              href="/contact"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 1 }}
              className="bg-action-green border-2 border-action-green text-white hover:bg-action-green/90 hover:border-action-green/90 font-medium px-6 py-2.5 rounded-lg transition-all duration-300"
            >
              Contact Us
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden text-2xl text-charcoal"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <FaTimes />
            ) : (
              <FaBars />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden fixed top-20 right-0 w-full h-screen bg-white/90 backdrop-blur-xl border-l border-white/20 z-40"
            style={{
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            }}
          >
            <div className="px-8 py-12 space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block text-2xl font-serif text-charcoal hover:text-action-green transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-8 space-y-4">
                <a href="tel:816-809-8298" className="block text-lg font-medium text-luxury-gold">
                  (816) 809-8298
                </a>
                <a href="/contact" className="btn-primary w-full text-center block">Contact Us</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

