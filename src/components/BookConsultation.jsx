import { useState, useEffect } from "react";
import {
  ArrowLeftIcon,
  MapPinIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/20/solid";
import Loader from "../components/Loader";
//import { Link } from "react-router-dom";

const BookConsultation = () => {
  const [showLoader, setShowLoader] = useState(true);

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

  return (
    <>
      <div className="lg:flex lg:items-center lg:justify-between">
        <div className="min-w-0 flex-1 r">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight text-center">
            Great! Let's connect you with a pro.
          </h2>
          <div className="mt-1 flex flex-col sm:mt-0 sm:flex-row sm:flex-wrap sm:space-x-6 items-center justify-center">
            <div className="mt-2 flex items-center text-sm text-gray-500">
              <button
                onClick={handleReload}
                className="flex items-center text-sm  hover:text-[#b41dff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600  hover:underline"
              >
                <ArrowLeftIcon
                  className="mr-1.5 h-5 w-5 flex-shrink-0 text-gray-400"
                  aria-hidden="true"
                />
                Back to Form
              </button>
            </div>

            {/* <div className="mt-2 flex items-center text-sm text-gray-500">
              <BriefcaseIcon
                className="mr-1.5 h-5 w-5 flex-shrink-0 text-gray-400"
                aria-hidden="true"
              />
              Full-time
            </div> */}

            <div className="mt-2 flex items-center text-sm text-gray-500">
              <MapPinIcon
                className="mr-1.5 h-5 w-5 flex-shrink-0 text-gray-400"
                aria-hidden="true"
              />
              Remote Consultation
            </div>

            {/* <div className="mt-2 flex items-center text-sm text-gray-500">
              <CurrencyDollarIcon
                className="mr-1.5 h-5 w-5 flex-shrink-0 text-gray-400"
                aria-hidden="true"
              />
              $500 – $3000k USD
            </div> */}
          </div>
        </div>
      </div>

      <p className="mt-4 text-lg leading-8 max-sm:text-[1rem] text-gray-600 montserrat-font text-center">
        Book a free consultation call with our network of experienced
        developers.
      </p>
      <p className="max-sm:mb-4 text-lg leading-8 max-sm:text-[1rem] text-gray-600 montserrat-font text-center">
        Your pro will discuss how our services fit your needs and provide a
        quote for customizing your website.
      </p>

      <div className="overflow-auto md:overflow-hidden ">
        {showLoader && <Loader message="Loading... Calendly" />}
        <iframe
          title="Calendly Booking"
          width="100%"
          height="800"
          src="https://calendly.com/bookings-iserviceweb/30min?month=2023-12"
        ></iframe>
      </div>
    </>
  );
};

export default BookConsultation;
