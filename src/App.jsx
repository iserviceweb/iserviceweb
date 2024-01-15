import React, { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import FAQPage from "./components/FAQPage";


const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Consultation = lazy(() => import("./pages/Consultation"));
const FeaturePricing = lazy(() => import("./pages/FeaturePricing"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsAndService = lazy(() => import("./pages/TermsAndService"));
const NavBar = lazy(() => import("./components/NavBar"));
const Footer = lazy(() => import("./components/Footer"));
// const CookieConsentBanner = lazy(() => import("./components/CookieConsent"));

function App() {
  return (
    <>
      <NavBar />
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/consultation" element={<Consultation />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsAndService />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/pricing" element={<FeaturePricing />} />
        </Routes>
      </Suspense>
      {/* <CookieConsentBanner /> */}
      <Footer />
    </>
  );
}

export default App;
