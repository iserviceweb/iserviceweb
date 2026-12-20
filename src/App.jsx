import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import FAQPage from "./components/FAQPage";
import AIChatbot from "./components/AIChatbot";
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Connect = lazy(() => import("./pages/Connect"));
const FeaturePricing = lazy(() => import("./pages/FeaturePricing"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const ServiceScope = lazy(() => import("./pages/ServiceScope"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const NavBar = lazy(() => import("./components/NavBar"));
const Footer = lazy(() => import("./components/Footer"));
// const Subscribe = lazy(() => import("./pages/Subscribe"));
const CookieConsentBanner = lazy(() => import("./components/CookieConsent"));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <NavBar />
      <main id="main-content">
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/connect" element={<Connect />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/pricing" element={<FeaturePricing />} />
            <Route path="/service-scope" element={<ServiceScope />} />
            <Route path="/case-study" element={<CaseStudy />} />
          </Routes>
        </Suspense>
      </main>
      <CookieConsentBanner />
      <AIChatbot />
      <Footer />
    </>
  );
}

export default App;
