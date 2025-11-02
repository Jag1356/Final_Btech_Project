import { motion } from "framer-motion";
import { useState } from "react";

export default function LocationPin({ top, left, stateName, hospitals }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="absolute cursor-pointer"
      style={{ top: top, left: left, transform: "translate(-50%, -100%)" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Animated location icon */}
      <motion.div
        animate={{ scale: hovered ? 1.3 : 1, y: hovered ? -5 : 0 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="w-6 h-6 bg-red-600 rounded-full relative z-10"
      >
        {/* Pulsating ring */}
        <motion.span
          className="absolute top-1/2 left-1/2 w-6 h-6 bg-red-400 rounded-full opacity-50"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ transformOrigin: "center" }}
        />
      </motion.div>

      {/* Tooltip */}
      {hovered && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 w-48 bg-white text-sm rounded-md shadow-lg p-2 z-50"
        >
          <strong>{stateName}</strong>
          <ul className="list-disc list-inside mt-1">
            {hospitals.map((hospital, idx) => (
              <li key={idx}>{hospital}</li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
}
