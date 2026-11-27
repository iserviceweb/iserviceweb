import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { XMarkIcon } from "@heroicons/react/20/solid";

const CookieConsentBanner = () => {
  const [bannerVisible, setBannerVisible] = useState(true);

  useEffect(() => {
    // Function to get cookies
    const getCookies = () => {
      return document.cookie.split("; ").reduce((acc, cookie) => {
        const [name, value] = cookie.split("=");
        acc[name] = value;
        return acc;
      }, {});
    };

    // Accessing cookies
    const cookies = getCookies();
    // console.log("Cookies:", cookies);

      if (cookies.userAcceptedCookies) {
        setBannerVisible(false);
      }
  
  }, []); // The empty dependency array ensures that this effect runs only once when the component mounts.

  const handleAccept = () => {
    const expirationDate = new Date();
    expirationDate.setHours(expirationDate.getHours() + 1);
  document.cookie = `userAcceptedCookies=true; expires=${expirationDate.toUTCString()}; path=/`;
    // console.log("Cookies accepted");
    setBannerVisible(false);
  };
  const handleClose = () => {
    // Trigger the same action as accepting cookies
    handleAccept();
  };

  const handleDecline = () => {
    // Set a cookie indicating user's decline for 1 hour
    const expirationDate = new Date();
    expirationDate.setHours(expirationDate.getHours() + 1);
    document.cookie = `userDeclinedCookies=true; expires=${expirationDate.toUTCString()}; path=/`;
    setBannerVisible(false);
  };

  return (
    <>
      {bannerVisible && (
        <section className="fixed z-[60] bottom-3 left-3 right-3 max-w-md p-3 mx-auto bg-[#F9F5FF] border border-gray-200 dark:bg-gray-800 sm:left-12 sm:right-auto sm:p-4 sm:bottom-16 rounded-2xl drop-shadow-2xl">
          <h2 className="pr-7 text-sm font-semibold text-gray-800 dark:text-white">
            🥠 Cookie Notice
          </h2>

          <p className="mt-2 text-xs leading-5 text-gray-600 dark:text-gray-300 montserrat-font sm:mt-4 sm:text-sm">
            <span className="sm:hidden">
              We use cookies to improve your experience.{" "}
              <Link
                to="/privacy"
                className="text-[#8A1DFF] hover:underline hover:text-[#6A1FCC]"
              >
                Details
              </Link>
            </span>
            <span className="hidden sm:inline">
              We use cookies to ensure that we give you the best experience on our
              website.{" "}
              <Link
                to="/privacy"
                className="text-[#8A1DFF] hover:underline hover:text-[#6A1FCC]"
              >
                Read cookies policies
              </Link>
              .
            </span>
          </p>

          <div className="flex items-center justify-end mt-3 gap-x-4 shrink-0 flex-row-reverse sm:justify-between sm:mt-4">
            <div className="flex gap-x-4">
              <button
                className="text-xs bg-[#8A1DFF] font-medium rounded-lg hover:bg-[#6A1FCC] text-white px-4 py-2.5 duration-300 transition-colors focus:outline-none"
                onClick={handleAccept}
              >
                Accept
              </button>

              <button
                className="text-xs bg-[#B91C1C] font-medium rounded-lg hover:bg-[#991B1B] text-white px-4 py-2.5 duration-300 transition-colors focus:outline-none"
                onClick={handleDecline}
              >
                Decline
              </button>
            </div>
          </div>
          {/* Close button in the top right corner */}
          <button
            aria-label="Close"
            onClick={handleClose}
            className="absolute top-4 right-4 cursor-pointer text-gray-800 dark:text-white "
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        </section>
      )}
    </>
  );
};

export default CookieConsentBanner;
