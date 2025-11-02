import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: 'beforeChildren',
      staggerChildren: 0.2,
      duration: 0.6,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function FinancialSupportPage() {
  const navigate = useNavigate();

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-bl from-blue-50 to-violet-100 py-10 px-4"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.div className="max-w-5xl mx-auto" variants={itemVariants}>

        {/* Back Button */}
        <motion.div className="flex justify-start mb-6">
          <motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  onClick={() => navigate('/')}
  className="flex items-center space-x-2 text-blue-800 font-semibold bg-white px-4 py-2 rounded-xl shadow hover:bg-blue-100 transition"
>
  <ArrowLeft size={20} />
  <span>Back to Home</span>
</motion.button>

        </motion.div>

        {/* Header */}
        <motion.h1
          className="text-4xl font-extrabold text-center text-blue-900 mb-6"
          variants={itemVariants}
        >
          💰 Explore Financial Help
        </motion.h1>

        {/* Content */}
        <motion.div
          className="bg-white p-6 rounded-2xl shadow-xl space-y-6"
          variants={itemVariants}
        >
          <motion.p className="text-gray-800 text-lg font-medium leading-relaxed" variants={itemVariants}>
            Cancer treatment can be financially overwhelming. But help is available. Explore the following trusted resources and support systems:
          </motion.p>

          {/* Section: Government & Institutional Help */}
          <div>
            <h3 className="text-blue-800 text-xl font-semibold mb-2">🏛️ Government & Institutional Schemes</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 pl-2">
              <li>Ayushman Bharat (PMJAY)</li>
              <li>Chief Minister Relief Funds (state-specific)</li>
              <li>Arogya Karnataka, Mahatma Jyotiba Phule Yojana (MJPJAY)</li>
            </ul>
          </div>

          {/* Section: Hospital & Insurance */}
          <div>
            <h3 className="text-green-700 text-xl font-semibold mb-2">🏥 Hospital Help & 💳 Insurance</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 pl-2">
              <li>Subsidies via hospital social workers</li>
              <li>Cashless insurance processing desks</li>
              <li>Required documents for insurance claims</li>
            </ul>
          </div>

          {/* Section: NGOs & Donations */}
          <div>
            <h3 className="text-purple-800 text-xl font-semibold mb-2">🤝 NGOs & Online Donation Platforms</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 pl-2">
              <li>Milaap, Ketto, ImpactGuru</li>
              <li>Indian Cancer Society, YouWeCan, CanKids</li>
              <li>Free drug banks & volunteer organizations</li>
            </ul>
          </div>

          {/* Section: Extras */}
          <div>
            <h3 className="text-yellow-600 text-xl font-semibold mb-2">📞 Helplines & 📦 Additional Benefits</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 pl-2">
              <li>National Cancer Helpline: 1800-22-1951</li>
              <li>State Health Welfare Numbers</li>
              <li>Free/discounted accommodation for families</li>
              <li>Travel allowances and nutritional support</li>
            </ul>
          </div>

          {/* Closing Note */}
          <motion.div
            className="text-center mt-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 }}
          >
            <p className="text-md text-gray-600 italic">
              “No one should delay cancer care because of money. Support exists. Reach out. 💖”
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
