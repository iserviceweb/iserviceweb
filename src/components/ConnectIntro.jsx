import React, { useState, useEffect } from "react";

function ConnectIntro() {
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
          className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#36ce82] to-[#3AB6FF] opacity-30 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
      
      <div className="text-center isolate px-6 pt-12  lg:px-8 ">
        <div className="mx-auto max-w-4xl py-20 sm:py-28 lg:py-20 ">
          <h2 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900">
            Service Request and Pricing
          </h2>

          <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
            {isSmallScreen
              ? "Explore our inquiry and pricing form. Choose a plan, request a consultation, or ask a question. Fill in your info, select from options, and submit. Our team will respond promptly. We're here for you and excited to collaborate!"
              : "Welcome to our versatile inquiry and pricing form page! Whether you're ready to select one of our three plans, request a free consultation, or simply have a general question, you're in the right place. Complete the form below with your basic information and choose the relevant option from the select options drop-down menu. After submitting the form, our team will review your request promptly and get back to you. We're here to assist you in every aspect of your journey. Your success matters to us, and we can't wait to collaborate with you!"}
          </p>
        </div>
      </div>
    </>
  );
}

export default ConnectIntro;
