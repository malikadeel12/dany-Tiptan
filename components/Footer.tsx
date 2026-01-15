'use client';

import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-luxury-dark-charcoal text-white pt-16 pb-4 relative overflow-hidden">
      {/* Animated Gradient Background */}
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{
          background: [
            'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, transparent 50%)',
            'linear-gradient(225deg, rgba(212, 175, 55, 0.1) 0%, transparent 50%)',
            'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Subtle Pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4AF37' fill-opacity='0.1'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20H0v-2h20zm0 0v2H0v-2h20z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-16">
          {/* Company Info */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-serif font-bold mb-4">
              GT Home <span className="text-action-green">Solutions</span>
            </h3>
            <p className="text-white/70 mb-6 leading-relaxed">
              Your trusted real estate partner in the Kansas City metro area. Specializing in home buying, selling, and real estate investment with dual-industry expertise and personal investment experience.
            </p>
            <div className="flex space-x-4">
              {[FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube].map((Icon, index) => (
                <motion.a
                  key={index}
                  whileHover={{ scale: 1.1, y: -5 }}
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-action-green transition-all duration-300"
                >
                  <Icon className="text-white" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-serif font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '/' },
                { name: 'Buyers', href: '/buyers' },
                { name: 'Sellers', href: '/sellers' },
                { name: 'About', href: '/about' },
                { name: 'Contact', href: '/contact' }
              ].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <a
                    href={item.href}
                    className="text-white/70 hover:text-action-green transition-colors duration-300"
                  >
                    {item.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-serif font-bold mb-6">Services</h4>
            <ul className="space-y-3">
              {[
                { name: 'Buyer Assistance', href: '/buyers' },
                { name: 'Seller Guidance', href: '/sellers' },
                { name: 'Investment Properties', href: '/investment' },
                { name: 'Financing Help', href: '/financing' }
              ].map((service, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <a href={service.href} className="text-white/70 hover:text-action-green transition-colors duration-300">
                    {service.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-lg font-serif font-bold mb-6">Contact</h4>
            <div className="space-y-3">
              <p className="text-white/70">206 West Bannister Road<br />Kansas City, MO</p>
              <p className="text-white/70">(816) 809-8298</p>
              <p className="text-white/70">Kansas City Metro Area<br />KS/MO State Line Coverage</p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="border-t border-white/10 mt-12 pt-6 pb-2 text-center text-white/60"
        >
          <p>
            &copy; {new Date().getFullYear()} GT Home Solutions LLC | Dr. Danny L. Tipton - Iron Key Realty. All rights reserved.
          </p>
          <p className="mt-2 text-white/40 text-sm">
            Crafted with care by <a href="https://tritaniumglobal.com" target="_blank" rel="noopener noreferrer" className="text-action-green hover:text-action-green/80 transition-colors">Tritanium Global</a>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

