import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// import SalesPage from "./pages/SalesPage";
// import RentPage from "./pages/RentPage";
// import ServicesPage from "./pages/ServicesPage";
// import ContactPage from "./pages/ContactPage";

function App() {
  return (
 
      <div className="min-h-screen flex flex-col">

        {/* Shared navigation */}
        <Navbar />

        {/* Application pages */}
        <main className="flexgrow">
          <Routes>
            {/* <Route path="/" element={<SalesPage />} /> */}
            {/* <Route path="/rent" element={<RentPage />} /> */}
            {/* <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} /> */}
          </Routes>
        </main>

        {/* Shared footer */}
        <Footer />

      </div>
  
  );
}

export default App;