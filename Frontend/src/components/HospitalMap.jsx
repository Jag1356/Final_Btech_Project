import React from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";

const hospitals = [
  {
    id: 1,
    name: "Mumbai Cancer Care",
    country: "India",
    address: "Mumbai, Maharashtra",
    mapLink: "https://www.google.com/maps?q=19.0760,72.8777",
  },
  {
    id: 2,
    name: "Tata Memorial Hospital",
    country: "India",
    address: "Dr E Borges Road, Mumbai",
    mapLink: "https://www.google.com/maps?q=Tata+Memorial+Hospital+Mumbai",
  },
  {
    id: 3,
    name: "MD Anderson Cancer Center",
    country: "USA",
    address: "Houston, Texas",
    mapLink: "https://www.google.com/maps?q=MD+Anderson+Cancer+Center+Houston",
  },
  {
    id: 4,
    name: "Memorial Sloan Kettering Cancer Center",
    country: "USA",
    address: "New York City, NY",
    mapLink: "https://www.google.com/maps?q=Memorial+Sloan+Kettering+Cancer+Center+NY",
  },
  {
    id: 5,
    name: "Royal Marsden Hospital",
    country: "UK",
    address: "London",
    mapLink: "https://www.google.com/maps?q=Royal+Marsden+Hospital+London",
  },
  {
    id: 6,
    name: "National Cancer Center Hospital",
    country: "Japan",
    address: "Tokyo",
    mapLink: "https://www.google.com/maps?q=National+Cancer+Center+Tokyo",
  },
  {
    id: 7,
    name: "Gustave Roussy",
    country: "France",
    address: "Villejuif, Paris",
    mapLink: "https://www.google.com/maps?q=Gustave+Roussy+France",
  },
];

const HospitalMap = () => {
  return (
    <>
      <Navbar />

      <div className="pt-28 px-4 md:px-12 pb-16 bg-[#f3f9fa] min-h-screen">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#005f6b] mb-10">
          🌍 Leading Cancer Hospitals Around the World
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hospitals.map(({ id, name, country, address, mapLink }) => (
            <motion.div
              key={id}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border-l-4 border-[#0097a7]"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-xl font-semibold text-[#005f6b]">{name}</h3>
              <p className="text-sm text-gray-600 mt-1">
                {address}, {country}
              </p>
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 px-4 py-2 bg-[#0097a7] text-white font-medium rounded-full shadow hover:bg-[#007e8a] transition duration-300"
              >
                View Map
              </a>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default HospitalMap;
