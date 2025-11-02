import React from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.3, duration: 0.6 },
  }),
};

export default function Contact() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen pt-24 pb-12 px-6 bg-gradient-to-b from-white via-[#e0f7fa] to-[#e0f2f1]">
        <motion.h1
          className="text-4xl font-extrabold text-center mb-10 text-transparent bg-clip-text bg-gradient-to-r from-[#0097a7] to-[#003f5c]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          Cancer Care Resources & Contacts
        </motion.h1>

        {/* Doctor Specialization Section */}
        <motion.section
          className="mb-12 rounded-xl shadow-md p-6 bg-white border-l-4 border-[#0097a7]"
          custom={0}
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <h2 className="text-2xl font-semibold text-[#003f5c] mb-4 border-b pb-1">
            Doctor Specializations
          </h2>
          <ul className="space-y-3 text-[#004d61] text-base">
            <li className="hover:bg-[#e0f2f1] rounded-md p-2 transition-colors cursor-pointer">
              🩺 <strong>Breast Cancer:</strong> Oncologist (Breast Specialist), Surgical Oncologist
            </li>
            <li className="hover:bg-[#e0f2f1] rounded-md p-2 transition-colors cursor-pointer">
              🫁 <strong>Lung Cancer:</strong> Pulmonologist, Thoracic Surgeon, Medical Oncologist
            </li>
            <li className="hover:bg-[#e0f2f1] rounded-md p-2 transition-colors cursor-pointer">
              🦠 <strong>Colon Cancer:</strong> Gastroenterologist, Colorectal Surgeon
            </li>
            <li className="hover:bg-[#e0f2f1] rounded-md p-2 transition-colors cursor-pointer">
              🧬 <strong>Prostate Cancer:</strong> Urologist, Radiation Oncologist
            </li>
          </ul>
          <p className="mt-4 text-[#005f6b] italic text-sm">
            *Tip: Early consultation with these specialists improves treatment outcomes.
          </p>
        </motion.section>

        {/* Charity Centers & Financial Aid */}
        <motion.section
          className="mb-12 rounded-xl shadow-md p-6 bg-white border-l-4 border-[#00796b]"
          custom={1}
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <h2 className="text-2xl font-semibold text-[#003f5c] mb-4 border-b pb-1">
            Charity Centers & Financial Aid
          </h2>
          <ul className="space-y-3 text-[#004d40] text-base">
            <li className="hover:bg-[#d0f0e8] rounded-md p-2 transition-colors cursor-pointer">
              🤝 <strong>Cancer Aid Society</strong> — Helpline: +91-XXXXXXXXXX
            </li>
            <li className="hover:bg-[#d0f0e8] rounded-md p-2 transition-colors cursor-pointer">
              💰 <strong>Indian Cancer Society</strong> — Email: support@indiancancersociety.org
            </li>
            <li className="hover:bg-[#d0f0e8] rounded-md p-2 transition-colors cursor-pointer">
              🏥 <strong>Tata Trusts Cancer Care</strong> — Loan & Fund Assistance Available
            </li>
            <li className="hover:bg-[#d0f0e8] rounded-md p-2 transition-colors cursor-pointer">
              📞 <strong>Health Ministry Helpdesk</strong> — 1800-XXX-XXXX (Government Schemes)
            </li>
          </ul>
          <p className="mt-4 text-[#005f6b] italic text-sm">
            *Tip: Many charity centers provide counseling and rehabilitation support beyond finances.
          </p>
        </motion.section>

        {/* Hospitals & Treatment Costs */}
        <motion.section
          className="mb-12 rounded-xl shadow-md p-6 bg-white border-l-4 border-[#5e35b1]"
          custom={2}
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <h2 className="text-2xl font-semibold text-[#003f5c] mb-4 border-b pb-1">
            Hospitals & Treatment Costs
          </h2>
          <ul className="space-y-3 text-[#4a148c] text-base">
            <li className="hover:bg-[#ede7f6] rounded-md p-2 transition-colors cursor-pointer">
              🏥 <strong>Tata Memorial Hospital, Mumbai</strong> — Approx ₹50,000-₹2 Lakh (basic treatment)
            </li>
            <li className="hover:bg-[#ede7f6] rounded-md p-2 transition-colors cursor-pointer">
              🏥 <strong>AIIMS, Delhi</strong> — Affordable rates, government subsidized
            </li>
            <li className="hover:bg-[#ede7f6] rounded-md p-2 transition-colors cursor-pointer">
              🏥 <strong>Apollo Cancer Center</strong> — Private, ₹1 Lakh-₹5 Lakh depending on stage
            </li>
            <li className="hover:bg-[#ede7f6] rounded-md p-2 transition-colors cursor-pointer">
              🏥 <strong>Max Healthcare</strong> — Offers EMI & Insurance options
            </li>
          </ul>
          <p className="mt-4 text-[#5e35b1] italic text-sm">
            *Note: Treatment cost varies based on cancer stage and type of treatment.
          </p>
        </motion.section>

        {/* Need Help Section */}
        <motion.section
          className="mb-12 rounded-xl shadow-md p-6 bg-white border-l-4 border-[#ff6f61]"
          custom={3}
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <h2 className="text-2xl font-semibold text-[#b71c1c] mb-4 border-b pb-1">
            Need Help?
          </h2>
          <p className="text-base text-[#c62828] mb-3">
            For queries related to treatment options, cost predictions, or hospital bookings, feel free to contact us anytime.
          </p>
          <p className="bg-[#fff] p-4 rounded-lg shadow-md font-medium text-[#b71c1c] hover:shadow-xl transition-shadow cursor-pointer select-text border border-[#ffccbc]">
            📧 <strong>Email:</strong> care@precancerpredict.com <br />
            📞 <strong>Phone:</strong> +91-XXXXXXXXXX
          </p>
          <p className="mt-4 text-[#d84315] italic text-sm">
            *Our support team is available Monday to Saturday, 9 AM - 6 PM IST.
          </p>
        </motion.section>
      </div>

      <Footer />
    </>
  );
}
