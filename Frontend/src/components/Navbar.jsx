import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logo from '/logo.jpg';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-3 bg-[#005f6b] shadow-md' : 'py-5 bg-[#005f6b]/90 backdrop-blur-md'
      }`}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src={logo} alt="Logo" className="w-10 h-10 rounded-full object-cover mr-3 shadow-lg" />
          <span className="text-2xl font-extrabold text-white">
            PreCare<span className="text-[#00acc1]">Predict</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {[
            { name: 'Home', path: '/home' },
            { name: 'Predict Cost', path: '/predict-cost' },
            { name: 'Contact', path: '/contact' },
            { name: 'TreatmentGuide', path: '/TreatmentGuide' },
            { name: 'HospitalMap', path: '/HospitalMap' },
            { name: 'Help', path: '/help' },
          ].map(({ name, path }) => (
            <Link
              key={name}
              to={path}
              className="text-white font-medium relative group hover:opacity-100 opacity-90 transition"
            >
              {name}
              <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#00acc1] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </Link>
          ))}
          <Link
            to="/login"
            className="px-5 py-2 bg-white text-[#005f6b] font-semibold rounded-full shadow hover:bg-yellow-300 hover:text-black transition"
          >
            Login
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation with smooth mount/unmount */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            className="md:hidden bg-[#005f6b] w-full absolute shadow-lg"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-6 py-4 flex flex-col space-y-4">
              {[
                { name: 'Home', path: '/home' },
                { name: 'Predict Cost', path: '/predict-cost' },
                { name: 'Contact', path: '/contact' },
                { name: 'Help', path: '/help' },
                { name: 'TreatmentGuide', path: '/TreatmentGuide' },
                { name: 'HospitalMap', path: '/HospitalMap' },
                { name: 'Login', path: '/login' },
              ].map(({ name, path }) => (
                <Link
                  key={name}
                  to={path}
                  className="text-white py-2 px-4 rounded hover:bg-[#007c91] transition"
                >
                  {name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
