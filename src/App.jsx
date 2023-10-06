import React, { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import FAQPage from "./components/FAQPage";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Contact = lazy(() => import("./pages/Contact"));
const Technology = lazy(() => import("./pages/Technology"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsAndService = lazy(() => import("./pages/TermsAndService"));
const NavBar = lazy(() => import("./components/NavBar"));
const Footer = lazy(() => import("./components/Footer"));
// const FAQPage = lazy(() => import("./components/FAQPage"));


function App() {
 
  return (
      <>
          <NavBar />
          <Suspense fallback={<div>Loading...</div>}>
            <Routes>
              <Route exact path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/about" element={<About />} />
              <Route path="/requests" element={<Contact />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsAndService/>} />
              <Route path="/technology" element={<Technology />} />
              <Route path="/faq" element={<FAQPage />} />
            </Routes>
          </Suspense>
          <Footer />
        </>
  );
}

export default App;
