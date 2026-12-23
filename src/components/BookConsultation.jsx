import { useState, useEffect } from "react";
import { ArrowLeftIcon } from "@heroicons/react/20/solid";
import Loader from "../components/Loader";

const BookConsultation = ({ onBack }) => {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const loaderTimeout = setTimeout(() => {
      setShowLoader(false);
    }, 500);

    return () => {
      clearTimeout(loaderTimeout);
    };
  }, []);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-4">
        <button
          type="button"
          onClick={onBack}
          className="group inline-flex items-center rounded-md text-sm font-medium text-[#8A1DFF] dark:text-[#b388ff] hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2"
        >
          <ArrowLeftIcon
            className="mr-1.5 h-4 w-4 flex-shrink-0"
            aria-hidden="true"
          />
          Back to Form
        </button>
      </div>

      <div className="relative h-[700px] w-full overflow-auto bg-[#FBFCFD] dark:bg-[#121216] shadow-sm md:h-[800px] md:overflow-hidden">
        {showLoader && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#FBFCFD]/80 dark:bg-[#121216]/80">
            <Loader message="Loading Calendar..." />
          </div>
        )}
        <div className="h-[700px] w-full md:h-[800px]">
          <iframe
            title="Calendly Booking"
            width="100%"
            height="100%"
            src="https://calendly.com/bookings-iserviceweb/book?hide_event_type_details=1&hide_gdpr_banner=1"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default BookConsultation;
