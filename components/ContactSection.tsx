'use client';

import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', reason: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setSubmitSuccess(true);
    setFormData({ name: '', phone: '', email: '', reason: '', message: '' });
    setTimeout(() => setSubmitSuccess(false), 3000);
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
            Contact Us
          </h1>
          <div className="w-20 h-1 bg-action-green mx-auto mb-4"></div>
          <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto">
            Get in touch with Danny Tipton and GT Home Solutions. Fill out the form below or reach out directly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gray-50 p-6 rounded-2xl"
          >
            <h2 className="text-xl font-bold text-college-navy mb-4">Send Us a Message</h2>
            
            {submitSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-action-green/20 border border-action-green/30 rounded-lg"
              >
                <p className="text-action-green font-semibold">Thank you! I'll get back to you within 2 hours.</p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-gray-700 font-medium mb-1 text-sm">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-action-green focus:outline-none text-sm"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1 text-sm">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-action-green focus:outline-none text-sm"
                  placeholder="(816) 809-8298"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1 text-sm">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-action-green focus:outline-none text-sm"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1 text-sm">Reason for Contact *</label>
                <select
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-action-green focus:outline-none text-sm"
                >
                  <option value="">Select a reason</option>
                  <option value="buying">Buying a Home</option>
                  <option value="selling">Selling a Home</option>
                  <option value="investment">Investment Properties</option>
                  <option value="financing">Financing Help</option>
                  <option value="evaluation">Free Home Evaluation</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1 text-sm">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-action-green focus:outline-none resize-none text-sm"
                  placeholder="Tell us how we can help..."
                />
              </div>
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-action-green text-white font-semibold px-6 py-3 rounded-lg hover:bg-action-green/90 transition-all duration-300 flex items-center justify-center gap-2 text-sm"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'} <FaArrowRight />
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 flex flex-col justify-center"
          >
            <div>
              <h2 className="text-xl font-bold text-college-navy mb-4">Get in Touch</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-action-green rounded-full flex items-center justify-center flex-shrink-0">
                    <FaPhone className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-college-navy mb-1">Phone</h3>
                    <a href="tel:816-809-8298" className="text-gray-700 hover:text-action-green transition-colors">
                      (816) 809-8298
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-action-green rounded-full flex items-center justify-center flex-shrink-0">
                    <FaEnvelope className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-college-navy mb-1">Email</h3>
                    <a href="mailto:info@gthomesolutions.com" className="text-gray-700 hover:text-action-green transition-colors">
                      info@gthomesolutions.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-action-green rounded-full flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-college-navy mb-1">Service Areas</h3>
                    <p className="text-gray-700">Kansas & Missouri</p>
                    <p className="text-sm text-gray-600">Kansas City Metro Area</p>
                    <p className="text-sm text-gray-600">KS/MO State Line Coverage</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-college-navy to-college-navy/90 p-6 rounded-2xl text-white">
              <h3 className="text-lg font-bold mb-3">Why Choose GT Home Solutions?</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-action-green">✓</span>
                  <span>Dual-industry expertise from education and real estate</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-action-green">✓</span>
                  <span>Real-world investment experience ($1.4M portfolio)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-action-green">✓</span>
                  <span>Local knowledge of Kansas & Missouri markets</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-action-green">✓</span>
                  <span>Personal attention and commitment to your success</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
