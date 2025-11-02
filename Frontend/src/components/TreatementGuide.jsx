import React from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";

const treatments = [
  {
    title: "Surgery",
    description:
      "Removal of the tumor or affected area. Often the first step if cancer is localized and operable.",
  },
  {
    title: "Chemotherapy",
    description:
      "Drug-based treatment that targets and kills cancer cells. May have side effects but is widely used.",
  },
  {
    title: "Radiation Therapy",
    description:
      "High-energy rays used to destroy or shrink tumors. Usually localized and used in combination.",
  },
  {
    title: "Immunotherapy",
    description:
      "Boosts the body’s immune system to recognize and attack cancer cells more effectively.",
  },
  {
    title: "Targeted Therapy",
    description:
      "Uses drugs to target specific genes or proteins that are involved in cancer growth and spread.",
  },
  {
    title: "Palliative Care",
    description:
      "Focuses on relieving symptoms and improving quality of life, especially in advanced stages.",
  },
];

export default function TreatmentGuide() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-[#e0f7f9] via-[#f1fcfc] to-[#e0f7f9] pt-28 pb-16 px-6 font-sans">
        <motion.h1
          className="text-5xl font-extrabold text-center mb-12 bg-gradient-to-r from-[#005f6b] via-[#0097a7] to-[#00bcd4] text-transparent bg-clip-text"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          🩺 Treatment Guide
        </motion.h1>

        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {treatments.map((treatment, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-6 border border-[#b2ebf2] hover:shadow-teal-300 transition-shadow duration-300"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <h2 className="text-xl font-bold text-[#007c91] mb-3">{treatment.title}</h2>
              <p className="text-gray-700">{treatment.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <motion.a
            href="/"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-3 bg-[#005f6b] text-white rounded-full font-semibold shadow-md hover:bg-[#007c91] transition-colors duration-300"
          >
            Back to Home
          </motion.a>
        </div>
      </div>
      <Footer />
    </>
  );
}
