import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function PredictCost() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [cancerType, setCancerType] = useState("");
  const [cancerStage, setCancerStage] = useState("");
  const [predictedCost, setPredictedCost] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0); // Ensures scroll starts at top
  }, []);

  const handlePredict = async () => {
    if (!age || !gender || !cancerType || !cancerStage) {
      setPredictedCost("Please fill in all fields.");
      return;
    }

    const input = {
      age: parseInt(age),
      gender,
      cancer_type: cancerType,
      cancer_stage: cancerStage,
    };

    try {
      const res = await axios.post("http://127.0.0.1:5000/predict", input);
      setPredictedCost(res.data.predicted_cost);
    } catch (error) {
      console.error("Prediction Error:", error.response?.data || error.message);
      setPredictedCost("Error: Prediction failed.");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-[#e0f7fa] via-[#f1fdfd] to-[#e8f5e9] flex flex-col items-center justify-start pt-24 px-4 pb-10">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl font-extrabold text-center mb-8 text-[#005f6b]"
        >
          Predict Medical Cost
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="bg-white/60 backdrop-blur-xl rounded-2xl shadow-xl max-w-md w-full p-8 space-y-6 border border-[#00acc1]/30"
        >
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full border border-[#00acc1]/50 focus:border-[#00acc1] transition-colors rounded-lg px-4 py-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:shadow-lg"
          />

          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full border border-[#00acc1]/50 focus:border-[#00acc1] transition-colors rounded-lg px-4 py-3 text-gray-700 focus:outline-none focus:shadow-lg"
          >
            <option value="" disabled>Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <select
            value={cancerType}
            onChange={(e) => setCancerType(e.target.value)}
            className="w-full border border-[#00acc1]/50 focus:border-[#00acc1] transition-colors rounded-lg px-4 py-3 text-gray-700 focus:outline-none focus:shadow-lg"
          >
            <option value="" disabled>Select Cancer Type</option>
            <option value="breast">Breast Cancer</option>
            <option value="lung">Lung Cancer</option>
            <option value="colon">Colon Cancer</option>
            <option value="prostate">Prostate Cancer</option>
          </select>

          <select
            value={cancerStage}
            onChange={(e) => setCancerStage(e.target.value)}
            className="w-full border border-[#00acc1]/50 focus:border-[#00acc1] transition-colors rounded-lg px-4 py-3 text-gray-700 focus:outline-none focus:shadow-lg"
          >
            <option value="" disabled>Select Cancer Stage</option>
            <option value="stage1">Stage 1</option>
            <option value="stage2">Stage 2</option>
            <option value="stage3">Stage 3</option>
            <option value="stage4">Stage 4</option>
          </select>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePredict}
            className="bg-gradient-to-r from-[#00acc1] to-[#005f6b] text-white font-semibold w-full py-3 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            Predict
          </motion.button>

          {predictedCost !== null && (
            <div className="text-center text-xl font-semibold text-gray-800 mt-4">
              {typeof predictedCost === "number" ? (
                <>
                  Predicted Medical Cost: ₹{" "}
                  <CountUp end={predictedCost} duration={2} separator="," />
                </>
              ) : (
                <span className="text-red-600">{predictedCost}</span>
              )}
            </div>
          )}
        </motion.div>
      </div>

      <Footer />
    </>
  );
}
