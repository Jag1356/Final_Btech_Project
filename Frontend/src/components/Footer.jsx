import React from 'react'; 
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#005f6b] to-[#003f5c] text-white w-full">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0097a7] to-[#005f6b] flex items-center justify-center mr-3">
                <span className="text-xl text-white font-bold">P</span>
              </div>
              <span className="text-xl font-bold text-white">
                PreCare<span className="text-[#80deea]">Predict</span>
              </span>
            </div>
            <p className="text-[#b2ebf2] mb-6">
              We're on a mission to make cancer treatment cost-prediction accessible to everyone. Early knowledge means better preparation.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <motion.a
                  key={idx}
                  href="#"
                  className="bg-[#00796b] hover:bg-[#004d40] p-2 rounded-full transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-[#00796b] pb-2">Quick Links</h3>
            <ul className="space-y-3">
              {[
                'Home', 'About Us', 'Predict Cost', 'Cancer Types', 
                'Financial Support', 'Patient Stories', 'FAQ'
              ].map((link) => (
                <li key={link}>
                  <a 
                    href={`/${link.toLowerCase().replace(/\s+/g, '-')}`} 
                    className="text-[#b2ebf2] hover:text-white transition-colors duration-200 flex items-center"
                  >
                    <span className="mr-2">›</span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-[#00796b] pb-2">Contact Us</h3>
            <ul className="space-y-4">
              {[
                { icon: <MapPin size={18} />, text: '123 Healthcare Avenue, Bangalore, India' },
                { icon: <Phone size={18} />, text: '+91 98765 43210' },
                { icon: <Mail size={18} />, text: 'info@precarepredict.com' }
              ].map((contact, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-[#4dd0e1] mr-3 mt-1">{contact.icon}</span>
                  <span className="text-[#b2ebf2]">{contact.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-[#00796b] pb-2">Newsletter</h3>
            <p className="text-[#b2ebf2] mb-4">
              Stay updated with the latest in cancer treatment and prediction technology.
            </p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-4 py-2 rounded-lg bg-[#004d5c] border border-[#0097a7] text-white placeholder-[#80deea] focus:outline-none focus:ring-2 focus:ring-[#4dd0e1]"
              />
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full bg-[#0097a7] hover:bg-[#007c91] py-2 rounded-lg transition-colors duration-300 font-medium"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </div>

        <div className="border-t border-[#00796b] mt-12 pt-6 text-center text-[#b2ebf2] text-sm">
          <p>© {new Date().getFullYear()} PreCarePredict. All rights reserved.</p>
          <div className="mt-2 space-x-4">
            <a href="/privacy-policy" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
            <a href="/terms-of-service" className="hover:text-white transition-colors duration-200">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

