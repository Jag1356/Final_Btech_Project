import React from 'react';
import { motion } from 'framer-motion';

export default function TreatmentPrepPage() {
  const checklist = [
    '📄 Carry all your medical documents and reports',
    '💊 List your medications and allergies',
    '👨‍⚕️ Identify your primary oncologist',
    '🧴 Pack basic hygiene items and comfortable clothes',
    '📱 Keep important contacts handy',
    '🧘‍♀️ Practice mental preparation and relaxation techniques',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-tr from-yellow-50 to-green-100 py-10 px-4">
      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold text-center text-green-800 mb-8"
      >
        🏥 Get Ready for Treatment
      </motion.h1>

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-6 space-y-4">
        <p className="text-lg text-gray-700 font-medium">📝 Checklist to prepare for your hospital stay:</p>
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          {checklist.map((item, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              {item}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}
