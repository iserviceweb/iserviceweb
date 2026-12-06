import { useState, useEffect } from "react";

function ConnectIntro({ isCustomWebsiteInquiry, isBookingInquiry }) {
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 640);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 640);
    };

    // Add event listener for window resize
    window.addEventListener("resize", handleResize);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <div
        className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem] "
        aria-hidden="true"
      >
        <div
          className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#F2E9FF] to-[#8A1DFF] opacity-30 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>

      <div className="pt-20 pb-8 relative isolate">
        <div className="mx-auto max-w-2xl  ">
          <h2 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900">
            {isBookingInquiry
              ? "Book your free consultation"
              : isCustomWebsiteInquiry
                ? "Let’s plan your custom website"
                : "Start a Conversation"}
          </h2>

          <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
            {isBookingInquiry
              ? "Book a free call to discuss your website goals and questions. We’ll talk through how our maintenance or development services may fit and identify possible next steps."
              : isCustomWebsiteInquiry
                ? isSmallScreen
                  ? "Share your goals, key pages or features, and timeline. We’ll review your project and follow up about a tailored quote."
                  : "Tell us about your goals, the pages or features you need, and your timeline. We’ll review your project and follow up with a tailored quote. Custom website projects are scoped separately from maintenance plans."
                : isSmallScreen
                  ? "Let’s connect. Request a free consultation or send us a question below. Once submitted, our team will review your details and respond promptly. We’re excited to collaborate and help your business grow."
                  : "We’re excited to help you take the next step in your digital journey. Use the form below to request a free consultation or send us a general inquiry. Once submitted, our team will promptly review your information to provide the best possible guidance for your project. We believe in building lasting partnerships, and we can’t wait to see what we can achieve together."}
          </p>
        </div>
      </div>
    </>
  );
}

export default ConnectIntro;