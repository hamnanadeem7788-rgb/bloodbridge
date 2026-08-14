import "./App.css";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Impact from "./components/Impact";
import HowItWorks from "./components/HowItWorks";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";

import AboutPage from "./pages/AboutPage";
import FAQPage from "./pages/FAQPage";
import ContactPage from "./pages/ContactPage";
import RequestBlood from "./pages/RequestBlood";
import DonateBlood from "./pages/DonateBlood";
import LoginPage from "./pages/LoginPage";


function Home() {
  return (
    <>
      <Hero />
      <Impact />
      <HowItWorks />
      <Reviews />
    </>
  );
}


function App() {
  return (
    <>
      <Navbar />

      <Routes>

        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* About Page */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/faqs" element={<FAQPage />} />
        <Route path="/contact" element={<ContactPage />} />
       <Route path="/request-blood" element={<RequestBlood />} />

       <Route
  path="/donate-blood"
  element={<DonateBlood />}
/>

<Route path="/login" element={<LoginPage />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;