import React, { useState, useEffect, useRef } from 'react'; 
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';
import './theme/animations.css'; // Importing animation styles

// Components 
import AnimatedCounter from './AnimatedCounter';
import Navbar from "./Navbar";
import Footer from "./Footer";

import { useLocation } from "react-router-dom"; // ✅ no duplicate useEffect

function App() {
  const location = useLocation(); // ✅ needed for scroll-on-hash

  // State for map and section interaction
  const [selectedStateFromList, setSelectedStateFromList] = useState(null);
  const [hoveredState, setHoveredState] = useState(null);

  // Refs for Intersection Observer
  const heroRef = useRef(null);
  const ctaRef = useRef(null);
  const keyFiguresRef = useRef(null);
  const mapRef = useRef(null);
  const benefitsRef = useRef(null);
  const featuresRef = useRef(null);

  // Visibility states for sections
  const [heroVisible, setHeroVisible] = useState(true);
  const [ctaVisible, setCtaVisible] = useState(false);
  const [keyFiguresVisible, setKeyFiguresVisible] = useState(false);
  const [mapVisible, setMapVisible] = useState(false);
  const [benefitsVisible, setBenefitsVisible] = useState(false);
  const [featuresVisible, setFeaturesVisible] = useState(false);

  // Setup intersection observers for section animations
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.2
    };

    const setupObserver = (ref, setVisibility) => {
      if (ref.current) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              setVisibility(true);
            }
          });
        }, observerOptions);
        observer.observe(ref.current);
        return observer;
      }
      return null;
    };

    // Set up observers for each section
    const heroObserver = setupObserver(heroRef, setHeroVisible);
    const ctaObserver = setupObserver(ctaRef, setCtaVisible);
    const keyFiguresObserver = setupObserver(keyFiguresRef, setKeyFiguresVisible);
    const mapObserver = setupObserver(mapRef, setMapVisible);
    const benefitsObserver = setupObserver(benefitsRef, setBenefitsVisible);
    const featuresObserver = setupObserver(featuresRef, setFeaturesVisible);

    // Cleanup observers
    return () => {
      if (heroRef.current) heroObserver?.unobserve(heroRef.current);
      if (ctaRef.current) ctaObserver?.unobserve(ctaRef.current);
      if (keyFiguresRef.current) keyFiguresObserver?.unobserve(keyFiguresRef.current);
      if (mapRef.current) mapObserver?.unobserve(mapRef.current);
      if (benefitsRef.current) benefitsObserver?.unobserve(benefitsRef.current);
      if (featuresRef.current) featuresObserver?.unobserve(featuresRef.current);
    };
  }, []);

  // ✅ Smooth scroll to #your-journey section if URL has #scroll
  useEffect(() => {
    if (location.hash === "#scroll") {
      setTimeout(() => {
        const section = document.getElementById("your-journey");
        if (section) section.scrollIntoView({ behavior: "smooth" });
      }, 500);
    }
  }, [location]);

  // ✅ Benefits section data (unchanged)
  const benefits = [
    {
      icon: "🔍",
      title: "Early Stage Diagnosis",
      desc: "Cancer is found earlier, making treatment simpler and more effective.",
      fact: "Over 80% of early-stage cancers are curable."
    },
    {
      icon: "💸",
      title: "Lower Treatment Costs",
      desc: "Early treatment is often less complex and more affordable.",
      fact: "Early diagnosis can reduce medical expenses by up to 40%."
    },
    {
      icon: "💪",
      title: "Higher Survival Rates",
      desc: "Patients live longer when cancer is caught early.",
      fact: "Survival rate can double with early detection."
    },
    {
      icon: "😊",
      title: "Better Quality of Life",
      desc: "Fewer side effects and greater independence.",
      fact: "Patients often return to daily activities faster."
    },
    {
      icon: "👨‍⚕️",
      title: "More Treatment Options",
      desc: "Doctors can consider non-invasive or gentler therapies.",
      fact: "Options like targeted therapy are more viable early on."
    },
  ];

  // Data for map locations
  
  const locations = [
    {
      state: "Punjab",
      top: "22%",
      left: "32%",
      centers: [
        "Homi Bhabha Cancer Hospital, Sangrur",
        "Max Super Speciality Hospital, Mohali",
        "Dayanand Medical College, Ludhiana"
      ],
    },
    {
      state: "Delhi",
      top: "26%",
      left: "37%",
      centers: [
        "AIIMS, Delhi",
        "Rajiv Gandhi Cancer Institute",
        "Dr. B.L. Kapur Memorial Hospital",
        "Safdarjung Hospital Cancer Centre"
      ],
    },
    {
      state: "Rajasthan",
      top: "33%",
      left: "29%",
      centers: [
        "SMS Medical College, Jaipur",
        "Rajasthan Cancer Hospital, Jaipur",
        "Bhagwan Mahaveer Cancer Hospital, Jaipur"
      ],
    },
    {
      state: "Uttar Pradesh",
      top: "32%",
      left: "43%",
      centers: [
        "SGPGIMS, Lucknow",
        "King George's Medical University",
        "Tata Memorial Centre Varanasi",
        "HCG Cancer Centre, Kanpur"
      ],
    },
    {
      state: "West Bengal",
      top: "42%",
      left: "62%",
      centers: [
        "Chittaranjan National Cancer Institute, Kolkata",
        "Tata Medical Center, Kolkata",
        "NRS Medical College, Kolkata"
      ],
    },
    {
      state: "Gujarat",
      top: "48%",
      left: "24%",
      centers: [
        "GCRI, Ahmedabad",
        "Sterling Cancer Hospital, Ahmedabad",
        "HCG Cancer Centre, Vadodara"
      ],
    },
    {
      state: "Maharashtra",
      top: "58%",
      left: "35%",
      centers: [
        "Tata Memorial Hospital, Mumbai",
        "ACTREC, Navi Mumbai",
        "Regional Cancer Centre, Nagpur",
        "Jeevan Jyot Cancer Hospital, Akola"
      ],
    },
    {
      state: "Odisha",
      top: "53%",
      left: "57%",
      centers: [
        "Acharya Harihar Regional Cancer Centre, Cuttack",
        "AIIMS Bhubaneswar",
        "KIMS Cancer Centre, Bhubaneswar"
      ],
    },
    {
      state: "Karnataka",
      top: "68%",
      left: "38%",
      centers: [
        "Kidwai Memorial Institute of Oncology, Bengaluru",
        "HCG Cancer Centre, Bengaluru",
        "Manipal Hospitals, Bengaluru"
      ],
    },
  ];

  // Data for features section
  const features = [
    {
      title: "AI Cost Estimates",
      desc: "Get AI-driven predictions for treatment costs tailored to your case.",
      icon: "🤖",
    },
    {
      title: "Verified Cancer Centers",
      desc: "Find top-rated cancer hospitals with transparent pricing & reviews.",
      icon: "🏩",
    },
    {
      title: "24/7 Virtual Help",
      desc: "Instant access to expert support & scheduling guidance online.",
      icon: "📞",
    },
    {
      title: "Secured Data",
      desc: "All patient data is encrypted and protected by top-level security.",
      icon: "🛡️",
    },
  ];

  return (
    <div className="min-h-screen font-sans scroll-smooth text-slate-800">
      {/* Navbar */}
      <Navbar />
            <div className="pt-24 px-6">


      {/* Example section that needs to scroll into view */}
      <section id="your-journey" className="py-12 bg-white text-center">
  <h2 className="text-3xl font-bold text-[#005f6b]">Your Journey with Us</h2>
  <p className="mt-2 text-gray-600">We support every step of your cancer care journey.</p>
</section>


      {/* --- Hero Section --- */}







     
<section
  ref={heroRef}
  className="relative flex items-center overflow-hidden py-32"
>
  {/* Removed min-h-screen, adjusted padding for content fit */}

  {/* Background Video */}
  <div className="absolute inset-0 w-full h-full z-0">
    {/* Video Background with updated bluish gradient */}
    <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-blue-900 to-pink-900 opacity-70"></div>

    <video
      autoPlay
      loop
      muted
      playsInline
      className="absolute inset-0 w-full h-full object-cover z-0"
    >
      <source src="/assets/bg1.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  </div>

  {/* Overlay Gradient with updated bluish shades */}
  <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 via-blue-900/60 to-transparent z-0"></div>

  {/* Decorative Elements */}
  <div className="absolute top-20 right-[20%] w-64 h-64 rounded-full bg-pink-600/20 blur-3xl"></div>
  <div className="absolute bottom-10 left-[10%] w-80 h-80 rounded-full bg-indigo-600/20 blur-3xl"></div>

  {/* Animated Shapes */}
  <motion.div
    initial={{ opacity: 0 }}
    animate={{
      opacity: [0.1, 0.3, 0.1],
      rotate: 360,
      scale: [1, 1.2, 1],
    }}
    transition={{
      duration: 20,
      repeat: Infinity,
      repeatType: "reverse",
    }}
    className="absolute top-[30%] right-[10%] w-96 h-96 rounded-full border-4 border-pink-500/10 z-0"
  />

  <motion.div
    initial={{ opacity: 0 }}
    animate={{
      opacity: [0.1, 0.2, 0.1],
      rotate: -360,
      scale: [1, 1.1, 1],
    }}
    transition={{
      duration: 15,
      repeat: Infinity,
      repeatType: "reverse",
    }}
    className="absolute top-[40%] left-[15%] w-72 h-72 rounded-full border-4 border-indigo-500/10 z-0"
  />

  {/* Content */}
  <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col items-center text-center">
    {/* Text Content */}
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white mb-4">
          Take Control <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-300">Before</span> the Treatment Begins
        </h1>

        <p className="text-xl text-purple-100 mb-6 max-w-2xl mx-auto">
          Predict cancer treatment costs early and plan with confidence — faster decisions, better outcomes.
        </p>
      </motion.div>
    </div>
    
  </div>
</section>



      {/* --- CTA Section --- */}
      <section 
        ref={ctaRef}
        className="py-16 px-6 relative overflow-hidden"
      >
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo-50/50 to-white"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-50"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-gradient-to-br from-purple-200/20 to-pink-200/20 blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-gradient-to-tr from-blue-200/20 to-indigo-200/20 blur-3xl"></div>

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden relative"
          >
            {/* Glass Effect Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/95 to-white/90 backdrop-blur-sm"></div>
            
            {/* Pattern Background */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{ 
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
                backgroundSize: "30px 30px"
              }}></div>
            </div>
            
            {/* Border Effect */}
            <div className="absolute inset-0.5 rounded-3xl border border-purple-200/50"></div>
            
            <div className="relative p-8 md:p-10 text-center space-y-8">
              <motion.h2
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-blue-700 via-purple-700 to-pink-700 bg-clip-text text-transparent"
              >
                Ready to Take Control of Your Healthcare Journey?
              </motion.h2>


              {/* Journey Timeline */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="mt-10"
              >
                <h3 className="text-xl font-bold text-purple-700 mb-6">Your Journey with Us</h3>
                
                {/* Desktop View: Horizontal Timeline */}
                <div className="hidden md:flex justify-between items-stretch relative">
                  {/* Connecting Line */}
                  <div className="absolute top-1/2 left-[10%] right-[10%] h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 transform -translate-y-1/2 rounded-full"></div>
                  
                  {[
                    {
                      step: "Predict",
                      icon: "💡",
                      text: "Estimate your treatment cost using AI",
                      color: "bg-blue-100 text-blue-800 border-blue-300 hover:bg-blue-200",
                      hoverColor: "group-hover:bg-blue-600 group-hover:text-white",
                      iconBg: "bg-blue-500",
                    },
                    {
                      step: "Understand",
                      icon: "📖",
                      text: "Learn about your cancer type in detail",
                      color: "bg-purple-100 text-purple-800 border-purple-300 hover:bg-purple-200",
                      hoverColor: "group-hover:bg-purple-600 group-hover:text-white",
                      iconBg: "bg-purple-500",
                    },
                    {
                      step: "Prepare",
                      icon: "📋",
                      text: "Get ready with our treatment checklist",
                      color: "bg-green-100 text-green-800 border-green-300 hover:bg-green-200",
                      hoverColor: "group-hover:bg-green-600 group-hover:text-white",
                      iconBg: "bg-green-500",
                    },
                    {
                      step: "Support",
                      icon: "💰",
                      text: "Access financial aid and government help",
                      color: "bg-yellow-100 text-yellow-800 border-yellow-300 hover:bg-yellow-200",
                      hoverColor: "group-hover:bg-yellow-600 group-hover:text-white",
                      iconBg: "bg-yellow-500",
                    },
                    {
                      step: "Connect",
                      icon: "🤝",
                      text: "Find support groups, helplines & NGOs",
                      color: "bg-pink-100 text-pink-800 border-pink-300 hover:bg-pink-200",
                      hoverColor: "group-hover:bg-pink-600 group-hover:text-white",
                      iconBg: "bg-pink-500",
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className={`w-1/5 relative group cursor-pointer ${item.color} rounded-2xl border p-5 shadow-md transition-all duration-300 flex flex-col items-center z-10`}
                    >
                      {/* Step Number */}
                      <div className={`absolute -top-5 w-10 h-10 rounded-full ${item.iconBg} text-white flex items-center justify-center font-bold shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-[360deg]`}>
                        {index + 1}
                      </div>
                      
                      {/* Icon */}
                      <div className="text-3xl mb-3 transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12">
                        {item.icon}
                      </div>
                      
                      {/* Content */}
                      <div className={`transition-colors duration-300 ${item.hoverColor}`}>
                        <h4 className="font-bold text-lg mb-1">{item.step}</h4>
                        <p className="text-sm">{item.text}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                {/* Mobile View: Vertical Timeline */}
                <div className="md:hidden space-y-4 relative">
                  {/* Connecting Line */}
                  <div className="absolute top-0 bottom-0 left-7 w-1 bg-gradient-to-b from-blue-200 via-purple-200 to-pink-200 rounded-full"></div>
                  
                  {[
                    {
                      step: "Predict",
                      icon: "💡",
                      text: "Estimate your treatment cost using AI",
                      color: "bg-blue-100 text-blue-800 border-blue-300 hover:bg-blue-200",
                      hoverColor: "group-hover:bg-blue-600 group-hover:text-white",
                      iconBg: "bg-blue-500",
                    },
                    {
                      step: "Understand",
                      icon: "📖",
                      text: "Learn about your cancer type in detail",
                      color: "bg-purple-100 text-purple-800 border-purple-300 hover:bg-purple-200",
                      hoverColor: "group-hover:bg-purple-600 group-hover:text-white",
                      iconBg: "bg-purple-500",
                    },
                    {
                      step: "Prepare",
                      icon: "📋",
                      text: "Get ready with our treatment checklist",
                      color: "bg-green-100 text-green-800 border-green-300 hover:bg-green-200",
                      hoverColor: "group-hover:bg-green-600 group-hover:text-white",
                      iconBg: "bg-green-500",
                    },
                    {
                      step: "Support",
                      icon: "💰",
                      text: "Access financial aid and government help",
                      color: "bg-yellow-100 text-yellow-800 border-yellow-300 hover:bg-yellow-200",
                      hoverColor: "group-hover:bg-yellow-600 group-hover:text-white",
                      iconBg: "bg-yellow-500",
                    },
                    {
                      step: "Connect",
                      icon: "🤝",
                      text: "Find support groups, helplines & NGOs",
                      color: "bg-pink-100 text-pink-800 border-pink-300 hover:bg-pink-200",
                      hoverColor: "group-hover:bg-pink-600 group-hover:text-white",
                      iconBg: "bg-pink-500",
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="flex items-start group"
                    >
                      {/* Step Number */}
                      <div className={`relative z-10 w-14 h-14 rounded-full ${item.iconBg} text-white flex items-center justify-center font-bold mr-4 shadow-lg transform transition-all duration-300 group-hover:scale-110 flex-shrink-0`}>
                        {index + 1}
                      </div>
                      
                      <div className={`flex-grow ${item.color} rounded-xl border p-4 transition-all duration-300 relative`}>
                        {/* Icon */}
                        <div className="text-2xl mb-2 transition-transform duration-300 group-hover:scale-125">
                          {item.icon}
                        </div>
                        
                        {/* Content */}
                        <div className={`transition-colors duration-300 ${item.hoverColor}`}>
                          <h4 className="font-bold text-lg">{item.step}</h4>
                          <p className="text-sm">{item.text}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              {/* Additional Info */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="mt-8 bg-gradient-to-r from-purple-50 to-indigo-50 p-4 rounded-xl text-sm text-gray-700"
              >
                Our platform guides you through every step of your cancer journey, from cost prediction to finding the right support network
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>













      

      {/* --- Key Figures Section --- */}
      <section
        ref={keyFiguresRef}
        className={`py-16 transition-all duration-1000 ease-out ${
          keyFiguresVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="text-center mb-10"
            initial={{ opacity: 0, y: -20 }}
            animate={keyFiguresVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 bg-clip-text text-transparent">
              Cancer Treatment Impact in India
            </h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Understanding the scale of cancer care in our country helps patients prepare for their journey
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8"
            initial={{ opacity: 0, y: 50 }}
            animate={keyFiguresVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ 
              duration: 0.6, 
              staggerChildren: 0.1
            }}
          >
            {[
              { target: 1400000, suffix: "+", title: "Patients Treated Annually" },
              { target: 300000, suffix: "+", title: "New Cancer Cases (yearly)" },
              { target: 500, suffix: "+", title: "Cancer Centers (Major States)" },
              { target: 75, suffix: "%", title: "Treatment Success Rate (early stage)" },
              { target: 20, suffix: "Lacs+", title: "Research Funding (₹ Crores)" },
              { target: 2000, suffix: "+", title: "Qualified Oncology Experts" },
            ].map(({ target, suffix, title }, idx) => (
              <motion.div
                key={title}
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 12px 24px rgba(124, 58, 237, 0.15)",
                  backgroundColor: "#F5F3FF"  
                }}
                className="relative overflow-hidden rounded-2xl border border-purple-100 shadow-lg transition-all duration-300 group"
              >
                {/* Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-indigo-50 opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Corner Decorations */}
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/10 to-pink-500/20 blur-md"></div>
                <div className="absolute -bottom-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500/10 to-blue-500/20 blur-md"></div>
                
                <div className="relative p-5 text-center z-10">
                  <AnimatedCounter 
                    target={target} 
                    suffix={suffix} 
                    className="text-3xl lg:text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent group-hover:from-pink-600 group-hover:to-purple-600 transition-all duration-500" 
                  />
                  <p className="text-gray-700 text-sm mt-2 font-medium">{title}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- Map Section --- */}
      <section
        ref={mapRef}
        className={`flex flex-col lg:flex-row justify-center items-start gap-12 py-16 max-w-7xl mx-auto px-6 relative transition-all duration-1000 ease-out ${
          mapVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        {/* Section Title */}
        <motion.h2
          className="text-3xl font-extrabold text-center mb-10 w-full lg:hidden bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -20 }}
          animate={mapVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
        >
          Cancer Centers Network
        </motion.h2>

        {/* State List (Sticky) */}
        <motion.div 
          className="w-full lg:w-1/4 sticky top-20 bg-white p-6 rounded-xl shadow-lg border border-purple-100 self-start overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          animate={mapVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Cancer Centers by State
          </h2>

          {/* Search Box */}
          <div className="relative mb-4 group">
            <input
              type="text"
              placeholder="Search state or city..."
              className="w-full py-2 px-4 pl-10 rounded-lg border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all duration-300 bg-purple-50/50"
            />
            <div className="absolute left-3 top-2.5 text-purple-400 group-focus-within:text-purple-600 transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <motion.ul 
            className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar"
            initial={{ opacity: 0 }}
            animate={mapVisible ? { opacity: 1 } : { opacity: 0 }}
            transition={{ 
              duration: 0.6,
              staggerChildren: 0.1
            }}
          >
            {locations.map((loc, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`rounded-xl border transition-all duration-300 shadow-sm cursor-pointer overflow-hidden
                  ${selectedStateFromList?.state === loc.state 
                    ? 'border-purple-500 bg-gradient-to-r from-purple-50 to-indigo-50' 
                    : 'border-purple-200 bg-white hover:border-purple-300'}`}
                onClick={() =>
                  setSelectedStateFromList(
                    selectedStateFromList?.state === loc.state ? null : loc
                  )
                }
                whileHover={{ 
                  scale: 1.02, 
                  boxShadow: "0 4px 12px rgba(124, 58, 237, 0.15)",
                }}
              >
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <span className={`text-lg font-semibold ${
                      selectedStateFromList?.state === loc.state 
                        ? 'text-purple-700' 
                        : 'text-purple-900 group-hover:text-purple-700'
                    } transition-colors duration-300`}>
                      {loc.state}
                    </span>
                    
                    <motion.div
                      animate={{ rotate: selectedStateFromList?.state === loc.state ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-purple-500"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </motion.div>
                  </div>

                  {/* Hospital Info shown below the clicked state */}
                  <AnimatePresence>
                    {selectedStateFromList?.state === loc.state && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-3 bg-white/80 p-3 rounded-md border border-purple-200"
                      >
                        <ul className="space-y-2 text-sm">
                          {loc.centers.map((center, i) => (
                            <motion.li 
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1, duration: 0.3 }}
                              className="flex items-start"
                            >
                              <span className="text-purple-500 mr-2 flex-shrink-0 mt-1">•</span>
                              <span className="text-gray-700">{center}</span>
                            </motion.li>
                          ))}
                        </ul>
                        
                        <motion.button
                          whileHover={{ scale: 1.03, backgroundColor: "#8B5CF6" }}
                          whileTap={{ scale: 0.97 }}
                          className="mt-3 w-full py-2 rounded-md bg-purple-600 text-white text-sm font-medium transition-colors duration-300"
                        >
                          View All Centers
                        </motion.button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Map with Pins */}
        <motion.div
          className="relative w-full lg:w-3/4 max-w-[700px] flex-shrink-0"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={mapVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        >
          <div className="relative rounded-3xl shadow-2xl overflow-hidden border-4 border-white group">
            {/* Map Image */}
            <img
              src="/Map.jpg"
              alt="India Map with Cancer Centers"
              className="w-full rounded-2xl group-hover:scale-105 transition-transform duration-5000 ease-out"
            />

            {/* Overlay for better pin visibility */}
            <div className="absolute inset-0 bg-indigo-900/10 pointer-events-none rounded-2xl"></div>
            
            {/* Glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 via-transparent to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"></div>

            {/* Map Pins */}
            {locations.map((loc, index) => (
              <motion.div
                key={index}
                className="absolute z-20 flex flex-col items-center cursor-pointer"
                style={{
                  top: loc.top,
                  left: loc.left,
                  transform: "translate(-50%, -100%)",
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={mapVisible ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{ 
                  delay: index * 0.05, 
                  type: "spring", 
                  stiffness: 200,
                  damping: 10
                }}
                onMouseEnter={() => setHoveredState(loc)}
                onMouseLeave={() => setHoveredState(null)}
                onClick={() => setHoveredState(loc)}
              >
                {/* Pulse Animation for the pin */}
                <div className="absolute w-8 h-8 rounded-full bg-purple-500/20 animate-ping"></div>
                
                {/* Pin Dot */}
                <motion.div
                  whileHover={{ scale: 1.5 }}
                  animate={
                    hoveredState?.state === loc.state || selectedStateFromList?.state === loc.state
                      ? { scale: 1.5, backgroundColor: "#EC4899" }
                      : { scale: 1, backgroundColor: "#8B5CF6" }
                  }
                  transition={{ duration: 0.3 }}
                  className="w-4 h-4 rounded-full bg-purple-600 shadow-lg shadow-purple-500/30 z-20"
                />
                
                {/* Pin Name on Hover */}
                <AnimatePresence>
                  {(hoveredState?.state === loc.state || selectedStateFromList?.state === loc.state) && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="absolute bottom-5 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-purple-800 shadow-md"
                    >
                      {loc.state}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}

            {/* Floating Hospital Info Box on Hover or Click */}
            <AnimatePresence>
              {hoveredState && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.9 }}
                  transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 15 }}
                  className="absolute z-30 bg-white/95 backdrop-blur-sm p-4 border border-purple-300 rounded-xl shadow-xl text-sm w-[280px] text-gray-800"
                  style={{
                    top: hoveredState.top,
                    left: hoveredState.left,
                    transform: "translate(-50%, -130%)",
                  }}
                >
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-r border-b border-purple-300"></div>
                  
                  <h3 className="text-lg font-bold bg-gradient-to-r from-purple-700 to-pink-600 bg-clip-text text-transparent mb-2 flex items-center">
                    <MapPin className="inline-block h-5 w-5 mr-1 text-pink-600" /> {hoveredState.state}
                  </h3>
                  
                  <div className="mb-3 flex justify-between text-xs">
                    <span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">
                      {hoveredState.centers.length} Centers
                    </span>
                    <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                      85% Success Rate
                    </span>
                  </div>
                  
                  <p className="text-xs text-gray-500 mb-2">Top Cancer Treatment Centers:</p>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 mb-3 max-h-28 overflow-y-auto pr-1 custom-scrollbar">
                    {hoveredState.centers.map((center, i) => (
                      <motion.li 
                        key={i}
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="text-sm"
                      >
                        {center}
                      </motion.li>
                    ))}
                  </ul>
                  
                  <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: "#8B5CF6" }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full mt-1 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-md text-xs font-medium transition-colors duration-300"
                  >
                    View Details
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Map Legend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={mapVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-4 bg-white/80 backdrop-blur-sm p-3 rounded-lg shadow-md border border-purple-100 flex justify-center space-x-6 text-sm"
          >
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-purple-600 mr-2"></div>
              <span className="text-gray-700">Cancer Centers</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-pink-600 mr-2"></div>
              <span className="text-gray-700">Specialty Centers</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-indigo-600 mr-2"></div>
              <span className="text-gray-700">Research Institutes</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* --- Benefits Section --- */}
      <section
        ref={benefitsRef}
        className={`relative py-20 transition-all duration-1000 ease-out ${
          benefitsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-white to-pink-50/50 pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-40 h-40 bg-gradient-to-br from-pink-200/20 to-purple-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-gradient-to-tr from-indigo-200/20 to-blue-200/20 rounded-full blur-3xl"></div>

        <div className="max-w-6xl mx-auto px-4 relative">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            animate={benefitsVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 bg-gradient-to-r from-pink-600 via-rose-600 to-pink-700 bg-clip-text text-transparent">
              Benefits of Early Cancer Detection
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Early detection significantly improves outcomes, reduces costs, and provides more treatment options
            </p>
          </motion.div>

          <div className="flex flex-col md:flex-row gap-8 mb-8">
            <div className="w-full md:w-1/3">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={benefitsVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="bg-white rounded-2xl p-6 shadow-xl border border-pink-100 h-full"
              >
                <h3 className="text-xl font-bold text-pink-700 mb-4">Why Early Detection Matters</h3>
                <p className="text-gray-700 mb-4">
                  When cancer is detected at an early stage, before symptoms appear, it is easier to treat and there is a better chance of survival.
                </p>
                <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-4 rounded-xl border border-pink-100">
                  <div className="text-pink-800 font-medium mb-2">Did You Know?</div>
                  <p className="text-gray-700 text-sm">
                    For many types of cancer, the 5-year survival rate can be 90% or higher when detected early, compared to less than 20% when detected at advanced stages.
                  </p>
                </div>
              </motion.div>
            </div>

            <div className="w-full md:w-2/3 relative border-l-4 border-pink-400 pl-6">
              {benefits.map((benefit, idx) => (
                <motion.div
                  key={idx}
                  className="mb-10 relative"
                  initial={{ opacity: 0, x: -30 }}
                  animate={benefitsVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.5, delay: 0.1 + idx * 0.1 }}
                  whileHover={{ 
                    scale: 1.02, 
                    boxShadow: "0 10px 25px rgba(236, 72, 153, 0.15)",
                    y: -5
                  }}
                >
                  {/* Timeline Connector */}
                  <div className="absolute -left-7 top-0 bottom-0 w-0.5 bg-[	#005f6b]"></div>
                  
                  {/* Icon Circle */}
                  <motion.div 
                    className="absolute -left-8 top-1 bg-gradient-to-br from-[#00a1b1] to-[#005f6b]text-white rounded-full w-10 h-10 flex items-center justify-center text-lg shadow-lg cursor-pointer z-10"
                    whileHover={{ 
                      scale: 1.2, 
                      boxShadow: "0 0 20px rgba(236, 72, 153, 0.5)" 
                    }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {benefit.icon}
                  </motion.div>
                  
                  {/* Content */}
                  <div className="bg-white shadow-lg hover:shadow-xl rounded-lg p-5 transition-all duration-300 border border-pink-100">
<h3 className="text-xl font-bold text-[#005f6b] mb-2">

                      {benefit.title}
                    </h3>
                    <p className="text-gray-700 mb-3">{benefit.desc}</p>
                    
                    {/* Fact Box */}
                    <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-3 rounded-lg flex items-start space-x-2 text-sm">
                      <span className="text-pink-600 text-lg mt-0.5">💡</span>
                      <p className="text-gray-700">{benefit.fact}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Features Section --- */}
      {/* --- Features Section --- */}
<section
  ref={featuresRef}
  className={`container mx-auto px-6 py-20 transition-all duration-1000 ease-out ${
    featuresVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
  }`}
>
  <motion.div
    className="text-center mb-16"
    initial={{ opacity: 0, y: -20 }}
    animate={featuresVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
    transition={{ duration: 0.6 }}
  >
    <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-[#00a1b1] via-[#007a88] to-[#005f6b] bg-clip-text text-transparent">
      Why Choose Us?
    </h2>
    <p className="text-gray-600 max-w-2xl mx-auto">
      Our platform provides comprehensive tools and resources to help you navigate your cancer treatment journey
    </p>
  </motion.div>

  <motion.div 
    className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4"
    initial={{ opacity: 0 }}
    animate={featuresVisible ? { opacity: 1 } : { opacity: 0 }}
    transition={{ staggerChildren: 0.2 }}
  >
    {features.map(({ title, desc, icon }, i) => (
      <motion.div
        key={i}
        initial={{ y: 50, opacity: 0 }}
        animate={featuresVisible ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 12
        }}
        whileHover={{ 
          scale: 1.05, 
          y: -10,
          boxShadow: "0 20px 40px rgba(0, 161, 177, 0.2)",
          rotate: [0, 0.5, -0.5, 0]
        }}
        className="relative overflow-hidden rounded-3xl transition-all duration-500 group"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#00a1b1] via-[#007a88] to-[#005f6b] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>

        <div className="relative z-10 p-8 bg-white group-hover:bg-opacity-10 transition-colors duration-500 h-full rounded-3xl border border-[#b2e1e3] group-hover:border-[#4dcdd5] shadow-xl flex flex-col items-center">
          <div className="mb-6 transform transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6">
            <span className="text-6xl">{icon}</span>
          </div>
          
          <h3 className="text-2xl font-bold mb-3 text-[#005f6b] group-hover:text-white transition-colors duration-300 text-center">
            {title}
          </h3>
          
          <p className="text-gray-600 group-hover:text-white/90 transition-colors duration-300 text-center">
            {desc}
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 py-2 px-4 rounded-full bg-gradient-to-r from-[#00a1b1] to-[#005f6b] text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
          >
            Learn More
          </motion.button>
        </div>
      </motion.div>
    ))}
  </motion.div>

  {/* Testimonials */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={featuresVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
    transition={{ duration: 0.7, delay: 0.6 }}
    className="mt-20 bg-gradient-to-r from-[#e1f7f8] to-[#ccedf0] p-8 rounded-3xl shadow-lg"
  >
    <h3 className="text-2xl font-bold text-[#005f6b] mb-6 text-center">
      What Our Users Say
    </h3>

    <div className="grid gap-6 md:grid-cols-3">
      {[
        {
          quote: "PreCare helped me understand my treatment costs before starting therapy. This financial clarity was invaluable during a difficult time.",
          author: "Priya S.",
          location: "Mumbai",
          avatar: "https://randomuser.me/api/portraits/women/44.jpg"
        },
        {
          quote: "The hospital recommendations were spot-on. I found a specialized cancer center near me that I didn't even know existed.",
          author: "Rajesh K.",
          location: "Delhi",
          avatar: "https://randomuser.me/api/portraits/men/32.jpg"
        },
        {
          quote: "As a caregiver, the financial planning tools helped me prepare for my mother's treatment. We avoided many unexpected expenses.",
          author: "Ananya M.",
          location: "Bangalore",
          avatar: "https://randomuser.me/api/portraits/women/68.jpg"
        }
      ].map((testimonial, idx) => (
        <motion.div
          key={idx}
          whileHover={{ scale: 1.03, y: -5 }}
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
        >
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 rounded-full overflow-hidden mr-4 border-2 border-[#a2dfe4]">
              <img src={testimonial.avatar} alt={testimonial.author} className="w-full h-full object-cover" />
            </div>
            <div>
              <h4 className="font-semibold text-[#005f6b]">{testimonial.author}</h4>
              <p className="text-sm text-gray-600">{testimonial.location}</p>
            </div>
          </div>
          <p className="text-gray-700">"{testimonial.quote}"</p>
          <div className="mt-4 text-yellow-500 flex">
            {[1, 2, 3, 4, 5].map(star => (
              <span key={star}>★</span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
</section>

      
      {/* Footer */}
      <Footer />
    </div>
    </div>
  );
}

export default App;