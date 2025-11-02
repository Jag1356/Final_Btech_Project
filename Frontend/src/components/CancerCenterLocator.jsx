import React from "react";
import { motion } from "framer-motion";
import { FaHospitalAlt, FaMapMarkedAlt, FaPhoneAlt } from "react-icons/fa";

const hospitals = [
  {
    name: "City Cancer Hospital",
    address: "123 Health Lane, Mumbai",
    phone: "+91 9876543210",
    mapLink: "https://maps.google.com?q=City+Cancer+Hospital+Mumbai",
  },
  {
    name: "Hope Oncology Center",
    address: "456 Healing Road, Pune",
    phone: "+91 9765432109",
    mapLink: "https://maps.google.com?q=Hope+Oncology+Center+Pune",
  },
  {
    name: "Tata Memorial Hospital",
    address: "Dr Ernest Borges Rd, Parel, Mumbai",
    phone: "+91 2264146565",
    mapLink: "https://maps.google.com?q=Tata+Memorial+Hospital+Mumbai",
  },
  {
    name: "Apollo Cancer Centre",
    address: "21 Greams Lane, Chennai",
    phone: "+91 4448252828",
    mapLink: "https://maps.google.com?q=Apollo+Cancer+Centre+Chennai",
  },
  {
    name: "Max Super Speciality Hospital",
    address: "Saket, New Delhi",
    phone: "+91 1126505050",
    mapLink: "https://maps.google.com?q=Max+Super+Speciality+Hospital+Delhi",
  },
  {
    name: "Fortis Memorial Research Institute",
    address: "Sector 44, Gurugram",
    phone: "+91 1247102100",
    mapLink: "https://maps.google.com?q=Fortis+Gurgaon",
  },
  {
    name: "Amrita Institute of Medical Sciences",
    address: "Ponekkara, Kochi",
    phone: "+91 4842851234",
    mapLink: "https://maps.google.com?q=Amrita+Medical+Kochi",
  },
  {
    name: "Rajiv Gandhi Cancer Institute",
    address: "Sector 5, Rohini, Delhi",
    phone: "+91 1127000900",
    mapLink: "https://maps.google.com?q=Rajiv+Gandhi+Cancer+Institute+Delhi",
  },
  {
    name: "Kidwai Memorial Institute of Oncology",
    address: "Hosur Road, Bangalore",
    phone: "+91 8026502902",
    mapLink: "https://maps.google.com?q=Kidwai+Oncology+Bangalore",
  },
];

export default function CancerCenterLocator() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-pink-100 to-purple-100 py-12 px-5 font-sans text-blue-900">
      <motion.h1
        className="text-5xl font-extrabold text-center text-purple-800 mb-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        🏥 Nearby Cancer Centers
      </motion.h1>

      <motion.p
        className="text-center max-w-2xl mx-auto text-lg text-purple-700 mb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Discover top cancer care centers near you. Click "View on Map" to navigate directly through Google Maps.
      </motion.p>

      <div className="grid gap-8 max-w-6xl mx-auto md:grid-cols-2 lg:grid-cols-3">
        {hospitals.map((hospital, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 space-y-4 border border-purple-100 hover:shadow-purple-200 transition-all duration-300 hover:scale-105"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="flex items-center text-purple-700 text-xl font-semibold">
              <FaHospitalAlt className="mr-2 text-2xl" />
              {hospital.name}
            </div>
            <p className="text-blue-700">
              <FaMapMarkedAlt className="inline mr-2" />
              {hospital.address}
            </p>
            <p className="text-blue-700">
              <FaPhoneAlt className="inline mr-2" />
              {hospital.phone}
            </p>
            <a
              href={hospital.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-4 text-center text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 font-semibold px-4 py-2 rounded-full shadow-md"
            >
              📍 View on Map
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
