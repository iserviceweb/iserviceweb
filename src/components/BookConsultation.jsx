import { useState, useEffect } from "react";
import {
  ArrowLeftIcon,
} from "@heroicons/react/20/solid";
import Loader from "../components/Loader";


const BookConsultation = () => {
  const [showLoader, setShowLoader] = useState(true);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 690);

  useEffect(() => {
    const loaderTimeout = setTimeout(() => {
      setShowLoader(false);
    }, 500);

    return () => {
      clearTimeout(loaderTimeout);
    };
  }, []);


  const handleReload = () => {
    window.location.reload();
  };


  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 690);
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
      <div className="mx-auto max-w-4xl ">
        <div className="text-center mb-10 ">
          <h2 className="text-3xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight text-center">
            {isSmallScreen
              ? "Let's get connected"
              : "Great! Let's get you started."}
          </h2>

          <div className="mt-1 flex flex-col sm:mt-0 sm:flex-row sm:flex-wrap sm:space-x-6 items-center justify-center">
            <div className="mt-6 flex items-center text-sm justify-center mb-4">
              <button
                onClick={handleReload}
                className="group flex items-center text-sm text-[#b41dff]  hover:text-[#8A1DFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600  hover:underline"
              >
                <ArrowLeftIcon
                  className="mr-1.5 h-4 w-4 flex-shrink-0  text-[#b41dff] group-hover:text-[#8A1DFF]"
                  aria-hidden="true"
                />
                Back to Form
              </button>
            </div>
          </div>
        </div>

        <p className="max-sm:mb-4 mt-4 text-lg leading-8 max-sm:text-[1rem] text-gray-600 montserrat-font text-center">
          Book a free call with our expert technical team. We’ll discuss how our
          maintenance and development services align with your business goals
          and provide a tailored quote for your project.
        </p>

        {/* Calendly Container */}
        <div className="relative shadow-sm bg-white overflow-auto md:overflow-hidden w-full h-[700px] md:h-[800px]">
          {showLoader && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/80">
              <Loader message="Loading Calendar..." />
            </div>
          )}
          <div className="w-full h-[700px] md:h-[800px]">
            <iframe
              title="Calendly Booking"
              width="100%"
              height="100%"
              src="https://calendly.com/bookings-iserviceweb/book?hide_event_type_details=1&hide_gdpr_banner=1"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookConsultation;
