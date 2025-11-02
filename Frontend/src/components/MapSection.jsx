import React from "react";

const MapSection = () => {
  return (
    <div
      id="map-section"
      className="px-6 py-12 bg-gradient-to-br from-[#e0f7fa] via-[#f1f8fd] to-[#f3e5f5] transition-all duration-500 ease-in-out"
    >
      <h2 className="text-3xl font-extrabold text-center mb-10 text-[#005f6b] tracking-wide drop-shadow-sm">
        Nearby Cancer Centers
      </h2>

      <div className="flex justify-center">
        <iframe
          title="Cancer Centers Near You"
          src="https://www.google.com/maps/embed/v1/search?q=cancer%20treatment%20center%20near%20me&key=YOUR_GOOGLE_MAPS_API_KEY"
          width="90%"
          height="450"
          className="rounded-2xl shadow-2xl border-2 border-[#00acc1] transition-transform duration-500 hover:scale-105"
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default MapSection;

