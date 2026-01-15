'use client';

import { motion } from 'framer-motion';
import { FaAward, FaHandshake, FaStar, FaMapMarkerAlt, FaGraduationCap, FaHome, FaUsers, FaCheckCircle, FaPhone } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';

export default function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { icon: FaAward, number: '6', label: 'Properties Owned' },
    { icon: FaHandshake, number: '$1.4M', label: 'Investment Portfolio' },
    { icon: FaStar, number: 'Dual', label: 'Industry Expertise' },
  ];

  return (
    <section className="py-12 bg-white relative overflow-hidden min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12">
          {/* Danny's Image */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/dany.jpg"
                alt="Dr. Danny L. Tipton - Real Estate Agent"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-action-green rounded-full flex items-center justify-center text-white text-lg">
                  DT
                </div>
                <div>
                  <h4 className="font-bold text-college-navy text-sm">Dr. Danny L. Tipton</h4>
                  <p className="text-action-green text-xs">GT Home Solutions</p>
                  <p className="text-gray-600 text-[10px]">Iron Key Realty</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Danny's Story */}
          <motion.div
            ref={ref}
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <div className="pt-8">
              <h2 className="text-3xl md:text-4xl font-primary font-bold text-college-navy mb-3">
                Meet Danny Tipton
              </h2>
              <div className="w-20 h-1 bg-action-green rounded-full" />
            </div>

            <p className="text-base text-gray-700 leading-relaxed">
              As a Realtor/Sales Associate at Iron Key Realty and Operating Partner at GT Home Solutions LLC, I bring unique dual-industry expertise from both education and real estate. Based in the Kansas City metro area, I work seamlessly across both sides of the Kansas/Missouri state line to serve clients throughout the region.
            </p>

            <p className="text-gray-700 leading-relaxed">
              My real-world experience as a real estate investor with 6 properties across 3 holding companies and $1.4M in recorded mortgage exposure gives me invaluable insight into both buying and selling. I transitioned from education to real estate to help people in a different way, combining my passion for service with deep market knowledge.
            </p>

            <p className="text-gray-700 leading-relaxed">
              Whether you're a first-time homebuyer or a seasoned investor, I provide comprehensive guidance through every step of your real estate journey.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 py-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 20, opacity: 0 }}
                  animate={inView ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl font-primary font-bold text-action-green mb-1">
                    {stat.number}
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <stat.icon className="text-college-navy text-sm" />
                    <span className="text-xs text-gray-600">{stat.label}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Experience and Values */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-college-navy mb-6 text-center">Experience & Values</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-5 rounded-xl">
              <FaGraduationCap className="text-action-green text-2xl mb-3" />
              <h3 className="text-lg font-bold text-college-navy mb-2">Dual-Industry Background</h3>
              <p className="text-gray-700">
                My background in education taught me the importance of clear communication, patience, and helping people understand complex processes. These skills translate directly to real estate, where I help clients navigate one of the biggest decisions of their lives.
              </p>
            </div>
            <div className="bg-gray-50 p-5 rounded-xl">
              <FaHome className="text-action-green text-2xl mb-3" />
              <h3 className="text-lg font-bold text-college-navy mb-2">Real-World Investment Experience</h3>
              <p className="text-gray-700">
                With 6 properties across 3 holding companies and $1.4M in mortgage exposure, I understand real estate from the investor's perspective. This experience helps me provide valuable insights whether you're buying, selling, or investing.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Local Kansas & Missouri Focus */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-college-navy to-college-navy/90 p-6 rounded-2xl text-white mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <FaMapMarkerAlt className="text-action-green text-3xl" />
            <h2 className="text-2xl font-bold">Local Kansas & Missouri Focus</h2>
          </div>
          <p className="text-base text-white/90 mb-3">
            Based in the Kansas City metro area, I work seamlessly across both sides of the Kansas/Missouri state line. I understand the unique characteristics of different neighborhoods, school districts, and market conditions throughout the region.
          </p>
          <p className="text-white/90">
            Whether you're looking in Overland Park, Kansas City, Lee's Summit, or anywhere in between, I have the local knowledge to help you make informed decisions.
          </p>
        </motion.div>

        {/* GT Home Solutions Team */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-college-navy mb-6 text-center">GT Home Solutions</h2>
          <div className="bg-gray-50 p-6 rounded-2xl">
            <p className="text-base text-gray-700 mb-3">
              GT Home Solutions LLC is an operating partnership focused on providing comprehensive real estate services. As Operating Partner, I bring together my expertise in real estate, education, and investment to serve clients with a unique perspective.
            </p>
            <p className="text-gray-700">
              Our approach combines professional real estate services with personal investment experience, giving clients insights they can't find elsewhere. We're not just selling houses—we're helping people make smart real estate decisions.
            </p>
          </div>
        </motion.div>

        {/* Why Clients Enjoy Working With Danny */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-college-navy mb-6 text-center">Why Clients Enjoy Working With Me</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              'Clear communication and education throughout the process',
              'Patience and understanding for first-time buyers',
              'Real-world investment experience and insights',
              'Local knowledge of Kansas & Missouri markets',
              'Dual-industry expertise from education and real estate',
              'Personal attention and commitment to your success'
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-3 bg-white p-5 rounded-xl border border-gray-200">
                <FaCheckCircle className="text-action-green text-lg mt-1 flex-shrink-0" />
                <p className="text-gray-700 text-sm">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Trust & Credibility */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-action-green to-action-green/90 p-8 rounded-2xl text-white text-center"
        >
          <h2 className="text-2xl font-bold mb-3">Trust & Credibility</h2>
          <p className="text-base text-white/90 mb-6 max-w-3xl mx-auto">
            I believe in building trust through transparency, expertise, and genuine care for your success. My background in education, combined with real-world investment experience, gives me a unique perspective that benefits every client.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-action-green font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-all duration-300 text-sm"
              >
                Let's Work Together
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
