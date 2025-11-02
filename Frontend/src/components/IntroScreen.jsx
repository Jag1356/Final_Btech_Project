// src/components/IntroScreen.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const IntroScreen = () => {
  const [showCurtain, setShowCurtain] = useState(true);
  const navigate = useNavigate();

  const handleEnter = () => {
    setShowCurtain(false);
    setTimeout(() => {
      navigate("/home"); // Navigate only after animation
    }, 1200); // Match the curtain slide-up duration
  };

  const skipIntro = () => {
    navigate("/home"); // Instantly skip intro
  };

  const handleCardClick = (path) => {
    setShowCurtain(false);
    setTimeout(() => navigate(path), 1200);
  };

  return (
    <div className="h-screen w-screen overflow-hidden relative bg-[#002f34]">
      {/* ✨ Do NOT preload <Home /> here — it causes flicker */}

      <AnimatePresence>
        {showCurtain && (
          <motion.div
            className="absolute inset-0 z-50 bg-[#005f6b] flex flex-col justify-center items-center px-6 py-10 space-y-8 text-center"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 1.2, ease: [0.6, 0.01, -0.05, 0.9] }}
          >
            <button
              onClick={skipIntro}
              className="absolute top-5 right-5 text-sm bg-white/20 px-4 py-1 rounded-full hover:bg-white hover:text-[#005f6b] transition"
            >
              Skip Intro
            </button>

            <motion.h1
              className="text-4xl md:text-5xl font-bold"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              Welcome to <span className="text-yellow-300">PreCare Predict</span>
            </motion.h1>

            <motion.p
              className="max-w-2xl text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Empowering cancer patients with knowledge, guidance, and cost prediction tools.
            </motion.p>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 w-full max-w-6xl mx-auto"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.2,
                    delayChildren: 1,
                  },
                },
              }}
            >
              {[
                {
                  src: "/Cancer1.jpg",
                  alt: "awareness",
                  label: "Early Detection Saves Lives",
                  path: "/types-of-cancer",
                },
                {
                  src: "/Cancer2.jpg",
                  alt: "support",
                  label: "Real Survivor Stories",
                  path: "/InspiringPatientJourneys",
                },
                {
                  src: "/Cancer3.jpg",
                  alt: "help",
                  label: "Get Cost Estimates & Help",
                  path: "/predict-cost",
                },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  className="bg-white/10 backdrop-blur-lg px-3 pt-3 pb-4 rounded-xl shadow-lg text-center cursor-pointer hover:bg-white/20 transition"
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  onClick={() => handleCardClick(card.path)}
                >
                  <img
                    src={card.src}
                    alt={card.alt}
                    className="w-full h-40 object-cover rounded-md mx-auto mb-2"
                  />
                  <p className="font-semibold text-white">{card.label}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.button
              className="mt-8 bg-white text-[#005f6b] font-bold px-6 py-3 rounded-full shadow-lg hover:bg-yellow-300 hover:text-black transition"
              onClick={handleEnter}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
            >
              Enter Site
            </motion.button>

            <motion.p
              className="text-sm italic mt-6 text-yellow-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
            >
             “PreCare Predict isn’t just a project — it’s a promise to stand with those who fight cancer, offering clarity in chaos and light in their most difficult journey.”
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default IntroScreen;
