import React from 'react';
import { motion } from 'framer-motion';

export default function CancerTypesPage() {
  const cancerTypes = [
    {
      name: '🩺 Breast Cancer',
      symptoms: 'Lump in the breast, nipple discharge, skin changes',
      treatment: 'Surgery, radiation therapy, chemotherapy, hormone therapy',
      fact: 'Most common cancer among women worldwide.',
    },
    {
      name: '🌬️ Lung Cancer',
      symptoms: 'Chronic cough, chest pain, shortness of breath',
      treatment: 'Surgery, chemotherapy, radiation, targeted therapy',
      fact: 'Leading cause of cancer death globally.',
    },
    {
      name: '🍽️ Colorectal Cancer',
      symptoms: 'Blood in stool, abdominal pain, weight loss',
      treatment: 'Surgery, chemotherapy, radiation',
      fact: 'Early detection through colonoscopy saves lives.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-blue-100 py-10 px-4">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold text-center text-purple-800 mb-8"
      >
        📚 Learn About Cancer Types
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cancerTypes.map((type, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-300"
          >
            <h2 className="text-xl font-bold text-purple-700 mb-2">{type.name}</h2>
            <p className="text-sm mb-1"><strong>🧬 Symptoms:</strong> {type.symptoms}</p>
            <p className="text-sm mb-1"><strong>💊 Treatment:</strong> {type.treatment}</p>
            <p className="text-sm text-gray-600 italic mt-2">🔍 {type.fact}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}