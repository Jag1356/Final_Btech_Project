import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

// Import components
import Navbar from './components/Navbar';
import IntroScreen from './components/IntroScreen';
import Home from './components/Home';
// import TreatmentGuide from './components/TreatmentGuide';
// import RiskCalculator from './components/RiskCalculator';
import Predict from "./components/Predict";
import Contact from "./components/Contact";
import Help from "./components/Help";
import Login from "./components/Login";
// import CancerTypesPage from './components/CancerTypesPage';
// import TreatmentPrepPage from './components/TreatmentPrepPage';
// import FinancialSupportPage from './components/FinancialSupportPage';
import HospitalMap from "./components/HospitalMap";
import TreatementGuide from "./components/TreatementGuide";

const AppLayout = () => {
  const location = useLocation();
  const isIntroPage = location.pathname === "/";

  return (
    <>
      {/* Show Navbar only after intro screen */}
      {!isIntroPage && <Navbar />}

      {/* No extra padding here, each page handles its own spacing */}
      <Routes>
        {/* Intro Screen */}
        <Route path="/" element={<IntroScreen />} />

        {/* Main Pages */}
        <Route path="/home" element={<Home />} />
        <Route path="/predict-cost" element={<Predict />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/help" element={<Help />} />
        <Route path="/login" element={<Login />} />
        {/* <Route path="/treatment-guide" element={<TreatmentGuide />} /> */}
        {/* <Route path="/risk-calculator" element={<RiskCalculator />} /> */}
        {/* <Route path="/types-of-cancer" element={<CancerTypesPage />} /> */}
        {/* <Route path="/treatment-prep" element={<TreatmentPrepPage />} /> */}
        {/* <Route path="/financial-support" element={<FinancialSupportPage />} /> */}
        <Route path="/HospitalMap" element={<HospitalMap />} />
        <Route path="/TreatmentGuide" element={<TreatementGuide />} />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/home" />} />
      </Routes>
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
};

export default App;
