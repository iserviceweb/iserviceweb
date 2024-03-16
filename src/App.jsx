import React, { lazy, Suspense, useState } from "react";
import { Route, Routes } from "react-router-dom";
import FAQPage from "./components/FAQPage";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Connect = lazy(() => import("./pages/Connect"));
const FeaturePricing = lazy(() => import("./pages/FeaturePricing"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsAndService = lazy(() => import("./pages/TermsAndService"));
const NavBar = lazy(() => import("./components/NavBar"));
const Footer = lazy(() => import("./components/Footer"));
const Subscribe = lazy(() => import("./pages/Subscribe"));
const CookieConsentBanner = lazy(() => import("./components/CookieConsent"));
import { useSelector } from 'react-redux';
const stripePromise = loadStripe(
  "pk_test_51OPoXWJIuFCCTBU9VQf2BF9HTo5JDFvWKqMKNE39j1C9y2z9qJJrmiZerGczPVczSAritphjUhL0rtjcHaMuf2Rn00ntnHt49a"
);

function App() {
  return (
    <>
      <NavBar />
      <Suspense fallback={<div>Loading...</div>}>
      <Elements stripe={stripePromise}>
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/connect" element={<Connect />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsAndService />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/pricing" element={<FeaturePricing />} />
            <Route path="/subscribe" element={ <Subscribe /> } />
          </Routes>
          </Elements>
      </Suspense>
      <CookieConsentBanner />
      <Footer />
    </>
  );
}

export default App;
