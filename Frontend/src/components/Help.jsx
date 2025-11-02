// src/components/Help.jsx
import React from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";

const helpTopics = [
  {
    question: "How can I use the prediction tool?",
    answer:
      "Go to the 'Predict Cost' page, enter your cancer type, stage, age, and gender, and the system will provide a cost estimate and treatment guidance.",
  },
  {
    question: "Are the results accurate?",
    answer:
      "The predictions are based on trained data and real-world trends, but they should be considered informative, not diagnostic. Always consult a medical professional.",
  },
  {
    question: "What if I don’t know my cancer stage?",
    answer:
      "If unsure, consult your doctor or health reports first. You can try different stage options to get an idea of potential cost variation.",
  },
  {
    question: "Where can I find nearby cancer centers?",
    answer:
      "Use our 'Cancer Center Locator' to explore hospitals and centers based on your region. It uses a map and auto-location detection.",
  },
];

export default function Help() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-28 pb-16 px-6 bg-gradient-to-b from-white via-[#e0f7fa] to-[#e0f2f1]">
        <motion.h1
          className="text-4xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-[#007c91] to-[#005f6b]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          🤝 Help & FAQs
        </motion.h1>

        <div className="max-w-5xl mx-auto space-y-8">
          {helpTopics.map((topic, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md border-l-4 border-[#00acc1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <h3 className="text-xl font-semibold text-[#005f6b] mb-2">{topic.question}</h3>
              <p className="text-gray-700">{topic.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
