import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './Navbar';
import Footer from './Footer';
import Home from './Home';
import Predict from './Predict';
import Table from './Table';
import Contact from './Contact';
import ScrollToTop from './ScrollToTop';
import Help from './Help';
import Login from './login';
import TreatmentGuide from './TreatmentGuide';
import CancerCenterLocator from './CancerCenterLocator';
// import InspiringJourney from './InspiringPatientJourneys'; // Optional backup import
import RiskCalculator from './RiskCalculator';
import HospitalMap from './HospitalMap';
import InspiringPatientJourneys from './InspiringPatientJourneys';

const Main = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-white text-gray-900">
        {/* Navbar at the top */}
        <Navbar />

        {/* Main Page Content */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Predict" element={<Predict />} />
            {/* <Route path="/data" element={<Table />} /> */}
            <Route path="/Contact" element={<Contact />} />
            <Route path="/Help" element={<Help />} />
            <Route path="/login" element={<Login />} />
            {/* <Route path="/treatment-guide" element={<TreatmentGuide />} /> */}
            {/* <Route path="/find-hospitals" element={<CancerCenterLocator />} /> */}

            {/* Map and Patient Stories */}
            <Route path="/HospitalMap" element={<HospitalMap />} />
            <Route path="/InspiringPatientJourneys" element={<InspiringPatientJourneys />} />
{/* 
            {/* Risk Calculator */}
            {/* <Route path="/assessment" element={<RiskCalculator />} /> */} */}

            {/* Future Routes */}
            {/* <Route path="/inspiring-journey" element={<InspiringJourney />} /> */}
          </Routes>
        </div>

        {/* Footer at the bottom */}
        <Footer />
      </div>
    </Router>
  );
};

export default Main;
